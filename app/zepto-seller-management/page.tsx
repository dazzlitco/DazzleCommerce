import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zepto Seller Management | 10-Minute Quick Commerce India",
  description: "Zepto brand management in India: curated onboarding, FSSAI-ready packs, dark-store availability, in-app search, offers and city-by-city supply planning.",
  alternates: { canonical: "https://dazzlecommerce.com/zepto-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zepto-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zepto Seller Management | 10-Minute Quick Commerce India",
    description: "Zepto brand management in India: curated onboarding, FSSAI-ready packs, dark-store availability, in-app search, offers and city-by-city supply planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zepto Seller Management | 10-Minute Quick Commerce India",
    description: "Zepto brand management in India: curated onboarding, FSSAI-ready packs, dark-store availability, in-app search, offers and city-by-city supply planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Zepto — is there a self-service seller sign-up?",
    "a": "No open storefront exists to claim. Zepto buys and ranges a curated assortment, so entry runs through its category and sourcing teams: a brand pitch, samples and pricing, compliance documents, a commercial agreement, then a city rollout as dark stores take the lines. We build that dossier and the supply plan behind it, but the ranging decision — and how many cities you start in — is Zepto's alone."
  },
  {
    "q": "Who is eligible to supply Zepto?",
    "a": "Typically a registered Indian business that can invoice with GST, hold the licences its category requires — an FSSAI licence for food, drug or cosmetics rules where they apply — meet barcoding and labelling standards, and replenish at quick-commerce speed. Importers need their import and labelling paperwork in order too. A brand that can only ship monthly from one warehouse will struggle, however good the product."
  },
  {
    "q": "What are Zepto seller fees and margins?",
    "a": "There is no public rate card. Economics are negotiated brand by brand and generally blend the retail margin Zepto takes, any listing or activation costs, promotion funding and paid in-app media. What you net depends on category, pack price and how much discounting you agree to fund, so we model contribution per pack before terms are signed rather than quoting a fee percentage we cannot stand behind."
  },
  {
    "q": "Does Zepto deliver in ten minutes everywhere it operates?",
    "a": "Ten minutes is the promise Zepto built its name on, served from dense dark stores in the metro and large-city neighbourhoods it covers. Actual times vary with distance, weather, traffic and how busy a store is, and coverage is pincode by pincode rather than national. That patchiness is exactly why we plan distribution by city and store cluster, not by country."
  },
  {
    "q": "Why is my product live on Zepto but invisible in some areas?",
    "a": "Because 'listed' and 'stocked near this customer' are different things. Each dark store carries a finite range; if the store serving a pincode has not taken your SKU, or has sold through it, shoppers there never see it. Fixing that is replenishment and ranging work, not a keyword tweak."
  },
  {
    "q": "Which pack sizes work for a ten-minute basket?",
    "a": "Small, immediate ones: a single-serve drink, tonight's ice cream, the masala that ran out mid-recipe, nappies before the baby wakes. Zepto baskets are urgent and modest, so trial packs and top-up formats usually move faster than the family-size value pack that anchors a weekly shop."
  },
  {
    "q": "Who handles picking, riders and refunds?",
    "a": "Zepto does. Its dark-store staff pick the order, its riders carry it, and customer service sits with the platform. Your exposure is upstream: shelf life on arrival, leak-proof and crush-resistant packaging, accurate weights and stock that shows up when the purchase order says it should."
  },
  {
    "q": "Can Zepto sit alongside Blinkit, Instamart and BigBasket?",
    "a": "It usually must, because each app's dark-store map differs. The discipline is pack and price architecture: give quick commerce its urgent formats, keep the big monthly pack for planned grocery, and stop one channel's coupon from wrecking another's margin."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bolt",
    "value": "~10 min",
    "label": "The delivery promise shoppers expect"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Dark stores",
    "label": "Where your range really lives"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "FSSAI",
    "label": "Licensing checked before the pitch"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "City by city",
    "label": "How distribution is actually won"
  }
];

const heroChecks = [
  "Curated, not open: Zepto's category teams choose the range, so we prepare a pitch worth saying yes to — and never promise a listing that is theirs to grant",
  "FSSAI, labelling, barcode and shelf-life paperwork sorted before samples go out, not after a buyer asks twice",
  "Formats designed for the forgotten-ingredient moment, priced so a small basket still leaves margin after offers"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Pitching a catalogue, not a category case",
    "body": "Sending Zepto a price list with no view on which cities, occasions or gaps in its range your brand fills."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Stocked in Pune, absent in Powai",
    "body": "A national agreement that translates into patchy dark-store cover, so most pincodes never meet the product."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Monthly packs in a minutes basket",
    "body": "Two-kilo value packs offered to someone who needs dinner tonight and will not pay to store the rest."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "FSSAI and label surprises",
    "body": "Licence numbers, veg marks, net quantity or importer details wrong on pack, stalling onboarding at the last gate."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Sold out by Friday evening",
    "body": "Replenishment set to a general-trade rhythm while weekend snacking and late-night orders empty the shelf."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Discounts funded on instinct",
    "body": "Coupon and banner spend agreed without knowing what a pack earns after Zepto's margin and your offer share."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Leaking, dented, short-dated",
    "body": "Packaging built for a supermarket shelf failing in a rider's bag, and near-expiry stock quietly killing repeat."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Names nobody types",
    "body": "Titles missing the Hindi-English, brand-plus-need phrasing shoppers actually search at 11pm."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Rain, matches and festivals ignored",
    "body": "Monsoon comfort food, cricket-night snacks and Diwali gifting treated as ordinary Tuesdays."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "One price for every app",
    "body": "The same pack and offer on Zepto, Blinkit and planned grocery, training shoppers to chase the deepest coupon."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Averages hiding the map",
    "body": "A single India number concealing which city clusters sell, which stall and which were never stocked."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Quick commerce as a side desk",
    "body": "Purchase orders, availability and media squeezed around modern trade, at a tempo the channel does not forgive."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zepto Onboarding & Range Pitch",
    "body": "Category story, sample and pricing pack, compliance file and city sequencing for Zepto's sourcing teams.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Dark-Store Availability Management",
    "body": "Purchase-order tracking, fill rates and sold-out alerts by city cluster, chased before the weekend peak."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "In-App Search for Urgent Needs",
    "body": "Titles and attributes built around need-state searches — breakfast, cravings, baby care, forgotten staples.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers, Coupons & In-App Media",
    "body": "Banner, search and coupon mechanics funded only where stock depth and pack economics justify them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion & Festival Trading",
    "body": "Cricket nights, monsoon, Navratri fasting, Diwali and payday weekends planned as distinct demand events."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Pack Shots for a Small Screen",
    "body": "Front-of-pack imagery legible at thumbnail size, with quantity and flavour impossible to misread.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Format & Price Architecture",
    "body": "Trial, top-up and multipack ladders that protect margin in a small, urgent basket.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "City-Level Quick-Commerce Analytics",
    "body": "Sell-through, availability and offer payback read city by city, alongside your other instant-delivery apps.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Read the neighbourhood first",
    "items": [
      "What each city cluster orders, and when in the day",
      "Rival packs, prices and offer depth inside the app",
      "Category rules: FSSAI, labelling, weights and measures"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Write for a ten-second decision",
    "items": [
      "Brand, product, flavour and quantity in the first words",
      "Ingredients, allergens and nutrition where shoppers check them",
      "Shelf life and storage stated plainly",
      "No claims the pack itself cannot support"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shape the range to the store",
    "items": [
      "Fewer, faster SKUs rather than the full factory list",
      "Trial and top-up formats ahead of family packs",
      "Barcodes and case configurations dark stores can receive",
      "A launch sequence city by city, not all at once"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keep it alive",
    "items": [
      "Sold-out and delisted lines spotted weekly",
      "Slow formats repriced, bundled or withdrawn",
      "Search terms that found nothing fed back into titles",
      "Pack changes pushed through before old stock confuses anyone"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "1. Get eligible — GST, FSSAI or category licences, compliant labels and barcodes",
    "2. Pitch the category team with cities, occasions and margin, not just product",
    "3. Agree terms: margin, offer funding, payment cycle and service levels"
  ],
  [
    "4. Set up the catalogue — packs, images, weights, shelf life and case sizes",
    "5. Supply the first cities and prove fill rate before asking for more",
    "6. Watch dark-store availability daily during the launch weeks"
  ],
  [
    "7. Earn search position with stock depth, ratings and clean titles",
    "8. Add offers and media once the shelf can honour them",
    "9. Expand pincodes on evidence of sell-through, not enthusiasm"
  ]
];

const organicLists: string[][] = [
  [
    "Need-state keywords: 'midnight snack', 'breakfast', 'pooja essentials'",
    "Brand-plus-format titles that survive truncation on a phone",
    "Flavour, size and dietary attributes completed in full"
  ],
  [
    "In stock in the serving dark store — the first ranking fact",
    "Category and occasion collections your range belongs in",
    "Ratings protected by freshness and honest quantities"
  ],
  [
    "Price per pack judged against the rival beside you",
    "Thumbnail contrast that wins a scrolling thumb",
    "Rival launches and offer moves tracked by city"
  ]
];

const paidLists: string[][] = [
  [
    "Retail margin negotiated with Zepto, varying by category and brand",
    "Possible listing, activation or sampling costs in the agreement",
    "Promotion funding split between you and the platform"
  ],
  [
    "Paid search, banners and brand placements where Zepto offers them",
    "Coupon and cashback mechanics with a cap, not an open tap",
    "Sampling and new-launch support costed per city"
  ],
  [
    "Your side of the bill: replenishment, packaging upgrades, wastage",
    "Contribution per pack modelled before any term is signed",
    "No invented fee table — terms are commercial, not published"
  ]
];

const healthLists: string[][] = [
  [
    "Availability by dark-store cluster, not a national average",
    "Fill rate and on-time delivery against purchase orders",
    "Lines delisted, paused or flagged, with the reason named"
  ],
  [
    "Shelf life on arrival and near-expiry exposure",
    "Damage, leakage and rider-bag failures by SKU",
    "Ratings and complaints read for patterns, not anecdotes"
  ],
  [
    "Offer spend against incremental packs, weekly",
    "Price gaps versus Blinkit and Instamart on shared packs",
    "An exception list someone can act on before Friday"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-insight-cro.webp",
    "alt": "A table covered with fresh vegetables",
    "title": "Fresh produce, shot honestly"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Coffee and pantry top-ups"
  },
  {
    "img": "/images/cs-verdano-hero.webp",
    "alt": "Packaged food products displayed on a retail shelf",
    "title": "Shelf-ready packs"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Personal care in a hurry"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "title": "Bundles for tonight"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "Courier delivering packages to a customer at home",
    "title": "The rider at the door"
  },
  {
    "img": "/images/ind-insight-pincode.webp",
    "alt": "Customer collecting delivery boxes at the doorway",
    "title": "Forgotten-item missions"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone set up to film",
    "title": "Phone-first product content"
  }
];

const creativeLists: string[][] = [
  [
    "Front of pack filling the frame, nothing cropped away",
    "Quantity and flavour readable without zooming",
    "Nutrition or ingredient panels where the category demands them",
    "Colour that matches what arrives at the door"
  ],
  [
    "Occasion creative for cricket, rain and festivals",
    "Bundle imagery that shows exactly what is included",
    "Brand page presentation kept current as the range changes",
    "Short video only where it explains use faster than a still"
  ]
];

const journeyLabels = [
  "A need, now",
  "Search the app",
  "Small basket",
  "Rider at the door"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Be findable",
    "items": [
      "Need-state titles and complete attributes",
      "Stocked in the store that serves the pincode",
      "Category placement that matches the occasion"
    ]
  },
  {
    "title": "Be obvious",
    "items": [
      "Thumbnail, quantity and flavour at a glance",
      "Offer maths a shopper can do in seconds",
      "Multipacks that genuinely beat singles"
    ]
  },
  {
    "title": "Be trusted",
    "items": [
      "Fresh stock and intact packaging, every time",
      "Honest weights and shelf-life information",
      "Ratings answered through quality fixes, not words"
    ]
  },
  {
    "title": "Be reordered",
    "items": [
      "Formats that run out at a predictable rhythm",
      "Occasion ranges ready before the occasion",
      "Availability that never teaches shoppers to substitute"
    ]
  }
];

const campaignTimeline = [
  "Occasion mapped",
  "Stock committed",
  "Packs live",
  "Stores filled",
  "Peak weekend",
  "Wastage reviewed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "A calendar of cravings",
    "items": [
      "Cricket fixtures, long weekends and payday",
      "Monsoon, fasting periods and wedding season",
      "City festivals that do not travel nationally"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Mechanics with a ceiling",
    "items": [
      "Coupon thresholds sized to a small basket",
      "Bundle offers that add a second category",
      "Funding caps agreed before the banner runs"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility while it matters",
    "items": [
      "In-app media concentrated on peak hours and days",
      "Creative refreshed for the occasion, not recycled",
      "New formats launched into existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the riders rest",
    "items": [
      "Incremental packs versus offer and media cost",
      "Wastage and near-expiry left behind by the peak",
      "What each city taught us for the next occasion"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility check",
    "body": "Licences, labels, barcodes, margins and supply capacity tested against what Zepto will ask. If the answer is 'not yet', you hear it here."
  },
  {
    "num": "02",
    "title": "City and category research",
    "body": "Where the demand, the rivals and the dark-store density actually are, and which formats those neighbourhoods buy."
  },
  {
    "num": "03",
    "title": "The pitch and the plan",
    "body": "A range proposal for Zepto's buyers, plus a twelve-month occasion calendar and the economics behind both."
  },
  {
    "num": "04",
    "title": "Catalogue and first supply",
    "body": "Packs, images and data set up cleanly; first cities stocked deeply rather than everywhere thinly."
  },
  {
    "num": "05",
    "title": "Trade the occasions",
    "body": "Offers and media timed to peaks and paydays, always behind confirmed stock."
  },
  {
    "num": "06",
    "title": "Widen the map",
    "body": "New pincodes, cities and formats added where sell-through earned them, with slow lines cut without sentiment."
  }
];

const fitRows = [
  {
    "goal": "Get ranged by Zepto",
    "fit": "Eligibility, compliance file and a category pitch built around cities and occasions."
  },
  {
    "goal": "Stop selling out",
    "fit": "Replenishment rhythm, fill-rate tracking and weekend cover by dark-store cluster."
  },
  {
    "goal": "Show up in urgent searches",
    "fit": "Need-state titles, attributes and the stock depth ranking quietly depends on."
  },
  {
    "goal": "Make small baskets pay",
    "fit": "Format ladder and offer caps so top-up packs still contribute."
  },
  {
    "goal": "Launch a new product fast",
    "fit": "Trial formats, sampling and in-app media in the cities most likely to adopt."
  },
  {
    "goal": "Protect ratings",
    "fit": "Shelf life, packaging integrity and complaint patterns fixed at source."
  },
  {
    "goal": "Clear slow formats",
    "fit": "Reprice, bundle or withdraw before near-expiry stock becomes wastage."
  },
  {
    "goal": "Run every instant app coherently",
    "fit": "One pack and price architecture across Zepto, Blinkit, Instamart and planned grocery."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "We think in pincodes",
    "body": "Dark-store cover is the distribution map. We manage the map, not a national listing that exists only on paper."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No listing promises",
    "body": "Zepto curates its range. Anyone guaranteeing you a slot is selling something that is not theirs."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Compliance before creativity",
    "body": "FSSAI, labelling and weights sorted first, because a beautiful pitch with wrong paperwork still stops."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Stock before spend",
    "body": "Media never points at a sold-out shelf. Availability checks come before every campaign."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion fluency",
    "body": "Cricket nights, fasting, monsoon and payday are different shops. We plan them separately."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Pack economics, not vanity volume",
    "body": "Contribution per pack after margin, offers and wastage is the number we bring you."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Weekly, city-level reporting",
    "body": "Which clusters sold, which stocked out, what the offer really bought — in plain language."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel harmony",
    "body": "Quick commerce and planned grocery given different jobs, so they stop discounting against each other."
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
    "name": "Illustrative: a snack brand",
    "sub": "Zepto — weekend and late-night occasions",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Shelves of jars and pouches of pantry foods in a shop",
    "gallery": "What the work looks like",
    "challenge": "A regional namkeen label with strong general trade, no FSSAI-ready label file and only family packs to offer.",
    "services": "Eligibility, format design and city launch planning.",
    "strategy": "Fix the paperwork, create trial and sharing formats, and pitch two cities where the brand already has pull.",
    "result": "An illustrative scenario, not a client result: the brand becomes pitch-ready with formats a dark store can turn quickly.",
    "metrics": [
      {
        "value": "2 cities",
        "label": "Where we would start"
      },
      {
        "value": "Trial first",
        "label": "Format logic"
      },
      {
        "value": "No promises",
        "label": "Ranging stays Zepto's"
      }
    ]
  },
  {
    "name": "Illustrative: a nutrition label",
    "sub": "Zepto — trial without the big tub",
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A black jar with a plain white label",
    "gallery": "Format before media",
    "challenge": "Large monthly tubs that shoppers will not commit to in a ten-minute basket, however good the formulation.",
    "services": "Pack architecture, offer modelling and search content.",
    "strategy": "Single-serve and short-course formats, honest claims, and coupons capped at what trial is worth.",
    "result": "Illustrative only: trial becomes possible without training shoppers to wait for a discount on the big pack.",
    "metrics": [
      {
        "value": "Single-serve",
        "label": "Entry format"
      },
      {
        "value": "Capped",
        "label": "Coupon funding"
      },
      {
        "value": "Claims checked",
        "label": "Against the label"
      }
    ]
  },
  {
    "name": "Illustrative: a staples range",
    "sub": "Zepto — the forgotten ingredient",
    "img": "/images/ind-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Availability as marketing",
    "challenge": "Spices and staples that sell when a recipe stalls — if the serving dark store happens to stock them.",
    "services": "Availability management and occasion planning.",
    "strategy": "Deep cover in proven clusters, festival and fasting ranges committed early, slow lines withdrawn.",
    "result": "An example of method, not measured results: fewer sold-out moments at exactly the hour the product is needed.",
    "metrics": [
      {
        "value": "Deep, not wide",
        "label": "Cover principle"
      },
      {
        "value": "Early",
        "label": "Festival stock"
      },
      {
        "value": "Weekly",
        "label": "Sold-out review"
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
    <div className="zep-card-head">
      <span className="zep-tile zep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zep-list-card">
      <div className="zep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZeptoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zepto, in minutes</Pill>
              <h1>Zepto Seller Management for Brands That Want the Ten-Minute Basket</h1>
              <p className="lead">Zepto taught urban India to expect groceries in about ten minutes, picked from a dark store a few streets away. That makes it a curated retailer with a finite shelf, not a marketplace you join with a password. We help brands earn a place on that shelf, stay stocked in the neighbourhoods that matter, and make small, urgent baskets pay.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Zepto readiness review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  Pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zep-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fdb-freshness.webp"
                  alt="A courier carrying a cardboard box of fresh vegetables"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zep-hero-stats">
                {heroStats.map((s) => (
                  <div className="zep-hero-stat" key={s.label}>
                    <span className="zep-hero-stat-icon">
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
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Where brands stall</Pill>
            <h2>Why good products go quiet on Zepto</h2>
            <p className="lead">A dark store carries only what turns. Most brands that stall here were never really stocked, were packed for a monthly shop, or ran out on the Friday night they were needed.</p>
          </div>
          <div className="zep-prob-grid">
            {problems.map((pr) => (
              <article className="zep-prob-card" key={pr.title}>
                <span className="zep-tile zep-tile-orange zep-tile-lg">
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
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-layer-group" center>The work we do</Pill>
            <h2>Zepto services, from pitch to pincode</h2>
            <p className="lead">Eight pieces of work, sequenced the way Zepto actually operates: eligibility and ranging first, media only once a rider could genuinely deliver the product.</p>
          </div>
          <div className="zep-services-grid">
            {services.map((sv) => (
              <article className="zep-service-card" key={sv.num}>
                <p className="zep-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zep-closing">Trading on the other instant apps too? Start with <Link href="/blinkit-seller-management/">Blinkit</Link>, or see <Link href="/platforms/">every platform we run</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-globe" center>Getting ranged</Pill>
            <h2>How to sell on Zepto, step by honest step</h2>
            <p className="lead">There is no seller central to sign up to. Entry is a commercial conversation with category teams, followed by supply into specific cities — here is the whole path, with nothing skipped.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zep-closing">The same weekly operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, retimed for a channel that peaks at dinner.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-box-open" center>Packs & data</Pill>
            <h2>A catalogue built for dark stores and small screens</h2>
            <p className="lead">Finite shelves punish bloated ranges. A tight set of fast formats, described exactly, beats the full factory catalogue every time.</p>
          </div>
          <div className="zep-ops-grid">
            {catalogCards.map((c) => (
              <article className="zep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zep-closing">Most ranges we review carry too many sizes of the wrong thing. Cutting two slow formats often funds the trial pack that recruits new buyers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Found in the app</Pill>
            <h2>Winning the urgent search inside Zepto</h2>
            <p className="lead">Shoppers search for a need, not a SKU code — and the app can only rank what the local dark store holds. Both facts shape the work below.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zep-closing">In-app search is its own craft; how we approach Google instead is set out on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-bullseye" center>Money & media</Pill>
            <h2>Zepto seller fees, margins and paid visibility</h2>
            <p className="lead">Zepto does not publish seller fees, because terms are negotiated: margin, possible activation costs, offer funding and media. Anyone quoting you a fixed percentage is guessing — here is what the bill genuinely contains.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zep-closing">How we plan paid media more broadly lives on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-camera" center>Thumbnail truth</Pill>
            <h2>Pack shots that survive a scrolling thumb</h2>
            <p className="lead">Your thumbnail competes with dinner. Eight kinds of imagery earn their keep in that fight, and decorative lifestyle shots are not among the first few.</p>
          </div>
          <div className="zep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zep-bullets-card">
            <div className="zep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zep-closing">See the wider studio process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zep-page zep-navy">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Ten-second choices</Pill>
            <h2>Conversion when the shopper is already hungry</h2>
            <p className="lead">Checkout, riders and refunds belong to Zepto. What you control is being stocked, findable, clearly packed and fresh — which, in ten minutes, is nearly everything.</p>
          </div>
          <div className="zep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zep-journey-item">
                <h4 className="zep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zep-conv-grid">
            {conversionCards.map((c) => (
              <article className="zep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zep-closing zep-closing-navy">A sold-out line at 8pm does not lose one sale; it teaches a household which rival to reorder. Availability is retention here.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-shield-halved" center>Shelf discipline</Pill>
            <h2>Availability, freshness and fill-rate discipline</h2>
            <p className="lead">The unglamorous monitoring that keeps a curated listing: fill rates, shelf life, damage and the ratings they produce.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-compass" center>Occasions</Pill>
            <h2>Cricket nights, monsoon and Diwali: trading the occasions</h2>
            <p className="lead">Demand on Zepto arrives in spikes with names — a final, a downpour, a fast, a festival. Supply committed early is what turns a spike into sales instead of sold-out screens.</p>
          </div>
          <div className="zep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zep-timeline-item">
                <h4 className="zep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zep-ops-grid">
            {campaignCards.map((c) => (
              <article className="zep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zep-closing">Peaks are won weeks ahead in purchase orders and pack decisions. A deeper coupon on the day cannot conjure stock into a dark store.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-diagram-project" center>Sequence</Pill>
            <h2>How we would run your Zepto launch</h2>
            <p className="lead">Six stages, in an order dictated by curation: prove eligibility, earn the range, stock deeply, then spend.</p>
          </div>
          <div className="zep-steps-grid">
            {steps.map((st) => (
              <article className="zep-step-card" key={st.num}>
                <p className="zep-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zep-closing">Advertising a product the local store does not hold is the channel's most common waste. Our sequence exists to prevent it.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Your situation</Pill>
            <h2>Match the service to the problem you actually have</h2>
            <p className="lead">Pick the row that sounds like your quarter. Few brands need all eight at once, and we will say which two come first.</p>
          </div>
          <div className="zep-compare-head">
            <h4>Where you are</h4>
            <h4>What we would do</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zep-compare-row${i % 2 === 1 ? " zep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-award" center>Our edge</Pill>
            <h2>Why brands hand us their quick commerce</h2>
            <p className="lead">Eight claims you can test in a first call — starting with the one about never promising a listing.</p>
          </div>
          <div className="zep-why-grid">
            {whyUs.map((w) => (
              <article className="zep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative scenarios</Pill>
            <h2>What Zepto work looks like in practice</h2>
            <p className="lead">Three illustrative scenarios showing method, clearly labelled as such. We would rather show our working than invent a percentage.</p>
          </div>
          <div className="zep-case-grid">
            {cases.map((c) => (
              <article className="zep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zep-case-sub">{c.sub}</p>
                <Image className="zep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zep-case-btns">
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
      <section className="section zep-page">
        <div className="container">
          <div className="zep-head">
            <Pill icon="fa-solid fa-circle-question" center>Straight answers</Pill>
            <h2>Zepto questions, answered without a rate card</h2>
            <p className="lead">Eligibility, fees and dark stores, answered plainly. Broader questions live on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zep-page final-cta-blue zep-cta">
        <div className="container">
          <h2>Find out whether Zepto should range you — and where</h2>
          <p className="lead">Ask for a Zepto readiness review. We will check licences, labels, formats, margins and city fit, and tell you honestly whether to pitch now, fix first, or spend the money on another channel.</p>
          <div className="btn-row zep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Zepto readiness review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              See how engagements are priced <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

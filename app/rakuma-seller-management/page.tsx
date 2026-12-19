import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rakuma Seller Management | ラクマ Japan Resale Agency",
  description: "Rakuma seller management in Japan: local eligibility, Japanese listings, condition grading, Rakuten Points pricing and anonymous delivery.",
  alternates: { canonical: "https://dazzlecommerce.com/rakuma-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rakuma-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rakuma Seller Management | ラクマ Japan Resale Agency",
    description: "Rakuma seller management in Japan: local eligibility, Japanese listings, condition grading, Rakuten Points pricing and anonymous delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakuma Seller Management | ラクマ Japan Resale Agency",
    description: "Rakuma seller management in Japan: local eligibility, Japanese listings, condition grading, Rakuten Points pricing and anonymous delivery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Rakuma (ラクマ)?",
    "a": "Register with a Rakuten ID, verify identity and a Japanese payout route, photograph the actual item, describe its condition in Japanese, choose a delivery method and price in yen. For a business the prior questions are eligibility, secondhand-dealer permission and whether an official-shop route fits better than a personal account."
  },
  {
    "q": "Can a company outside Japan use Rakuma?",
    "a": "Usually not as a casual overseas seller. Residence, phone verification, banking, returns and Japanese customer care all point to a local presence or partner. We will say so before building listings nobody can legally operate."
  },
  {
    "q": "What fees and costs apply?",
    "a": "Generally a percentage-based sales commission under Rakuma's current terms, plus whichever delivery option the seller bears, packaging, inspection and the cost of unsold one-off stock. Points promotions can change buyer behaviour without changing your unit cost, so model kept yen per item."
  },
  {
    "q": "Do we need a 古物商許可 secondhand licence?",
    "a": "If you buy used goods to resell as a business in Japan, very possibly. Selling your own possessions is different from trading in secondhand stock; take Japanese legal advice and keep acquisition records."
  },
  {
    "q": "Why do Rakuten Points matter here?",
    "a": "Rakuma sits inside the Rakuten ecosystem. Buyers arrive thinking about points, coupons and Rakuten ID convenience, which makes it a different crowd from Mercari even when the handbag is identical."
  },
  {
    "q": "How does anonymous delivery work?",
    "a": "Supported Rakuma delivery options can keep addresses private between buyer and seller when the size, carrier and label rules are followed. Oversized, fragile or restricted items need a different, clearly stated plan."
  },
  {
    "q": "Is Rakuma right for new branded stock?",
    "a": "Sometimes, but it is a flea-market habit: one-off items, condition scrutiny, price negotiation and fast-moving resale categories. A full-price brand catalogue may belong on Rakuten Ichiba instead."
  },
  {
    "q": "Can Rakuma run beside Mercari and Yahoo! Fleamarket?",
    "a": "Yes, with ruthless one-item-one-place stock control. The same unique jacket cannot be live everywhere unless delisting is instant and staffed."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "Flea market",
    "label": "ラクマ C2C resale"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Rakuten Points",
    "label": "Loyalty-minded shoppers"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Japan-based",
    "label": "Residence or entity"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "Anonymous",
    "label": "Delivery without addresses"
  }
];

const heroChecks = [
  "Local eligibility first: Rakuten ID, Japanese verification, payout, returns and 古物商許可 where trading requires it",
  "Actual-item photography and condition notes in Japanese — scratches, odour, missing accessories and all",
  "Unique-stock discipline across Rakuma, Mercari and Yahoo! Fleamarket so nothing sells twice"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "No Japan foundation",
    "body": "No residence, entity, Japanese payments or domestic shipping behind the account."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "C2C limits ignored",
    "body": "Trading like a mall store on a flea-market app, then meeting platform limits."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Licence question unasked",
    "body": "Business resale started without checking 古物商許可 secondhand dealer requirements."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English or machine Japanese",
    "body": "Titles buyers cannot search and messages that read as careless."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition glossed over",
    "body": "Stains, pilling and odours undisclosed, in a market that reads every word."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "No measurements",
    "body": "Japanese sizing assumed, so questions and returns do the work listings should."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos of a different item",
    "body": "Catalogue images instead of the actual garment, tags and flaws."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Points-blind pricing",
    "body": "Prices set without commission, shipping or Rakuten campaign timing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow or blunt replies",
    "body": "Polite, fast Japanese service is part of the product on Rakuma."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping confusion",
    "body": "Anonymous delivery and size bands unexplained, margin lost on postage."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One-off stock double-sold",
    "body": "The same unique item live on Rakuma and Mercari at once."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal clear-outs missed",
    "body": "Wardrobe changeover and year-end selling arriving with nothing listed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rakuma Eligibility Review",
    "body": "Personal, business or official-shop route assessed against residence, banking, licensing and category rules.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Japanese Listing Studio",
    "body": "Titles buyers search in Japanese, with brand, size, colour, model and condition in the order flea-market shoppers scan."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Condition Grading",
    "body": "A repeatable scale for wear, stains, battery health, accessories and odour, photographed rather than euphemised.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing in Yen",
    "body": "Sold-price research, points and coupon moments, and negotiation floors set before offers arrive.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Anonymous Delivery Setup",
    "body": "Rakuma-supported labels, size bands, convenience-store and carrier drop-off, and exceptions for fragile goods."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Resale Operations",
    "body": "Intake, authentication checks, cleaning, photography, storage and delisting for one-off inventory.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Category Trading",
    "body": "Fashion, sneakers, trading cards, games, electronics and collectibles each handled by their own buyer habits.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Japan Resale Mix",
    "body": "Rakuma coordinated with Mercari, Yahoo! Fleamarket and, where new stock fits, Rakuten Ichiba.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "The Actual Item",
    "items": [
      "Front, back, labels, serial or model plate where safe",
      "Every scratch, stain and repair shown close",
      "Accessories included and missing listed separately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Japanese Search Words",
    "items": [
      "Brand in katakana and Latin letters where buyers use both",
      "Size in Japanese conventions, with measurements in centimetres",
      "Model, colour and season codes",
      "Condition words shoppers trust, not inflated grades"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Trust Detail",
    "items": [
      "Purchase source or authentication basis where relevant",
      "Battery health, shutter count or playing condition",
      "Odour, pet and smoking notes for textiles",
      "Prohibited and restricted items screened out"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "One-Off Control",
    "items": [
      "SKU tied to a shelf location",
      "Instant delisting when sold elsewhere",
      "Price drops scheduled by age",
      "Unsold items rephotographed or withdrawn"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Offers and comments answered in polite Japanese",
    "Negotiation floors approved in advance",
    "Sold items pulled from rival flea markets immediately"
  ],
  [
    "Labels matched to size and carrier rules",
    "Convenience-store drop-offs batched sensibly",
    "Fragile collectibles packed beyond the minimum"
  ],
  [
    "Points and coupon periods staffed",
    "Ratings protected by fast, honest messages",
    "Yen reporting after commission, postage and inspection"
  ]
];

const organicLists: string[][] = [
  [
    "Sold listings studied for the words buyers used",
    "Katakana, kanji and model-number variants covered",
    "Size and condition filters completed"
  ],
  [
    "First photograph chosen for a crowded phone grid",
    "Relisting timed to evening browsing",
    "Seasonal resale terms: entrance ceremonies, Golden Week, winter coats"
  ],
  [
    "Duplicate unique items never left live",
    "Brand and character names checked for spelling",
    "Price bands compared with Mercari sold data"
  ]
];

const paidLists: string[][] = [
  [
    "Coupons and points moments used rather than permanent discounting",
    "Price-drop cadence by item age",
    "Bundles only where condition stays clear"
  ],
  [
    "Payday and bonus-season timing for higher-value resale",
    "New-year and spring clear-out ranges prepared",
    "Collectible drops announced to followers where tools allow"
  ],
  [
    "No paid push on questionable authenticity",
    "Negotiation room built into the first price",
    "Kept yen measured after postage and commission"
  ]
];

const healthLists: string[][] = [
  [
    "Condition disputes traced to the missing photograph",
    "Late shipping and label errors",
    "Authentication queries aged daily"
  ],
  [
    "Ratings and comment tone in Japanese",
    "Prohibited-item warnings acted on at once",
    "Unique items sold twice: zero tolerance"
  ],
  [
    "Acquisition records for secondhand trading",
    "Consumption-tax and income records kept with your adviser",
    "Weekly list of stale, disputed and mispriced items"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel condition flat lays"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneakers and streetwear"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Jewellery and luxury detail"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Electronics and gadgets"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Hobby and handmade finds"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side for close condition checks",
    "title": "Fabric and flaw close-ups"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing for anonymous delivery"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "Delivery and returns clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight colour for fashion and sneakers",
    "Scratches circled rather than hidden",
    "Labels, size tags and model plates",
    "Measurements photographed with a tape"
  ],
  [
    "Trading cards in sleeves, corners visible",
    "Electronics powered on where safe",
    "Box and accessories laid out",
    "Scale reference for bags and collectibles"
  ]
];

const journeyLabels = [
  "Search in Japanese",
  "Inspect condition",
  "Offer or buy",
  "Anonymous parcel"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Condition Candour",
    "items": [
      "Wear shown before a buyer asks",
      "Missing accessories named",
      "Odour and storage notes for textiles"
    ]
  },
  {
    "title": "Price with Points in Mind",
    "items": [
      "Sold prices, not asking prices, as the anchor",
      "Negotiation floor decided early",
      "Postage inclusion made obvious"
    ]
  },
  {
    "title": "Fast Japanese Replies",
    "items": [
      "Polite answers within the browsing session",
      "Measurements ready to send",
      "No copy-pasted evasions"
    ]
  },
  {
    "title": "Delivery Privacy",
    "items": [
      "Anonymous options where size allows",
      "Dispatch day stated honestly",
      "Fragile packing described"
    ]
  }
];

const campaignTimeline = [
  "Intake",
  "Grade and shoot",
  "List in Japanese",
  "Points moment",
  "Price drop",
  "Withdraw or relist"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Resale Seasons",
    "items": [
      "Spring moves, entrance and graduation wardrobes",
      "Golden Week and summer clear-outs",
      "Winter coats, games and year-end gifts"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Rakuten Moments",
    "items": [
      "Points and coupon periods staffed",
      "Followers alerted to collectible drops",
      "Prices set before promotions, not during"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Category Waves",
    "items": [
      "Sneaker and trading-card releases",
      "New console cycles freeing old hardware",
      "Fashion season changeovers"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Stale Stock",
    "items": [
      "Age-based reductions",
      "Rephotography for poor first images",
      "Withdrawal when condition or margin no longer works"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility and Licence Check",
    "body": "Residence, banking, business form and secondhand permission before any listing."
  },
  {
    "num": "02",
    "title": "Category Economics",
    "body": "Sold prices, commission, postage and inspection time by category."
  },
  {
    "num": "03",
    "title": "Grading Bench",
    "body": "Intake, authentication, cleaning and photography made repeatable."
  },
  {
    "num": "04",
    "title": "Japanese Launch",
    "body": "A controlled batch listed, messaged and shipped to test the operation."
  },
  {
    "num": "05",
    "title": "Points-Aware Trading",
    "body": "Price drops and drops timed to Rakuten habits."
  },
  {
    "num": "06",
    "title": "Cross-List Safely",
    "body": "Mercari or Yahoo! added only with instant delisting."
  }
];

const fitRows = [
  {
    "goal": "Test Japan resale",
    "fit": "A licensed, local route and a small graded batch."
  },
  {
    "goal": "Stop condition disputes",
    "fit": "Actual-item photos and a strict grading scale."
  },
  {
    "goal": "Move stale fashion",
    "fit": "Season timing, measurements and price cadence."
  },
  {
    "goal": "Sell collectibles credibly",
    "fit": "Corners, sleeves, provenance and careful packing."
  },
  {
    "goal": "Use Rakuten Points demand",
    "fit": "Campaign timing without permanent discounting."
  },
  {
    "goal": "Avoid double-selling",
    "fit": "One unique SKU, instant cross-channel delisting."
  },
  {
    "goal": "Clear returns or samples",
    "fit": "Condition honesty and brand-safe category choices."
  },
  {
    "goal": "Decide Rakuma or Ichiba",
    "fit": "Flea-market resale versus a full Rakuten shop, costed."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "Local Reality First",
    "body": "Verification, banking and licensing before design."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Condition Is the Product",
    "body": "Scratches photographed, not adjectives inflated."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Japanese That Sounds Human",
    "body": "Listings and replies buyers trust."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Unique Stock Discipline",
    "body": "Nothing unique lives in two places unguarded."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Points-Aware Pricing",
    "body": "Rakuten habits built into the yen maths."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Authentication Caution",
    "body": "Questionable goods do not get listed."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Anonymous Delivery Done Right",
    "body": "Size, label and carrier rules checked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Channel Advice",
    "body": "Mercari, Yahoo! or Ichiba recommended when they fit better."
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
    "name": "Illustrative: Kamakura Wardrobe Resale",
    "sub": "Rakuten Rakuma — pre-owned fashion",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Kamakura condition-first listings",
    "challenge": "Good garments, thin Japanese listings: no measurements, flaws unmentioned and questions doing all the selling.",
    "services": "Japanese listings, photography and service.",
    "strategy": "Measurement templates, flaw close-ups, polite message playbooks and shipping-band discipline.",
    "result": "Fewer questions per sale and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Illustrative: Akihabara Hobby Shelf",
    "sub": "Rakuten Rakuma — hobbies and media",
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "gallery": "Akihabara hobby catalogue edit",
    "challenge": "Collectable stock titled in English shorthand Japanese hobbyists never search.",
    "services": "Search, catalogue and pricing.",
    "strategy": "Japanese and romaji brand terms, completeness notes and campaign-timed pricing.",
    "result": "More qualified views and less aged stock.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified views"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Illustrative: Setagaya Family Goods",
    "sub": "Rakuten Rakuma — baby and home",
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "gallery": "Setagaya seasonal clear-out",
    "challenge": "Family goods listed after each season instead of before it.",
    "services": "Seasonal planning and operations.",
    "strategy": "Spring and year-end listing calendars, bundle offers and one-off inventory locks across apps.",
    "result": "Seasonal stock cleared in season, not after it.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Clearance"
      },
      {
        "value": "Higher",
        "label": "Net recovery"
      },
      {
        "value": "Fewer",
        "label": "Double-sales"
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
    <div className="rkm-card-head">
      <span className="rkm-tile rkm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rkm-list-card">
      <div className="rkm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RakumaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rkm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Rakuten Rakuma Seller Management</Pill>
              <h1>Rakuma Seller Management for Japan Resale, Done Locally</h1>
              <p className="lead">Rakuten Rakuma (ラクマ) seller management is not marketplace management with Japanese subtitles. It is one-off stock, condition candour, Rakuten Points, anonymous parcels and buyers who inspect a sleeve cuff on a phone. We help eligible Japan-based sellers grade, photograph, price and ship resale inventory — and we tell overseas brands plainly when a local partner or Rakuten Ichiba is the real route.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rkm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rakuma audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rkm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rkm-hero-stats">
                {heroStats.map((s) => (
                  <div className="rkm-hero-stat" key={s.label}>
                    <span className="rkm-hero-stat-icon">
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
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Flea-market problems are condition problems</h2>
            <p className="lead">A hidden stain, a vague size, a jacket also live on Mercari: small things end ratings here. Rakuma rewards sellers who show the actual item and answer quickly in Japanese.</p>
          </div>
          <div className="rkm-prob-grid">
            {problems.map((pr) => (
              <article className="rkm-prob-card" key={pr.title}>
                <span className="rkm-tile rkm-tile-orange rkm-tile-lg">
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
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Rakuma services for resale operations</h2>
            <p className="lead">Eligibility, grading, Japanese listings, yen pricing and anonymous delivery, built around unique inventory.</p>
          </div>
          <div className="rkm-services-grid">
            {services.map((sv) => (
              <article className="rkm-service-card" key={sv.num}>
                <p className="rkm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rkm-closing">Selling elsewhere in Japan too? See <Link href="/platforms/">all platforms we support</Link> for the wider Japan picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Comments, offers and parcels, daily</h2>
            <p className="lead">Negotiation within approved floors, labels that match the size band, and sold items pulled from every rival app at once.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rkm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Rakuten Rakuma.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings that show the actual item</h2>
            <p className="lead">Katakana and model numbers for search; scratches, measurements and missing accessories for trust.</p>
          </div>
          <div className="rkm-ops-grid">
            {catalogCards.map((c) => (
              <article className="rkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rkm-closing">Stock photography is a dispute waiting to happen. On Rakuma the blemish photo often sells the item, because the buyer believes the rest.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found in Japanese, judged in a grid</h2>
            <p className="lead">Buyers search brand, size and condition words, then decide from the first photograph. Both need work.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rkm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Points, coupons and price drops</h2>
            <p className="lead">Rakuten promotions and an age-based reduction cadence beat permanent haggling.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rkm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for inspection</h2>
            <p className="lead">Labels, corners, cuffs, screens and tape measures — evidence, not lifestyle.</p>
          </div>
          <div className="rkm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rkm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rkm-bullets-card">
            <div className="rkm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rkm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rkm-page rkm-navy">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion is trust in one unique item</h2>
            <p className="lead">There is no second unit to hide behind. Condition, price and a fast polite reply close the sale.</p>
          </div>
          <div className="rkm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rkm-journey-item">
                <h4 className="rkm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rkm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rkm-conv-grid">
            {conversionCards.map((c) => (
              <article className="rkm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rkm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rkm-closing rkm-closing-navy">Inflating a grade buys one order and a rating you keep. Candour compounds.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Ratings, licences and prohibited items</h2>
            <p className="lead">Condition disputes, authentication queries and acquisition records watched as seriously as sales.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Spring moves to winter coats</h2>
            <p className="lead">Japanese resale follows school, moving and bonus seasons, plus Rakuten's own promotional rhythm.</p>
          </div>
          <div className="rkm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rkm-timeline-item">
                <h4 className="rkm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rkm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rkm-ops-grid">
            {campaignCards.map((c) => (
              <article className="rkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rkm-closing">Listing winter coats in February is storage, not trading. Intake and photography run ahead of the season.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From licence check to first parcel</h2>
            <p className="lead">Six stages, starting with whether you may sell this stock in Japan at all.</p>
          </div>
          <div className="rkm-steps-grid">
            {steps.map((st) => (
              <article className="rkm-step-card" key={st.num}>
                <p className="rkm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rkm-closing">A beautiful listing operated from the wrong country is still the wrong operation.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Choose the resale job</h2>
            <p className="lead">Test a category, clear samples, or stop double-selling — one bottleneck at a time.</p>
          </div>
          <div className="rkm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rkm-compare-row${i % 2 === 1 ? " rkm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why resale sellers work with us</h2>
            <p className="lead">Local eligibility, grading discipline and Japanese buyer care.</p>
          </div>
          <div className="rkm-why-grid">
            {whyUs.map((w) => (
              <article className="rkm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Rakuma patterns</h2>
            <p className="lead">Three illustrative resale patterns across fashion, collectibles and electronics — examples, not guaranteed prices.</p>
          </div>
          <div className="rkm-case-grid">
            {cases.map((c) => (
              <article className="rkm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rkm-case-sub">{c.sub}</p>
                <Image className="rkm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rkm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rkm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rkm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rkm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rkm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rkm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rkm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rkm-case-btns">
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
      <section className="section rkm-page">
        <div className="container">
          <div className="rkm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Rakuma seller FAQs</h2>
            <p className="lead">Eight questions that come up in most Rakuten Rakuma conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rkm-page final-cta-blue rkm-cta">
        <div className="container">
          <h2>Can your stock legally and credibly sell on Rakuma?</h2>
          <p className="lead">Tell us where the goods are, how you acquired them and who ships in Japan. We will map eligibility, licensing, grading and yen margin before a single listing.</p>
          <div className="btn-row rkm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Rakuma audit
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

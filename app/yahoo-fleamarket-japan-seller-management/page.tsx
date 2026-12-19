import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ",
  description: "Yahoo!フリマ seller management for eligible Japan-based C2C sellers: Japanese listings, grading, PayPay coupons, anonymous delivery and fees.",
  alternates: { canonical: "https://dazzlecommerce.com/yahoo-fleamarket-japan-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/yahoo-fleamarket-japan-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ",
    description: "Yahoo!フリマ seller management for eligible Japan-based C2C sellers: Japanese listings, grading, PayPay coupons, anonymous delivery and fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahoo! Fleamarket Japan Seller Management | Yahoo!フリマ",
    description: "Yahoo!フリマ seller management for eligible Japan-based C2C sellers: Japanese listings, grading, PayPay coupons, anonymous delivery and fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Yahoo! Fleamarket Japan?",
    "a": "Start with a seller who can actually operate in Japan: Japanese registration details, a domestic way to receive yen, local dispatch and someone answering buyers in Japanese. Then choose fixed-price stock, photograph the real unit, write the condition plainly and select a supported delivery method. We set up that sequence, but we do not disguise an overseas operation as a domestic account."
  },
  {
    "q": "Who is eligible to use Yahoo!フリマ?",
    "a": "The service is built around individuals in Japan, so residence, identity checks, age and account rules in force at sign-up matter. A company wanting a branded shop, invoices and catalogue scale is usually knocking on the wrong Yahoo! door; Yahoo! Shopping or a Yahoo! Auctions store deserves the first look."
  },
  {
    "q": "What are Yahoo! Fleamarket fees and selling costs?",
    "a": "Budget for a commission when an item sells, the delivery cost attached to the chosen shipping option, packaging and any optional visibility you buy. Rates and coupon mechanics move, so we check the current help pages and calculate yen left over item by item instead of quoting a percentage that may already be stale."
  },
  {
    "q": "Does a used-goods business need 古物商許可?",
    "a": "Possibly. Repeatedly buying secondhand stock to resell in Japan can trigger the secondhand dealer licence, and the permitted categories and premises matter. Take Japanese professional advice before sourcing; an app account does not waive the Secondhand Articles Dealer Act."
  },
  {
    "q": "Yahoo!フリマ, Mercari or Rakuma?",
    "a": "Mercari is the giant many buyers open first; Rakuma leans on Rakuten points; Yahoo!フリマ catches people holding PayPay balance and coupons inside the LY ecosystem. The sensible test is category by category, with one physical unit locked so the same jacket cannot sell in two apps overnight."
  },
  {
    "q": "How does anonymous delivery change packing?",
    "a": "Supported labels keep home addresses out of the exchange, but size and weight still decide whether the parcel is accepted. We measure before listing, keep suitable boxes by category and never promise a compact service for boots that plainly will not fit."
  },
  {
    "q": "Can prices be negotiated?",
    "a": "Buyers may ask, and coupons already alter what they feel they paid. We agree a floor in yen for each grade beforehand, reply politely in Japanese and avoid public haggling that trains everyone to wait for a cut."
  },
  {
    "q": "What should never be listed here?",
    "a": "Counterfeits, unsafe goods, items you do not hold, and anything the platform or Japanese law restricts. Luxury pieces need provenance you can defend; electronics need working-order checks; a vague 'junk' label is not a cure for missing disclosure."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-rotate",
    "value": "¥ fixed price",
    "label": "No bidding clock"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "PayPay wallet",
    "label": "Coupons and points"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Domestic only",
    "label": "Japanese service"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "匿名配送",
    "label": "Address-hidden labels"
  }
];

const heroChecks = [
  "Eligibility before inventory: residence, identity, yen settlement and any 古物商許可 question settled before a single sneaker is photographed",
  "Listings written the way Japanese buyers search — ブランド名, model code, centimetres, and the stain mentioned before they find it",
  "Coupon weeks treated as pricing events, with a yen floor that survives commission, postage and the occasional return"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-passport",
    "title": "Account built from overseas",
    "body": "Registration, phone, bank and dispatch all point somewhere else, so the first verification or payout problem stops trading."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Treating C2C as a mall shop",
    "body": "Hundreds of identical new units, invoice promises and storefront language in an app designed for person-to-person selling."
  },
  {
    "icon": "fa-solid fa-file-shield",
    "title": "Secondhand licence discovered late",
    "body": "Stock bought for resale before anyone asked whether the business, premises and categories need 古物商許可."
  },
  {
    "icon": "fa-solid fa-gavel",
    "title": "Rarities given a guessed price",
    "body": "A scarce watch or first pressing fixed too cheaply here when competitive bidding on ヤフオク! would test demand."
  },
  {
    "icon": "fa-solid fa-ticket",
    "title": "Coupon calendar ignored",
    "body": "Prices cut on a quiet Tuesday, then nothing left to offer when PayPay users arrive with a platform coupon."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Katakana missing from titles",
    "body": "Only roman letters for brands Japanese shoppers type in Japanese, plus no model number or size in centimetres."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition described as 'good'",
    "body": "No word on pilling, odour, battery health, missing cables or the scratch visible in photo four."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Japanese sizes left ambiguous",
    "body": "M, L and shoe sizes with no 実寸, inviting questions the listing could have answered in one line."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Maker's catalogue image",
    "body": "Buyers cannot see the actual lining, soles, serial plate or accessories they are paying for."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Parcel measured after the sale",
    "body": "The chosen anonymous-delivery band is too small and the margin disappears at the convenience-store counter."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Same unit in three apps",
    "body": "Mercari, Rakuma and Yahoo!フリマ all showing one bag because nobody owns the inventory lock."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Replies in translated English",
    "body": "Slow, stiff answers on delivery or flaws while a comparable item is one tap away."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Yahoo!フリマ Account Readiness",
    "body": "We test whether you belong in a domestic C2C app at all, then organise seller details, dispatch, templates and a listing cadence.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Grading and Listing Desk",
    "body": "Condition grades, measurements, accessory counts and flaw notes recorded once and reused consistently."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Japanese Search Titles",
    "body": "Brand spellings in katakana and romaji, model codes, colours, sizes and words such as 美品 used only when earned.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Coupon-Window Pricing",
    "body": "Sold prices checked against Mercari and Rakuma, then floors set for coupon and PayPay-point behaviour.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Ōsōji and Wardrobe Seasons",
    "body": "Year-end clear-outs, spring 衣替え, Golden Week hobbies and summer festival pieces prepared before demand spikes."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Evidence Photography",
    "body": "Tags, soles, linings, ports, serial labels and defects shot in daylight, not hidden behind filters.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Buyer Questions in Japanese",
    "body": "Polite, specific answers on odour, pet hair, dispatch day and what is included in the box.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Recovery Reporting",
    "body": "Yen recovered after commission and postage, ageing units, and which categories belong in auctions instead.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sold-price homework",
    "items": [
      "Completed Yahoo!フリマ and Mercari sales by grade, not hopeful asking prices",
      "Katakana, kanji and romaji variants for each brand and model",
      "Prohibited-item and authenticity checks before sourcing"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "What the listing must say",
    "items": [
      "Brand, model, colour, size and condition in the title without keyword stuffing",
      "実寸 in centimetres, weight where postage depends on it",
      "Flaws, repairs, odour, missing parts and box or papers",
      "Dispatch timing and delivery method in plain Japanese"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "One unit, one record",
    "items": [
      "A shelf code for every physical item and its photographs",
      "Grades defined in writing so 美品 means the same thing in March and November",
      "Category and attributes matched to app filters",
      "Seasonal pieces held back rather than buried all year"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After publication",
    "items": [
      "Views without questions treated as a price or photo problem",
      "Repeated questions folded back into the template",
      "Ageing stock repriced once, deliberately, not shaved daily",
      "Sold units removed everywhere the same hour"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Morning check of questions, offers and items awaiting dispatch",
    "New stock graded and photographed in batches by category",
    "Shelf codes reconciled against live listings"
  ],
  [
    "Japanese replies that answer the flaw asked about, not a script",
    "Labels printed and parcels dropped within the promised window",
    "Cancellations and returns logged by cause"
  ],
  [
    "Coupon and campaign dates checked before repricing",
    "Weekly yen-recovered report after fees and postage",
    "Units moved to ヤフオク! when bidding suits them better"
  ]
];

const organicLists: string[][] = [
  [
    "Titles carrying ブランド名, 型番 and size in the order buyers scan",
    "Colour words Japanese shoppers use, not the maker's poetry",
    "Correct category so filters do not bury the item"
  ],
  [
    "First photograph showing the whole object on a clean background",
    "Condition grade consistent enough that followers trust it",
    "Profile explaining dispatch days and packing habits"
  ],
  [
    "Price compared with delivered cost, postage included",
    "Spring coats and yukata listed before their season, not during",
    "Mercari and Rakuma sell-through watched for category shifts"
  ]
];

const paidLists: string[][] = [
  [
    "Coupon weeks planned around stock already graded",
    "Optional visibility only where the category has proven demand",
    "Sets and bundles where rules and postage make sense"
  ],
  [
    "PayPay-point shoppers given a reason to buy now, not a permanent discount",
    "Fresh photographs before any paid push",
    "Everyday stock separated from collectables that need auctions"
  ],
  [
    "Floor prices that include commission, box and label",
    "Spend stopped when questions show the listing, not reach, is weak",
    "Success counted in yen kept, not gross sales screenshots"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and comments read for packing or odour complaints",
    "Restricted or removed listings investigated before relisting",
    "Dispatch promises checked against actual drop-off times"
  ],
  [
    "Returns separated into sizing, condition and changed minds",
    "Stock age by grade and shelf",
    "Sold prices drifting on Mercari or Rakuma"
  ],
  [
    "Licence categories and platform rule changes reviewed",
    "Holiday courier congestion built into dispatch notes",
    "Exceptions sent as a short list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Sneaker soles and size tags"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a closed laptop, a phone and a smartwatch on a desk",
    "title": "Battery and port close-ups"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Bag corners and hardware"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handcrafted product shown in a warm lifestyle setting",
    "title": "Figures, cards and media"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Coloured textile samples laid side by side for close condition checks",
    "title": "Pilling, stains and lining"
  },
  {
    "img": "/images/sft-acquisition-2.webp",
    "alt": "A pair of running shoes on a plain background",
    "title": "Outdoor gear laid flat"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Box, padding and label"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands opening a cardboard delivery box lined with tissue paper",
    "title": "What anonymous delivery covers"
  }
];

const creativeLists: string[][] = [
  [
    "The unit in hand, never the manufacturer's render",
    "Defects circled by proximity, not airbrushed away",
    "Tape measure beside garments and bags",
    "Accessories laid out and counted"
  ],
  [
    "Daylight colour for navy, black and brown",
    "Seasonal context without props that imply inclusion",
    "Japanese annotation only where a detail is easy to miss",
    "Power-on evidence for electronics where practical"
  ]
];

const journeyLabels = [
  "Search in Japanese",
  "Coupon in wallet",
  "Flaws inspected",
  "匿名配送 label"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price",
    "items": [
      "Set against sold units of the same grade",
      "Postage included in the comparison",
      "One planned reduction beats daily tinkering"
    ]
  },
  {
    "title": "Evidence",
    "items": [
      "Whole item first, defects soon after",
      "Centimetres instead of 'about M'",
      "Box, papers and cables stated explicitly"
    ]
  },
  {
    "title": "Seller trust",
    "items": [
      "Dispatch day kept even in coupon weeks",
      "Questions answered in natural Japanese",
      "Packing that survives a courier sort"
    ]
  },
  {
    "title": "Followers",
    "items": [
      "New vintage drops on a predictable day",
      "Categories kept coherent enough to follow",
      "Seasonal pieces announced before they are needed"
    ]
  }
];

const campaignTimeline = [
  "Sort and grade",
  "Measure",
  "Photograph",
  "Coupon window",
  "Ōsōji rush",
  "Leftovers reviewed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japan's resale calendar",
    "items": [
      "New Year clear-outs, spring 衣替え, Golden Week, rainy-season hobbies and year-end ōsōji",
      "School and moving season for furniture and appliances that can ship",
      "Courier cut-offs noted before holidays"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon arithmetic",
    "items": [
      "Floor price fixed before the campaign starts",
      "Bundles built from slow accessories, not best stock",
      "Sold prices checked while coupons are live"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Getting seen",
    "items": [
      "Titles refreshed with seasonal words buyers use",
      "Best photographs moved to the front",
      "Fresh units released into existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "When it ends",
    "items": [
      "Yen kept after commission, labels and returns",
      "Which grades moved and which merely attracted views",
      "Unsold rarities considered for ヤフオク!"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility check",
    "body": "Residence, identity, settlement, licence exposure and whether C2C limits fit the stock. If they do not, we say which Yahoo! channel does."
  },
  {
    "num": "02",
    "title": "Stock triage",
    "body": "Every unit assigned to fixed price, auction, Mercari or nowhere, with a yen floor and a shelf code."
  },
  {
    "num": "03",
    "title": "Listing system",
    "body": "Grades, measurement templates, Japanese title patterns and packing bands agreed before volume starts."
  },
  {
    "num": "04",
    "title": "First batches",
    "body": "Photograph, publish and answer questions, watching where buyers hesitate."
  },
  {
    "num": "05",
    "title": "Coupon trading",
    "body": "Seasons and PayPay campaigns worked with prepared stock rather than panic discounts."
  },
  {
    "num": "06",
    "title": "Prune and extend",
    "body": "Drop categories that return too often; add auctions or Rakuma only when the lock is reliable."
  }
];

const fitRows = [
  {
    "goal": "Start lawfully in Japan",
    "fit": "Seller eligibility, yen settlement, dispatch and 古物商許可 advice before sourcing."
  },
  {
    "goal": "Stop size questions",
    "fit": "実寸 templates for clothing, shoes and bags."
  },
  {
    "goal": "Be found in Japanese",
    "fit": "Katakana brand names, 型番 and filter attributes."
  },
  {
    "goal": "Use coupons without losing money",
    "fit": "Floors that absorb commission and postage."
  },
  {
    "goal": "Prepare for ōsōji",
    "fit": "Grading and boxes ready before year-end clear-outs."
  },
  {
    "goal": "Keep ratings clean",
    "fit": "Honest flaws, fast replies, parcels dropped when promised."
  },
  {
    "goal": "Move stale units",
    "fit": "Rephotograph, bundle or send scarce pieces to bidding."
  },
  {
    "goal": "Add Mercari safely",
    "fit": "One shelf code and an inventory lock across apps."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rotate",
    "title": "We know it is not a shop",
    "body": "C2C limits shape the plan instead of being discovered through a warning."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Japanese, not translated",
    "body": "Titles and replies written for domestic buyers and their search habits."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grades with definitions",
    "body": "美品 and 難あり are standards here, not adjectives."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Postage measured first",
    "body": "Anonymous-delivery bands chosen from the packed parcel."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Coupon literacy",
    "body": "PayPay behaviour is part of pricing, not an afterthought."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Channel triage",
    "body": "Fixed price, ヤフオク! and Mercari each get the stock they suit."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Yen-kept reporting",
    "body": "Commission, labels, boxes and returns all in the number."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Licence awareness",
    "body": "Secondhand dealing questions raised before stock is bought."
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
    "name": "Illustrative: Shimokitazawa vintage rail",
    "sub": "Yahoo!フリマ — used clothing",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Measurement templates for vintage pieces",
    "challenge": "Good jackets titled in English with no 実寸 and stains mentioned only in messages.",
    "services": "Japanese titles, grading and photography.",
    "strategy": "Katakana brand names, centimetres and flaw close-ups on every garment.",
    "result": "Illustrative aim: buyers find the piece and know whether it fits.",
    "metrics": [
      {
        "value": "Found",
        "label": "In Japanese search"
      },
      {
        "value": "Clear",
        "label": "Size and flaws"
      },
      {
        "value": "Fewer",
        "label": "Avoidable questions"
      }
    ]
  },
  {
    "name": "Illustrative: Nakano hobby shelf",
    "sub": "Yahoo!フリマ — figures and media",
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "gallery": "Fixed price versus auction triage",
    "challenge": "Common figures and scarce items all guessed at one fixed price.",
    "services": "Channel triage and sold-price checks.",
    "strategy": "Everyday stock priced for coupon weeks; rarities routed to ヤフオク!.",
    "result": "Illustrative aim: each unit sold where its price is discovered best.",
    "metrics": [
      {
        "value": "Split",
        "label": "By scarcity"
      },
      {
        "value": "Locked",
        "label": "One shelf code"
      },
      {
        "value": "Priced",
        "label": "From sold units"
      }
    ]
  },
  {
    "name": "Illustrative: Kichijōji family resale",
    "sub": "Yahoo!フリマ — home and children",
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "gallery": "Spring and ōsōji listing calendar",
    "challenge": "Seasonal goods published late and parcel sizes guessed after sale.",
    "services": "Season planning and packing bands.",
    "strategy": "衣替え and year-end batches measured, boxed and ready early.",
    "result": "Illustrative aim: in-season listings without postage surprises.",
    "metrics": [
      {
        "value": "Ready",
        "label": "Before season"
      },
      {
        "value": "Measured",
        "label": "Packed size"
      },
      {
        "value": "Calmer",
        "label": "Dispatch weeks"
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
    <div className="yfm-card-head">
      <span className="yfm-tile yfm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="yfm-list-card">
      <div className="yfm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function YahooFleamarketJapanSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero yfm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Yahoo!フリマ, run properly</Pill>
              <h1>Yahoo! Fleamarket Japan Seller Management for Domestic C2C Sellers</h1>
              <p className="lead">Yahoo!フリマ — the app formerly called PayPay Fleamarket — is where people in Japan sell a jacket, a camera or a figure at a fixed yen price, often to a buyer spending PayPay balance or a coupon. It is not a mall shop and it is not ヤフオク! bidding. We help eligible Japan-based sellers grade honestly, write in Japanese, pack for anonymous delivery and know when Mercari or an auction would serve a unit better.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row yfm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Check my Yahoo!フリマ eligibility
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="yfm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Colourful clothing rails inside a bright fashion store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="yfm-hero-stats">
                {heroStats.map((s) => (
                  <div className="yfm-hero-stat" key={s.label}>
                    <span className="yfm-hero-stat-icon">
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
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where Yahoo!フリマ accounts usually go wrong</h2>
            <p className="lead">Rarely traffic first. It is an overseas account, a missing secondhand licence, a stain left out of the description, or a parcel that does not fit the label chosen.</p>
          </div>
          <div className="yfm-prob-grid">
            {problems.map((pr) => (
              <article className="yfm-prob-card" key={pr.title}>
                <span className="yfm-tile yfm-tile-orange yfm-tile-lg">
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
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we do inside the app</h2>
            <p className="lead">From eligibility and grading to coupon-week pricing — eight jobs, in the order a domestic C2C seller actually needs them.</p>
          </div>
          <div className="yfm-services-grid">
            {services.map((sv) => (
              <article className="yfm-service-card" key={sv.num}>
                <p className="yfm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="yfm-closing">Comparing Japanese channels before you commit stock? Start with <Link href="/platforms/">all platforms we support</Link> and we will map fixed price, auctions and mall shops against what you hold.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>The daily rhythm of questions, labels and shelf codes</h2>
            <p className="lead">One-off stock punishes improvisation. Questions, dispatch promises and the inventory lock are checked every day, not when a buyer complains.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="yfm-closing">It is our <Link href="/ecommerce-management/">eCommerce management</Link> discipline shrunk to fit single units, Japanese messages and convenience-store drop-offs.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings that disclose the stain before the buyer asks</h2>
            <p className="lead">How to sell on Yahoo! Fleamarket comes down to this page of work: a searchable Japanese title, centimetres, a defensible grade and photographs of the unit in your hand.</p>
          </div>
          <div className="yfm-ops-grid">
            {catalogCards.map((c) => (
              <article className="yfm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yfm-closing">Most avoidable returns were visible in the seller's own photographs. Naming the flaw costs a little price and saves the rating.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found by katakana, 型番 and filters</h2>
            <p className="lead">Buyers search a brand in Japanese, narrow by size and condition, then compare delivered price. We build for that thumb movement, not for Google.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="yfm-closing">Web search is a different craft; ours is described on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coupon weeks and PayPay points, without giving the margin away</h2>
            <p className="lead">Yahoo! Fleamarket fees are only half the arithmetic. Coupons change the buyer's price, so floors, bundles and timing decide whether a busy week was a profitable one.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="yfm-closing">Broader media buying lives on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint and timing do most of the work.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photographs of soles, linings and serial plates</h2>
            <p className="lead">A used item has no catalogue to hide behind. These are the eight kinds of evidence Japanese buyers zoom into.</p>
          </div>
          <div className="yfm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="yfm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="yfm-bullets-card">
            <div className="yfm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="yfm-closing">Our studio process is on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, adapted here to single units and honest defects.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section yfm-page yfm-navy">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Turning a view into a kept parcel</h2>
            <p className="lead">Checkout belongs to LY Corporation. Yours is everything before it: grade, price, dispatch day and an answer in Japanese while the buyer still cares.</p>
          </div>
          <div className="yfm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="yfm-journey-item">
                <h4 className="yfm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yfm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yfm-conv-grid">
            {conversionCards.map((c) => (
              <article className="yfm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list yfm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="yfm-closing yfm-closing-navy">Permanent discounts teach followers to wait for the next coupon. A trusted grade and a fair fixed price are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Ratings, labels and rule changes</h2>
            <p className="lead">The quiet monitoring that keeps a C2C account in good standing and a shelf of unique stock accurate.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>衣替え, Golden Week and ōsōji</h2>
            <p className="lead">Japan clears wardrobes in spring, hobbies over holidays and homes at year-end. Stock graded in advance catches those weeks; stock photographed during them misses.</p>
          </div>
          <div className="yfm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="yfm-timeline-item">
                <h4 className="yfm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right yfm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="yfm-ops-grid">
            {campaignCards.map((c) => (
              <article className="yfm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="yfm-closing">Coupon campaigns reward preparation. The box, label band and floor price should exist before the banner appears.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From eligibility check to coupon trading</h2>
            <p className="lead">Six stages, with residence, licence and channel fit deliberately before photography.</p>
          </div>
          <div className="yfm-steps-grid">
            {steps.map((st) => (
              <article className="yfm-step-card" key={st.num}>
                <p className="yfm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="yfm-closing">Promoting a vague listing only shows more people the missing measurements.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pick the problem you actually have</h2>
            <p className="lead">Eligibility, sizing, coupons or stale stock — most sellers need two rows, not eight.</p>
          </div>
          <div className="yfm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`yfm-compare-row${i % 2 === 1 ? " yfm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why sellers hand us the shelf codes</h2>
            <p className="lead">Because we will tell you when C2C is the wrong channel, and grade the stock as if the buyer were standing here.</p>
          </div>
          <div className="yfm-why-grid">
            {whyUs.map((w) => (
              <article className="yfm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Yahoo!フリマ engagements</h2>
            <p className="lead">Three labelled patterns — vintage, hobbies and family resale — with no invented percentages attached.</p>
          </div>
          <div className="yfm-case-grid">
            {cases.map((c) => (
              <article className="yfm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="yfm-case-sub">{c.sub}</p>
                <Image className="yfm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="yfm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="yfm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="yfm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="yfm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="yfm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="yfm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="yfm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row yfm-case-btns">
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
      <section className="section yfm-page">
        <div className="container">
          <div className="yfm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Yahoo! Fleamarket fees, eligibility and other questions</h2>
            <p className="lead">How to sell on Yahoo! Fleamarket, who may, and what it costs. Wider answers sit on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section yfm-page final-cta-blue yfm-cta">
        <div className="container">
          <h2>Is your stock right for Yahoo!フリマ, or for bidding?</h2>
          <p className="lead">Send us the categories, where the seller lives and how stock is sourced. We will check eligibility, licence exposure, grades, Japanese titles and postage bands, then say plainly which units belong here, on ヤフオク! or nowhere yet.</p>
          <div className="btn-row yfm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Check my Yahoo!フリマ eligibility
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Qoo10 Japan Seller Management Agency | K-Beauty, Fashion & Cross-Border Growth",
  description: "Qoo10 Japan seller management: Japanese listings, Mega Wari campaigns, coupons, K-beauty and fashion merchandising, cross-border shipping, compliance and honest payout-entity checks.",
  alternates: { canonical: "https://dazzlecommerce.com/qoo10-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/qoo10-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Qoo10 Japan Seller Management Agency | K-Beauty, Fashion & Cross-Border Growth",
    description: "Qoo10 Japan seller management: Japanese listings, Mega Wari campaigns, coupons, K-beauty and fashion merchandising, cross-border shipping, compliance and honest payout-entity checks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qoo10 Japan Seller Management Agency | K-Beauty, Fashion & Cross-Border Growth",
    description: "Qoo10 Japan seller management: Japanese listings, Mega Wari campaigns, coupons, K-beauty and fashion merchandising, cross-border shipping, compliance and honest payout-entity checks.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Qoo10 Japan safe after the Qoo10 payout crisis?",
    "a": "Plainly: the 2024 payout failures centred on Qoo10-linked TMON and WeMakePrice in Korea, with delayed-payout reports around other Qoo10 group operations such as Singapore. Qoo10 Japan is a different business, owned by eBay through eBay Japan since 2018, and said its Japanese operation was unaffected. That distinction matters, but it is not a guarantee — we verify the contracting entity, settlement cycle and payout route in your seller agreement, keep exposure sensible, and never advise shipping large volumes on trust alone."
  },
  {
    "q": "Can overseas sellers sell on Qoo10 Japan?",
    "a": "Yes — cross-border selling, especially from Korea, is a defining part of Qoo10 Japan, and many bestsellers ship from abroad. You still need Japanese listings, Japanese customer care, clear delivery times and products that can legally be imported and sold to Japanese consumers."
  },
  {
    "q": "What sells well on Qoo10 Japan?",
    "a": "Korean skincare and cosmetics lead, alongside fashion, food, daily goods, electronics accessories and character or lifestyle products. It is a discovery and deal-led marketplace for younger Japanese shoppers, not a like-for-like substitute for Rakuten or Amazon Japan."
  },
  {
    "q": "What is Mega Wari and why does it matter?",
    "a": "Mega Wari is Qoo10 Japan's flagship coupon sale, run several times a year, when shoppers stack platform and shop coupons and buy in volume. Ranges, coupon funding, stock and shipping capacity need planning well before each event; joining late with thin stock wastes the traffic."
  },
  {
    "q": "How do Qoo10 Japan fees work?",
    "a": "Plan around category-dependent commission, the coupon and promotion costs you agree to fund, payment and settlement charges where they apply, and your own shipping and returns. Rates and campaign terms change, so we model net margin per product on your actual seller terms rather than a published headline rate."
  },
  {
    "q": "What compliance issues catch beauty and food sellers?",
    "a": "Cosmetics claims and ingredients under Japan's pharmaceuticals and medical devices rules, food labelling and import restrictions, consumption tax on imports, and Japanese-language safety information. A product legal in Seoul or London is not automatically legal to market in Japan."
  },
  {
    "q": "Who owns the Qoo10 account and catalogue?",
    "a": "You do. The shop, catalogue, reviews and trading history sit with your business; we operate with the access you grant and hand over documentation if we part ways."
  },
  {
    "q": "Can you run Qoo10 alongside Rakuten and Amazon Japan?",
    "a": "Yes, and usually should: Qoo10 for K-beauty discovery and coupon events, Rakuten and Amazon Japan for broader habitual demand, with pricing kept consistent enough not to train shoppers to wait for coupons."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Qoo10.jp",
    "label": "Japan marketplace"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Mega Wari",
    "label": "Coupon-led peaks"
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "value": "K-Beauty",
    "label": "Core strength"
  },
  {
    "icon": "fa-solid fa-plane",
    "value": "Cross-Border",
    "label": "Overseas sellers"
  }
];

const heroChecks = [
  "Entity check first: Qoo10 Japan is the eBay Japan business, distinct from the Qoo10-linked Korean and Singapore operations hit by 2024 seller-payout crises — we confirm who you contract with and how you are paid before you list anything",
  "Japanese-first listings built for coupon, review and Mega Wari behaviour, not translated Korean or English detail pages",
  "Margin modelled after category commission, coupon funding, international shipping, consumption tax and returns, so a Mega Wari spike is worth having"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Wrong Qoo10 entity assumed",
    "body": "Contracting without checking whether the agreement is with eBay Japan's Qoo10 Japan or another Qoo10-linked operation, and how settlement actually works."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Payout exposure unmanaged",
    "body": "Shipping a full Mega Wari volume before the first settlements have landed and been reconciled."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated, not Japanese",
    "body": "Korean or English detail pages machine-translated, with claims, units and sizing Japanese shoppers do not trust."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Coupon maths ignored",
    "body": "Stacked Mega Wari and shop coupons turning a record sales day into a loss."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery times understated",
    "body": "Cross-border dispatch promises the warehouse cannot keep during sale peaks, and reviews that say so."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Cosmetics claims risk",
    "body": "Whitening, acne or anti-ageing claims copied from home-market packaging that Japanese rules do not allow."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Mega Wari improvised",
    "body": "No hero sets, stock depth or coupon plan until the event is already live."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Reviews left unworked",
    "body": "Japanese reviews and photo reviews — a core trust signal here — never encouraged or answered."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Japanese care",
    "body": "Inquiries answered late or in English, damaging shop ratings and repeat purchase."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sets and bundles missing",
    "body": "Single items sold where shoppers expect routines, lucky boxes and multi-buy sets."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No repeat-purchase plan",
    "body": "Sale buyers never brought back between Mega Wari events."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Import and tax surprises",
    "body": "Consumption tax, customs delays and restricted ingredients discovered after stock ships."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Qoo10 Japan Account Management",
    "body": "Entity and settlement checks, shop setup, range planning and the weekly trading rhythm in Japanese.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Japanese titles, options, ingredients, sizing and delivery information completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Qoo10 SEO & Discovery",
    "body": "Keyword research for how Japanese shoppers search beauty, fashion and daily goods on Qoo10.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Mega Wari coupons, shop coupons and sponsored visibility modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Peak Management",
    "body": "Mega Wari, seasonal sales and new-launch windows planned with stock and shipping ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Routine, texture, shade and set imagery made for mobile Japanese shoppers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Sets, coupon clarity, review volume and delivery honesty that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by event and product, plus a route across Rakuten and Amazon Japan.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Japanese keyword research by concern, ingredient and product type",
      "Competitor set, coupon and price analysis in your category",
      "Import, claims and labelling requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Japanese titles with brand, product, volume and key benefit clear",
      "Full ingredients, usage, shade, size and expiry information",
      "Overseas shipping times, taxes and returns explained up front",
      "Claims written inside Japanese cosmetics and advertising rules"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Options grouped as shoppers buy — shade, set, routine, multi-buy",
      "Category placement matched to Qoo10 Japan's architecture",
      "Hero sets beside single items for coupon thresholds",
      "Seasonal and Mega Wari range architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product, set and event",
      "Review and inquiry analysis feeding listing fixes",
      "Coupon-depth testing against net margin",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — entity file, shop and brand presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and coupon monitoring against Japanese competitors"
  ],
  [
    "Japanese customer service coordination",
    "Dispatch, tracking and delivery-time monitoring",
    "Returns and refund handling with cause tracking"
  ],
  [
    "Mega Wari and coupon maintenance",
    "Settlement reconciliation every cycle, not at year end",
    "Reporting on sell-through, reviews and net margin"
  ]
];

const organicLists: string[][] = [
  [
    "Japanese keyword research by concern and ingredient",
    "Titles with product, volume and benefit terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and option structure done properly",
    "Photo reviews and ratings as visibility inputs",
    "Set and bundle listings for basket searches"
  ],
  [
    "Price position after coupons, not before them",
    "Content refreshed ahead of Mega Wari",
    "Competitor tracking across Japanese beauty marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Mega Wari coupon construction by margin and stock",
    "Shop coupons and multi-buy offers with thresholds",
    "Sponsored visibility where eligible, tested by category"
  ],
  [
    "Campaign timing built around Qoo10 Japan's sale calendar",
    "Japanese creative and copy for every event",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission and shipping",
    "Budget split across Qoo10, Rakuten and Amazon Japan",
    "Promotions measured on net margin and repeat buyers"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, photo reviews and inquiry monitoring",
    "Listing status — flagged claims or restricted products",
    "Dispatch and cross-border delivery tracking"
  ],
  [
    "Settlement and payout reconciliation each cycle",
    "Returns tracking with cause analysis",
    "Stock monitoring ahead of sale events"
  ],
  [
    "Claims, labelling and import-data maintenance",
    "Sale-calendar and coupon-deadline awareness",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Skincare routine imagery"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "title": "Makeup & shade presentation"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "title": "Set & bundle creative"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "Customer showing her skin after a skincare routine",
    "title": "Review-led trust imagery"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion range imagery"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Styling & flat-lay creative"
  },
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "A gourmet subscription box packed with pastries, fruit and chocolate",
    "title": "Food & gift sets"
  },
  {
    "img": "/images/hlt-hero.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Wellness range imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Routine and order-of-use graphics in Japanese",
    "Texture, shade and swatch imagery",
    "What's-in-the-set and volume visuals",
    "Ingredient highlights inside Japanese claims rules"
  ],
  [
    "Mega Wari coupon and set creative",
    "Photo-review style lifestyle imagery",
    "Size guidance for Japanese fashion shoppers",
    "Short application clips for beauty lines"
  ]
];

const journeyLabels = [
  "Coupon discovery",
  "Review check",
  "Set building",
  "Repeat routine"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price after stacked coupons, shipping included",
      "Hero sets beside single items",
      "Coupon thresholds planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Mobile imagery that survives grid comparison",
      "Volume, shade and expiry clarity",
      "Stock honesty during Mega Wari"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Japanese photo reviews and responsive care",
      "Overseas delivery times stated plainly",
      "Authenticity and sourcing made visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Routine replenishment between events",
      "New-launch drops for existing buyers",
      "Shop followers worked as an audience"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance",
  "Catalogue ready",
  "Mega Wari",
  "Shipping peak",
  "Repeat cycle"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Qoo10 Japan Calendar",
    "items": [
      "Mega Wari cycles, seasonal sales and launches planned ahead",
      "Ranges built around beauty routines and gifting",
      "Stock and cross-border capacity planned against demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon Mechanics",
    "items": [
      "Coupon stacking modelled to net margin",
      "Set pricing by threshold, not blanket cuts",
      "Price monitoring across Japanese channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of sales",
      "New products launched into event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Net margin after coupons, shipping and returns",
      "Repeat rate from event buyers",
      "Learnings fed into the next Mega Wari"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entity and settlement terms, catalogue, claims, pricing, shipping and reviews. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword and competitor research, plus a margin model with coupons, tax and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Mega Wari cycles, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix Japanese listings, sets and delivery information before pushing coupons."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Mega Wari and launch events timed and funded deliberately."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Settlements, reviews and delivery monitored weekly, then Rakuten or Amazon Japan when the range is ready."
  }
];

const fitRows = [
  {
    "goal": "Launch in Japan safely",
    "fit": "Entity, settlement, import and claims checks before the first listing."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Japanese catalogue rebuild — titles, sets, imagery and delivery clarity."
  },
  {
    "goal": "Win Mega Wari",
    "fit": "Hero sets, coupon maths, stock and shipping planned a cycle ahead."
  },
  {
    "goal": "Grow K-beauty sales",
    "fit": "Routine merchandising, photo reviews and ingredient-led search."
  },
  {
    "goal": "Protect shop ratings",
    "fit": "Japanese care, honest delivery times and dispatch discipline."
  },
  {
    "goal": "Reduce coupon dependence",
    "fit": "Full-price visibility and repeat routines between events."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Set building, lucky boxes and threshold offers for aged lines."
  },
  {
    "goal": "Expand across Japan",
    "fit": "Qoo10, Rakuten and Amazon Japan on one catalogue and pricing plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-mobile-screen",
    "title": "Japan-First, Not Translated",
    "body": "Listings, claims and care written for Japanese shoppers from the start."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Qoo10 Name",
    "body": "We separate eBay Japan's Qoo10 from the 2024 payout-crisis operations — and still reconcile every settlement."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Coupon Discipline",
    "body": "Mega Wari modelled to net margin before a single coupon is funded."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Delivery honesty and Japanese care monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sale-Calendar Discipline",
    "body": "Mega Wari planned a cycle ahead, never improvised."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Event sell-through, reviews and repeat rate drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after coupons, shipping, tax and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Qoo10 alongside Rakuten and Amazon Japan, pricing kept in harmony."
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
    "name": "Seoul Glow Lab",
    "sub": "Qoo10 Japan — K-beauty skincare",
    "img": "/images/bty-insight-seo.webp",
    "alt": "Glass side tables with beauty bottles in a bright room",
    "gallery": "Seoul Glow routine rebuild",
    "challenge": "Strong Korean range, machine-translated listings, risky claims and no sets for Mega Wari thresholds.",
    "services": "Japanese catalogue, claims review and event planning.",
    "strategy": "Rewrite in Japanese, build routines and hero sets, model coupon stacking before the next Mega Wari.",
    "result": "Higher conversion and event sell-through, with margin protected after coupons.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Protected",
        "label": "Event margin"
      },
      {
        "value": "More",
        "label": "Photo reviews"
      }
    ]
  },
  {
    "name": "Haru Fashion",
    "sub": "Qoo10 Japan — women's fashion",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "gallery": "Haru seasonal edit",
    "challenge": "Sizing confusion, slow overseas delivery complaints and sales only on coupon days.",
    "services": "Range operations, care and campaigns.",
    "strategy": "Japanese size guidance, honest dispatch times and between-event new drops for followers.",
    "result": "Fewer returns and steadier full-price sales.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      },
      {
        "value": "Higher",
        "label": "Shop rating"
      }
    ]
  },
  {
    "name": "Mori Pantry",
    "sub": "Qoo10 Japan — food & daily goods",
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Mori gift-set creative",
    "challenge": "Single items in a set-led category, with import labelling gaps holding listings back.",
    "services": "Compliance, merchandising and promotions.",
    "strategy": "Labelling fixes, gift and multi-buy sets, and seasonal event planning.",
    "result": "Larger baskets and repeat pantry buyers.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Cleaner",
        "label": "Compliance"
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
    <div className="qoo-card-head">
      <span className="qoo-tile qoo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="qoo-list-card">
      <div className="qoo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Qoo10SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero qoo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Qoo10 Japan Seller Management</Pill>
              <h1>Qoo10 Japan Seller Management for Beauty, Fashion &amp; Lifestyle Brands</h1>
              <p className="lead">Qoo10 Japan is where younger Japanese shoppers discover Korean beauty, fashion, food and lifestyle products — and where Mega Wari coupon events can do a month of sales in days. It also carries a name that needs explaining: the Japanese business belongs to eBay Japan, separate from the Qoo10-linked Korean and Singapore operations whose 2024 payout crises damaged seller trust. We start with that entity and settlement check, then build Japanese-first shops that earn reviews, repeat routines and profitable coupon events.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row qoo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Qoo10 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="qoo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-hero.webp"
                  alt="Shelves stocked with skincare and cosmetics products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="qoo-hero-stats">
                {heroStats.map((s) => (
                  <div className="qoo-hero-stat" key={s.label}>
                    <span className="qoo-hero-stat-icon">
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
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Qoo10 Japan seller challenges we solve</h2>
            <p className="lead">Qoo10 Japan rewards Japanese content, honest cross-border delivery and coupon maths done in advance. Most stalled shops have a translation, claims or event-planning problem long before price is the issue.</p>
          </div>
          <div className="qoo-prob-grid">
            {problems.map((pr) => (
              <article className="qoo-prob-card" key={pr.title}>
                <span className="qoo-tile qoo-tile-orange qoo-tile-lg">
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
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Qoo10 Japan services</h2>
            <p className="lead">Eight services covering the whole Qoo10 Japan operation. Entity checks, Japanese catalogue quality and Mega Wari readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="qoo-services-grid">
            {services.map((sv) => (
              <article className="qoo-service-card" key={sv.num}>
                <p className="qoo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="qoo-closing">Selling elsewhere in Japan too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; shop management</h2>
            <p className="lead">The daily operational work. Settlement reconciliation and dispatch reliability during sale peaks are the two things that most often hold a shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="qoo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Qoo10 Japan.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded, because Japanese shoppers judge ingredients, sets, reviews and delivery times before they judge price.</p>
          </div>
          <div className="qoo-ops-grid">
            {catalogCards.map((c) => (
              <article className="qoo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="qoo-closing">On the last few beauty brands we took on, most listings never explained the routine or the overseas delivery time. Fixing both is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Qoo10 search &amp; organic visibility</h2>
            <p className="lead">Qoo10 discovery mixes search, rankings, coupon events and shop followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="qoo-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Qoo10 coupons, advertising &amp; paid growth</h2>
            <p className="lead">Paid growth here is mostly coupon economics: Mega Wari, shop coupons and set thresholds, plus sponsored visibility where eligible. Funding them without a margin model is how record sales lose money.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="qoo-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on a mobile, review-led marketplace. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="qoo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="qoo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="qoo-bullets-card">
            <div className="qoo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="qoo-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section qoo-page qoo-navy">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Qoo10, sets, reviews and delivery honesty do much of the selling.</p>
          </div>
          <div className="qoo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="qoo-journey-item">
                <h4 className="qoo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right qoo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="qoo-conv-grid">
            {conversionCards.map((c) => (
              <article className="qoo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list qoo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="qoo-closing qoo-closing-navy">A shop that only trades on Mega Wari trains shoppers to wait for coupons. Building repeat routines between events is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Settlements, ratings and cross-border delivery performance affect trust and cash flow directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Mega Wari, campaigns &amp; seasonal peaks</h2>
            <p className="lead">Mega Wari cycles concentrate a large share of the year. Planning sets, stock, coupons and shipping capacity around them decides whether events build a business or just a spike.</p>
          </div>
          <div className="qoo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="qoo-timeline-item">
                <h4 className="qoo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right qoo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="qoo-ops-grid">
            {campaignCards.map((c) => (
              <article className="qoo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="qoo-closing">Mega Wari is won on sets, stock and shipping preparation, not last-minute coupon depth.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Qoo10 Japan growth process</h2>
            <p className="lead">Six steps. Entity, compliance and Japanese catalogue quality sit at the front, because nothing else is safe until those are settled.</p>
          </div>
          <div className="qoo-steps-grid">
            {steps.map((st) => (
              <article className="qoo-step-card" key={st.num}>
                <p className="qoo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="qoo-closing">Promoting a translated catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Qoo10 Japan services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="qoo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`qoo-compare-row${i % 2 === 1 ? " qoo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Qoo10 Japan</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="qoo-why-grid">
            {whyUs.map((w) => (
              <article className="qoo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Qoo10 Japan results &amp; case studies</h2>
            <p className="lead">Three beauty, fashion and food brands in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="qoo-case-grid">
            {cases.map((c) => (
              <article className="qoo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="qoo-case-sub">{c.sub}</p>
                <Image className="qoo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="qoo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="qoo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="qoo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="qoo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="qoo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="qoo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="qoo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row qoo-case-btns">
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
      <section className="section qoo-page">
        <div className="container">
          <div className="qoo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Qoo10 Japan FAQs</h2>
            <p className="lead">Eight questions that come up in most Qoo10 Japan conversations, including the payout one. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section qoo-page final-cta-blue qoo-cta">
        <div className="container">
          <h2>Find out what your brand could do on Qoo10 Japan</h2>
          <p className="lead">Book a Qoo10 audit. We will review your contracting entity and settlement terms, Japanese catalogue, claims, coupon maths, shipping and reviews, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row qoo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Qoo10 audit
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

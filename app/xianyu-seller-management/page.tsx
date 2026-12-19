import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Xianyu Seller Management Agency | China Second-Hand Growth",
  description: "Xianyu seller management for China: Alibaba's second-hand marketplace, Chinese listing copy, Alipay and entity readiness, condition grading, pricing, safety and account health.",
  alternates: { canonical: "https://dazzlecommerce.com/xianyu-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/xianyu-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Xianyu Seller Management Agency | China Second-Hand Growth",
    description: "Xianyu seller management for China: Alibaba's second-hand marketplace, Chinese listing copy, Alipay and entity readiness, condition grading, pricing, safety and account health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Xianyu Seller Management Agency | China Second-Hand Growth",
    description: "Xianyu seller management for China: Alibaba's second-hand marketplace, Chinese listing copy, Alipay and entity readiness, condition grading, pricing, safety and account health.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign business sell on Xianyu?",
    "a": "Not straightforwardly. Xianyu is built for individuals in China selling idle goods, tied to Taobao accounts, real-name verification and Alipay settlement, with limits on commercial selling. A business generally needs a China entity or a legitimate local partner structure, Chinese-language operations and domestic fulfilment. We assess that footing first and will tell you plainly if Xianyu is not a viable channel for you."
  },
  {
    "q": "How do Xianyu fees work?",
    "a": "Costs are generally lighter than on new-goods marketplaces, but service, payment, shipping and any promotion charges vary by category, account type and current platform rules. We model net margin per item on the terms that actually apply to your account before pricing, rather than quoting generic rates."
  },
  {
    "q": "Local pickup or shipping — which should we offer?",
    "a": "Both, chosen per item. Bulky furniture suits local pickup and inspection; phones and fashion usually ship by domestic courier with payment held in Alipay escrow until the buyer confirms. High-value electronics often justify a third-party inspection route. We set the route per listing deliberately."
  },
  {
    "q": "Which language and location does Xianyu require?",
    "a": "Chinese, and effectively China. Buyers search, chat and negotiate in Chinese, expect domestic courier delivery, and judge sellers by credit history. Listings in English or shipped from abroad should expect weak discovery and trust. That is a structural fact of the platform, not a copy problem."
  },
  {
    "q": "How do we avoid scams and counterfeit disputes?",
    "a": "Keep payment inside Alipay, refuse off-platform requests, photograph serial numbers and condition before dispatch, keep courier proof, and offer inspection on high-value items. Authenticity evidence — labels, receipts, serials — prevents most counterfeit accusations. We build those steps into the routine for every order."
  },
  {
    "q": "Why are our listings visible but not selling?",
    "a": "Usually condition evidence and comparison: no battery or flaw photos, incomplete accessories, or a price set against new Taobao retail instead of sold used listings. Buyers compare alternatives quickly, and listings that withhold detail get skipped or lowballed."
  },
  {
    "q": "Who owns the Xianyu account and listings?",
    "a": "The verified account holder does — which is exactly why the entity and Alipay structure must be right from the start. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Xianyu alongside Taobao and our own store?",
    "a": "Yes, where the account structure allows it. One stock pool can serve several Alibaba channels, with pricing planned so channels do not undercut each other and sold items are delisted promptly. See our Taobao and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-language",
    "value": "Chinese",
    "label": "Native listing copy"
  },
  {
    "icon": "fa-solid fa-wallet",
    "value": "Alipay",
    "label": "Payment & settlement"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Verified",
    "label": "Real-name account"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Credit & ratings"
  }
];

const heroChecks = [
  "Honest model first: Xianyu is built for individuals selling idle goods, so entity, Alipay and commercial-selling limits are checked before any listing plan is promised",
  "Listings written in Chinese for how buyers actually search — model numbers, condition terms and slang included — with condition evidence photographed, not asserted",
  "Safety built into the routine: payment kept inside Alipay escrow, inspection options for high-value electronics, and counterfeit and scam risks managed per category"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-id-card",
    "title": "No China entity or Alipay",
    "body": "Trying to sell into a real-name, Alipay-settled platform from outside China with no local footing."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Commercial volume, personal account",
    "body": "Shop-level stock run as an individual until limits, throttling or account penalties arrive."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Chinese",
    "body": "Translated titles missing the model, condition and category terms buyers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition asserted, not shown",
    "body": "'Like new' with no flaw, battery or serial evidence, so buyers discount or walk away."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced against new Taobao prices",
    "body": "Used prices set near new retail, then cut after weeks of silence and lowball offers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat answered too slowly",
    "body": "Buyers message several sellers and buy from whoever answers clearly in Chinese first."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Domestic shipping mishandled",
    "body": "Wrong courier, poor packaging and slow dispatch inside China's fast delivery expectations."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Counterfeit and scam exposure",
    "body": "Fake-goods accusations, swapped-item returns and off-platform payment requests."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Accessories and completeness unclear",
    "body": "Chargers, boxes and receipts unlisted, so disputes follow the sale."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand-only titles missing model numbers and specification terms."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Launch-cycle timing missed",
    "body": "Old phone models listed after the new launch has already reset used prices."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sells",
    "body": "Dead listings never refreshed, repriced or withdrawn, cluttering the profile."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Xianyu Account Management",
    "body": "Eligibility, verification, credit profile and the weekly listing and chat rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition grading, attributes and evidence photo sets for resale buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Xianyu SEO & Discovery",
    "body": "Keyword research for how Chinese buyers search used items, models and conditions.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility & Paid Promotion",
    "body": "Paid visibility options where eligible, tested against margin per item.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck-fast",
    "title": "Shipping & Inspection Operations",
    "body": "Domestic courier routines and third-party inspection for high-value categories."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest condition photography and short video that prove, not oversell, used goods.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Pricing Optimization",
    "body": "Price benchmarking against sold listings, offer handling and bundle deals.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by category and city, plus a route across Alibaba channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Chinese buyer search behaviour",
      "Sold-price benchmarking for your category and condition grade",
      "Category, attribute and prohibited-goods requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key specification in Chinese",
      "Condition graded honestly, every flaw named and photographed",
      "Battery health, serial and completeness detail where relevant",
      "Copy written for buyers comparing similar used items"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings grouped the way buyers filter — category, model, condition",
      "Shipped, local pickup, or inspection routes set per item",
      "Photo standards that show front, back, labels and flaws",
      "Seasonal range architecture, evergreen versus launch-cycle stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by category, city and price band",
      "Offer and chat analysis feeding listing fixes",
      "Stale listing refresh, reprice and withdrawal cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — verification, credit profile and selling-limit awareness",
    "Listing maintenance, refreshes and seasonal relisting included",
    "Pricing and competitor monitoring across Chinese resale listings"
  ],
  [
    "Chat handling within fast response standards, in Chinese",
    "Operational monitoring — dispatch time, delivery issues and ratings",
    "Dispute handling with photo and courier evidence kept per order"
  ],
  [
    "Visibility maintenance on proven listings",
    "Performance reporting on sell-through, offers and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Chinese search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Community and category placement done properly",
    "Photo and video quality as click-through factors in feeds",
    "Credit score and ratings as standing visibility inputs"
  ],
  [
    "Price position against comparable sold listings",
    "Seasonal listings refreshed ahead of launch cycles",
    "Competitor tracking across Chinese resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion selection by margin, condition and proven demand",
    "Paid options assessed only where the account is eligible",
    "Bundle pricing that moves slow stock with fast lines"
  ],
  [
    "Campaign timing built around launch and seasonal cycles",
    "Listing creative refreshed before any paid visibility",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against shipping and service fees",
    "Budget split across Xianyu and other Alibaba channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Credit, ratings and chat response monitoring",
    "Listing status — removed, flagged or restricted products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Dispute and return tracking with cause analysis by category",
    "Stock and sell-through monitoring by city and season",
    "Pricing monitoring across Chinese resale competitors"
  ],
  [
    "Entity, tax and platform-rule obligations kept current",
    "Launch-cycle and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, tablet, mouse, stylus and earbuds case laid out on a desk",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/dhg-case-vantail.webp",
    "alt": "A backpack, boots, cameras and folded clothing arranged on a wooden surface",
    "title": "Bags, shoes & cameras"
  },
  {
    "img": "/images/dhg-case-corsa.webp",
    "alt": "A woman wearing a grey blazer and dark trousers against a plain background",
    "title": "Fashion resale"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Several pairs of eyeglasses arranged on a lit circular display",
    "title": "Eyewear & accessories"
  },
  {
    "img": "/images/ebay-tile-detail.webp",
    "alt": "A plain white bottle photographed against a light studio background",
    "title": "Condition detail shots"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Skincare bottles and books arranged on a wooden bathroom counter",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/tiktok-tile-unboxing.webp",
    "alt": "A phone on a gimbal filming a lake and hills at sunset",
    "title": "Video listings"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Leather chairs and a wood-burning stove in a cabin living room",
    "title": "Furniture & home"
  }
];

const creativeLists: string[][] = [
  [
    "Bright hero photo on a plain background, no filters",
    "Flaw, battery and serial close-ups that prevent disputes",
    "Label, receipt and completeness photos where relevant",
    "Scale references for furniture and bulky items"
  ],
  [
    "Colour-accurate imagery in natural light",
    "Short working-condition video for electronics",
    "Profile presentation maintained to a consistent standard",
    "Seasonal campaign and bundle creative"
  ]
];

const journeyLabels = [
  "Search & feed",
  "Listing & chat",
  "Alipay escrow",
  "Confirm & review"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against sold listings, not asking prices",
      "Inspection offered on high-value items",
      "Offer floor set before the first message arrives"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Evidence photos that survive feed comparison",
      "Condition and completeness clarity",
      "Video proof for working electronics"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Credit profile and fast Chinese-language chat",
      "Payment kept inside Alipay, always",
      "Courier and packaging proof kept per order"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops followers return for",
      "Bundle deals for repeat buyers",
      "Honest grading that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade & photograph",
  "Listings live",
  "Launch peak",
  "Promotion window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar",
    "items": [
      "Launch cycles and seasonal peaks planned ahead",
      "Ranges built around second-hand demand shifts",
      "Stock and courier capacity planned against peak orders"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price drops timed to listing age and views",
      "Markdown cadence by category, not blanket cuts",
      "Price monitoring across resale channels during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for seasonal windows",
      "Photo and title refresh ahead of peak",
      "New stock supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after shipping and service fees",
      "Sell-through quality from seasonal buyers",
      "Learnings fed into the next cycle plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entity and Alipay readiness, account limits, listing quality, pricing against sold items, photos and credit. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Chinese keyword research, sold-price analysis, plus a margin model with shipping and fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around launch and resale cycles, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, condition evidence and photography before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal drops and eligible promotion timed to demand, scaled into proven categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Credit, disputes and dispatch monitored weekly, then scaling — more categories, or adjacent Alibaba channels."
  }
];

const fitRows = [
  {
    "goal": "Check if you can sell at all",
    "fit": "Eligibility review — entity, Alipay, verification and commercial limits."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — condition evidence, photos, Chinese titles and models."
  },
  {
    "goal": "Improve discovery",
    "fit": "Xianyu SEO plus category, community and credit signals."
  },
  {
    "goal": "Sell high-value electronics safely",
    "fit": "Inspection routes, escrow discipline and evidence routines."
  },
  {
    "goal": "Win launch-cycle peaks",
    "fit": "Stock, content and pricing planned around new-model launches."
  },
  {
    "goal": "Protect credit and ratings",
    "fit": "Chat speed, dispatch discipline and honest condition notes."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice cadence, refresh cycle and bundle offers for aged listings."
  },
  {
    "goal": "Expand across Alibaba channels",
    "fit": "Multi-channel strategy across Xianyu, Taobao and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-fish",
    "title": "China Resale Focus",
    "body": "Xianyu buyers judge condition evidence, credit and price in seconds, and we build listings that win that judgement."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Eligibility",
    "body": "Entity, Alipay and commercial limits decide who can trade; we check first and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Chinese Copy & Chat",
    "body": "Listings and negotiation written in the language buyers search and bargain in."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Credit",
    "body": "Chat, dispatch and disputes monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam Prevention as Routine",
    "body": "Alipay escrow only, off-platform requests refused, inspection on high-value items."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, offer quality and listing age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after shipping and fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Xianyu alongside Taobao and your own store, with stock and pricing kept in harmony."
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
    "name": "Shenzhen Renew Tech",
    "sub": "Xianyu — refurbished phones",
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "Two pump bottles on stacked books beside a vase of white blossom",
    "gallery": "Shenzhen Renew condition evidence",
    "challenge": "Good devices, vague condition claims, so buyers lowballed or demanded endless chat proof.",
    "services": "Condition grading, Chinese copy and inspection setup.",
    "strategy": "Battery and flaw evidence on every listing, model-led Chinese titles, inspection offered on high-value units.",
    "result": "Faster sales at steadier prices, with fewer disputes.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Time to sale"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Hangzhou Home Cycle",
    "sub": "Xianyu — furniture & home",
    "img": "/images/1688-tile-main.webp",
    "alt": "A plain white ceramic bowl photographed on a light background",
    "gallery": "Hangzhou Home seasonal edit",
    "challenge": "Bulky home goods listed without dimensions or delivery options, waiting on one district.",
    "services": "Range operations, local campaigns and analytics.",
    "strategy": "Dimension-led listings, local pickup and courier options, spring moving-season drops planned ahead.",
    "result": "Home stock cleared faster and fewer deals fell through.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Failed deals"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Chengdu Style Loop",
    "sub": "Xianyu — pre-loved fashion",
    "img": "/images/alibaba-tile-main.webp",
    "alt": "A cream jar on white pedestals beside a decorative branch",
    "gallery": "Chengdu Style listing refresh",
    "challenge": "Branded fashion with translated titles and one photo per item, invisible to Chinese search.",
    "services": "Listing rebuild, photography and pricing.",
    "strategy": "Chinese keyword titles, authenticity and label photos, prices benchmarked to sold listings.",
    "result": "Views and offers up, with shorter chat threads before purchase.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Quality offers"
      },
      {
        "value": "Higher",
        "label": "Ratings"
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
    <div className="xin-card-head">
      <span className="xin-tile xin-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="xin-list-card">
      <div className="xin-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function XianyuSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero xin-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-fish">Xianyu Seller Management</Pill>
              <h1>Xianyu Seller Management for China's Second-Hand Market</h1>
              <p className="lead">Xianyu — Alibaba's idle-goods marketplace, tied to Taobao accounts and Alipay — is where China resells phones, fashion, collectibles, furniture and almost everything else, in Chinese, at enormous scale. It is also one of the hardest platforms for an outside business to enter honestly: real-name verification, Alipay, a China presence and strict limits on commercial selling decide who can trade at all. We prepare sellers for that reality first, then run listings, chat and fulfilment the way Chinese buyers expect.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row xin-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Xianyu audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="xin-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition-2.webp"
                  alt="Wireless headphones, a closed laptop, a phone and a smartwatch on a desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="xin-hero-stats">
                {heroStats.map((s) => (
                  <div className="xin-hero-stat" key={s.label}>
                    <span className="xin-hero-stat-icon">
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
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Xianyu seller challenges we solve</h2>
            <p className="lead">Xianyu rewards verified sellers with honest condition grading and fast Chinese-language chat. Most stalled sellers have an eligibility, language or trust problem long before demand is the issue.</p>
          </div>
          <div className="xin-prob-grid">
            {problems.map((pr) => (
              <article className="xin-prob-card" key={pr.title}>
                <span className="xin-tile xin-tile-orange xin-tile-lg">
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
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Xianyu services</h2>
            <p className="lead">Eight services covering the whole resale operation. On Xianyu, eligibility, Alipay and Chinese-language trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="xin-services-grid">
            {services.map((sv) => (
              <article className="xin-service-card" key={sv.num}>
                <p className="xin-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="xin-closing">Selling in China elsewhere too? See <Link href="/taobao-seller-management/">Taobao</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Chat speed in Chinese and dispatch reliability are the two things that most often hold a Xianyu seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="xin-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Xianyu.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a used item is judged on its condition evidence before price is even considered.</p>
          </div>
          <div className="xin-ops-grid">
            {catalogCards.map((c) => (
              <article className="xin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xin-closing">On the last few resale profiles we took on, most listings had no battery or flaw evidence. Adding it is usually free conversion and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Xianyu search &amp; organic visibility</h2>
            <p className="lead">Xianyu discovery mixes search, recommendations, community 'fish ponds' and seller credit. Keywords alone address one of four, and trust signals quietly decide the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="xin-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Xianyu advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Xianyu are narrower than on Taobao and eligibility varies. Paying to promote a listing with weak condition evidence just shows it to more buyers who will not trust it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="xin-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shopfront in resale. Eight asset types below, in the order they usually matter for second-hand goods in China.</p>
          </div>
          <div className="xin-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="xin-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="xin-bullets-card">
            <div className="xin-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="xin-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section xin-page xin-navy">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Xianyu, condition evidence, credit and price against sold listings do much of the selling.</p>
          </div>
          <div className="xin-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="xin-journey-item">
                <h4 className="xin-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xin-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xin-conv-grid">
            {conversionCards.map((c) => (
              <article className="xin-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list xin-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="xin-closing xin-closing-navy">A seller who only discounts trains buyers to wait and lowball. Pricing right against sold listings is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Credit, dispute outcomes and account standing affect buyer trust and selling limits directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Chinese resale calendar concentrates around new phone launches, Singles' Day clear-outs, spring moving season and pre-holiday decluttering. Listing ahead of them decides a large share of the year.</p>
          </div>
          <div className="xin-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="xin-timeline-item">
                <h4 className="xin-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right xin-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="xin-ops-grid">
            {campaignCards.map((c) => (
              <article className="xin-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="xin-closing">Launch-cycle resale is won on listing preparation, not last-minute price cuts. Listing the old model after prices reset is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Xianyu growth process</h2>
            <p className="lead">Six steps. Eligibility, Alipay and condition grading sit at the front, because nothing else can start until the account is legitimate and listings are trustworthy.</p>
          </div>
          <div className="xin-steps-grid">
            {steps.map((st) => (
              <article className="xin-step-card" key={st.num}>
                <p className="xin-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="xin-closing">Promoting a thin listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Xianyu services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="xin-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`xin-compare-row${i % 2 === 1 ? " xin-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Xianyu</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="xin-why-grid">
            {whyUs.map((w) => (
              <article className="xin-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Xianyu results &amp; case studies</h2>
            <p className="lead">Three resale sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="xin-case-grid">
            {cases.map((c) => (
              <article className="xin-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="xin-case-sub">{c.sub}</p>
                <Image className="xin-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="xin-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="xin-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="xin-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="xin-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="xin-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="xin-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="xin-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row xin-case-btns">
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
      <section className="section xin-page">
        <div className="container">
          <div className="xin-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Xianyu FAQs</h2>
            <p className="lead">Eight questions that come up in most Xianyu conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section xin-page final-cta-blue xin-cta">
        <div className="container">
          <h2>Find out whether Xianyu fits your business</h2>
          <p className="lead">Book a Xianyu audit. We will review entity and Alipay readiness, account limits, listing quality, pricing against sold items, photography and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row xin-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Xianyu audit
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

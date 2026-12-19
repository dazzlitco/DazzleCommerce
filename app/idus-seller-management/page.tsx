import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "idus Seller Management Agency | Korea Handmade Marketplace Growth",
  description: "idus seller management for Korean handmade and craft brands: maker shop setup, Korean listings, made-to-order operations, gifting campaigns and honest local-market advice.",
  alternates: { canonical: "https://dazzlecommerce.com/idus-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/idus-seller-management/",
    siteName: "Dazzle Commerce",
    title: "idus Seller Management Agency | Korea Handmade Marketplace Growth",
    description: "idus seller management for Korean handmade and craft brands: maker shop setup, Korean listings, made-to-order operations, gifting campaigns and honest local-market advice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "idus Seller Management Agency | Korea Handmade Marketplace Growth",
    description: "idus seller management for Korean handmade and craft brands: maker shop setup, Korean listings, made-to-order operations, gifting campaigns and honest local-market advice.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can an overseas brand sell on idus?",
    "a": "Realistically, idus is built for makers selling in South Korea, in Korean, with Korean business, banking and courier arrangements. If you have no Korean presence or partner, we will tell you plainly that a channel like Pinkoi or Etsy fits better rather than sell you a launch that stalls."
  },
  {
    "q": "What counts as handmade on idus?",
    "a": "Work made or meaningfully finished by the maker — jewellery, ceramics, textiles, candles, small-batch beauty and food craft, personalised goods. Mass-produced resale undermines the platform's promise and can be removed, so range honesty is the first audit question."
  },
  {
    "q": "How do idus fees work?",
    "a": "Plan around category-dependent commission plus payment, packaging and Korean courier costs. There is no single flat rate worth quoting out of context, so we model net margin per piece — including your making time — on the terms that apply to your category."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "You do, through Korean couriers. Made-to-order lead times, dispatch dates and fragile-goods packaging need to be unmistakable on the listing, and personalised items need clear terms before an order is placed, not after a complaint."
  },
  {
    "q": "Do I need Korean-language listings and service?",
    "a": "Yes. Shoppers search, ask questions and leave reviews in Korean, and custom orders are negotiated in messages. Machine-translated listings and slow replies quietly kill conversion on a platform built on maker contact."
  },
  {
    "q": "What sells best on idus?",
    "a": "Giftable, personal and occasion-led work: jewellery, ceramics, candles, beauty, dessert and food craft, pet and baby items, and anything personalised. Seollal, Parents' Day, Chuseok and Christmas concentrate a large share of the year."
  },
  {
    "q": "Who owns the idus shop and followers?",
    "a": "You do, always. The maker shop, reviews, followers and catalogue sit with your business. We operate as your partner with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run idus alongside Naver Smart Store and Coupang?",
    "a": "Yes, with ranges separated sensibly: maker and personalised work on idus, repeatable lines where volume channels fit. See our platforms page for the wider Korean picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-hand",
    "value": "Handmade",
    "label": "Maker-led marketplace"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Korea",
    "label": "Local, Korean-language"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gifting",
    "label": "Occasion-led demand"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Made to order",
    "label": "Lead times matter"
  }
];

const heroChecks = [
  "Honest model first: idus is for handmade and maker-led work sold to Korea in Korean — resold factory ranges and sellers with no Korean presence are a poor fit, and we say so up front",
  "Listings that sell the making: materials, technique, dimensions, custom options and lead times, because idus shoppers buy the story as much as the object",
  "Pricing modelled after category commission, materials, making time, packaging and courier costs, so a busy Chuseok does not mean working for free"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Wrong range for the platform",
    "body": "Factory-made resale dressed as handmade, then flagged, buried or removed."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated, not written",
    "body": "Catalogue text run through a translator instead of Korean shoppers' own search terms."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Lead times left vague",
    "body": "Made-to-order pieces listed as if they ship tomorrow, and reviews paying for it."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide the craft",
    "body": "Flat packshots with no scale, texture, process or maker in frame."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Dimensions missing",
    "body": "Ceramics and jewellery bought blind, then returned for size."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Making time unpriced",
    "body": "Prices copied from mass-produced rivals, with hours of work given away."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Gifting peaks missed",
    "body": "Parents' Day and Chuseok arriving with no sets, wrapping or cut-off dates."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Custom enquiries unanswered",
    "body": "Personalisation messages sitting for days while buyers move on."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Fragile goods, thin packaging",
    "body": "Ceramics and candles breaking in Korean courier transit."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "No maker story",
    "body": "An anonymous shop on a platform where shoppers follow people."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what repeats",
    "body": "Best-sellers never restocked as sets, slow pieces never re-presented."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sets never built",
    "body": "Single pieces only, while gifting shoppers want ready-to-give sets."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "idus Account Management",
    "body": "Maker application readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed to idus standard, in Korean."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "idus SEO & Discovery",
    "body": "Keyword research for how Korean craft and gifting shoppers actually search and browse inside idus.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Seollal, Parents' Day, Chuseok and Christmas gifting planned with stock, content and capacity ready well ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in a idus grid.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Delivery clarity, attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across idus, Coupang, Naver Smart Store and 11Street.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean craft and gifting shoppers search behaviour, in Korean",
      "Competitor range and price analysis across jewellery, ceramics, beauty and food craft",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Korean titles naming the material, technique and occasion shoppers search for",
      "Full dimensions, materials, custom options and making time on every listing",
      "Made-to-order lead times and dispatch dates explained before purchase",
      "Copy written for Korean craft and gifting shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or option",
      "Category placement matched to idus architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns and enquiry analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — Maker application file, range and shop presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Korean handmade retail"
  ],
  [
    "Customer service coordination in Korean, within idus response standards",
    "Operational monitoring — made-to-order lead times, dispatch and Korean courier tracking",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Korean craft and gifting shoppers search behaviour",
    "Title optimization with product and option terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings, reviews and repeat buyers as standing visibility inputs"
  ],
  [
    "Price position against comparable Korean handmade retail ranges, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across idus, Coupang, Naver Smart Store and 11Street"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches complementary lines"
  ],
  [
    "Campaign timing built around Seollal, Parents' Day, Chuseok and Christmas gifting",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against category commission, payment costs, packaging and courier fees",
    "Channel-level budget split across idus and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking — made-to-order lead times, dispatch and Korean courier tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Korean handmade retail competitors"
  ],
  [
    "Product compliance and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hands centring clay on a pottery wheel surrounded by tools",
    "title": "Process photography"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Handmade rings displayed on stands in a jewellery studio",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a bench with hand tools",
    "title": "Maker story imagery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Small-batch skincare tubes, jar and jade roller laid out flat",
    "title": "Small-batch beauty"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over a worktable",
    "title": "Colour and option guides"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Size and scale graphics"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case",
    "title": "Gifting presentation"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a boutique studio",
    "title": "Textile and fashion craft"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows scale and material, not just a packshot",
    "Dimension and size graphics that prevent returns",
    "What's-in-the-box and option visuals",
    "Lifestyle context shoppers can picture at home"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal campaign creative prepared ahead of peak",
    "Shop presentation maintained to idus standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Occasion",
  "Maker discovery",
  "Custom enquiry",
  "Repeat gifting"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Korean handmade retail ranges, delivery included",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, material and specification clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Made-to-order lead times and dispatch dates explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Gifting occasions buyers return for through the year",
      "Maker story and followers who watch new work land",
      "Custom and personalised orders that build loyalty"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & sets",
  "Listings ready",
  "Season launch",
  "Gifting peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Gifting Calendar",
    "items": [
      "Seollal, Parents' Day, Chuseok and Christmas gifting planned well ahead, not the week before",
      "Ranges built around seasonal demand in this market",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after category commission, payment costs, packaging and courier fees",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Maker eligibility, Korean business readiness, catalogue quality, pricing, lead times and packaging. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean handmade retail keyword research, competitor range analysis, plus a margin model with category commission, payment costs, packaging and courier fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Seollal, Parents' Day, Chuseok and Christmas gifting, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into real demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or idus, Coupang, Naver Smart Store and 11Street."
  }
];

const fitRows = [
  {
    "goal": "Open a maker shop properly",
    "fit": "Application readiness — handmade credentials, Korean business file and a launch range."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve in-platform discovery",
    "fit": "idus SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Seollal, Parents' Day, Chuseok and Christmas gifting."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand beyond one channel",
    "fit": "Multi-channel strategy across idus, Coupang, Naver Smart Store and 11Street on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-hand",
    "title": "Maker-First Focus",
    "body": "idus shoppers follow people and process; we build shops around the maker, not a SKU list."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fit",
    "body": "Local, Korean-language and handmade-led — if your range is not, we say so before you spend."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Korean-Native Listings",
    "body": "Search terms, messages and reviews handled in Korean, not translated afterwards."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Lead-Time Discipline",
    "body": "Making time and cut-off dates made clear, because late gifts are the fastest way to lose reviews."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Gifting Calendar",
    "body": "Seollal, Parents' Day, Chuseok and Christmas planned as production schedules, not promotions."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, enquiries and repeat buyers drive range decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, materials, making time and courier — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "idus alongside Naver Smart Store, Coupang and 11Street, with ranges kept in their right homes."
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
    "name": "Dalbit Ceramics",
    "sub": "idus — ceramics & tableware",
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands lifting a freshly thrown clay vase from a pottery wheel",
    "gallery": "Dalbit process and scale imagery",
    "challenge": "Beautiful tableware, blind listings: no dimensions, vague making times and breakage in transit.",
    "services": "Catalogue, imagery and packaging.",
    "strategy": "Rebuild listings with scale graphics, honest lead times and process photos, then fix fragile packaging before Chuseok.",
    "result": "Conversion up, breakage and size returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Breakages"
      },
      {
        "value": "Steadier",
        "label": "Reviews"
      }
    ]
  },
  {
    "name": "Seorin Jewellery",
    "sub": "idus — handmade jewellery",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black gift box lined with tissue",
    "gallery": "Seorin gifting sets",
    "challenge": "Single pieces only, personalisation buried in text and Parents' Day missed twice.",
    "services": "Range operations, gifting and campaigns.",
    "strategy": "Ready-to-give sets, personalisation options structured properly, and cut-off dates published ahead of peak.",
    "result": "Larger baskets and a gifting season planned instead of survived.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Custom orders"
      },
      {
        "value": "Higher",
        "label": "Peak sell-through"
      }
    ]
  },
  {
    "name": "Pureum Beauty",
    "sub": "idus — small-batch beauty",
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Amber dropper bottles and skincare jars beside folded linen",
    "gallery": "Pureum small-batch presentation",
    "challenge": "Small-batch skincare priced against factory brands, with ingredients and batch story nowhere.",
    "services": "Merchandising, pricing and retention.",
    "strategy": "Ingredient and batch storytelling, margin-honest pricing, and refill sets for repeat buyers.",
    "result": "Steadier full-price sales and more repeat orders.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Higher",
        "label": "Margin/piece"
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
    <div className="idu-card-head">
      <span className="idu-tile idu-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="idu-list-card">
      <div className="idu-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function IdusSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero idu-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">idus Seller Management</Pill>
              <h1>idus Seller Management for Handmade Brands in Korea</h1>
              <p className="lead">idus is South Korea's best-known handmade marketplace: independent makers selling jewellery, ceramics, candles, beauty, food craft and personalised gifts directly to Korean shoppers who value who made the thing. That is also the honest constraint — it is a local, Korean-language, maker-led platform, not an open door for imported mass-produced ranges. We help genuine makers and small Korean brands present their work properly, price making time into every line, and win the gifting calendar.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row idu-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an idus audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="idu-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping a clay vessel on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="idu-hero-stats">
                {heroStats.map((s) => (
                  <div className="idu-hero-stat" key={s.label}>
                    <span className="idu-hero-stat-icon">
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
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>idus seller challenges we solve</h2>
            <p className="lead">idus rewards makers shoppers can trust with a gift. Most stalled shops have a fit, language or lead-time problem long before price is the issue.</p>
          </div>
          <div className="idu-prob-grid">
            {problems.map((pr) => (
              <article className="idu-prob-card" key={pr.title}>
                <span className="idu-tile idu-tile-orange idu-tile-lg">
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
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our idus services</h2>
            <p className="lead">Eight services covering the whole maker operation. On idus, handmade credibility, Korean listings and making capacity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="idu-services-grid">
            {services.map((sv) => (
              <article className="idu-service-card" key={sv.num}>
                <p className="idu-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="idu-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Answering custom enquiries fast and keeping lead times honest are the two things that most often hold a maker back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="idu-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to idus.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually personal here, because the listing has to sell the material, the technique and the person before the price makes sense.</p>
          </div>
          <div className="idu-ops-grid">
            {catalogCards.map((c) => (
              <article className="idu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="idu-closing">On the last few maker shops we took on, most listings never stated dimensions or making time. Fixing that is usually free conversion and fewer disappointed gift-givers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>idus search &amp; organic visibility</h2>
            <p className="lead">idus discovery mixes Korean search, category browsing, occasion collections and maker followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="idu-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>idus advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on idus centre on occasion campaigns, collections and sponsored visibility where eligible. Timing them to the gifting calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="idu-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the workshop window. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="idu-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="idu-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="idu-bullets-card">
            <div className="idu-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="idu-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section idu-page idu-navy">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on idus, story, scale and lead-time clarity do much of the selling.</p>
          </div>
          <div className="idu-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="idu-journey-item">
                <h4 className="idu-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right idu-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="idu-conv-grid">
            {conversionCards.map((c) => (
              <article className="idu-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list idu-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="idu-closing idu-closing-navy">A maker who only trades on discount events quietly teaches shoppers that handmade should be cheap. Building full-price trust is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, dispatch promises and enquiry response times affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Korean gifting calendar concentrates around Seollal, Parents' Day, Chuseok and Christmas. Planning production capacity around them decides a large share of the year.</p>
          </div>
          <div className="idu-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="idu-timeline-item">
                <h4 className="idu-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right idu-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="idu-ops-grid">
            {campaignCards.map((c) => (
              <article className="idu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="idu-closing">Peak moments are won on production and cut-off planning, not last-minute price cuts. Treating Chuseok as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our idus growth process</h2>
            <p className="lead">Six steps. Handmade fit and Korean readiness sit at the front, because nothing else can start until the shop belongs on the platform.</p>
          </div>
          <div className="idu-steps-grid">
            {steps.map((st) => (
              <article className="idu-step-card" key={st.num}>
                <p className="idu-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="idu-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>idus services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most makers need two of these, not eight.</p>
          </div>
          <div className="idu-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`idu-compare-row${i % 2 === 1 ? " idu-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for idus</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="idu-why-grid">
            {whyUs.map((w) => (
              <article className="idu-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>idus results &amp; case studies</h2>
            <p className="lead">Three maker brands in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="idu-case-grid">
            {cases.map((c) => (
              <article className="idu-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="idu-case-sub">{c.sub}</p>
                <Image className="idu-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="idu-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="idu-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="idu-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="idu-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="idu-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="idu-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="idu-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row idu-case-btns">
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
      <section className="section idu-page">
        <div className="container">
          <div className="idu-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>idus FAQs</h2>
            <p className="lead">Eight questions that come up in most idus conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section idu-page final-cta-blue idu-cta">
        <div className="container">
          <h2>Find out what your maker brand could do on idus</h2>
          <p className="lead">Book an idus audit. We will review handmade fit, Korean readiness, catalogue quality, pricing, lead times and packaging, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row idu-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an idus audit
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

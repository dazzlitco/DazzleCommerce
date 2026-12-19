import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Pinkoi Seller Management Agency | Taiwan & Asia Design Marketplace",
  description: "Pinkoi seller management for design and handmade brands: curated shop application, multilingual listings for Taiwan and Asia, gifting campaigns and cross-border operations.",
  alternates: { canonical: "https://dazzlecommerce.com/pinkoi-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pinkoi-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Pinkoi Seller Management Agency | Taiwan & Asia Design Marketplace",
    description: "Pinkoi seller management for design and handmade brands: curated shop application, multilingual listings for Taiwan and Asia, gifting campaigns and cross-border operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinkoi Seller Management Agency | Taiwan & Asia Design Marketplace",
    description: "Pinkoi seller management for design and handmade brands: curated shop application, multilingual listings for Taiwan and Asia, gifting campaigns and cross-border operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone open a Pinkoi shop?",
    "a": "No. Pinkoi reviews shop applications for originality, design quality and presentation, and only approved designers and brands trade. We prepare a credible application and launch range, but acceptance sits entirely with Pinkoi and is never guaranteed."
  },
  {
    "q": "What does Pinkoi count as original design?",
    "a": "Work designed or made by you or your small brand — jewellery, stationery, homeware, textiles, illustration, personalised goods. Reselling factory catalogues or other people's designs is the fastest route to rejection or removal."
  },
  {
    "q": "Which markets and languages matter?",
    "a": "Taiwan is the heartland, with shoppers also in Hong Kong, Japan, Thailand and other Asian markets plus a global English audience. Traditional Chinese and English listings are the working minimum; Japanese or Thai follow where your demand proves it."
  },
  {
    "q": "How do Pinkoi fees work?",
    "a": "Plan around category-dependent commission plus payment, packaging and delivery costs, which differ by destination. Rather than quote a flat rate out of context, we model net margin per piece and per market on the terms that apply to your shop."
  },
  {
    "q": "Who handles cross-border delivery?",
    "a": "You do, unless you use an eligible Pinkoi logistics option. Tracked shipping, honest delivery windows, customs and duties clarity and fragile packaging decide your reviews in markets where a late gift is simply a failed gift."
  },
  {
    "q": "What sells best on Pinkoi?",
    "a": "Giftable original work: jewellery, stationery and illustration, homeware, candles, personalised and wedding goods, pet and baby design. Lunar New Year, Valentine's and White Day, Mother's Day and Christmas concentrate the year."
  },
  {
    "q": "Who owns the Pinkoi shop and followers?",
    "a": "You do, always. The shop, reviews, followers and catalogue sit with your brand. We operate as your partner with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Pinkoi alongside Etsy and Shopee Taiwan?",
    "a": "Yes, with ranges and pricing planned per audience rather than copied across. See our platforms page for the wider Asian design picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "Curated",
    "label": "Original design only"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Taiwan + Asia",
    "label": "Cross-border audience"
  },
  {
    "icon": "fa-solid fa-gift",
    "value": "Gifting",
    "label": "Occasion-led demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Multilingual",
    "label": "Chinese, English & more"
  }
];

const heroChecks = [
  "Honest model first: Pinkoi curates its shops — original design, presentation and range quality decide acceptance, and Pinkoi makes that call",
  "Listings in Traditional Chinese and English that sell material, making and occasion, not translated catalogue text",
  "Pricing modelled after category commission, payment, packaging and cross-border delivery, so gifting peak is profitable in every market you ship to"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Application without a case",
    "body": "Applying with thin photos and no original-design story, then hearing nothing."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Resale dressed as design",
    "body": "Factory goods that curation was built to keep out."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One language only",
    "body": "English-only listings invisible to Taiwan's own search terms."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos below the design bar",
    "body": "Flat packshots beside studios that shoot like magazines."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Scale left to guesswork",
    "body": "Homeware and jewellery bought blind, then returned."
  },
  {
    "icon": "fa-solid fa-plane",
    "title": "Cross-border surprises",
    "body": "Duties, delays and untracked parcels discovered by the buyer."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Gifting peaks missed",
    "body": "White Day and Mother's Day arriving with no sets or cut-off dates."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Lead times left vague",
    "body": "Made-to-order work listed as if it ships today."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messages answered late",
    "body": "Custom enquiries in Chinese sitting unanswered."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "No designer story",
    "body": "An anonymous shop where shoppers follow people and studios."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Markets never separated",
    "body": "Taiwan, Japan and global demand read as one blurry number."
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
    "title": "Pinkoi Account Management",
    "body": "Curated shop application readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed to Pinkoi standard, in Traditional Chinese and English."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Pinkoi SEO & Discovery",
    "body": "Keyword research for how Taiwanese and Asian design shoppers actually search and browse inside Pinkoi.",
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
    "body": "Lunar New Year, Valentine's and White Day, Mother's Day and Christmas gifting planned with stock, content and capacity ready well ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in a Pinkoi grid.",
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
    "body": "Sell-through by line and season, plus a route across Pinkoi, Shopee Taiwan, Etsy and idus.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Taiwanese and Asian design shoppers search behaviour, in Traditional Chinese and English",
      "Competitor range and price analysis across jewellery, stationery, homeware and original design goods",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in Traditional Chinese and English naming material, style and occasion",
      "Full dimensions, materials, handmade variation and care detail on every listing",
      "Cross-border delivery times, duties and made-to-order lead times explained up front",
      "Copy written for Taiwanese and Asian design shoppers, not translated catalogue text"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, pack or option",
      "Category placement matched to Pinkoi architecture",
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
    "Account management — Curated shop application file, range and shop presentation",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Taiwan and Asian design retail"
  ],
  [
    "Customer service coordination in Traditional Chinese and English, within Pinkoi response standards",
    "Operational monitoring — cross-border dispatch, customs clarity and tracked delivery",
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
    "Keyword research from Taiwanese and Asian design shoppers search behaviour",
    "Title optimization with product and option terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings, reviews and repeat buyers as standing visibility inputs"
  ],
  [
    "Price position against comparable Taiwan and Asian design retail ranges, delivery included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across Pinkoi, Shopee Taiwan, Etsy and idus"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches complementary lines"
  ],
  [
    "Campaign timing built around Lunar New Year, Valentine's and White Day, Mother's Day and Christmas gifting",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against category commission, payment and cross-border delivery costs",
    "Channel-level budget split across Pinkoi and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking — cross-border dispatch, customs clarity and tracked delivery"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Taiwan and Asian design retail competitors"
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
    "img": "/images/etsy-tile-banner.webp",
    "alt": "Hands finishing a clay bowl on a pottery wheel in a studio",
    "title": "Ceramics and homeware"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "An illustrator drawing on a tablet at a book-lined desk",
    "title": "Illustration and stationery"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over a worktable",
    "title": "Colour and material guides"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Handmade rings displayed on stands in a jewellery studio",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a grey sofa and garden windows",
    "title": "Homeware in context"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a boutique studio",
    "title": "Textile and fashion design"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black gift box lined with tissue",
    "title": "Gifting and packaging"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Amber dropper bottles and skincare jars beside folded linen",
    "title": "Small-brand beauty"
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
    "Shop presentation maintained to Pinkoi standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Occasion",
  "Designer discovery",
  "Delivery check",
  "Repeat gifting"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Taiwan and Asian design retail ranges, delivery included",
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
      "Cross-border delivery times, duties and made-to-order lead times explained up front",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Gifting occasions buyers return for across the year",
      "Followers who watch a designer release new work",
      "Collections and limited runs that reward loyalty"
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
    "title": "Asian Gifting Calendar",
    "items": [
      "Lunar New Year, Valentine's and White Day, Mother's Day and Christmas gifting planned well ahead, not the week before",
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
      "Net margin after category commission, payment and cross-border delivery costs",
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
    "body": "Design originality, application readiness, catalogue quality, pricing, languages and cross-border delivery. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Taiwan and Asian design retail keyword research, competitor range analysis, plus a margin model with category commission, payment and cross-border delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Lunar New Year, Valentine's and White Day, Mother's Day and Christmas gifting, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or Pinkoi, Shopee Taiwan, Etsy and idus."
  }
];

const fitRows = [
  {
    "goal": "Pass curation and launch",
    "fit": "Application readiness — original-design case, shop presentation and a launch range."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve in-platform discovery",
    "fit": "Pinkoi SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Lunar New Year, Valentine's and White Day, Mother's Day and Christmas gifting."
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
    "fit": "Multi-channel strategy across Pinkoi, Shopee Taiwan, Etsy and idus on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Design-First Focus",
    "body": "Pinkoi shoppers buy originality and the studio behind it; we build shops around both."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Pinkoi; we prepare you properly and say so before you spend."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Multilingual Listings",
    "body": "Traditional Chinese and English written natively, with more languages where demand proves it."
  },
  {
    "icon": "fa-solid fa-plane",
    "title": "Cross-Border Discipline",
    "body": "Tracked delivery, duties clarity and cut-off dates per market."
  },
  {
    "icon": "fa-solid fa-gift",
    "title": "Asian Gifting Calendar",
    "body": "Lunar New Year, White Day, Mother's Day and Christmas planned as production schedules."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by market, enquiries and repeat buyers drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, packaging and delivery, market by market."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Pinkoi alongside Etsy, Shopee Taiwan and idus, with ranges in their right homes."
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
    "name": "Mori Ceramics",
    "sub": "Pinkoi — ceramics & homeware",
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands lifting a freshly thrown clay vase from a pottery wheel",
    "gallery": "Mori process and scale imagery",
    "challenge": "Approved shop, invisible listings: English only, no scale, cross-border times left vague.",
    "services": "Catalogue, languages and delivery.",
    "strategy": "Traditional Chinese listings, scale graphics and honest per-market delivery windows.",
    "result": "Taiwan conversion up and delivery complaints down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Delivery claims"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Lumi Jewellery",
    "sub": "Pinkoi — original jewellery",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit glass display case",
    "gallery": "Lumi gifting sets",
    "challenge": "Single pieces only and White Day missed while rivals sold sets.",
    "services": "Range operations, gifting and campaigns.",
    "strategy": "Ready-to-give sets, personalisation structured properly, cut-off dates published per market.",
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
    "name": "Casa Studio",
    "sub": "Pinkoi — homeware & living",
    "img": "/images/shopee-case-kitchenary.webp",
    "alt": "A warm kitchen with copper pans, ceramics and plants",
    "gallery": "Casa homeware in context",
    "challenge": "Homeware shot on white, priced without cross-border costs, slow in every market.",
    "services": "Merchandising, pricing and analytics.",
    "strategy": "In-context imagery, per-market margin pricing, and collections released to the calendar.",
    "result": "Steadier full-price sales across Taiwan and Japan.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Margin/piece"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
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
    <div className="pnk-card-head">
      <span className="pnk-tile pnk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pnk-list-card">
      <div className="pnk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PinkoiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pnk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Pinkoi Seller Management</Pill>
              <h1>Pinkoi Seller Management for Design Brands in Asia</h1>
              <p className="lead">Pinkoi is Taiwan's design marketplace, selling original, handmade and small-brand goods to shoppers across Taiwan, Hong Kong, Japan, Thailand and beyond. Shops are curated: originality and presentation are reviewed before you trade, and mass-produced resale is exactly what the platform exists to keep out. For genuine design brands it is one of Asia's best gifting audiences — provided your listings, languages and cross-border delivery are up to it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pnk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinkoi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pnk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-merchandising.webp"
                  alt="A designer working on a jewellery piece at a studio bench"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pnk-hero-stats">
                {heroStats.map((s) => (
                  <div className="pnk-hero-stat" key={s.label}>
                    <span className="pnk-hero-stat-icon">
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
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Pinkoi seller challenges we solve</h2>
            <p className="lead">Pinkoi rewards original design presented beautifully. Most stalled shops have a curation, language or delivery problem long before price is the issue.</p>
          </div>
          <div className="pnk-prob-grid">
            {problems.map((pr) => (
              <article className="pnk-prob-card" key={pr.title}>
                <span className="pnk-tile pnk-tile-orange pnk-tile-lg">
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
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Pinkoi services</h2>
            <p className="lead">Eight services covering the whole design-shop operation. Curation, languages and cross-border delivery gate everything else, so that is where the work starts.</p>
          </div>
          <div className="pnk-services-grid">
            {services.map((sv) => (
              <article className="pnk-service-card" key={sv.num}>
                <p className="pnk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pnk-closing">Selling design work elsewhere in Asia too? See <Link href="/platforms/">all platforms we support</Link> for the wider Asian picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Answering enquiries in the shopper's language and keeping delivery promises are the two things that most often hold a studio back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pnk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Pinkoi.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually visual here, because the listing has to prove originality and craft before the price makes sense.</p>
          </div>
          <div className="pnk-ops-grid">
            {catalogCards.map((c) => (
              <article className="pnk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pnk-closing">On the last few design shops we took on, most listings existed in one language with no scale or delivery window. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Pinkoi search &amp; organic visibility</h2>
            <p className="lead">Pinkoi discovery mixes search in several languages, curated collections, occasions and designer followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pnk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Pinkoi advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Pinkoi centre on occasion campaigns, collections and sponsored visibility where eligible. Timing them to the gifting calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pnk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the studio window. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="pnk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pnk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pnk-bullets-card">
            <div className="pnk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pnk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pnk-page pnk-navy">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Pinkoi, originality, scale and delivery clarity do much of the selling.</p>
          </div>
          <div className="pnk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pnk-journey-item">
                <h4 className="pnk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pnk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pnk-conv-grid">
            {conversionCards.map((c) => (
              <article className="pnk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pnk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pnk-closing pnk-closing-navy">A studio that only trades on discount events quietly teaches shoppers that design should be cheap. Building full-price trust is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, delivery performance and enquiry response times affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Asian gifting calendar concentrates around Lunar New Year, Valentine's and White Day, Mother's Day and Christmas. Planning production around them decides a large share of the year.</p>
          </div>
          <div className="pnk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pnk-timeline-item">
                <h4 className="pnk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pnk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pnk-ops-grid">
            {campaignCards.map((c) => (
              <article className="pnk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pnk-closing">Peak moments are won on production and cut-off planning, not last-minute price cuts. Treating Mother's Day as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Pinkoi growth process</h2>
            <p className="lead">Six steps. Curation and originality sit at the front, because nothing else can start until Pinkoi approves the shop.</p>
          </div>
          <div className="pnk-steps-grid">
            {steps.map((st) => (
              <article className="pnk-step-card" key={st.num}>
                <p className="pnk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pnk-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pinkoi services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most studios need two of these, not eight.</p>
          </div>
          <div className="pnk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pnk-compare-row${i % 2 === 1 ? " pnk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Pinkoi</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="pnk-why-grid">
            {whyUs.map((w) => (
              <article className="pnk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Pinkoi results &amp; case studies</h2>
            <p className="lead">Three design brands selling across Taiwan and Asia, with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="pnk-case-grid">
            {cases.map((c) => (
              <article className="pnk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pnk-case-sub">{c.sub}</p>
                <Image className="pnk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pnk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pnk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pnk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pnk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pnk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pnk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pnk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pnk-case-btns">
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
      <section className="section pnk-page">
        <div className="container">
          <div className="pnk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Pinkoi FAQs</h2>
            <p className="lead">Eight questions that come up in most Pinkoi conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pnk-page final-cta-blue pnk-cta">
        <div className="container">
          <h2>Find out what your design brand could do on Pinkoi</h2>
          <p className="lead">Book a Pinkoi audit. We will review originality, application readiness, catalogue, languages, pricing and cross-border delivery, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pnk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Pinkoi audit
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

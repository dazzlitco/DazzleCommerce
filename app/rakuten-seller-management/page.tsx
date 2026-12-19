import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Rakuten Ichiba Seller Management Agency | Japan",
  description: "Rakuten Ichiba seller management for Japan: shop-page customisation, Japanese product content, Rakuten Points promotions, RSL logistics, advertising and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/rakuten-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rakuten-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Rakuten Ichiba Seller Management Agency | Japan",
    description: "Rakuten Ichiba seller management for Japan: shop-page customisation, Japanese product content, Rakuten Points promotions, RSL logistics, advertising and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakuten Ichiba Seller Management Agency | Japan",
    description: "Rakuten Ichiba seller management for Japan: shop-page customisation, Japanese product content, Rakuten Points promotions, RSL logistics, advertising and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const copy = {
  "pill": "Rakuten Ichiba Seller Management",
  "h1": "Rakuten Ichiba Seller Management for Japan",
  "heroLead": "Japan's shop-based marketplace, where your storefront, Japanese content and points promotions matter as much as the product. We manage the shop, listings, advertising and logistics as one channel.",
  "auditBtn": "Book a Rakuten audit",
  "heroImg": "/images/international-ecommerce-expansion-marketplace-apac-aisle.webp",
  "heroAlt": "Asian retail aisle representing Rakuten Ichiba's Japanese marketplace",
  "probH2": "Rakuten Ichiba seller challenges we solve",
  "probLead": "Rakuten Ichiba rewards shops that invest in their storefront, Japanese content and customer care. Sellers who treat it like a listing feed usually stall before advertising is even relevant.",
  "svcH2": "Our Rakuten Ichiba services",
  "svcLead": "Eight services covering the whole shop. On Rakuten Ichiba, shop presentation and Japanese content quality gate everything else, so that is where the work starts.",
  "svcClosing": "Selling on other Japanese or global marketplaces too? Most of our clients do. See",
  "opsLead": "The weekly operational work: shop pages, product pages, promotions, delivery settings and customer communication, kept to Japanese service standards.",
  "opsClosing": "applied to your Rakuten Ichiba shop.",
  "catalogLead": "Catalog work on Rakuten Ichiba is content work. Detailed Japanese product pages, complete specifications and clear delivery information are what Japanese shoppers expect before ordering.",
  "catalogClosing": "A translated listing is not a Japanese product page. Content written for how Japanese shoppers read, compare and decide is usually the cheapest conversion available.",
  "organicH2": "Rakuten Ichiba search & organic visibility",
  "organicLead": "Rakuten Ichiba visibility weighs relevance, product-page quality, shop performance, price and points offers. Keywords in translated Japanese address only part of that.",
  "paidH2": "Rakuten Ichiba advertising & paid growth",
  "paidLead": "Paid placements on Rakuten Ichiba work best for shops whose pages already convert. We sequence spend around the platform's sale events and points campaigns.",
  "creativeLead": "Rich, detailed creative in Japanese: long-form product pages, specification graphics and shop banners for sale events. Eight asset types below, in the order they usually matter.",
  "convLead": "You do not control checkout, so optimization means everything upstream: the shop presentation, the product page, the points offer and the delivery promise.",
  "convClosing": "Japanese shoppers read the details — specifications, delivery timing, shop reviews. A thorough product page is not decoration here; it is the conversion mechanism.",
  "healthLead": "The monitoring layer. Shop performance, delivery reliability and customer communication affect visibility and repeat business directly on Rakuten Ichiba.",
  "campaignH2": "Campaigns, points & sale events",
  "campaignLead": "Rakuten Ichiba runs on a rhythm of sale events and points promotions. Participation, pricing and stock have to be planned ahead, with points costs counted in the margin.",
  "campaignClosing": "Points promotions look free to the shopper and are not free to the seller. Every campaign price is modelled with points, fees, logistics and returns in it.",
  "processH2": "Our Rakuten Ichiba growth process",
  "processLead": "Six steps. Shop presentation and Japanese content come first, because on Rakuten Ichiba nothing else performs until the shop itself is convincing.",
  "processClosing": "Advertising a shop with thin translated pages is the most common wasted spend on this platform. The shop and the content come first.",
  "fitH2": "Rakuten Ichiba services by business goal",
  "whyH2": "Why choose us for Rakuten Ichiba",
  "proofH2": "Rakuten Ichiba results & case studies",
  "faqH2": "Rakuten Ichiba FAQs",
  "faqLead": "Eight questions that come up in most Rakuten Ichiba conversations. More on",
  "ctaH2": "Find out what your Rakuten Ichiba shop is actually capable of",
  "ctaLead": "Book a Rakuten audit. We will review shop presentation, Japanese content quality, search visibility, advertising, points promotion economics and logistics, and tell you which two things to fix first — whether or not you hire us."
};

const faqs: Faq[] = [
  {
    "q": "What makes Rakuten Ichiba different from other marketplaces?",
    "a": "It is shop-based: each seller runs a customisable storefront, shoppers follow shops they trust, and the Rakuten Points ecosystem shapes buying behaviour. Presentation, content depth and service quality carry more weight than on listing-feed marketplaces."
  },
  {
    "q": "Do we really need Japanese content?",
    "a": "Yes, and properly written rather than machine-translated. Japanese shoppers expect detailed specifications, clear delivery information and careful presentation. Translated pages read as foreign and convert accordingly; native-quality content is a clear differentiator."
  },
  {
    "q": "What is Rakuten Super Logistics (RSL)?",
    "a": "RSL is Rakuten's fulfilment service: stock is stored and shipped through Rakuten's logistics network, supporting fast, reliable delivery. Whether it wins depends on your margins, product profile and existing Japan logistics, so we model it rather than assume it."
  },
  {
    "q": "How do Rakuten Ichiba fees work?",
    "a": "Shops generally pay a monthly plan fee plus system and category-related charges, with points promotion and advertising costs on top depending on participation. Exact costs depend on your plan and category, so we build your contribution model from your actual terms."
  },
  {
    "q": "How do Rakuten Points promotions affect margin?",
    "a": "Points are a real cost to the seller, whether standard or boosted during campaigns. Used well they drive conversion and repeat purchase; used blindly they quietly erase margin. We model points into every promotion price."
  },
  {
    "q": "Can overseas sellers sell on Rakuten Ichiba?",
    "a": "Cross-border routes exist, but Japanese-language shop operation, local delivery expectations and customer care in Japanese are effectively required to perform. We map the setup appropriate to your situation during onboarding."
  },
  {
    "q": "Can you manage Rakuten Ichiba alongside Amazon Japan?",
    "a": "Yes, and many sellers run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform's presentation and fee structures respected. See all platforms we support for the full list."
  },
  {
    "q": "Who owns the shop?",
    "a": "You do, always. We work under our own user permissions inside your shop. If the relationship ends, we remove our access and everything — shop pages, content, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Shop",
    "label": "Based marketplace"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Points",
    "label": "Loyalty ecosystem"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "JP",
    "label": "Japanese content"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "RSL",
    "label": "Rakuten logistics"
  }
];

const heroChecks = [
  "Japanese product pages written for Japanese shoppers, not translated and hoped over",
  "Shop-page customisation that builds a brand, not just a listing feed",
  "Points promotions and sale events modelled into margin before you commit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "A shop page that looks unfinished",
    "body": "A default storefront with no brand presentation, on a platform where shoppers choose shops, not just products."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Translated Japanese content",
    "body": "Machine-translated product pages in a market that reads detail closely and notices immediately."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Points costs unmodelled",
    "body": "Points promotions run for visibility with nobody counting what they do to contribution."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events missed",
    "body": "Major shopping events arriving without participation, stock or shop banners ready."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Thin product pages",
    "body": "Short descriptions and missing specifications where Japanese shoppers expect thorough detail."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise losing orders",
    "body": "Slow or unclear delivery information against shops offering fast, precise delivery windows."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising into weak pages",
    "body": "Paid traffic sent to product pages that do not convert, so spend leaks before it can work."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Customer care below local standard",
    "body": "Slow or templated responses in a market where service quality drives shop ratings and repeat orders."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Shop reviews drifting",
    "body": "Delivery and communication issues pulling shop evaluations down and suppressing repeat business."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without points maths",
    "body": "Prices set against competitors without counting points, fees and logistics in the margin."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Plan fees, system charges, points, logistics and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Rakuten Ichiba alongside another job, so sale-event deadlines get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Rakuten Ichiba Account Management",
    "href": "/ecommerce-management/",
    "body": "Shop operations, storefront settings, logistics configuration and the weekly rhythm that keeps the shop healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product pages, specifications, variants and catalog hygiene in Japanese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Rakuten Ichiba SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for Rakuten Ichiba search in Japanese, plus shop and category visibility."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Rakuten Ichiba Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Paid placements and campaign advertising, paced around sale events and points campaigns."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Points Management",
    "body": "Sale-event participation, points promotions, pricing and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Shop-page design, Japanese product-page creative, banners and campaign assets."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Shop presentation, product-page effectiveness, points offers and delivery promise."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and Japan growth planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Japanese search behaviour",
      "Competitor shop and price-position analysis",
      "Category and specification requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Product names built to Rakuten Ichiba conventions",
      "Specifications and usage detail completed in full",
      "Long-form Japanese product pages that answer buyer questions",
      "Delivery, returns and shop information presented clearly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product registration and page workflow management",
      "Category placement and shop taxonomy",
      "Variants and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Product-page quality and completeness tracking",
      "Search visibility by keyword and product",
      "Conversion rate by product and traffic source",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop account management — users, settings and notifications",
    "Product page creation, quality checks and issue resolution",
    "Pricing, points offers and promotion monitoring"
  ],
  [
    "Shop-page customisation — top page, categories and banners",
    "Operational monitoring — inactive, suppressed and out-of-stock items",
    "Inventory coordination including sale-event stock planning"
  ],
  [
    "Logistics management across RSL and seller fulfilment",
    "Performance reporting on sales, ad spend, shop evaluations and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Rakuten Ichiba search behaviour in Japanese",
    "Product-name optimization within limits and for mobile display",
    "Shop and category page visibility for browsing shoppers"
  ],
  [
    "Specification completeness, which feeds relevance and comparison",
    "Category and taxonomy placement",
    "Content quality — imagery, detail depth and page structure"
  ],
  [
    "Price and points-offer effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off page rewrite"
  ]
];

const paidLists: string[][] = [
  [
    "Paid placement structure by product, margin and intent",
    "Keyword and category targeting in Japanese",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around sale events and points campaigns",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Points promotion interaction with advertising modelled together",
    "Shop-level budget allocation across categories",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Shop performance and evaluation monitoring",
    "Product status — inactive, suppressed and restricted items",
    "Dispatch time and delivery performance against promise"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including sale-event stock cover",
    "Pricing and points-offer monitoring across competing shops"
  ],
  [
    "Product compliance and Japanese labelling requirements",
    "Invoicing, consumption tax and regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "Main product image example for a marketplace listing",
    "title": "Main product image"
  },
  {
    "img": "/images/shopee-tile-spec.webp",
    "alt": "Specification graphic example for a product page",
    "title": "Specification graphics"
  },
  {
    "img": "/images/lazada-tile-decoration.webp",
    "alt": "Shop decoration creative example for a storefront",
    "title": "Shop-page design"
  },
  {
    "img": "/images/shopee-tile-lifestyle.webp",
    "alt": "Lifestyle product image example in use",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/jumia-tile-size.webp",
    "alt": "Size and dimension reference image example",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/lazada-tile-promo.webp",
    "alt": "Sale promotion banner creative example",
    "title": "Sale-event banners"
  },
  {
    "img": "/images/jumia-tile-store.webp",
    "alt": "Storefront page creative example",
    "title": "Shop top page"
  },
  {
    "img": "/images/lazada-tile-live.webp",
    "alt": "Live shopping presentation example",
    "title": "Live & video content"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Rakuten Ichiba guidelines",
    "Specification graphics that answer pre-purchase questions in Japanese",
    "Long-form product-page creative with detail Japanese shoppers expect",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and dimension references presented precisely",
    "Sale-event and points-campaign banners produced ahead of deadlines",
    "Shop top page and category creative maintained across peaks",
    "Product video and live content where the category supports it"
  ]
];

const journeyLabels = [
  "Shop discovery",
  "Product page",
  "Order placed",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price and points-offer competitiveness",
      "Product names and specifications aligned to buying intent",
      "Variant and set/bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Shop top page and brand presentation",
      "Product-page depth, imagery and specification clarity",
      "Delivery timing and shipping-cost clarity"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Shop evaluations, reviews and service signals",
      "Returns, warranty and authenticity assurances",
      "Careful Japanese communication throughout"
    ]
  },
  {
    "title": "Repeat Purchase",
    "items": [
      "Points ecosystem used to encourage return visits",
      "Shop following and repeat-buyer communication",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Sale event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Platform Calendar",
    "items": [
      "Major sale-event and seasonal campaign planning",
      "Points campaign timing and participation decisions",
      "Stock and cash-flow planning against forecast event volume"
    ]
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Points & Promotion Mechanics",
    "items": [
      "Points promotions with modelled cost to margin",
      "Coupons, set offers and bundle construction",
      "Price-competitiveness monitoring against competing shops"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for sale events",
      "Category and campaign placement where available",
      "Shop banners and product-page refresh in Japanese"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after fees, points, logistics and returns",
      "Stock reconciliation and clearance planning",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop presentation, Japanese content quality, search visibility, advertising, points economics, logistics and customer care. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research in Japanese, competitor shop analysis, plus a contribution model with plan fees, system charges, points and logistics in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the sale-event calendar, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Rebuild the shop pages and Japanese product content before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Paid placements structured and paced to the calendar, scaled into sale events and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Shop evaluations, returns and contribution monitored weekly, then scaling — more SKUs, RSL where it earns its place, or deeper points campaigns."
  }
];

const fitRows = [
  {
    "goal": "Launch on Rakuten Ichiba",
    "fit": "Shop setup, storefront customisation, Japanese catalog build and a launch plan."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Rakuten Ichiba SEO — Japanese keyword research, specification completion and page quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Product-page optimization plus advertising plus sale-event participation, in that order."
  },
  {
    "goal": "Win the sale events",
    "fit": "Campaign management — participation, points promotions, pricing, stock and banners."
  },
  {
    "goal": "Build repeat purchase",
    "fit": "Shop presentation, points strategy and customer communication that bring shoppers back."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Fix Japanese content",
    "fit": "Native-quality product pages and shop copy replacing translated listings."
  },
  {
    "goal": "Decide on logistics",
    "fit": "RSL versus seller fulfilment modelled on fees, delivery promise and returns."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Japanese Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "Shop Presentation First",
    "items": []
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Points Economics Modelled",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sale-Event Calendar Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Marketplace Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Rakuten Ichiba behaves differently from listing-feed marketplaces, and we work to how it actually presents, ranks and sells.",
  "Japanese copy and creative written for Japanese shoppers, not translated from another market's listings.",
  "Shop top page, categories and banners treated as conversion assets, because on this platform they are.",
  "Points promotions costed into every price, so campaigns build repeat purchase without erasing margin.",
  "Sale events and points campaigns planned ahead rather than reacted to at the deadline.",
  "Search terms, shop data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after plan fees, system charges, points, logistics and returns — less flattering, more useful.",
  "Rakuten Ichiba alongside Amazon Japan and your own store, on one Japan strategy."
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
    "name": "Kitchenware brand",
    "sub": "Rakuten Ichiba Japan — kitchenware",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Kitchenware products photographed for Japanese product pages",
    "gallery": "Kitchenware product pages",
    "challenge": "A default shop page and translated listings that Japanese shoppers scrolled past.",
    "services": "Shop customisation, Japanese content and catalog management.",
    "strategy": "Rebuild the shop top page and product pages in native-quality Japanese with full specifications and delivery clarity.",
    "result": "A shop that presents as a brand, with product pages that answer the questions Japanese shoppers actually ask.",
    "metrics": [
      {
        "value": "Rebuilt",
        "label": "Shop page"
      },
      {
        "value": "Native",
        "label": "JP content"
      },
      {
        "value": "Complete",
        "label": "Specifications"
      }
    ]
  },
  {
    "name": "Supplements label",
    "sub": "Rakuten Ichiba Japan — health & supplements",
    "img": "/images/shopee-case-nutriblend.webp",
    "alt": "Supplement products arranged for marketplace photography",
    "gallery": "Supplements campaign banners",
    "challenge": "Points promotions run for visibility with no model of what they cost.",
    "services": "Points strategy, campaign management and analytics.",
    "strategy": "Cost points into every promotion price and concentrate boosted-points activity in sale-event windows.",
    "result": "Campaigns that build repeat purchase through the points ecosystem while staying profitable after all costs.",
    "metrics": [
      {
        "value": "Modelled",
        "label": "Points cost"
      },
      {
        "value": "Planned",
        "label": "Sale events"
      },
      {
        "value": "Repeat",
        "label": "Purchase focus"
      }
    ]
  },
  {
    "name": "Home goods seller",
    "sub": "Rakuten Ichiba Japan — home & living",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Home goods products photographed for marketplace listings",
    "gallery": "Home goods shop creative",
    "challenge": "Seller fulfilment with unclear delivery timing, losing orders to shops with precise delivery promises.",
    "services": "Logistics strategy, operations and advertising.",
    "strategy": "Assess Rakuten Super Logistics against seller fulfilment, then present delivery timing clearly on every page.",
    "result": "A clearer, faster delivery promise on core lines and advertising spend directed at pages that convert.",
    "metrics": [
      {
        "value": "RSL",
        "label": "Assessed"
      },
      {
        "value": "Clearer",
        "label": "Delivery"
      },
      {
        "value": "Focused",
        "label": "Ad spend"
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
    <div className="rak-card-head">
      <span className="rak-tile rak-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rak-list-card">
      <div className="rak-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RakutenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rak-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">{copy.pill}</Pill>
              <h1>{copy.h1}</h1>
              <p className="lead">{copy.heroLead}</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rak-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> {copy.auditBtn}
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rak-hero-imgcol">
              <div className="hero-img">
                <Image
                  src={copy.heroImg}
                  alt={copy.heroAlt}
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rak-hero-stats">
                {heroStats.map((s) => (
                  <div className="rak-hero-stat" key={s.label}>
                    <span className="rak-hero-stat-icon">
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
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>{copy.probH2}</h2>
            <p className="lead">{copy.probLead}</p>
          </div>
          <div className="rak-prob-grid">
            {problems.map((p) => (
              <article className="rak-prob-card" key={p.title}>
                <span className="rak-tile rak-tile-orange rak-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>{copy.svcH2}</h2>
            <p className="lead">{copy.svcLead}</p>
          </div>
          <div className="rak-services-grid">
            {services.map((s) => (
              <article className="rak-service-card" key={s.num}>
                <p className="rak-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="rak-closing">
            {copy.svcClosing}{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">{copy.opsLead}</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rak-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, {copy.opsClosing}
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">{copy.catalogLead}</p>
          </div>
          <div className="rak-ops-grid">
            {catalogCards.map((c) => (
              <article className="rak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rak-closing">{copy.catalogClosing}</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>{copy.organicH2}</h2>
            <p className="lead">{copy.organicLead}</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rak-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>{copy.paidH2}</h2>
            <p className="lead">{copy.paidLead}</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rak-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">{copy.creativeLead}</p>
          </div>
          <div className="rak-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rak-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rak-bullets-card">
            <div className="rak-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rak-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rak-page rak-navy">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">{copy.convLead}</p>
          </div>
          <div className="rak-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rak-journey-item">
                <h4 className="rak-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right rak-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rak-conv-grid">
            {conversionCards.map((c) => (
              <article className="rak-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rak-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rak-closing rak-closing-navy">{copy.convClosing}</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">{copy.healthLead}</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>{copy.campaignH2}</h2>
            <p className="lead">{copy.campaignLead}</p>
          </div>
          <div className="rak-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rak-timeline-item">
                <h4 className="rak-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right rak-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rak-ops-grid">
            {campaignCards.map((c) => (
              <article className="rak-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rak-closing">{copy.campaignClosing}</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>{copy.processH2}</h2>
            <p className="lead">{copy.processLead}</p>
          </div>
          <div className="rak-steps-grid">
            {steps.map((s) => (
              <article className="rak-step-card" key={s.num}>
                <p className="rak-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="rak-closing">{copy.processClosing}</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>{copy.fitH2}</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="rak-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`rak-compare-row${i % 2 === 1 ? " rak-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>{copy.whyH2}</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="rak-why-grid">
            {whyUs.map((w, i) => (
              <article className="rak-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>{copy.proofH2}</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="rak-case-grid">
            {cases.map((c) => (
              <article className="rak-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="rak-case-sub">{c.sub}</p>
                <Image
                  className="rak-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="rak-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rak-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rak-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rak-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rak-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rak-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rak-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rak-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section rak-page">
        <div className="container">
          <div className="rak-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>{copy.faqH2}</h2>
            <p className="lead">
              {copy.faqLead}{" "}
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rak-page final-cta-blue rak-cta">
        <div className="container">
          <h2>{copy.ctaH2}</h2>
          <p className="lead">{copy.ctaLead}</p>
          <div className="btn-row rak-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> {copy.auditBtn}
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

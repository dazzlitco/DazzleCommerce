import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Trendyol Seller Management Agency | Türkiye, EU & Gulf",
  description: "Trendyol seller management for Türkiye and its European and Gulf expansion markets: fashion-led listings, Trendyol Express logistics, campaigns, advertising and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/trendyol-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/trendyol-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Trendyol Seller Management Agency | Türkiye, EU & Gulf",
    description: "Trendyol seller management for Türkiye and its European and Gulf expansion markets: fashion-led listings, Trendyol Express logistics, campaigns, advertising and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trendyol Seller Management Agency | Türkiye, EU & Gulf",
    description: "Trendyol seller management for Türkiye and its European and Gulf expansion markets: fashion-led listings, Trendyol Express logistics, campaigns, advertising and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const copy = {
  "pill": "Trendyol Seller Management",
  "h1": "Trendyol Seller Management for Türkiye, Europe and the Gulf",
  "heroLead": "Türkiye's fashion-led marketplace, now selling across Europe and the Gulf. We manage listings, campaign participation, Trendyol Express logistics, advertising and returns as one channel.",
  "auditBtn": "Book a Trendyol audit",
  "heroImg": "/images/uk-ind-fashion.webp",
  "heroAlt": "Fashion retail clothing rail representing Trendyol's fashion strength",
  "probH2": "Trendyol seller challenges we solve",
  "probLead": "Trendyol moves fast: frequent campaigns, fashion-led discovery and shoppers who compare constantly. Sellers fall behind on content freshness, pricing and delivery long before the product is the problem.",
  "svcH2": "Our Trendyol services",
  "svcLead": "Eight services covering the whole store. On Trendyol, campaign readiness and listing quality decide how much of the platform's traffic you actually capture.",
  "svcClosing": "Selling on other marketplaces in the region too? Most of our clients do. See",
  "opsLead": "The weekly operational work: listings, pricing, campaign participation, delivery performance and returns, kept moving at Trendyol's pace.",
  "opsClosing": "applied to your Trendyol seller account.",
  "catalogLead": "Catalog work on Trendyol is about freshness and completeness: rich attributes, current imagery and accurate sizing are what keep products discoverable in a fashion-led feed.",
  "catalogClosing": "On a platform built around discovery, a stale catalog quietly disappears. Regular listing refreshes are usually the cheapest visibility available.",
  "organicH2": "Trendyol search & organic visibility",
  "organicLead": "Trendyol visibility weighs relevance, content quality, price competitiveness, delivery speed and seller performance. Keywords alone address one of five.",
  "paidH2": "Trendyol advertising & paid growth",
  "paidLead": "Advertising on Trendyol works hardest around campaign moments and new-season drops. We pace spend to the platform's rhythm rather than running a flat budget all year.",
  "creativeLead": "Fashion-first creative: on-model imagery, size guidance and campaign assets refreshed at the platform's pace. Eight asset types below, in the order they usually matter.",
  "convLead": "You do not control checkout, so optimization means everything upstream: the offer, the size guidance, the delivery promise and how clearly the listing sets expectations.",
  "convClosing": "In fashion, most returns are expectation gaps — sizing, fabric, colour, fit. Accurate listings are worth more to margin than an equivalent gain in traffic.",
  "healthLead": "The monitoring layer. Seller performance, delivery speed and return rates affect visibility and campaign access directly on Trendyol.",
  "campaignH2": "Campaigns, promotions & platform peaks",
  "campaignLead": "Trendyol's calendar is campaign-driven, from seasonal fashion moments to major sale events. Participation, pricing and stock have to be planned ahead, not improvised.",
  "campaignClosing": "Campaigns reward prepared sellers and punish improvised discounting. Pricing is modelled with commission, logistics and returns in it before any deal is agreed.",
  "processH2": "Our Trendyol growth process",
  "processLead": "Six steps. Listing quality and campaign readiness come first, because on Trendyol traffic follows sellers who are ready for the platform's moments.",
  "processClosing": "Advertising a catalog with weak sizing information and stale imagery is the most common wasted spend on this platform. The listings come first.",
  "fitH2": "Trendyol services by business goal",
  "whyH2": "Why choose us for Trendyol",
  "proofH2": "Trendyol results & case studies",
  "faqH2": "Trendyol FAQs",
  "faqLead": "Eight questions that come up in most Trendyol conversations. More on",
  "ctaH2": "Find out what your Trendyol store is actually capable of",
  "ctaLead": "Book a Trendyol audit. We will review account health, listing quality, campaign history, advertising, logistics setup and return economics, and tell you which two things to fix first — whether or not you hire us."
};

const faqs: Faq[] = [
  {
    "q": "Which Trendyol markets do you cover?",
    "a": "Türkiye as the home market, plus Trendyol's expansion markets in Europe and the Gulf where your category and logistics allow. Each market differs in language, price expectations and delivery, so expansion is planned market by market."
  },
  {
    "q": "Is Trendyol only for fashion?",
    "a": "Fashion is its strength and where discovery behaviour is strongest, but the platform sells across many categories including home, beauty, electronics and grocery-adjacent ranges. The fashion-led merchandising style still shapes how products are presented, whatever the category."
  },
  {
    "q": "What is Trendyol Express?",
    "a": "Trendyol Express is the platform's own logistics network, handling delivery (and in some setups fulfilment) for seller orders. Faster, more predictable delivery generally helps conversion and seller performance; whether it wins on contribution depends on your products and existing logistics, so we model it."
  },
  {
    "q": "How do Trendyol fees work?",
    "a": "Sellers generally pay category-based commission, with logistics and campaign participation costs depending on the services used. Exact rates vary by category and market, so we build your contribution model from your actual terms rather than quoting generic figures."
  },
  {
    "q": "Why are our returns so high?",
    "a": "In fashion-led categories it is usually sizing, fit, fabric or colour expectations set by the listing. Clearer size guidance, honest imagery and complete specifications reduce returns more reliably than any post-purchase process."
  },
  {
    "q": "How important are campaigns?",
    "a": "Very. Trendyol's traffic concentrates around campaign moments, and participation affects visibility beyond the event itself. Stock, pricing and creative need to be ready before each window, which means planning to the platform calendar."
  },
  {
    "q": "Can you manage Trendyol alongside other marketplaces?",
    "a": "Yes. Catalog, pricing and campaign calendars benefit from being planned together across channels, with each platform's mechanics respected. See all platforms we support for the full list."
  },
  {
    "q": "Who owns the seller account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion",
    "label": "Led discovery"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "TR+",
    "label": "EU & Gulf reach"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Express",
    "label": "Trendyol logistics"
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Campaign",
    "label": "Driven calendar"
  }
];

const heroChecks = [
  "Listings built for fashion-led discovery, with sizing and fabric detail done properly",
  "Campaign participation planned ahead, with pricing modelled after all costs",
  "Trendyol Express versus seller logistics assessed on delivery promise and margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion listings that don't sell the fit",
    "body": "Flat product shots with no sizing, fabric or fit guidance in a category where those details decide the order."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating the margin",
    "body": "High return rates absorbed as a fashion cost rather than diagnosed as a listing-accuracy problem."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Campaign windows missed",
    "body": "Major sale moments arriving without participation, stock or creative ready."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise losing orders",
    "body": "Slow or unpredictable delivery against competitors using faster logistics options."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete attributes",
    "body": "Size, colour and material fields left blank, so products miss filtered browsing where much of the traffic sits."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discounting without a model",
    "body": "Campaign prices agreed without commission, logistics and returns counted, so busy weeks lose money."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising on a flat budget",
    "body": "The same spend in a quiet week and during a major campaign, which is exactly backwards."
  },
  {
    "icon": "fa-solid fa-image",
    "title": "Stale creative",
    "body": "Last season's imagery still running while the platform's feed rewards fresh content."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Seller performance drifting",
    "body": "Late dispatch, cancellations and returns pulling performance below the level where visibility suffers."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Expansion markets ignored",
    "body": "Türkiye managed well while European and Gulf demand goes unserved, or entered without local pricing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, logistics, campaign costs and returns living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Trendyol alongside another job, so campaign deadlines get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Trendyol Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller account operations, store settings, logistics configuration and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product listing, attributes, variants, sizing information and catalog freshness."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Trendyol SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for Trendyol search and category browsing."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Trendyol Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored placements and campaign advertising, paced around the platform calendar."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Sale-event participation, pricing, stock planning and post-campaign analysis."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Fashion imagery, size guidance graphics, campaign assets and storefront creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Listing effectiveness, offer presentation, delivery promise and returns reduction."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and expansion-market planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research for Trendyol search behaviour",
      "Competitor listing and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to Trendyol conventions",
      "Size, fabric and specification detail completed in full",
      "Descriptions that set expectations and reduce returns",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product listing and approval workflow management",
      "Category placement and product taxonomy",
      "Variants, sizes and catalog structure",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Listing freshness and seasonal refresh cycles",
      "Search visibility by keyword and product",
      "Conversion and return rate by product",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — users, settings and notifications",
    "Listing creation, quality checks and issue resolution",
    "Pricing, promotions and offer monitoring"
  ],
  [
    "Storefront and collection management where eligible",
    "Operational monitoring — inactive, suppressed and out-of-stock items",
    "Inventory coordination including campaign stock planning"
  ],
  [
    "Logistics management across Trendyol Express and seller delivery",
    "Performance reporting on sales, ad spend, seller performance and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Trendyol search behaviour",
    "Title optimization within limits and for mobile truncation",
    "Category and collection placement for discovery browsing"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Size, colour and material data completed in full",
    "Content quality — imagery, specifications and description depth"
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Competitor visibility tracking by keyword and category",
    "Ongoing optimization cycles rather than a one-off listing rewrite"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement structure by product, margin and intent",
    "Keyword and product targeting for search and category pages",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around campaign moments and seasonal drops",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Discount and campaign interaction with advertising modelled together",
    "Budget split across Türkiye and expansion markets",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Seller performance monitoring against platform thresholds",
    "Listing status — inactive, suppressed and restricted items",
    "Dispatch time and logistics handover performance"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including campaign stock cover",
    "Pricing and offer monitoring across competing sellers"
  ],
  [
    "Brand authorisation and category compliance maintenance",
    "Invoicing and market-specific regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-hero.webp",
    "alt": "Hero fashion image example for a marketplace listing",
    "title": "Main product image"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Fabric and detail close-up image example",
    "title": "Detail & fabric shots"
  },
  {
    "img": "/images/shopee-tile-variation.webp",
    "alt": "Colour and size variation image example",
    "title": "Variation images"
  },
  {
    "img": "/images/jumia-tile-lifestyle.webp",
    "alt": "Lifestyle fashion image example worn in context",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "Size guidance image example for apparel",
    "title": "Size guidance"
  },
  {
    "img": "/images/lazada-tile-campaign.webp",
    "alt": "Sale campaign creative example",
    "title": "Campaign creative"
  },
  {
    "img": "/images/shopee-tile-decoration.webp",
    "alt": "Storefront decoration creative example",
    "title": "Storefront creative"
  },
  {
    "img": "/images/etsy-tile-video.webp",
    "alt": "Product video example for a fashion listing",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "On-model and flat imagery meeting Trendyol guidelines",
    "Size and fit guidance that answers the questions causing returns",
    "Fabric, colour and detail shots presented honestly",
    "Lifestyle imagery establishing context and styling"
  ],
  [
    "Seasonal refreshes timed to the fashion calendar",
    "Campaign creative produced ahead of participation deadlines",
    "Storefront and collection creative maintained across peaks",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Order placed",
  "Kept, not returned"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against comparable offers",
      "Titles and attributes aligned to buying intent",
      "Variant, size and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Size, fit and fabric clarity",
      "Delivery promise and logistics presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller ratings, reviews and store credibility signals",
      "Returns process clarity",
      "Brand presentation in a promotion-heavy feed"
    ]
  },
  {
    "title": "Keeping the Order",
    "items": [
      "Listing accuracy to reduce fashion returns",
      "Honest colour and fabric representation",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Campaign window",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Platform Calendar",
    "items": [
      "Seasonal fashion moments and major sale-event planning",
      "New-season drop timing and collection launches",
      "Stock and cash-flow planning against forecast campaign volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Campaign participation with modelled pricing",
      "Seller-funded discounts, coupons and bundle construction",
      "Price-competitiveness monitoring against comparable offers"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Advertising budget scaling for campaign windows",
      "Category and campaign page placement where available",
      "Storefront and campaign asset refresh"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after discount, commission, logistics and returns",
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
    "body": "Account health, listing quality, search visibility, advertising, campaign history, logistics setup and return economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research, competitor and price-position analysis, plus a contribution model with commission, logistics, campaign costs and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan built around the platform calendar, with named owners, target metrics and stock planning per market."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Refresh the catalog, complete attributes and sizing, and rebuild creative before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Advertising structured and paced to the calendar, scaled hard into campaign windows and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller performance, returns and contribution monitored weekly, then scaling — more SKUs, expansion markets, or deeper campaign participation."
  }
];

const fitRows = [
  {
    "goal": "Launch on Trendyol",
    "fit": "Account setup, catalog listing, logistics configuration and a launch plan."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Trendyol SEO — keyword research, attribute completion and content freshness work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus advertising plus campaign participation, in that order."
  },
  {
    "goal": "Win the campaign windows",
    "fit": "Campaign management — participation, pricing, stock and assets planned ahead."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — sizing guidance, listing accuracy and expectation setting."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Advertising restructure — targeting, bids and calendar-aware budget pacing."
  },
  {
    "goal": "Expand beyond Türkiye",
    "fit": "European and Gulf market entry with local pricing, language and logistics planning."
  },
  {
    "goal": "Speed up delivery",
    "fit": "Trendyol Express versus seller logistics assessed on promise, performance and margin."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Marketplace-Focused Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion-Led Merchandising",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "We Treat Returns as Economics",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Logistics Modelled, Not Assumed",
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
  "Trendyol behaves differently from Western marketplaces, and we work to how it actually discovers, ranks and sells.",
  "Listings and creative built for fashion-led browsing, with sizing and fabric detail treated as conversion content.",
  "Sale events and seasonal moments planned ahead rather than reacted to at the deadline.",
  "Return rate is diagnosed and reduced rather than absorbed, because it decides whether the channel is profitable.",
  "Trendyol Express versus seller delivery decided on modelled contribution, not on instinct.",
  "Search terms, campaign data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, logistics, campaign costs and returns — less flattering, more useful.",
  "Trendyol alongside other regional and global marketplaces, on one catalog strategy."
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
    "name": "Apparel label",
    "sub": "Trendyol Türkiye — women's fashion",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Women's fashion products photographed for marketplace listings",
    "gallery": "Apparel listing imagery",
    "challenge": "Strong products with weak size guidance, so returns were quietly consuming the margin on every campaign.",
    "services": "Listing management, creative and conversion optimization.",
    "strategy": "Rebuild size and fit content, refresh on-model imagery and complete every attribute before the next campaign window.",
    "result": "Fewer expectation-driven returns, steadier conversion and campaign participation that stays profitable.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Complete",
        "label": "Sizing data"
      },
      {
        "value": "Ready",
        "label": "Campaigns"
      }
    ]
  },
  {
    "name": "Beauty brand",
    "sub": "Trendyol Türkiye & Gulf — beauty",
    "img": "/images/marketplace-management-marketing-aurelia-studio.webp",
    "alt": "Beauty products arranged for a marketplace campaign shoot",
    "gallery": "Beauty campaign creative",
    "challenge": "Selling well in Türkiye with no plan for the Gulf expansion markets the platform was opening.",
    "services": "Expansion strategy, account management and advertising.",
    "strategy": "Sequence market entry with local pricing and logistics, reusing the proven catalog with localised content.",
    "result": "Live in expansion markets on a planned basis, with pricing and delivery set up per market.",
    "metrics": [
      {
        "value": "TR+Gulf",
        "label": "Markets"
      },
      {
        "value": "Local",
        "label": "Pricing"
      },
      {
        "value": "Live",
        "label": "Expansion"
      }
    ]
  },
  {
    "name": "Home textiles seller",
    "sub": "Trendyol Türkiye — home & living",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "Home textile products photographed for marketplace listings",
    "gallery": "Home textiles storefront",
    "challenge": "A flat advertising budget all year, under-funded during campaign windows and over-funded between them.",
    "services": "Advertising, campaign management and analytics.",
    "strategy": "Make the budget breathe with the platform calendar and restructure campaigns by margin band.",
    "result": "Spend concentrated where the traffic is, with clearer contribution after commission, logistics and returns.",
    "metrics": [
      {
        "value": "Paced",
        "label": "Ad spend"
      },
      {
        "value": "Clear",
        "label": "Contribution"
      },
      {
        "value": "Planned",
        "label": "Campaigns"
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
    <div className="trd-card-head">
      <span className="trd-tile trd-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="trd-list-card">
      <div className="trd-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TrendyolSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero trd-page">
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
              <div className="btn-row trd-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> {copy.auditBtn}
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="trd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src={copy.heroImg}
                  alt={copy.heroAlt}
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="trd-hero-stats">
                {heroStats.map((s) => (
                  <div className="trd-hero-stat" key={s.label}>
                    <span className="trd-hero-stat-icon">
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
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>{copy.probH2}</h2>
            <p className="lead">{copy.probLead}</p>
          </div>
          <div className="trd-prob-grid">
            {problems.map((p) => (
              <article className="trd-prob-card" key={p.title}>
                <span className="trd-tile trd-tile-orange trd-tile-lg">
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
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>{copy.svcH2}</h2>
            <p className="lead">{copy.svcLead}</p>
          </div>
          <div className="trd-services-grid">
            {services.map((s) => (
              <article className="trd-service-card" key={s.num}>
                <p className="trd-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="trd-closing">
            {copy.svcClosing}{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">{copy.opsLead}</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="trd-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, {copy.opsClosing}
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">{copy.catalogLead}</p>
          </div>
          <div className="trd-ops-grid">
            {catalogCards.map((c) => (
              <article className="trd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trd-closing">{copy.catalogClosing}</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>{copy.organicH2}</h2>
            <p className="lead">{copy.organicLead}</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="trd-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>{copy.paidH2}</h2>
            <p className="lead">{copy.paidLead}</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="trd-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">{copy.creativeLead}</p>
          </div>
          <div className="trd-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="trd-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="trd-bullets-card">
            <div className="trd-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="trd-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section trd-page trd-navy">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">{copy.convLead}</p>
          </div>
          <div className="trd-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="trd-journey-item">
                <h4 className="trd-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right trd-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trd-conv-grid">
            {conversionCards.map((c) => (
              <article className="trd-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list trd-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="trd-closing trd-closing-navy">{copy.convClosing}</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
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
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>{copy.campaignH2}</h2>
            <p className="lead">{copy.campaignLead}</p>
          </div>
          <div className="trd-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="trd-timeline-item">
                <h4 className="trd-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right trd-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="trd-ops-grid">
            {campaignCards.map((c) => (
              <article className="trd-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="trd-closing">{copy.campaignClosing}</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>{copy.processH2}</h2>
            <p className="lead">{copy.processLead}</p>
          </div>
          <div className="trd-steps-grid">
            {steps.map((s) => (
              <article className="trd-step-card" key={s.num}>
                <p className="trd-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="trd-closing">{copy.processClosing}</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>{copy.fitH2}</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="trd-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`trd-compare-row${i % 2 === 1 ? " trd-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>{copy.whyH2}</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="trd-why-grid">
            {whyUs.map((w, i) => (
              <article className="trd-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>{copy.proofH2}</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="trd-case-grid">
            {cases.map((c) => (
              <article className="trd-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="trd-case-sub">{c.sub}</p>
                <Image
                  className="trd-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="trd-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="trd-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="trd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="trd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="trd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="trd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="trd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row trd-case-btns">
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
      <section className="section trd-page">
        <div className="container">
          <div className="trd-head">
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
      <section className="section trd-page final-cta-blue trd-cta">
        <div className="container">
          <h2>{copy.ctaH2}</h2>
          <p className="lead">{copy.ctaLead}</p>
          <div className="btn-row trd-cta-btns">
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

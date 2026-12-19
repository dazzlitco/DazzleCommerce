import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kaufland Seller Management Agency | DE, AT, CZ, SK & PL",
  description: "Kaufland seller management across Germany, Austria, Czechia, Slovakia and Poland: multilingual listings, Fulfillment by Kaufland, advertising, pricing and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/kaufland-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kaufland-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kaufland Seller Management Agency | DE, AT, CZ, SK & PL",
    description: "Kaufland seller management across Germany, Austria, Czechia, Slovakia and Poland: multilingual listings, Fulfillment by Kaufland, advertising, pricing and growth.",
    modifiedTime: "2026-09-04T08:35:48-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaufland Seller Management Agency | DE, AT, CZ, SK & PL",
    description: "Kaufland seller management across Germany, Austria, Czechia, Slovakia and Poland: multilingual listings, Fulfillment by Kaufland, advertising, pricing and growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const copy = {
  "pill": "Kaufland Seller Management",
  "h1": "Kaufland Seller Management for Germany, Austria, Czechia, Slovakia and Poland",
  "heroLead": "One seller account, five European marketplaces, four listing languages. We manage catalog, multilingual content, Fulfillment by Kaufland, pricing and advertising as a single cross-border operation.",
  "auditBtn": "Book a Kaufland audit",
  "heroImg": "/images/international-ecommerce-expansion-market-europe.webp",
  "heroAlt": "European city shopping street representing Kaufland's European marketplaces",
  "probH2": "Kaufland seller challenges we solve",
  "probLead": "Kaufland rewards complete product data, local-language listings and dependable delivery. Most underperforming sellers are held back by catalog quality and translation long before advertising matters.",
  "svcH2": "Our Kaufland services",
  "svcLead": "Eight services covering the whole store. On Kaufland, product data quality and language coverage decide how much of the five-marketplace reach you actually get.",
  "svcClosing": "Selling on other European marketplaces too? Most of our clients do. See",
  "opsLead": "The weekly operational work across five storefronts: listings, offers, delivery settings and performance, kept consistent market by market.",
  "opsClosing": "applied to your Kaufland seller account.",
  "catalogLead": "Catalog work on Kaufland is data work. Complete attributes, correct categorisation and properly localised titles are what make a product findable in each marketplace.",
  "catalogClosing": "A product listed only in German is invisible to most shoppers in Prague, Bratislava and Warsaw. Language coverage is usually the cheapest reach available on this platform.",
  "organicH2": "Kaufland search & organic visibility",
  "organicLead": "Kaufland search weighs relevance, product data completeness, price and delivery promise. Keywords in the wrong language address none of those in four of the five markets.",
  "paidH2": "Kaufland advertising & paid growth",
  "paidLead": "Sponsored Product Ads work best on listings that already convert in the local language. We sequence spend by marketplace rather than spreading one budget thinly across five.",
  "creativeLead": "Imagery and graphics localised per marketplace, with specification content that answers the questions European shoppers ask before ordering. Eight asset types below, in the order they usually matter.",
  "convLead": "You do not control checkout, so optimization means everything upstream: the offer, the delivery promise, the price including shipping, and how clearly the listing sets expectations.",
  "convClosing": "In markets with strong consumer-protection expectations, a clear listing is not decoration. Accurate specifications and honest delivery times are what keep returns and complaints down.",
  "healthLead": "The monitoring layer. Seller performance, delivery reliability and listing quality affect visibility and offer placement across every Kaufland marketplace you sell in.",
  "campaignH2": "Campaigns, promotions & seasonal peaks",
  "campaignLead": "European retail peaks are shared but not identical: Black Week, Christmas and seasonal category moments land differently in each of the five markets, and promotions need local pricing.",
  "campaignClosing": "A promotion that works in Germany can quietly lose money in Poland once shipping, returns and currency are counted. Campaign pricing is modelled per marketplace, not copied across.",
  "processH2": "Our Kaufland growth process",
  "processLead": "Six steps. Product data and language coverage come first, because on Kaufland nothing else can perform until the catalog is complete in each market.",
  "processClosing": "Advertising a catalog that only exists in one language is the most common wasted spend on this platform. The listings come first, in every language you sell in.",
  "fitH2": "Kaufland services by business goal",
  "whyH2": "Why choose us for Kaufland",
  "proofH2": "Kaufland results & case studies",
  "faqH2": "Kaufland FAQs",
  "faqLead": "Eight questions that come up in most Kaufland conversations. More on",
  "ctaH2": "Find out what your Kaufland store is actually capable of",
  "ctaLead": "Book a Kaufland audit. We will review account health, catalog completeness, listing quality in each language, fulfilment setup, advertising and pricing, and tell you which two things to fix first — whether or not you hire us."
};

const faqs: Faq[] = [
  {
    "q": "Which Kaufland marketplaces do you cover?",
    "a": "Germany, Austria, Czechia, Slovakia and Poland. The seller account and much of the tooling are shared, but language, price sensitivity, delivery expectations and category demand differ, so each marketplace gets its own plan."
  },
  {
    "q": "Do listings really need local-language content?",
    "a": "Yes. Shoppers search in German, Czech, Slovak and Polish, and a listing that only exists in one language is effectively absent from the other marketplaces. Proper localisation, rather than machine translation, is one of the clearest differentiators available here."
  },
  {
    "q": "What is Fulfillment by Kaufland and should we use it?",
    "a": "Fulfillment by Kaufland (FBK) is Kaufland's own fulfilment service: you send stock in and Kaufland stores, picks, packs and ships orders. Whether it wins depends on your margins, product size, existing logistics and how much the delivery promise is worth in your category. We model it per marketplace rather than assume it."
  },
  {
    "q": "How do Kaufland fees work?",
    "a": "Sellers generally pay a monthly base fee plus a sales commission that varies by category, with fulfilment fees on top if you use FBK. Exact rates depend on category and setup, so we build your contribution model from your actual fee schedule rather than quoting generic figures."
  },
  {
    "q": "Why are our products not showing up in search?",
    "a": "Usually incomplete product data: missing attributes, thin titles, wrong categorisation or missing language versions. Kaufland search and filtering rely heavily on structured data, so gaps there suppress visibility before price or advertising enter the picture."
  },
  {
    "q": "Can you manage Kaufland alongside Amazon in Europe?",
    "a": "Yes, and many sellers run both. Catalog, pricing and campaign calendars benefit from being planned together, with each platform's data requirements and fee structures respected. See all platforms we support for the full list."
  },
  {
    "q": "What do we need to start selling cross-border?",
    "a": "A registered business, tax and VAT arrangements appropriate to the markets you sell into, compliant product information for each country, and a delivery and returns setup that meets local consumer expectations. We map the requirements for your situation during onboarding."
  },
  {
    "q": "Who owns the seller account?",
    "a": "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything — listings, creative, campaigns, documentation — stays with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "5",
    "label": "Marketplaces covered"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "4",
    "label": "Listing languages"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "FBK",
    "label": "Fulfillment by Kaufland"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "EU",
    "label": "Cross-border growth"
  }
];

const heroChecks = [
  "Listings written in German, Czech, Slovak and Polish, not auto-translated and hoped over",
  "Fulfillment by Kaufland versus merchant fulfilment modelled per marketplace",
  "Pricing that accounts for shipping, returns and currency in every market you sell in"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Listings in one language only",
    "body": "Products listed in German and left untranslated, so four of the five marketplaces never really see them."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete product data",
    "body": "Attributes and specifications left blank, so products miss filtered browsing and rank below complete listings."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment chosen on instinct",
    "body": "Fulfillment by Kaufland adopted or avoided without modelling fees, delivery promise and returns per market."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "One price copied everywhere",
    "body": "The German price pasted into every marketplace, ignoring shipping, returns, currency and local price expectations."
  },
  {
    "icon": "fa-solid fa-file-circle-xmark",
    "title": "Listings rejected or suppressed",
    "body": "Products blocked for data or image issues that nobody has worked through systematically."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in local search",
    "body": "Titles written for one language's search terms, missing how Czech, Slovak and Polish shoppers actually search."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising spread too thin",
    "body": "One small budget divided across five marketplaces, so no single market gets enough spend to learn anything."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns handled market by market",
    "body": "No consistent returns process across borders, so costs and customer complaints pile up quietly."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Seller performance drifting",
    "body": "Late dispatch and slow responses pulling performance down in every marketplace at once."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Five markets treated as one",
    "body": "Germany, Austria, Czechia, Slovakia and Poland managed from a single plan despite different demand and pricing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of true profitability",
    "body": "Commission, base fees, fulfilment, shipping, returns and VAT living outside the reporting."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Kaufland alongside another job, so listing issues and promotions get noticed too late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Kaufland Account Management",
    "href": "/ecommerce-management/",
    "body": "Seller account operations, marketplace settings, fulfilment configuration and the weekly rhythm that keeps five storefronts healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product data, categorisation, attributes, variants and catalog hygiene across every marketplace."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Kaufland SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for Kaufland search in German, Czech, Slovak and Polish."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Kaufland Sponsored Advertising",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored Product Ads structure, targeting and bids, sequenced by marketplace and margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Seasonal campaigns, price promotions and deal participation, priced locally in each market."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Listing imagery, localised graphics and copy in four languages, plus campaign creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Offer presentation, delivery promise, price-including-shipping clarity and returns reduction."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and cross-border expansion planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in German, Czech, Slovak and Polish",
      "Competitor listing and price-position analysis per marketplace",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built to Kaufland conventions in each language",
      "Specifications and product details completed in full",
      "Descriptions localised properly, not machine-translated",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Product data creation and listing workflow management",
      "Category placement and product taxonomy",
      "Variants and catalog structure across marketplaces",
      "Image compliance with platform guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Listing quality and rejection-cause tracking",
      "Search visibility by keyword, product and marketplace",
      "Conversion rate by product and market",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Seller account management — users, settings and notifications",
    "Listing creation, quality checks and issue resolution",
    "Pricing and offer monitoring across all five marketplaces"
  ],
  [
    "Marketplace activation and language-version management",
    "Operational monitoring — inactive, suppressed and restricted listings",
    "Inventory coordination including seasonal stock planning"
  ],
  [
    "Fulfilment management across FBK and merchant fulfilment",
    "Performance reporting on sales, ad spend, seller performance and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Kaufland search behaviour in each language",
    "Title optimization within limits and for mobile truncation",
    "Local-language keyword coverage for every marketplace you sell in"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — images, specifications and description depth"
  ],
  [
    "Price position and delivery-promise effects on placement",
    "Competitor visibility tracking by keyword and marketplace",
    "Ongoing optimization cycles rather than a one-off listing rewrite"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored Product Ads structure by product, margin and marketplace",
    "Keyword and product targeting in the local language",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget sequencing — prove one marketplace before spreading spend",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotion and price interaction with advertising modelled together",
    "Marketplace-level budget split across the five storefronts",
    "Advertising performance measured against contribution after all costs"
  ]
];

const healthLists: string[][] = [
  [
    "Seller performance monitoring against platform thresholds",
    "Listing status — inactive, suppressed and restricted products",
    "Dispatch time and carrier handover performance"
  ],
  [
    "Cancellation and return rate tracking with cause analysis",
    "Inventory and availability monitoring, including seasonal stock cover",
    "Pricing and offer monitoring across competing sellers"
  ],
  [
    "Product compliance and documentation maintenance per country",
    "VAT, invoicing and market-specific regulatory awareness",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Main product image example for a marketplace listing",
    "title": "Main product image"
  },
  {
    "img": "/images/walmart-tile-infographics.webp",
    "alt": "Specification infographic example for a product listing",
    "title": "Specification graphics"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Product variation image example showing options",
    "title": "Variation images"
  },
  {
    "img": "/images/lazada-tile-lifestyle.webp",
    "alt": "Lifestyle product image example in use",
    "title": "Lifestyle images"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "Size and scale reference image example",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "Seasonal campaign creative example",
    "title": "Campaign creative"
  },
  {
    "img": "/images/walmart-tile-brandpage.webp",
    "alt": "Brand page creative example for a marketplace store",
    "title": "Brand presentation"
  },
  {
    "img": "/images/walmart-tile-video.webp",
    "alt": "Product video example for a marketplace listing",
    "title": "Product video"
  }
];

const creativeLists: string[][] = [
  [
    "Product imagery meeting Kaufland size, background and quality guidelines",
    "Specification graphics that answer pre-purchase questions",
    "Graphics and copy localised per marketplace language",
    "Lifestyle imagery establishing context and use case"
  ],
  [
    "Size and scale references, a leading cause of avoidable returns",
    "Seasonal campaign creative produced ahead of peak windows",
    "Brand presentation maintained across all five storefronts",
    "Short product video where the category supports it"
  ]
];

const journeyLabels = [
  "Visibility",
  "Listing",
  "Order placed",
  "Parcel delivered"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Offer competitiveness against other sellers",
      "Titles and attributes aligned to buying intent in each language",
      "Variant and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Specification clarity and expectation setting",
      "Delivery promise and fulfilment badge presentation"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Seller ratings, reviews and store credibility signals",
      "Returns, warranty and consumer-rights clarity",
      "Brand presentation in trust-sensitive European markets"
    ]
  },
  {
    "title": "Delivery & Returns",
    "items": [
      "Accurate delivery times per marketplace",
      "Price including shipping presented clearly",
      "A returns process that works across borders"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Price & stock",
  "Assets due",
  "Traffic push",
  "Peak window",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar",
    "items": [
      "Black Week, Christmas and seasonal category planning",
      "Marketplace-specific peak timing across the five countries",
      "Stock and cash-flow planning against forecast peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price promotions and deal participation with modelled pricing",
      "Localised discounting rather than copied German prices",
      "Price-competitiveness monitoring against competing offers"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored Product Ads budget scaling for peak windows",
      "Category and campaign placement where available",
      "Listing and campaign asset refresh in each language"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after commission, fulfilment, shipping and returns",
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
    "body": "Account health, catalog completeness, listing quality in each language, search visibility, advertising, fulfilment setup and pricing. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword research in four languages, competitor and price-position analysis per marketplace, plus a contribution model with fees, fulfilment, shipping and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan across the five marketplaces, with named owners, target metrics and stock planning per market."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete the product data, localise the listings and fix fulfilment before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Sponsored Product Ads structured by marketplace and margin, scaled into seasonal peaks and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Seller performance, returns and contribution monitored weekly, then scaling — more SKUs, more marketplaces, or FBK where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Launch on Kaufland",
    "fit": "Account setup, catalog creation, language versions, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Expand into more marketplaces",
    "fit": "Marketplace activation with localised listings, local pricing and delivery setup per country."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Kaufland SEO — multilingual keyword research, attribute completion and content quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus Sponsored Product Ads plus campaign participation, in that order."
  },
  {
    "goal": "Win the seasonal peaks",
    "fit": "Campaign management — Black Week and Christmas planning, pricing, stock and assets."
  },
  {
    "goal": "Reduce returns",
    "fit": "Conversion work — listing accuracy, expectation setting and a cross-border returns process."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Sponsored advertising restructure — targeting, bids and marketplace-level budget sequencing."
  },
  {
    "goal": "Decide on fulfilment",
    "fit": "FBK versus merchant fulfilment modelled per marketplace on fees, delivery promise and returns."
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
    "title": "Multilingual Content as Standard",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "We Fix Product Data First",
    "items": []
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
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
  "Kaufland behaves differently from the marketplaces most sellers know, and we work to how it actually lists, ranks and sells.",
  "German, Czech, Slovak and Polish copy and creative as standard, because that is how shoppers in each market search.",
  "Attribute gaps and listing issues diagnosed and fixed, which is normally the fastest visibility available.",
  "FBK versus merchant fulfilment decided on modelled contribution per marketplace, not on instinct.",
  "Black Week, Christmas and seasonal peaks planned ahead in each market rather than reactively.",
  "Search terms, offer data and product-level conversion drive decisions rather than category folklore.",
  "Contribution after commission, base fees, fulfilment, shipping, returns and VAT — less flattering, more useful.",
  "Kaufland alongside Amazon and your own store, on one catalog strategy for Europe."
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
    "name": "Homeware brand",
    "sub": "Kaufland DE & AT — home & kitchen",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Homeware products prepared for marketplace listing photography",
    "gallery": "Homeware listing imagery",
    "challenge": "Selling only in Germany with thin product data, while the same catalog could have been live in four more marketplaces.",
    "services": "Catalog management, localisation and account management.",
    "strategy": "Complete the product data first, then localise listings properly into Czech, Slovak and Polish with local pricing.",
    "result": "Live across all five marketplaces with complete local-language listings and a consistent offer in each.",
    "metrics": [
      {
        "value": "5",
        "label": "Marketplaces"
      },
      {
        "value": "4",
        "label": "Languages"
      },
      {
        "value": "Live",
        "label": "All storefronts"
      }
    ]
  },
  {
    "name": "Consumer electronics seller",
    "sub": "Kaufland DE, CZ & PL — electronics",
    "img": "/images/aliexpress-case-nordvelt.webp",
    "alt": "Consumer electronics products arranged for a listing shoot",
    "gallery": "Electronics specification graphics",
    "challenge": "Merchant fulfilment with slow cross-border delivery, losing visibility and conversion to faster offers.",
    "services": "Fulfilment strategy, operations and advertising.",
    "strategy": "Model Fulfillment by Kaufland against merchant fulfilment per marketplace, then move the fast-moving lines.",
    "result": "Faster delivery promise on core lines, steadier availability and advertising spend concentrated where it converts.",
    "metrics": [
      {
        "value": "FBK",
        "label": "Adopted"
      },
      {
        "value": "Faster",
        "label": "Delivery"
      },
      {
        "value": "3",
        "label": "Markets scaled"
      }
    ]
  },
  {
    "name": "Kitchenware label",
    "sub": "Kaufland DE & PL — kitchenware",
    "img": "/images/ebay-case-kitchenary.webp",
    "alt": "Kitchenware products photographed for marketplace listings",
    "gallery": "Kitchenware campaign creative",
    "challenge": "One German price copied into Poland, with shipping and returns quietly erasing the margin.",
    "services": "Pricing, campaign management and analytics.",
    "strategy": "Rebuild pricing per marketplace with shipping, returns and currency in the model, then plan promotions locally.",
    "result": "Clear contribution by marketplace and seasonal promotions that stay profitable after all costs.",
    "metrics": [
      {
        "value": "Local",
        "label": "Pricing"
      },
      {
        "value": "Clear",
        "label": "Contribution"
      },
      {
        "value": "2",
        "label": "Markets aligned"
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
    <div className="kfl-card-head">
      <span className="kfl-tile kfl-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kfl-list-card">
      <div className="kfl-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KauflandSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kfl-page">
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
              <div className="btn-row kfl-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> {copy.auditBtn}
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kfl-hero-imgcol">
              <div className="hero-img">
                <Image
                  src={copy.heroImg}
                  alt={copy.heroAlt}
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kfl-hero-stats">
                {heroStats.map((s) => (
                  <div className="kfl-hero-stat" key={s.label}>
                    <span className="kfl-hero-stat-icon">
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
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>{copy.probH2}</h2>
            <p className="lead">{copy.probLead}</p>
          </div>
          <div className="kfl-prob-grid">
            {problems.map((p) => (
              <article className="kfl-prob-card" key={p.title}>
                <span className="kfl-tile kfl-tile-orange kfl-tile-lg">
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
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>{copy.svcH2}</h2>
            <p className="lead">{copy.svcLead}</p>
          </div>
          <div className="kfl-services-grid">
            {services.map((s) => (
              <article className="kfl-service-card" key={s.num}>
                <p className="kfl-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kfl-closing">
            {copy.svcClosing}{" "}
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">{copy.opsLead}</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kfl-closing">
            Same operating model as our{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            service, {copy.opsClosing}
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">{copy.catalogLead}</p>
          </div>
          <div className="kfl-ops-grid">
            {catalogCards.map((c) => (
              <article className="kfl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kfl-closing">{copy.catalogClosing}</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>{copy.organicH2}</h2>
            <p className="lead">{copy.organicLead}</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kfl-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the{" "}
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>{copy.paidH2}</h2>
            <p className="lead">{copy.paidLead}</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kfl-closing">
            Our wider paid media methodology sits on the{" "}
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">{copy.creativeLead}</p>
          </div>
          <div className="kfl-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kfl-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kfl-bullets-card">
            <div className="kfl-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kfl-closing">
            Full creative process and portfolio on our{" "}
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kfl-page kfl-navy">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">{copy.convLead}</p>
          </div>
          <div className="kfl-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kfl-journey-item">
                <h4 className="kfl-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kfl-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kfl-conv-grid">
            {conversionCards.map((c) => (
              <article className="kfl-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kfl-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kfl-closing kfl-closing-navy">{copy.convClosing}</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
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
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>{copy.campaignH2}</h2>
            <p className="lead">{copy.campaignLead}</p>
          </div>
          <div className="kfl-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kfl-timeline-item">
                <h4 className="kfl-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kfl-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kfl-ops-grid">
            {campaignCards.map((c) => (
              <article className="kfl-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kfl-closing">{copy.campaignClosing}</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>{copy.processH2}</h2>
            <p className="lead">{copy.processLead}</p>
          </div>
          <div className="kfl-steps-grid">
            {steps.map((s) => (
              <article className="kfl-step-card" key={s.num}>
                <p className="kfl-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kfl-closing">{copy.processClosing}</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>{copy.fitH2}</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="kfl-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`kfl-compare-row${i % 2 === 1 ? " kfl-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>{copy.whyH2}</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="kfl-why-grid">
            {whyUs.map((w, i) => (
              <article className="kfl-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>{copy.proofH2}</h2>
            <p className="lead">
              Three stores with the baseline, the work and the outcome. Full
              write-ups on the case studies page.
            </p>
          </div>
          <div className="kfl-case-grid">
            {cases.map((c) => (
              <article className="kfl-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="kfl-case-sub">{c.sub}</p>
                <Image
                  className="kfl-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="kfl-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kfl-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kfl-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kfl-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kfl-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kfl-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kfl-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kfl-case-btns">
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
      <section className="section kfl-page">
        <div className="container">
          <div className="kfl-head">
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
      <section className="section kfl-page final-cta-blue kfl-cta">
        <div className="container">
          <h2>{copy.ctaH2}</h2>
          <p className="lead">{copy.ctaLead}</p>
          <div className="btn-row kfl-cta-btns">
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

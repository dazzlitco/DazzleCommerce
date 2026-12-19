import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "JCPenney Seller Management | Curated US Retail Marketplace",
  description: "JCPenney seller management for value-minded family brands: curated approval, US entity and tax, coupons and sale pricing, sizing, home and apparel ranges, fulfilment and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/jcpenney-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/jcpenney-seller-management/",
    siteName: "Dazzle Commerce",
    title: "JCPenney Seller Management | Curated US Retail Marketplace",
    description: "JCPenney seller management for value-minded family brands: curated approval, US entity and tax, coupons and sale pricing, sizing, home and apparel ranges, fulfilment and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JCPenney Seller Management | Curated US Retail Marketplace",
    description: "JCPenney seller management for value-minded family brands: curated approval, US entity and tax, coupons and sale pricing, sizing, home and apparel ranges, fulfilment and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on JCPenney?",
    "a": "No. It is a curated marketplace attached to a department store, and sellers and categories are approved for fit with a value-minded family customer. We can prepare a credible application; approval is JCPenney's decision and never something to promise."
  },
  {
    "q": "What sells here?",
    "a": "Family apparel across real size ranges, kids and baby, bedding and home, shoes, beauty and seasonal goods at prices that survive a coupon. Premium positioning without a value story usually belongs at a different door."
  },
  {
    "q": "How do coupons and sales affect our margin?",
    "a": "Materially, which is why they belong in the model before you apply. Understand which promotions your lines are eligible for, who funds what, and what the paid price looks like after commission, freight and returns. Ticket-price margin is fiction here."
  },
  {
    "q": "Do we need a US entity and tax setup?",
    "a": "Expect US-facing requirements — entity or importer of record, tax documentation, US returns and customer service — and confirm the current seller requirements before shipping inventory. Children's lines add CPSIA and safety documentation; California adds Proposition 65 considerations."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission or negotiated terms, plus fulfilment, returns, promotional funding where agreed and markdown on seasonal leftovers. We model the coupon-paid price, not the list price."
  },
  {
    "q": "Why do size ranges matter so much?",
    "a": "Because this customer shops petite, tall, plus, big-and-tall and kids' sizes in one basket, and filters by them. A range that only exists in regular sizes, or hides its extended sizes in bad data, misses the family trip entirely."
  },
  {
    "q": "Is marketplace selling a route into JCPenney stores?",
    "a": "Not automatically. Online marketplace and store wholesale are different agreements with different buyers and economics. Trading well online is evidence, not entitlement."
  },
  {
    "q": "JCPenney, Kohl's or Walmart first?",
    "a": "It depends on price architecture and category. JCPenney rewards family apparel and home with real size ranges and sale-ready pricing; Walmart rewards cost leadership; Kohl's has its own loyalty gravity. We will say which door your margin survives."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-people-roof",
    "value": "Family value",
    "label": "Apparel, home and kids"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Coupons & sales",
    "label": "The price is rarely the price"
  },
  {
    "icon": "fa-solid fa-door-open",
    "value": "Curated",
    "label": "Approved sellers, not open sign-up"
  },
  {
    "icon": "fa-solid fa-flag-usa",
    "value": "United States",
    "label": "Entity, tax and returns"
  }
];

const heroChecks = [
  "JCPenney's marketplace is curated and value-led: a brand is approved because it serves budget-conscious families in apparel, home, kids and beauty, not because it filled in a form",
  "Coupons, doorbusters and sale events mean the ticket price is a starting point — margin must be modelled at the price families actually pay, with returns included",
  "Expect US operating basics: a US entity or importer arrangement, tax documentation, US fulfilment and returns, and service levels a department-store customer recognises"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Premium prices, value store",
    "body": "A range positioned for a customer who shops elsewhere."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Margin modelled at ticket price",
    "body": "Coupons and doorbusters discovered after the first event."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Regular sizes only",
    "body": "Petite, tall, plus and big-and-tall missing or unfilterable."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Kids' safety paperwork late",
    "body": "CPSIA and testing chased after stock is made."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sets nobody can decode",
    "body": "Bedding and home bundles with unclear contents."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sale prices that never were",
    "body": "Reference pricing that would not survive FTC scrutiny."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Back-to-school stock in September",
    "body": "The family trip happened in July and August."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Thin imagery",
    "body": "Supplier shots beside department-store photography."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow shipping for a date",
    "body": "Easter dresses and Christmas gifts with vague cut-offs."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns as a surprise",
    "body": "Two sizes ordered, one kept, none of it modelled."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No US base",
    "body": "Entity, tax and returns improvised from abroad."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Seasonal leftovers",
    "body": "Holiday stock with no exit but a warehouse."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "JCPenney Seller Approval & Account Management",
    "body": "Category fit, value positioning and the application file, then the trading rhythm once approved.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Family Catalogue & Size Ranges",
    "body": "Apparel, kids, home and beauty data with extended sizes properly filterable."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "JCPenney SEO & Discovery",
    "body": "Category, size-range, occasion and price-led search done the way families shop.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Coupons, Sales & Retail Media",
    "body": "Promotion eligibility and funding modelled at the paid price, event by event.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Back-to-School & Holiday Management",
    "body": "School, doorbusters, Christmas and refund season planned while stock can still move."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, warm imagery of real families, real rooms and real scale.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Sets, multi-buys and size certainty that build a family basket.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & US Retail Expansion",
    "body": "Paid-price margin by line, plus a route across Kohl's, Macy's, Target Plus and Walmart.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research in the words budget-conscious families actually use — category, size range, occasion and price after coupon",
      "Competitor range, price architecture and presentation analysis across family apparel, kids and baby, home and bedding, shoes, beauty and seasonal goods",
      "Gatekeeping mapped before work starts: curated seller approval, category fit and value positioning the merchant team can defend"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put brand, product and the deciding detail first, without keyword stuffing",
      "Complete product data: size and fit across regular, petite, tall, plus and big-and-tall, fabric, care, dimensions and what is in the set",
      "Fit, scale and what is — and is not — included, stated before purchase",
      "Copy written for a value department store, not pasted from a general marketplace feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by size range, colour and set size the way shoppers filter and compare",
      "Category placement matched to how JCPenney organises family apparel, kids and baby, home and bedding, shoes, beauty and seasonal goods",
      "Core lines, seasonal pieces and sets kept distinct rather than merged",
      "Dead, duplicate and out-of-season listings retired on a documented cycle"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and sell-through at the paid price tracked line by line",
      "Return and review reasons feeding size, colour and description fixes",
      "Price and availability changes rolled out everywhere at once",
      "A standing review cycle, so the catalogue never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — curated seller approval, category fit and value positioning the merchant team can defend, range presentation and the trading calendar",
    "Catalogue, imagery and attribute maintenance included",
    "Pricing watched against Kohl's, Macy's sale pricing, Target, Walmart and Amazon, coupons included"
  ],
  [
    "Customer care coordination in the tone budget-conscious families expect from a value department store",
    "Dispatch and delivery monitoring: fast tracked US shipping and honest cut-offs when a family is buying for a date",
    "Returns handled with root-cause tracking — size and fit returns from families who ordered two and kept one"
  ],
  [
    "Promotion and Black Friday and back to school maintenance, planned rather than improvised",
    "Reporting on sell-through at the paid price, returns and net margin after every deduction",
    "Optimization queued weekly and prioritised by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms drawn from category, size range, occasion and price after coupon",
    "Titles and attributes built for JCPenney filters, not generic SEO",
    "Attribute completeness, which quietly decides filter visibility"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery treated as a click-through factor, not decoration",
    "Ratings and reviews earned without incentives that break the rules"
  ],
  [
    "Price judged against Kohl's, Macy's sale pricing, Target, Walmart and Amazon, coupons included, delivery and returns included",
    "Content refreshed ahead of Black Friday and back to school",
    "Competitor tracking across Kohl's, Macy's, Target Plus, Walmart Marketplace and your own store"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and coupon-stacked margin and seasonal leftovers",
    "Sponsored or featured visibility where the platform offers it and your category is eligible",
    "Sets and attachments that raise basket value without cheapening the brand"
  ],
  [
    "Timing built around back to school, Black Friday and doorbusters, Christmas, tax-refund season, Easter and spring dresses, Mother's and Father's Day and the coupon events between",
    "Creative and copy prepared for each moment, not recycled",
    "Launch support separated from always-on trading"
  ],
  [
    "Discount depth modelled against commission or commercial terms, freight and size and fit returns from families who ordered two and kept one",
    "Budget split honestly across JCPenney and Kohl's, Macy's, Target Plus, Walmart Marketplace and your own store",
    "Promotion measured on net margin and repeat behaviour, not gross orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and service signals monitored with an escalation route",
    "Listing status — anything flagged, suppressed or out of step with US entity and sales-tax handling, FTC pricing and labelling rules, children's product safety and CPSIA where it applies, textile and care labelling and Proposition 65",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns tracking with cause analysis: size and fit returns from families who ordered two and kept one",
    "Stock depth and coupon-stacked margin and seasonal leftovers monitored before they become write-offs",
    "Pricing watched against Kohl's, Macy's sale pricing, Target, Walmart and Amazon, coupons included"
  ],
  [
    "Compliance maintenance: US entity and sales-tax handling, FTC pricing and labelling rules, children's product safety and CPSIA where it applies, textile and care labelling and Proposition 65",
    "Calendar awareness across back to school, Black Friday and doorbusters, Christmas, tax-refund season, Easter and spring dresses, Mother's and Father's Day and the coupon events between",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Pale sectional sofa and round table in a living room with garden windows",
    "title": "Home and bedding"
  },
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "Grey sofa in a high-rise living room overlooking a city",
    "title": "Furniture and rooms"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Shelves of pastel pump bottles and jars in a beauty store",
    "title": "Beauty and care"
  },
  {
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets on stands and in a wooden tray",
    "title": "Jewellery and gifts"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women at a cafe table looking at a phone and a payment card",
    "title": "Coupon-savvy shoppers"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Two chairs and a lit fireplace beside snowy windows",
    "title": "Seasonal home"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white van",
    "title": "Delivery promises"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Grey sectional sofa and black coffee table in a bright living room",
    "title": "Family living"
  }
];

const creativeLists: string[][] = [
  [
    "On-model imagery across the size ranges you actually sell",
    "Size charts and fit notes a parent can use at midnight",
    "Bedding and home sets shown complete, at real scale",
    "Fabric, care and durability close-ups"
  ],
  [
    "Back-to-school and holiday campaign creative",
    "Kids' sizing by age and height, not guesswork",
    "Colour-accurate shots of every colourway in stock",
    "Short clips that show fit, drape and how a set goes together"
  ]
];

const journeyLabels = [
  "Family need",
  "Coupon maths",
  "Size and fit",
  "Buy for the date"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price set against Kohl's, Macy's sale pricing, Target, Walmart and Amazon, coupons included",
      "Core lines beside seasonal and set offers in family apparel, kids and baby, home and bedding, shoes, beauty and seasonal goods",
      "Promotion depth planned, never panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison in a value department store",
      "Size and fit across regular, petite, tall, plus and big-and-tall, fabric, care, dimensions and what is in the set in plain sight",
      "Honest availability, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "A sale price that is genuinely a sale, and safety and labelling data in order",
      "Fit, materials and limitations stated before purchase",
      "Delivery and returns promises you can actually keep"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges budget-conscious families come back for, season after season",
      "Newness and replenishment timed to the calendar",
      "Loyalty built on fit and availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & stock",
  "Catalogue ready",
  "Event live",
  "Peak",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The American Family Retail Calendar",
    "items": [
      "Back to school, Black Friday and doorbusters, Christmas, tax-refund season, Easter and spring dresses, Mother's and Father's Day and the coupon events between",
      "Ranges built around each moment rather than one range stretched across the year",
      "Stock and carrier capacity planned against Black Friday and back to school"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and coupon-stacked margin and seasonal leftovers in the numbers",
      "Markdown cadence by line, with an exit before the season turns",
      "Price monitoring against Kohl's, Macy's sale pricing, Target, Walmart and Amazon, coupons included during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled only where eligible and worthwhile",
      "Imagery and copy refreshed ahead of peak",
      "New lines introduced inside existing traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, freight and size and fit returns from families who ordered two and kept one",
      "Repeat behaviour from event buyers",
      "Learnings fed into the next season while they are still true"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, size ranges, safety paperwork, US readiness and margin at the coupon-paid price. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Family demand and rival sale pricing, plus a model with commission, promotion funding, freight and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around school, doorbusters, Christmas and refund season."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, extended-size data and imagery fixed before an event, not during it."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Eligible coupons, sales and visibility timed to the family calendar."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Paid-price margin and returns reviewed weekly, then categories or doors where the numbers hold."
  }
];

const fitRows = [
  {
    "goal": "Find out if we fit",
    "fit": "A value, category and margin review before any application spend."
  },
  {
    "goal": "Survive the coupon",
    "fit": "Price architecture modelled at what families actually pay."
  },
  {
    "goal": "Sell extended sizes",
    "fit": "Petite, tall, plus and big-and-tall made filterable and stocked."
  },
  {
    "goal": "Win back to school",
    "fit": "Kids' ranges, safety files and stock ready in July."
  },
  {
    "goal": "Fix home and bedding data",
    "fit": "Sets, dimensions and contents a shopper can decode."
  },
  {
    "goal": "Reduce size returns",
    "fit": "Fit notes, charts and honest imagery before purchase."
  },
  {
    "goal": "Build a US operation",
    "fit": "Entity, tax, fulfilment and returns mapped to requirements."
  },
  {
    "goal": "Expand across US retail",
    "fit": "One catalogue across JCPenney, Kohl's, Macy's and Walmart."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Family-First Thinking",
    "body": "We start from the basket and the budget, then build the range inside them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Gate",
    "body": "Curated approval and value positioning are not ours to promise."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Size ranges and safety data treated as revenue, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Delivery dates, returns and pricing watched weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "School and doorbusters planned while stock can still be made."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Paid-price margin and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after coupons, commission, freight and returns."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "US department stores and marketplaces from one governed catalogue."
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
    "name": "Family apparel brand",
    "sub": "JCPenney — apparel",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Rails of colourful coats and dresses in a boutique with floral wallpaper",
    "gallery": "Extended sizes",
    "challenge": "Plus and petite lines existed but no filter could find them.",
    "services": "Catalogue data, sizing and imagery.",
    "strategy": "Size ranges rebuilt, fit notes added, depth in the sizes families buy.",
    "result": "The whole family trip, not just regular sizes.",
    "metrics": [
      {
        "value": "Wider",
        "label": "Size sell-through"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Larger",
        "label": "Basket"
      }
    ]
  },
  {
    "name": "Jewellery and gift range",
    "sub": "JCPenney — gifts",
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Gold chains and bracelets resting on a cream cushion",
    "gallery": "Coupon maths",
    "challenge": "Margin planned at ticket price, then met a doorbuster.",
    "services": "Pricing architecture and promotion planning.",
    "strategy": "Event eligibility mapped, price points rebuilt around the paid price.",
    "result": "Sales events that stopped being accidents.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Paid-price margin"
      },
      {
        "value": "Fewer",
        "label": "Surprises"
      },
      {
        "value": "Steadier",
        "label": "Events"
      }
    ]
  },
  {
    "name": "Beauty and care seller",
    "sub": "JCPenney — beauty",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "White shelves with blue and white pump bottles and jars",
    "gallery": "Sets and value",
    "challenge": "Single bottles at premium prices in a value store.",
    "services": "Range, sets and seasonal planning.",
    "strategy": "Family-size sets, gift bundles and refund-season timing.",
    "result": "Value a coupon shopper could see.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Value"
      },
      {
        "value": "Higher",
        "label": "Set share"
      },
      {
        "value": "Fewer",
        "label": "Leftovers"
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
    <div className="jcp-card-head">
      <span className="jcp-tile jcp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jcp-list-card">
      <div className="jcp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JcpenneySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jcp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">JCPenney Seller Management</Pill>
              <h1>JCPenney Seller Management for Brands Families Buy on a Budget</h1>
              <p className="lead">JCPenney is American family department-store retail — apparel in real size ranges, kids, bedding and home, bought by budget-conscious households who know exactly what a coupon does to a ticket price. Its marketplace is curated to that customer. Brands that fit get a loyal, occasion-driven audience; brands priced for somewhere else get a lesson in doorbusters. We build ranges whose margin survives the sale.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jcp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JCPenney audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jcp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-fashion.webp"
                  alt="Rails of colourful clothing in a bright studio with sketches on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jcp-hero-stats">
                {heroStats.map((s) => (
                  <div className="jcp-hero-stat" key={s.label}>
                    <span className="jcp-hero-stat-icon">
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
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>JCPenney seller challenges we solve</h2>
            <p className="lead">Most disappointing launches here are arithmetic, not marketing: margin modelled at list price, extended sizes invisible to filters, or school stock arriving after school starts.</p>
          </div>
          <div className="jcp-prob-grid">
            {problems.map((pr) => (
              <article className="jcp-prob-card" key={pr.title}>
                <span className="jcp-tile jcp-tile-orange jcp-tile-lg">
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
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our JCPenney services</h2>
            <p className="lead">Eight services in the order a merchant team will judge you: approval and value, catalogue and sizes, then coupons, events and paid-price margin.</p>
          </div>
          <div className="jcp-services-grid">
            {services.map((sv) => (
              <article className="jcp-service-card" key={sv.num}>
                <p className="jcp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jcp-closing">Selling through other US department stores too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Curated retail account management</h2>
            <p className="lead">Daily operations for date-driven family shopping — honest cut-offs, tracked delivery and size returns handled without drama.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jcp-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a curation and coupon gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimization</h2>
            <p className="lead">Size range, fit, fabric, dimensions and set contents are the listing. A parent shopping at midnight will not email you to ask.</p>
          </div>
          <div className="jcp-ops-grid">
            {catalogCards.map((c) => (
              <article className="jcp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jcp-closing">On many apparel ranges we review, extended sizes exist in the warehouse and nowhere in the data. Making them filterable is the cheapest range extension there is.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>JCPenney search &amp; organic visibility</h2>
            <p className="lead">Discovery is category, size filter, occasion and price after coupon. Attribute completeness decides whether the family ever sees you.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jcp-closing">Department-store search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Coupons, sales &amp; paid growth</h2>
            <p className="lead">Coupons, doorbusters and sale events are the media here, where your lines are eligible. The skill is funding them deliberately, not discovering them.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jcp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always modelled at the paid price.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; family creative</h2>
            <p className="lead">Imagery should look like the families and rooms actually buying — every size range, honest scale, complete sets. Eight asset types below.</p>
          </div>
          <div className="jcp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jcp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jcp-bullets-card">
            <div className="jcp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jcp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jcp-page jcp-navy">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the coupon, so conversion is upstream: the right size in stock, a believable sale price and a set that makes sense.</p>
          </div>
          <div className="jcp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jcp-journey-item">
                <h4 className="jcp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jcp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jcp-conv-grid">
            {conversionCards.map((c) => (
              <article className="jcp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jcp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jcp-closing jcp-closing-navy">A family that finds every size in one basket comes back for the next date. Availability across ranges quietly out-earns a deeper coupon.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, delivery &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Delivery dates, return causes, safety files and paid-price margin decide standing more than stars.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Back to school, doorbusters &amp; holiday peaks</h2>
            <p className="lead">Back to school, Black Friday doorbusters, Christmas, tax-refund season, Easter and the parents' days — a calendar of family dates, not fashion weeks.</p>
          </div>
          <div className="jcp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jcp-timeline-item">
                <h4 className="jcp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jcp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jcp-ops-grid">
            {campaignCards.map((c) => (
              <article className="jcp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jcp-closing">Back to school is won in July, on safety files and stock prepared in spring — not on creative invented in September.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our JCPenney growth process</h2>
            <p className="lead">Six steps, with approval and coupon maths deliberately first. Photographing a range whose margin dies at the paid price is money in the wrong order.</p>
          </div>
          <div className="jcp-steps-grid">
            {steps.map((st) => (
              <article className="jcp-step-card" key={st.num}>
                <p className="jcp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jcp-closing">Discounting a badly sized range harder only clears the middle. Approval, sizes and coupon maths come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>JCPenney services by business goal</h2>
            <p className="lead">Start from the outcome: an honest fit verdict, a school season won, or extended sizes finally selling.</p>
          </div>
          <div className="jcp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jcp-compare-row${i % 2 === 1 ? " jcp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for JCPenney</h2>
            <p className="lead">Eight reasons you can check. Ask us what your best line earns after coupon, commission and returns — that number is the strategy.</p>
          </div>
          <div className="jcp-why-grid">
            {whyUs.map((w) => (
              <article className="jcp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>JCPenney results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for apparel, gifts and beauty — directional outcomes only, never guaranteed approval or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="jcp-case-grid">
            {cases.map((c) => (
              <article className="jcp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jcp-case-sub">{c.sub}</p>
                <Image className="jcp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jcp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jcp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jcp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jcp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jcp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jcp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jcp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jcp-case-btns">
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
      <section className="section jcp-page">
        <div className="container">
          <div className="jcp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>JCPenney FAQs</h2>
            <p className="lead">Eight questions that come up in most JCPenney conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jcp-page final-cta-blue jcp-cta">
        <div className="container">
          <h2>Price the range at what families actually pay</h2>
          <p className="lead">Book a JCPenney audit. We will review category fit, size ranges, safety and US readiness and margin at the coupon-paid price, and tell you whether to apply, what to fix first and which US door fits better if this one does not — whether or not you hire us.</p>
          <div className="btn-row jcp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a JCPenney audit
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

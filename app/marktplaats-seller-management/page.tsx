import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Marktplaats Seller Management Agency | Dutch Classifieds Growth",
  description: "Marktplaats seller management in the Netherlands: Dutch-language classified ads, business seller setup, local search, Gelijk Oversteken safe payment, messaging and pickup operations.",
  alternates: { canonical: "https://dazzlecommerce.com/marktplaats-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/marktplaats-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Marktplaats Seller Management Agency | Dutch Classifieds Growth",
    description: "Marktplaats seller management in the Netherlands: Dutch-language classified ads, business seller setup, local search, Gelijk Oversteken safe payment, messaging and pickup operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marktplaats Seller Management Agency | Dutch Classifieds Growth",
    description: "Marktplaats seller management in the Netherlands: Dutch-language classified ads, business seller setup, local search, Gelijk Oversteken safe payment, messaging and pickup operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Marktplaats a checkout marketplace like bol.com?",
    "a": "No. Marktplaats is classifieds: buyers find an ad, bid or message, agree a price and collect locally or arrange shipping. Safe-payment and buyer-protection routes exist for eligible transactions, but bidding and negotiation still drive most categories, so we optimise for quality enquiries, not just traffic."
  },
  {
    "q": "Do ads really need to be in Dutch?",
    "a": "Yes. The Netherlands speaks excellent English, but Marktplaats search, category names and bidding happen in Dutch, and an English ad reads as foreign, careless or a scam. We write natural Dutch titles, including the terms buyers use for bikes, furniture, cars and electronics."
  },
  {
    "q": "Can a business sell on Marktplaats?",
    "a": "Yes, openly as a business, with business details, clear consumer information and ads that respect category and advertising rules. Commercial selling dressed up as private ads risks removal and complaints. Business tools and packages exist for higher-volume sellers; we match the setup to your volume."
  },
  {
    "q": "What does selling on Marktplaats cost?",
    "a": "Many private ads are free within limits, while some categories, business packages and visibility options such as highlighting or bumping an ad generally carry fees, and safe-payment transactions can add charges. Tariffs vary by category and change, so we model your actual categories rather than quoting one number."
  },
  {
    "q": "What is Gelijk Oversteken?",
    "a": "It is Marktplaats' safe-payment route for eligible deals: the buyer pays through the platform, the money is held, and it is released when the item is received as agreed. Used properly it removes most payment risk from shipped sales. We set your team up to use platform routes and refuse payment links sent by chat, email or WhatsApp."
  },
  {
    "q": "How local is Marktplaats, really?",
    "a": "Very, for bulky goods. The Netherlands is small and dense, but buyers still filter by distance for furniture, bikes and appliances, and a Randstad seller and a Groningen seller face different demand. We plan stock points, delivery offers and shipping around that geography."
  },
  {
    "q": "Who owns the Marktplaats account and ads?",
    "a": "You do, always. The account, reviews, followers and ad history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Marktplaats alongside bol.com and Amazon.nl?",
    "a": "Yes, and the roles differ cleanly: Marktplaats for local, used, bulky and long-tail stock; bol.com and Amazon.nl for standardised new goods with checkout. One stock pool, clear channel jobs. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local first",
    "label": "City-by-city demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Dutch",
    "label": "Ads written natively"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Bidding",
    "label": "Enquiry-led selling"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safe payment",
    "label": "Platform routes first"
  }
];

const heroChecks = [
  "Honest model first: Marktplaats is the Netherlands' classifieds institution — buyers bid, message and collect, rather than checking out like on bol.com",
  "Dutch ads written the way buyers in Amsterdam, Rotterdam or Utrecht search, with condition, size and pickup or shipping terms plain",
  "Business selling done openly, with safe-payment routes such as Gelijk Oversteken where offered, and a scam playbook your team actually follows"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Checkout expectations",
    "body": "Waiting for orders from an audience that bids, messages and cycles over to collect."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "English ads in a Dutch market",
    "body": "Fluent country, Dutch platform — English ads still read as untrustworthy."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Business selling in disguise",
    "body": "Commercial volume through private-style ads, inviting removal and complaints."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "One flattering angle, then a dispute when the buyer sees the scratches."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Bidding with no floor",
    "body": "No minimum prices or reply rules, so staff accept whatever ends the thread."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Visibility spend on weak ads",
    "body": "Paying to highlight items whose price or photos were never going to work."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Distance ignored",
    "body": "Bulky stock listed as if the whole country will drive to one warehouse."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Slow replies",
    "body": "Dutch buyers message several sellers at once; the fast, clear answer wins."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Payment links trusted",
    "body": "Fake iDEAL or courier links sent by chat, and a team never trained to refuse them."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Sold ads left live",
    "body": "Enquiries for gone items, annoyed buyers and a decaying account reputation."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Duplicate ads everywhere",
    "body": "The same item in five categories, against the spirit and often the rules."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "No category economics",
    "body": "No view of which towns, categories or price bands turn ads into money."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Marktplaats Account Management",
    "body": "Business setup, ad rhythm, bidding standards and the weekly trading routine.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Ad & Catalogue Management",
    "body": "Dutch titles, attributes, condition detail and category placement done properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Marktplaats SEO & Local Discovery",
    "body": "Keyword and distance research for how Dutch buyers actually search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility Options & Promotion",
    "body": "Highlight and bump options used only where the item's margin supports them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Spring cleaning, garden, bikes, student moving and Sinterklaas planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright item photography that proves condition at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Bidding & Conversion Optimization",
    "body": "Reply speed, floor prices and pickup clarity that turn bids into sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Bids, completed sales and margin by category and city, plus the next Dutch channel.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Dutch keyword research from real buyer language",
      "Comparable ads and realistic local price analysis",
      "Category, attribute and business-seller requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Searchable Dutch titles with brand, model, size and condition",
      "Defects, dimensions, age and included parts stated honestly",
      "Pickup place, delivery area and shipping terms up front",
      "Copy that answers questions before they become messages"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Open business identity with consumer information in place",
      "Categories matched to Dutch browsing and filtering",
      "One clear ad per item, no duplicates or keyword stuffing",
      "Stock points planned around Randstad and regional demand"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, saves, bids and completed sales tracked per ad",
      "Price moves based on bid quality, not panic",
      "Stale and sold ads retired on a documented cycle",
      "Relisting rhythm matched to category turnover"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — business status, profile and reviews",
    "Ad creation, refresh and retirement included",
    "Pricing checked against comparable Dutch ads"
  ],
  [
    "Message and bid handling to agreed response standards",
    "Negotiation inside floor prices you set in advance",
    "Pickup appointments and shipping coordination"
  ],
  [
    "Visibility-option maintenance and budget control",
    "Reporting on bids, completed sales and net margin",
    "Optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Dutch keyword research, not translated English",
    "Titles with brand, model and size terms up front",
    "Attributes completed so filters find the ad"
  ],
  [
    "Correct category and location placement",
    "First photo quality as the click-through factor",
    "Reviews, response time and seller history as trust inputs"
  ],
  [
    "Price position against comparable ads nearby",
    "Seasonal refreshes before local demand peaks",
    "Competitor tracking across Dutch classifieds and retail"
  ]
];

const paidLists: string[][] = [
  [
    "Highlight and bump options tested item by item",
    "Visibility spend reserved for margin that supports it",
    "Budget split by category, city and stock age"
  ],
  [
    "Timing around weekends, holidays and seasonal peaks",
    "Photos and titles refreshed before spend runs",
    "New stock separated from clearance activity"
  ],
  [
    "Fees and shipping modelled before promotion",
    "Budget split across Marktplaats and checkout channels",
    "Promotion measured on completed sales, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, followers and response-time monitoring",
    "Ad status — removed, flagged or rule-breaking",
    "Business and consumer-information compliance"
  ],
  [
    "Scam-pattern and suspicious-bid tracking",
    "Stock accuracy so sold items never stay live",
    "Price monitoring against local comparable ads"
  ],
  [
    "Category rule and fee-change awareness",
    "Dutch seasonal calendar awareness",
    "Reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A bright living room with a grey sectional sofa and large garden windows",
    "title": "Furniture & interiors"
  },
  {
    "img": "/images/aut-acquisition.webp",
    "alt": "A young mechanic working under an open car bonnet",
    "title": "Cars & parts"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Electronics & phones"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful clothing in a studio with a mezzanine staircase",
    "title": "Clothing & vintage"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "An elegant living room with a sofa, sculptural chairs and a gilt-framed portrait",
    "title": "Antiques & design"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers displayed on wooden shelving",
    "title": "Audio equipment"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses, watch and shoe laid flat",
    "title": "Accessories"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and stacked boxes",
    "title": "Shipping-ready stock"
  }
];

const creativeLists: string[][] = [
  [
    "Bright first photo showing the whole item",
    "Condition close-ups of wear and defects",
    "Scale and dimension photos that prevent wasted trips",
    "Labels, serial plates and receipts where they build trust"
  ],
  [
    "All included accessories in one frame",
    "Seasonal creative for garden, bikes and Sinterklaas",
    "Consistent look across a business account",
    "Short working-order clips for electronics"
  ]
];

const journeyLabels = [
  "Local search",
  "Bid or message",
  "Agreement",
  "Pickup or shipping"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ads within cycling distance",
      "Bidding room planned, floor price set",
      "Stock in the cities where demand sits"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that prove condition honestly",
      "Dimensions, age and defects plain",
      "Availability honest, sold ads removed fast"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Open business identity and reviews",
      "Payment through safe platform routes",
      "Pickup and shipping terms clear up front"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers who see new stock first",
      "Repeat local buyers in trade and hobby niches",
      "A city reputation that compounds"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Business setup",
  "Ads live",
  "Season launch",
  "Peak weeks",
  "Clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dutch Local Calendar",
    "items": [
      "Spring cleaning, garden, bikes, student moves, Sinterklaas and Christmas",
      "Ranges built around what a city needs that month",
      "Staffing for weekend bidding peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Mechanics",
    "items": [
      "Asking prices with planned bidding room",
      "Markdown cadence by stock age",
      "Local price monitoring in peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Highlight options scaled for peak windows",
      "Photo and title refresh before spend",
      "New stock inside existing follower demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, shipping and time",
      "Bid-to-sale quality by category and city",
      "Learnings into the next season's stock"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account status, ad quality, pricing, photos, bidding, locations and safety practice. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Dutch keyword and local price research, plus a margin model with fees, shipping and handling time."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Dutch seasons and your stock points, with named owners."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix business setup, ads and photos before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Visibility options and relisting timed to weekends and seasons."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, response times and sell-through weekly, then more cities, categories or checkout channels."
  }
];

const fitRows = [
  {
    "goal": "Sell bulky or local stock",
    "fit": "Distance strategy, pickup operations and honest condition ads."
  },
  {
    "goal": "Clear used or returned goods",
    "fit": "Grading, Dutch ads and price cadence that turns returns into cash."
  },
  {
    "goal": "Get better bids",
    "fit": "Marktplaats SEO, attributes, first photos and realistic pricing."
  },
  {
    "goal": "Stop wasting visibility spend",
    "fit": "Item-level testing against completed sales."
  },
  {
    "goal": "Sell as a business, safely",
    "fit": "Open business setup, consumer information and a scam playbook."
  },
  {
    "goal": "Answer bids faster",
    "fit": "Reply standards, templates and floor prices."
  },
  {
    "goal": "Clear aged stock",
    "fit": "Markdown cadence, relisting and bundle ads."
  },
  {
    "goal": "Expand in the Netherlands",
    "fit": "Marktplaats beside bol.com and Amazon.nl on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Classifieds, Not Checkout",
    "body": "We build for bids, messages and pickup, because that is how Marktplaats sells."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Native Dutch Ads",
    "body": "Written the way Dutch buyers search and judge trust."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Safety As A System",
    "body": "Platform payment routes and a written scam playbook, not good intentions."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Account",
    "body": "Reviews, response times and ad rules monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Dutch Calendar Discipline",
    "body": "Bikes, garden, student moves and Sinterklaas planned ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Bids, completed sales and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, shipping and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marktplaats alongside bol.com and Amazon.nl, channel roles clear."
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
    "name": "Grachten Wonen",
    "sub": "Marktplaats — furniture, Amsterdam",
    "img": "/images/can-ind-home.webp",
    "alt": "A light living room with shelving, a pale sofa and garden windows",
    "gallery": "Grachten Wonen ad rebuild",
    "challenge": "Strong second-hand furniture, English ads, no dimensions and bids that went nowhere.",
    "services": "Dutch ads, photography and bidding.",
    "strategy": "Condition-led Dutch ads, floor prices, same-day replies and weekend pickup slots.",
    "result": "More bids becoming completed pickups, fewer wasted viewings.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Bid quality"
      },
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      }
    ]
  },
  {
    "name": "Polder Fietsen",
    "sub": "Marktplaats — bikes, Utrecht",
    "img": "/images/uk-ind-sports.webp",
    "alt": "People training with resistance bands under coloured gym lighting",
    "gallery": "Polder Fietsen spring plan",
    "challenge": "Refurbished bikes listed after spring demand had already peaked.",
    "services": "Seasonal operations and pricing.",
    "strategy": "Stock ready a quarter out, local price checks and visibility only on margin lines.",
    "result": "Spring stock sold in season rather than discounted later.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Randstad Retouren",
    "sub": "Marktplaats — electronics returns",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Black headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Randstad Retouren grading",
    "challenge": "Returned electronics with vague condition and constant payment disputes.",
    "services": "Business setup, grading and safe payment.",
    "strategy": "Tested grades, working-order clips and Gelijk Oversteken where offered.",
    "result": "Steadier sales with far fewer disputes.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Steadier",
        "label": "Weekly sales"
      },
      {
        "value": "Safer",
        "label": "Payments"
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
    <div className="mkt-card-head">
      <span className="mkt-tile mkt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mkt-list-card">
      <div className="mkt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MarktplaatsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mkt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Marktplaats Seller Management</Pill>
              <h1>Marktplaats Seller Management for Dutch Businesses</h1>
              <p className="lead">Marktplaats is a Dutch habit: the first place households look for a bike, a sofa, a car or a bargain, and the first place they list what they no longer need. It is classifieds, not checkout — buyers filter by distance, bid, message and often collect the same evening. That rewards native Dutch ads, honest condition, fast replies and safe payment. We run business accounts on those terms, city by city.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mkt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Marktplaats audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mkt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-europe.webp"
                  alt="Canal houses and bicycles along an Amsterdam canal with parcels stacked by a shop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mkt-hero-stats">
                {heroStats.map((s) => (
                  <div className="mkt-hero-stat" key={s.label}>
                    <span className="mkt-hero-stat-icon">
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
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Marktplaats seller challenges we solve</h2>
            <p className="lead">Most businesses import bol.com habits into a bidding culture: English ads, no floor prices and slow messages. Local trust beats spend here, every time.</p>
          </div>
          <div className="mkt-prob-grid">
            {problems.map((pr) => (
              <article className="mkt-prob-card" key={pr.title}>
                <span className="mkt-tile mkt-tile-orange mkt-tile-lg">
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
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Marktplaats services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. Business setup, ad quality and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mkt-services-grid">
            {services.map((sv) => (
              <article className="mkt-service-card" key={sv.num}>
                <p className="mkt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mkt-closing">Selling elsewhere in the Netherlands too? See <Link href="/platforms/">all platforms we support</Link> for the wider Dutch picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Bid response time and stock accuracy are what most often hold a Marktplaats seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mkt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Marktplaats.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">An ad must do the work of a product page, reviews and a salesperson — in Dutch, in a few photos, for a buyer deciding whether to travel.</p>
          </div>
          <div className="mkt-ops-grid">
            {catalogCards.map((c) => (
              <article className="mkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mkt-closing">On the last few Dutch traders we took on, most ads never stated dimensions or defects. Fixing that is usually free conversion and far fewer dead-end threads.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Marktplaats search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes keyword search, categories, distance filters and saved searches. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mkt-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Marktplaats advertising &amp; paid growth</h2>
            <p className="lead">Paid levers are visibility options — highlighting and bumping ads — not an auction. The right item in the right week matters more than the budget.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mkt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photos decide whether a buyer cycles across town. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mkt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mkt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mkt-bullets-card">
            <div className="mkt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mkt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mkt-page mkt-navy">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is usually no checkout, so conversion means bid quality, negotiation discipline and a handover that happens.</p>
          </div>
          <div className="mkt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mkt-journey-item">
                <h4 className="mkt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mkt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mkt-conv-grid">
            {conversionCards.map((c) => (
              <article className="mkt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mkt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mkt-closing mkt-closing-navy">Competing only on asking price trains buyers to bid lower. Fast, honest, local selling is often worth more than another cut.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, response times, ad compliance and scam patterns affect trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Demand concentrates around spring cleaning, garden and bike season, student moves, Sinterklaas and Christmas. Planning around them decides much of the year.</p>
          </div>
          <div className="mkt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mkt-timeline-item">
                <h4 className="mkt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mkt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mkt-ops-grid">
            {campaignCards.map((c) => (
              <article className="mkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mkt-closing">Peak weeks are won on preparation, not last-minute cuts. Listing bikes in May is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Marktplaats growth process</h2>
            <p className="lead">Six steps. Business setup, ad quality and locations first, because visibility cannot rescue an ad nobody trusts.</p>
          </div>
          <div className="mkt-steps-grid">
            {steps.map((st) => (
              <article className="mkt-step-card" key={st.num}>
                <p className="mkt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mkt-closing">Paying to highlight a weak ad is the most common wasted money here. Foundations first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Marktplaats services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most traders need two of these, not eight.</p>
          </div>
          <div className="mkt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mkt-compare-row${i % 2 === 1 ? " mkt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Marktplaats</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mkt-why-grid">
            {whyUs.map((w) => (
              <article className="mkt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Marktplaats results &amp; case studies</h2>
            <p className="lead">Three Dutch traders with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mkt-case-grid">
            {cases.map((c) => (
              <article className="mkt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mkt-case-sub">{c.sub}</p>
                <Image className="mkt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mkt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mkt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mkt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mkt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mkt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mkt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mkt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mkt-case-btns">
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
      <section className="section mkt-page">
        <div className="container">
          <div className="mkt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Marktplaats FAQs</h2>
            <p className="lead">Eight questions that come up in most Marktplaats conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mkt-page final-cta-blue mkt-cta">
        <div className="container">
          <h2>Find out what your stock could do on Marktplaats</h2>
          <p className="lead">Book a Marktplaats audit. We will review account status, ad quality, pricing, photos, bidding, locations and safety practice, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mkt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Marktplaats audit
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

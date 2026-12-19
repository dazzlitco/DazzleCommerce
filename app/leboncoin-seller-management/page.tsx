import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Leboncoin Seller Management Agency | French Classifieds Growth",
  description: "Leboncoin seller management for French classifieds: pro and private listings in French, local pickup and eligible secure payment, paid options and scam prevention.",
  alternates: { canonical: "https://dazzlecommerce.com/leboncoin-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/leboncoin-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Leboncoin Seller Management Agency | French Classifieds Growth",
    description: "Leboncoin seller management for French classifieds: pro and private listings in French, local pickup and eligible secure payment, paid options and scam prevention.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leboncoin Seller Management Agency | French Classifieds Growth",
    description: "Leboncoin seller management for French classifieds: pro and private listings in French, local pickup and eligible secure payment, paid options and scam prevention.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Leboncoin?",
    "a": "Yes. Businesses use a pro account with their business details, and category rules, posting limits and paid options differ from private accounts. Selling as a business also brings consumer-law obligations in France — clear pricing, withdrawal and warranty information where applicable — so setup has to be right before volume."
  },
  {
    "q": "What does it cost to post on Leboncoin?",
    "a": "Many private listings are free within category limits, while pro posting, extra listings and visibility options — such as bringing an ad back to the top or featuring it — generally carry fees. Costs vary by category and account type and change over time, so we confirm current pricing for your categories before planning spend."
  },
  {
    "q": "Is Leboncoin only for France?",
    "a": "Leboncoin is centred on France, organised by French towns, départements and regions. It is the right board for reaching French local buyers and the wrong one for selling elsewhere; ads also need to be genuinely local to where the item or service is."
  },
  {
    "q": "Do listings need to be in French?",
    "a": "Yes, in practice. Buyers browse, search and message in French, and English or machine-translated ads underperform and read as out-of-town or untrustworthy. We write French copy that sounds local, including the search terms French buyers actually use."
  },
  {
    "q": "How do secure payment and delivery work?",
    "a": "In eligible categories, buyers can pay through Leboncoin's secure payment and use its delivery options, which protects both sides better than a bank transfer to a stranger. Outside those categories, sales are arranged directly, so local pickup and payment-in-hand routines still matter."
  },
  {
    "q": "How do we avoid scams?",
    "a": "Treat requests to move off-platform, pay by gift card or wire transfer, or accept overpayment as red flags. Keep communication in Leboncoin messaging, use secure payment where eligible, meet in a public place in daytime, and verify payment before goods or vehicle paperwork change hands."
  },
  {
    "q": "Why do our ads get refused or buried?",
    "a": "Usually wrong category, duplicates, contact details or links where they are not allowed, keyword stuffing, or stale ads sinking as newer posts arrive. We write compliant, location-specific ads and manage renewal and paid-option timing within the rules."
  },
  {
    "q": "Who owns the Leboncoin account and listings?",
    "a": "You do. The account, posting history and message threads sit with your business. We work with the access you grant and document templates, pricing and safety routines so they stay with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Town-by-town listings"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "French",
    "label": "Copy that sounds local"
  },
  {
    "icon": "fa-solid fa-lock",
    "value": "Secure",
    "label": "Payment where eligible"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Scam-aware selling"
  }
];

const heroChecks = [
  "Honest model first: Leboncoin is French classifieds, not a general eCommerce storefront — local pickup is the norm, with secure payment and delivery only in eligible categories",
  "Listings written in natural French for buyers comparing similar ads in the same town, not translated catalogue copy",
  "Business selling done properly: pro account, business details and consumer obligations checked before volume is planned"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Copy that is not really French",
    "body": "Translated catalogue text that French buyers skip, or read as an out-of-town seller."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Wrong town or category",
    "body": "Ads placed where your buyers are not browsing, or in a category they never open."
  },
  {
    "icon": "fa-solid fa-flag",
    "title": "Ads refused or buried",
    "body": "Duplicates, banned details and stale posts sinking beneath newer listings."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak first photo",
    "body": "Dark or stock imagery losing the comparison against a neighbour's clear phone photo."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced without local context",
    "body": "National asking prices while buyers compare three similar items in the same town."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow message replies",
    "body": "Buyers messaging the next seller while your reply waits until tomorrow."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam messages unfiltered",
    "body": "Off-platform payment and overpayment requests wasting time — or catching a new team member."
  },
  {
    "icon": "fa-solid fa-car",
    "title": "Vehicle details incomplete",
    "body": "Mileage, service history and faults missing, so serious auto buyers move on."
  },
  {
    "icon": "fa-solid fa-lock",
    "title": "Secure payment misunderstood",
    "body": "Eligible categories sold off-platform anyway, losing the protection both sides had."
  },
  {
    "icon": "fa-solid fa-briefcase",
    "title": "Pro obligations unplanned",
    "body": "Business details, consumer information and invoicing treated as an afterthought."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Stale, duplicated ads",
    "body": "Sold items still listed and near-identical ads competing across neighbouring towns."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No record of what sells",
    "body": "Ads renewed on habit, with no view of which towns, categories or prices earn messages."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Leboncoin Account Management",
    "body": "Pro account setup, category plan and the weekly renewal rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, descriptions and photo sets written in natural French."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Leboncoin SEO & Discovery",
    "body": "Keyword and category choices for how French buyers search locally.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Paid Options & Promotion",
    "body": "Visibility options tested on proven ads, judged on messages and margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Rentrée, moving season, garden and holiday demand planned by town."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest photo sets that show condition, scale and paperwork at a glance.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Pricing, pickup terms and reply templates that turn messages into sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Message-to-sale tracking by town, plus routes into other channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable local ads and asking prices by town",
      "Category rules, pro fees and visibility options",
      "Prohibited items and services checked before posting"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with item, brand, size and condition up front",
      "Honest condition notes in natural French",
      "Pickup town, hours and delivery options in the ad",
      "Business and consumer information stated where required"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "One ad per item, town and category — no duplicates",
      "Vehicles with mileage and history structured",
      "Photo order: hero, scale, detail, flaws, paperwork",
      "Seasonal lines ready before French demand peaks"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Messages tracked by town, category and price",
      "Renewal and paid-option timing managed within rules",
      "Stale ads refreshed, repriced or retired",
      "Sold items deleted the same day"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — pro setup, categories and posting plan",
    "Renewals, paid options and sold-item deletion included",
    "Pricing monitored against comparable local ads"
  ],
  [
    "Message reply templates in French within agreed hours",
    "Viewing and pickup scheduling, no-show follow-up",
    "Secure-payment and delivery handling where eligible"
  ],
  [
    "Paid-option maintenance and budgeting",
    "Reporting on messages, viewings, sales and fees",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from French buyer search terms",
    "Titles with item, brand and key specification up front",
    "Correct town and category, which decide who sees the ad"
  ],
  [
    "Photo quality as the main click-through factor",
    "Freshness — renewed ads, not stale duplicates",
    "Complete details that survive grid comparison"
  ],
  [
    "Price position against same-town equivalents",
    "Seasonal titles refreshed ahead of local peaks",
    "Competitor ads tracked town by town"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility options tested on proven ads only",
    "Pro posting budgets split by category and town",
    "No paid push behind weak photos or vague copy"
  ],
  [
    "Campaign timing around rentrée, moving and holiday peaks",
    "Services ads written to category norms in French",
    "Clearance support separated from evergreen lines"
  ],
  [
    "Spend judged on messages and completed sales",
    "Renewal cadence planned, not panicked",
    "Promotion measured against margin after ad fees"
  ]
];

const healthLists: string[][] = [
  [
    "Refused or flagged ads investigated and fixed",
    "Message backlog and unanswered-thread checks",
    "Scam-pattern screening in incoming messages"
  ],
  [
    "Sold-item deletion and duplicate-ad cleanup",
    "Price and availability accuracy across channels",
    "Vehicle history and paperwork accuracy"
  ],
  [
    "Pro-account and consumer-information awareness",
    "Pickup safety routine reviewed with your team",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-europe-out.webp",
    "alt": "Yellow and red vans parked on a residential street",
    "title": "Local pickup & delivery"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material and fabric samples with a golf ball on coloured swatches",
    "title": "Materials, shown honestly"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses and shoes laid out flat",
    "title": "Fashion flat-lay presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products and tubes arranged on striped fabric",
    "title": "Beauty & care listings"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working at a bench with tools",
    "title": "Handmade & jewellery"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails in a boutique with dress sketches on the wall",
    "title": "Clothing & accessories"
  },
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Autos & auto services"
  },
  {
    "img": "/images/international-ecommerce-expansion-market-europe.webp",
    "alt": "Canal-side European townhouses with boxes stacked outside a shop",
    "title": "European city selling"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight photos of the actual item, never stock imagery",
    "Scale and dimension shots for furniture and equipment",
    "Faults, wear and damage photographed close up",
    "Labels, model numbers and paperwork included in frame"
  ],
  [
    "Consistent photo order across every ad",
    "Vehicle sets: exterior, interior, engine, tyres",
    "Seasonal creative that still reads as a local ad",
    "Short clips for running machinery and vehicles"
  ]
];

const journeyLabels = [
  "Town board",
  "Ad view",
  "Message chat",
  "Pickup or secure delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against same-town equivalents",
      "Local pickup first, secure delivery where eligible",
      "Clearance lines labelled honestly as clearance"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First photo that earns the tap in the grid",
      "Condition, dimensions and faults stated up front",
      "Pickup town, hours and options in the ad"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Fast replies in natural French",
      "Secure payment used where the category allows",
      "Sold items deleted, no bait ads"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Repeat local buyers for seasonal lines",
      "Bundle offers on related goods",
      "Fair dealing that earns the next enquiry"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Pro setup",
  "Ads live",
  "Seasonal peak",
  "Renew & reprice",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Demand Calendar",
    "items": [
      "Rentrée, moving season, garden and holiday peaks",
      "Ads ready before neighbours start searching",
      "Viewing capacity planned for busy weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Asking prices set against same-town equivalents",
      "Planned reductions on ageing one-off stock",
      "Bundle pricing for related goods"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Paid options only behind proven ads",
      "Fresh photo sets ahead of peak weekends",
      "French titles refreshed for seasonal terms"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Messages, viewings and sales reviewed by town",
      "Margin after ad fees and delivery costs",
      "Learnings fed into the next seasonal peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account type, categories, ads, photos, pricing, French copy and safety routine. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Same-town competitor and price research in French, plus pro and option fees for your categories."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A town-by-town posting plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, titles, condition notes and pickup terms before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal pushes and selective paid options timed to local demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Refusals, replies and sold-item hygiene weekly, then scaling into adjacent towns or channels."
  }
];

const fitRows = [
  {
    "goal": "Sell as a business, properly",
    "fit": "Pro account setup with business details and consumer information in place."
  },
  {
    "goal": "Reach French local buyers",
    "fit": "Natural French ads and reply templates that sound local, not translated."
  },
  {
    "goal": "Fix ads with no messages",
    "fit": "Listing optimization — first photo, title, price against neighbours and missing basics."
  },
  {
    "goal": "Use paid options profitably",
    "fit": "Visibility testing on proven ads, judged on messages and margin."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Reply templates, secure-payment use and a safe meeting routine for your team."
  },
  {
    "goal": "Clear seasonal or clearance lines",
    "fit": "Timed local campaigns with planned price reductions on ageing stock."
  },
  {
    "goal": "Sell in several towns properly",
    "fit": "Genuinely local ads per town, not duplicates that get refused."
  },
  {
    "goal": "Expand beyond Leboncoin",
    "fit": "Multi-channel strategy across Facebook Marketplace, eBay and your own store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "French Local Focus",
    "body": "Leboncoin buyers compare same-town ads on photo, price and distance; we build ads that win that comparison."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "French That Sounds Local",
    "body": "Copy written for French search terms and habits, not translated from English."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Honest Photography",
    "body": "Condition and faults shown plainly, because wasted viewings cost more than a slower sale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Message Discipline",
    "body": "Templates and response routines that answer buyers while interest is warm."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam-Aware Operations",
    "body": "Secure payment where eligible, and payment checks on every handover."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Messages and completed sales by town and category drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after ad fees and delivery costs — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Leboncoin alongside Facebook Marketplace, eBay and your store, with stock kept in harmony."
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
    "name": "Atelier Mode Lyon",
    "sub": "Leboncoin — fashion, pro account",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling seller sitting by a sofa with a camera on a tripod",
    "gallery": "Atelier French ad set",
    "challenge": "Good stock, translated copy: titles French buyers never search, and no size or condition detail.",
    "services": "French listings, photography and pricing.",
    "strategy": "Rewrite titles around French search terms, add size and condition structure, and reprice against same-town ads.",
    "result": "More messages per ad and fewer wasted viewings, with seasonal lines moving faster.",
    "metrics": [
      {
        "value": "More",
        "label": "Messages"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Seasonal sales"
      }
    ]
  },
  {
    "name": "Maison Beaute Conseil",
    "sub": "Leboncoin — beauty & care, secure payment",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact reflecting an eye",
    "gallery": "Maison Beaute listing refresh",
    "challenge": "Eligible items sold off-platform anyway, losing secure-payment protection and buyer trust.",
    "services": "Eligibility, listings and message templates.",
    "strategy": "Route eligible sales through secure payment, clarify condition and expiry detail, and reply in French within the day.",
    "result": "Steadier sales and fewer disputes on both pickup and delivered orders.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Higher",
        "label": "Trust"
      }
    ]
  },
  {
    "name": "Bijoux Heritier",
    "sub": "Leboncoin — jewellery & handmade",
    "img": "/images/jwl-acquisition.webp",
    "alt": "A pearl necklace on a display bust beside a perfume bottle",
    "gallery": "Bijoux Heritier presentation",
    "challenge": "Valuable pieces photographed poorly, with no materials, dimensions or paperwork detail for serious buyers.",
    "services": "Photography, listing detail and safety routine.",
    "strategy": "Close-up material shots, structured dimensions and provenance notes, and a public-meeting routine for handovers.",
    "result": "More serious enquiries and larger local baskets, with safer handovers.",
    "metrics": [
      {
        "value": "More",
        "label": "Serious enquiries"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Safer",
        "label": "Handovers"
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
    <div className="lbc-card-head">
      <span className="lbc-tile lbc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lbc-list-card">
      <div className="lbc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LeboncoinSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lbc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-location-dot">Leboncoin Seller Management</Pill>
              <h1>Leboncoin Seller Management for French Local Sales</h1>
              <p className="lead">Leboncoin is France's default classifieds board — local listings for vehicles, property, furniture, fashion, electronics and services, browsed by town and département, in French. Buyers message through the platform, collect in person, or use Leboncoin's secure payment and delivery where the category is eligible. We manage Leboncoin on its own terms: French copy that sounds local, the right category and location, honest condition notes, and paid options only where they earn their keep.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lbc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Leboncoin audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lbc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-home.webp"
                  alt="A bright living room with a grey sofa, shelving and garden views"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lbc-hero-stats">
                {heroStats.map((s) => (
                  <div className="lbc-hero-stat" key={s.label}>
                    <span className="lbc-hero-stat-icon">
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
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Leboncoin seller challenges we solve</h2>
            <p className="lead">Leboncoin rewards ads that read like a real local seller — clear photos, honest condition, fair same-town price and a fast reply in French. Most stalled sellers have a presentation or trust problem long before demand is the issue.</p>
          </div>
          <div className="lbc-prob-grid">
            {problems.map((pr) => (
              <article className="lbc-prob-card" key={pr.title}>
                <span className="lbc-tile lbc-tile-orange lbc-tile-lg">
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
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Leboncoin services</h2>
            <p className="lead">Eight services covering the whole French classifieds operation. On Leboncoin, account type, category and French copy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="lbc-services-grid">
            {services.map((sv) => (
              <article className="lbc-service-card" key={sv.num}>
                <p className="lbc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lbc-closing">Selling locally elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Reply speed and ad hygiene are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lbc-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Leboncoin.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because local buyers judge the photo, condition and price before they ever send a message.</p>
          </div>
          <div className="lbc-ops-grid">
            {catalogCards.map((c) => (
              <article className="lbc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lbc-closing">On the last few sellers we took on, most furniture ads omitted dimensions. Adding them is usually free enquiries.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Leboncoin search &amp; organic visibility</h2>
            <p className="lead">Discovery is the town board itself: category browsing, French keyword search and grid comparison. Keywords alone address one of three.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lbc-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Leboncoin advertising &amp; paid growth</h2>
            <p className="lead">Paid levers are pro posting and visibility options, not ad auctions. Spending them on proven ads matters more than volume.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lbc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a classifieds grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="lbc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lbc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lbc-bullets-card">
            <div className="lbc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lbc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lbc-page lbc-navy">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">Checkout exists only in eligible categories, so most optimization is everything upstream — and on Leboncoin, photo, price and distance do much of the selling.</p>
          </div>
          <div className="lbc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lbc-journey-item">
                <h4 className="lbc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lbc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lbc-conv-grid">
            {conversionCards.map((c) => (
              <article className="lbc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lbc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lbc-closing lbc-closing-navy">A seller who only moves stock on deep discounts trains neighbours to wait. Building fair-price visibility is often worth more than bigger cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Refusals, reply times and pro-account compliance affect whether your ads stay visible at all.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">French demand concentrates around the rentrée, moving season, spring garden and home refresh, and the holidays. Planning ads and viewing capacity around them decides a large share of the year.</p>
          </div>
          <div className="lbc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lbc-timeline-item">
                <h4 className="lbc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lbc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lbc-ops-grid">
            {campaignCards.map((c) => (
              <article className="lbc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lbc-closing">Peak weekends are won on ad and viewing preparation, not last-minute price cuts. Treating the rentrée as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Leboncoin growth process</h2>
            <p className="lead">Six steps. Account type, French copy and listing quality sit at the front, because nothing else can start until ads are compliant and presentable.</p>
          </div>
          <div className="lbc-steps-grid">
            {steps.map((st) => (
              <article className="lbc-step-card" key={st.num}>
                <p className="lbc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lbc-closing">Paying to feature a weak ad harder is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Leboncoin services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="lbc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lbc-compare-row${i % 2 === 1 ? " lbc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Leboncoin</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="lbc-why-grid">
            {whyUs.map((w) => (
              <article className="lbc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Leboncoin results &amp; case studies</h2>
            <p className="lead">Three sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="lbc-case-grid">
            {cases.map((c) => (
              <article className="lbc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lbc-case-sub">{c.sub}</p>
                <Image className="lbc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lbc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lbc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lbc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lbc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lbc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lbc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lbc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lbc-case-btns">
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
      <section className="section lbc-page">
        <div className="container">
          <div className="lbc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Leboncoin FAQs</h2>
            <p className="lead">Eight questions that come up in most Leboncoin conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lbc-page final-cta-blue lbc-cta">
        <div className="container">
          <h2>Find out what your stock could do on Leboncoin</h2>
          <p className="lead">Book a Leboncoin audit. We will review account type, categories, ads, photos, pricing, French copy and safety routine, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row lbc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Leboncoin audit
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

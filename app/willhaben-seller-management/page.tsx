import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "willhaben Seller Management Agency | Austria Classifieds & Marketplace",
  description: "willhaben seller management in Austria: German classifieds ads, local search, dealer listings, enquiry handling, scam prevention, VAT, EPR and safe handover.",
  alternates: { canonical: "https://dazzlecommerce.com/willhaben-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/willhaben-seller-management/",
    siteName: "Dazzle Commerce",
    title: "willhaben Seller Management Agency | Austria Classifieds & Marketplace",
    description: "willhaben seller management in Austria: German classifieds ads, local search, dealer listings, enquiry handling, scam prevention, VAT, EPR and safe handover.",
  },
  twitter: {
    card: "summary_large_image",
    title: "willhaben Seller Management Agency | Austria Classifieds & Marketplace",
    description: "willhaben seller management in Austria: German classifieds ads, local search, dealer listings, enquiry handling, scam prevention, VAT, EPR and safe handover.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is willhaben a marketplace with checkout like Amazon?",
    "a": "Not in the way most brands assume. It grew as classifieds, and while payment and shipping options exist in parts of the platform, many categories still run on messages, collection and payment arranged between the parties, with no escrow holding the money. We design your process category by category."
  },
  {
    "q": "Can a business sell on willhaben, or is it only private sellers?",
    "a": "Businesses and dealers trade there in many categories, with commercial accounts, ad packages and legal duties that private sellers do not carry — imprint, pricing, withdrawal rights where they apply, and honest commercial identification. Eligibility and package terms are willhaben's decision and never guaranteed."
  },
  {
    "q": "Do we need German listings?",
    "a": "Effectively yes. Austrian buyers search in German, often with local terms a translated German-from-Germany feed misses, and they message in German too. English ads signal distance and invite suspicion in a channel built on local trust."
  },
  {
    "q": "How do we avoid scams and time-wasters?",
    "a": "Keep communication in the platform where possible, never follow payment links sent by a 'buyer', verify bank transfers in your own account, be wary of overpayment and courier stories, and meet for high-value handovers in a sensible place. We write these rules into your reply playbook."
  },
  {
    "q": "What does selling there cost?",
    "a": "It depends on category and account: ad insertion or packages, optional highlighting and bumping, and any payment or shipping charges where those services apply. We model cost per sold item, including staff time on messages, rather than quoting a headline rate."
  },
  {
    "q": "What legal groundwork applies in Austria?",
    "a": "EU and Austrian consumer law, VAT (including OSS where relevant), EPR for packaging and category schemes, GPSR product safety, labelling in German, and category rules for vehicles, electronics and restricted goods. Evidence before listing, not after a takedown."
  },
  {
    "q": "Who owns the account and listings?",
    "a": "Your business — account, photos, German copy and the enquiry history included. We document templates and pricing logic so the channel survives staff changes."
  },
  {
    "q": "Can you run willhaben alongside Shpock and a webshop?",
    "a": "Yes, and usually should: willhaben for local reach and clearance, Shpock for app-based secondhand demand, your shop for margin and repeat buyers — with stock kept honest across all three."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Austria-first",
    "label": "Local search & pickup"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Message-led",
    "label": "Enquiries, not just checkout"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "German",
    "label": "Austrian copy that reads native"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "No escrow",
    "label": "In many categories — plan for it"
  }
];

const heroChecks = [
  "Honest model first: willhaben is classifieds-led, many categories have no escrow or platform checkout, and buyers negotiate — we build for that, not around it",
  "German ads written for Austrian search terms, postcodes and collection habits, with condition and flaws stated up front",
  "Scam prevention, EU VAT, EPR and product-safety groundwork for commercial sellers before volume, not after a problem"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Amazon thinking, classifieds channel",
    "body": "A full catalogue feed uploaded where buyers search locally and message."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "English ads in Austria",
    "body": "Translated titles nobody in Linz or Graz actually types."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Stock photos, real distrust",
    "body": "Manufacturer renders for used goods buyers want to inspect."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition left vague",
    "body": "'Good condition' instead of flaws, age, receipts and what is included."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sold items still listed",
    "body": "Enquiries wasted on stock that left the shop last week."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "No postcode strategy",
    "body": "One location set while buyers filter by distance."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Replies tomorrow",
    "body": "Evening enquiries answered after the buyer collected elsewhere."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment links from strangers",
    "body": "Scam 'courier' and overpayment stories met without a playbook."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Price with no room logic",
    "body": "Fixed prices in a negotiating culture, or discounts given away twice."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Bulky goods, parcel promises",
    "body": "Sofas and wardrobes listed without collection, stairs or van detail."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Commercial duties ignored",
    "body": "No imprint, unclear VAT treatment or withdrawal information."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stale ads never renewed",
    "body": "Good stock buried under newer listings in the same district."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "willhaben Account Management",
    "body": "Commercial account setup, dealer presentation, ad packages and the weekly rhythm of renewals, replies and sold-item cleanup.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Ad & Listing Management",
    "body": "German titles, categories, attributes, condition reports and collection terms for furniture, electronics, bikes, vehicles, fashion and clearance lines."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "willhaben Local SEO",
    "body": "Austrian search terms, category placement, postcode and distance logic, and renewal timing against competing local ads.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Highlighting & Ad Packages",
    "body": "Bumps and highlights where offered, spent on lines where days-to-sell actually matters and measured per sold item.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Clearance Trading",
    "body": "Spring bikes, student move-in, ski season and Christmas clearances planned with stock photographed before demand arrives."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography",
    "body": "Real-item photos, flaw close-ups, labels and scale shots that make a used or clearance item believable.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Reply templates, negotiation guardrails, viewing and pickup booking, and no-show reduction.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & DACH Expansion",
    "body": "Enquiries, views and sell-through by category and district, plus routes into Shpock, Kleinanzeigen-style demand and your own shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Austrian German keyword research from how buyers name the item, brand, model and district",
      "Local competitor ads checked by category, price and days listed",
      "Compliance mapping: EU VAT and OSS, EPR packaging, GPSR safety, German labelling and restricted-goods rules"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Ad Content",
    "items": [
      "Titles with brand, model, size and condition in the words buyers search",
      "Honest condition report: age, flaws, repairs, receipts and what is included",
      "Collection point, shipping option, payment terms and viewing hours up front",
      "Austrian German copy, not a translated supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Listing Structure",
    "items": [
      "Correct category and attributes so filters for size, price and distance work",
      "One item per ad where buyers compare, bundles only where they help",
      "Dealer or shop presentation kept consistent across every ad",
      "Core range, clearance and one-off used stock separated on purpose"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views-to-enquiries tracking by ad, category and price band",
      "Price and photo fixes for ads that get seen but not messaged",
      "Renewal and re-photography cycle for ageing listings",
      "Sold, reserved and withdrawn items cleaned up daily"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Commercial account and dealer profile maintenance",
    "Ad renewals, expiries and package usage tracked",
    "Price checks against competing Austrian listings"
  ],
  [
    "German enquiry handling within agreed reply hours",
    "Viewing, collection and shipping coordination",
    "No-show, haggling and scam-attempt logging by category"
  ],
  [
    "Highlight and clearance campaign maintenance",
    "Reporting on enquiries, sales and cost per sold item",
    "Weekly fixes prioritised by stock value, not ad count"
  ]
];

const organicLists: string[][] = [
  [
    "Austrian search terms, including local names for the same item",
    "Titles front-loaded with brand, model and size",
    "Attributes completed so category filters include you"
  ],
  [
    "Postcode and distance logic for Vienna, Graz, Linz and beyond",
    "First photo chosen for the results grid, not the catalogue",
    "Freshness rhythm: renewals timed to when buyers browse"
  ],
  [
    "Price position against nearby ads, condition honestly compared",
    "Seasonal terms added ahead of ski, bike and student peaks",
    "Competitor dealer tracking in your districts"
  ]
];

const paidLists: string[][] = [
  [
    "Highlighting reserved for high-value or slow lines",
    "Ad packages matched to real listing volume",
    "Clearance bundles that move a room, not one chair"
  ],
  [
    "Spend timed to weekends, paydays and seasonal surges",
    "Real photos and condition copy before any paid bump",
    "New-stock launches separated from evergreen clearance"
  ],
  [
    "Cost modelled per sold item including staff message time",
    "Budget split between willhaben, Shpock and your shop",
    "Paid visibility judged on sales, never views alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and buyer complaints where they apply",
    "Rejected, flagged or expired ad monitoring",
    "Reply speed and unanswered-enquiry tracking"
  ],
  [
    "Scam attempts, no-shows and failed handovers logged",
    "Stock accuracy: sold items removed the same day",
    "Local price drift in your main categories"
  ],
  [
    "Compliance upkeep: VAT, EPR, GPSR, imprint and consumer information",
    "Austrian holiday and seasonal calendar awareness",
    "A short exception list weekly, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-hero.webp",
    "alt": "A bright living room with a grey sofa and garden windows",
    "title": "Furniture in a real room"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Shelves of headphones and speakers in a tidy electronics display",
    "title": "Electronics & devices"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic working under an open car bonnet in a workshop",
    "title": "Vehicles & dealer stock"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A pale curved sofa and chairs in a minimal white room",
    "title": "Condition & scale shots"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A phone, mouse and tablet on a desk beside a keyboard",
    "title": "Model & spec close-ups"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands laid on weathered wood",
    "title": "Sport & fitness kit"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses and shoe laid flat",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with boxed furniture on a street",
    "title": "Collection & delivery"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item first, catalogue image only as support",
    "Flaws, wear and labels photographed, not hidden",
    "Scale shots with a door, coin or person for size",
    "Receipts, serial plates and included accessories shown"
  ],
  [
    "Daylight photos that survive a phone screen",
    "Seasonal context: ski kit in snow, garden sets outside",
    "Consistent dealer backdrop so ads look like one business",
    "Short walk-around clips for vehicles and machines"
  ]
];

const journeyLabels = [
  "Local search",
  "Trust check",
  "Message",
  "Collection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby ads in the same condition",
      "Negotiation room decided before the first message",
      "Clearance lines labelled as clearance, honestly"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real photos with flaws visible",
      "Condition, age and included items in plain German",
      "Collection district and hours stated early"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Commercial identity, imprint and ratings visible",
      "Payment and handover terms that deter scams",
      "Receipts and warranty position explained"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers and repeat local buyers for new stock",
      "Shop and webshop signposted where rules allow",
      "Trade-in and buy-back offers for the next sale"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph",
  "List in German",
  "Season opens",
  "Peak replies",
  "Clear & review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Austrian Calendar",
    "items": [
      "Spring bikes and garden, summer moves, student autumn, ski winter and Christmas",
      "Stock photographed weeks before each surge",
      "Reply and pickup capacity planned for weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Clearance Mechanics",
    "items": [
      "Markdown steps by days listed, not panic cuts",
      "Bundles for rooms, sets and starter flats",
      "Local price checks before every reduction"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility",
    "items": [
      "Renewals and highlights timed to browsing hours",
      "Titles refreshed with seasonal search terms",
      "Dealer presentation kept tidy through peak"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Cost per sold item including message time",
      "What students, skiers or movers actually bought",
      "Learnings into next season's stock and photos"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Categories, German copy, photos, local prices, reply speed and handover safety. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Austrian search terms and nearby competing ads, plus a cost-per-sold-item model with packages and staff time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around bikes, moves, student season, ski and Christmas, with named owners."
  },
  {
    "num": "04",
    "title": "List Properly",
    "body": "Fix photos, condition reports and collection terms before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Reply",
    "body": "Highlights on the right lines and enquiry handling fast enough to win the evening."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Scams, no-shows and sell-through reviewed weekly, then more districts or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Clear returns and end-of-line stock",
    "fit": "Classifieds clearance with honest condition grading and local pickup, instead of warehouse rent."
  },
  {
    "goal": "Fill a local shop",
    "fit": "Ads that end in a viewing in Vienna, Graz or Linz, with hours and parking stated."
  },
  {
    "goal": "Move vehicles or machines",
    "fit": "Dealer presentation, walk-around media and enquiry qualification before test drives."
  },
  {
    "goal": "Test Austria before a webshop",
    "fit": "German listings and real enquiry data before you commit to local infrastructure."
  },
  {
    "goal": "Sell refurbished electronics",
    "fit": "Grading, battery and warranty clarity that private sellers cannot match."
  },
  {
    "goal": "Cut scam and no-show losses",
    "fit": "Payment rules, reply playbooks and handover process written down and followed."
  },
  {
    "goal": "Win student and ski season",
    "fit": "Stock, photos and reply capacity ready before the surge, not during it."
  },
  {
    "goal": "Expand across DACH",
    "fit": "willhaben alongside Shpock, German classifieds demand and your shop on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Classifieds, Not Checkout, Thinking",
    "body": "We build for search, messages and collection — the way willhaben actually closes sales."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Escrow",
    "body": "Many categories have no platform payment protection. We say so and design around it."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Austrian German",
    "body": "Copy and replies in the German Austrian buyers search and write in."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Safety Playbooks",
    "body": "Scam patterns, payment rules and handover steps your team can follow at 9pm."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Student moves, ski season and spring bikes planned ahead, not discovered."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Local Data",
    "body": "Enquiries and sell-through by district and category drive price and stock decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per sold item including staff time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "willhaben with Shpock and your webshop, stock kept honest across all three."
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
    "name": "Vienna furniture retailer",
    "sub": "willhaben — home & clearance",
    "img": "/images/uk-ind-home.webp",
    "alt": "A grey sofa and shelving in a glass-walled living room",
    "gallery": "Clearance with real rooms",
    "challenge": "End-of-line sofas listed with renders, no dimensions and slow replies.",
    "services": "German ads, photography and enquiry handling.",
    "strategy": "Real-room photos, stair and van detail, student-season bundles and evening replies.",
    "result": "Clearance moved locally instead of discounted nationally.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Days to sale"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Higher",
        "label": "Enquiry quality"
      }
    ]
  },
  {
    "name": "Refurbished electronics seller",
    "sub": "willhaben — devices",
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers arranged on wooden shelving",
    "gallery": "Grading buyers believe",
    "challenge": "Phones and audio competing with private sellers on price alone.",
    "services": "Condition grading, warranty copy and local search.",
    "strategy": "Battery health, receipts and warranty in every ad, districts targeted properly.",
    "result": "A trust premium private listings could not copy.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns disputes"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Regional vehicle dealer",
    "sub": "willhaben — motors",
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic in overalls inspecting an open engine bay",
    "gallery": "Qualified enquiries",
    "challenge": "Dealer stock buried under stale ads and unqualified messages.",
    "services": "Dealer presentation, media and qualification.",
    "strategy": "Walk-around photos, service history up front and test-drive booking rules.",
    "result": "Fewer wasted viewings, better-prepared buyers.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Wasted viewings"
      },
      {
        "value": "Clearer",
        "label": "Stock freshness"
      },
      {
        "value": "Healthier",
        "label": "Cost per sale"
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
    <div className="wil-card-head">
      <span className="wil-tile wil-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wil-list-card">
      <div className="wil-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WillhabenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wil-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">willhaben Seller Management</Pill>
              <h1>willhaben Seller Management for Austrian Retailers, Dealers &amp; Clearance Ranges</h1>
              <p className="lead">willhaben is Austria's everyday classifieds habit — the place people in Vienna, Graz, Linz and Salzburg check first for a used sofa, a refurbished phone, a bike, a car or the thing a shop is clearing this week. That makes it powerful local reach and a very different job from a checkout marketplace: discovery is search-and-message, many deals close off-platform or in person, and trust is earned listing by listing. We manage German-language ads, enquiry handling and dealer presentation with those limits stated plainly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wil-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a willhaben audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wil-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp"
                  alt="A lit European shopfront on a cobbled street at dusk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wil-hero-stats">
                {heroStats.map((s) => (
                  <div className="wil-hero-stat" key={s.label}>
                    <span className="wil-hero-stat-icon">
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
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>willhaben seller challenges we solve</h2>
            <p className="lead">Most businesses underuse willhaben because they treat it like Amazon with Austrian postcodes. It is a classifieds and marketplace hybrid: categories behave differently, buyers negotiate, and a stale ad with stock photos quietly loses to a neighbour's honest phone pictures.</p>
          </div>
          <div className="wil-prob-grid">
            {problems.map((pr) => (
              <article className="wil-prob-card" key={pr.title}>
                <span className="wil-tile wil-tile-orange wil-tile-lg">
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
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our willhaben services</h2>
            <p className="lead">Eight services built for Austrian classifieds trading — ad quality, German copy, local search, enquiry speed and safe handover — rather than a generic catalogue feed pushed at a channel that does not work that way.</p>
          </div>
          <div className="wil-services-grid">
            {services.map((sv) => (
              <article className="wil-service-card" key={sv.num}>
                <p className="wil-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wil-closing">Trading across the DACH region too? See <Link href="/platforms/">all platforms we support</Link> before duplicating ads country by country.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; dealer management</h2>
            <p className="lead">The daily work is freshness and replies. Ads expire, stock sells in the shop, prices drift and enquiries arrive in the evening; somebody has to keep the account truthful.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wil-closing">The same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to ads, messages and pickups instead of orders.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; category optimization</h2>
            <p className="lead">A willhaben ad has seconds to answer: what is it, what condition, where is it, what does it cost, and can I trust this seller? We structure every listing around those five questions, in Austrian German.</p>
          </div>
          <div className="wil-ops-grid">
            {catalogCards.map((c) => (
              <article className="wil-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wil-closing">Condition, collection point and payment terms are the three omissions we find most often. Adding them cuts repetitive messages and the no-shows that follow.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>willhaben search &amp; local visibility</h2>
            <p className="lead">Buyers search by keyword, category, price and distance from their postcode — then sort by newest. Visibility is a rhythm of accurate categories, real search terms and renewal timing, not a one-off upload.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wil-closing">Classifieds search and Google search reward different things. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>willhaben promotion &amp; paid visibility</h2>
            <p className="lead">Paid options centre on highlighting, bumping and dealer visibility where offered, plus the ad packages your category requires. We spend on the lines where a faster sale is worth money, not on everything equally.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wil-closing">How we judge paid spend more widely is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Listing photography &amp; ad creative</h2>
            <p className="lead">On classifieds, believable beats polished. Real photos of the actual item, its flaws and its labels outsell a manufacturer's render that buyers have learned to distrust.</p>
          </div>
          <div className="wil-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wil-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wil-bullets-card">
            <div className="wil-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wil-closing">Full photography process on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wil-page wil-navy">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Enquiry-to-sale conversion</h2>
            <p className="lead">There is no universal checkout to optimise here, so conversion means the chain you do control: found, believed, messaged, answered, collected or shipped, and paid for safely.</p>
          </div>
          <div className="wil-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wil-journey-item">
                <h4 className="wil-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wil-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wil-conv-grid">
            {conversionCards.map((c) => (
              <article className="wil-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wil-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wil-closing wil-closing-navy">A classifieds channel that only works when the owner answers messages at midnight is not a channel, it is a second job. We build reply templates, hours and escalation so speed survives holidays.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health, safety &amp; seller performance</h2>
            <p className="lead">Ratings where they apply, ad rejections, expired listings, scam attempts and sold items still showing as available — monitored weekly, because one bad handover echoes.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, clearances &amp; Austrian peaks</h2>
            <p className="lead">Austrian demand has its own pulse: spring bikes and garden, summer moves, autumn student flats in Vienna and Graz, ski and winter kit, then Christmas. Clearance stock should meet those moments, not miss them by a month.</p>
          </div>
          <div className="wil-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wil-timeline-item">
                <h4 className="wil-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wil-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wil-ops-grid">
            {campaignCards.map((c) => (
              <article className="wil-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wil-closing">Student move-in week and the first snow are not normal trading weeks in Austria. Stock, ads and reply capacity planned around them beat a deeper discount later.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our willhaben growth process</h2>
            <p className="lead">Six steps, starting with an honest fit check: some ranges belong on willhaben, some belong in a webshop, and many need both with different jobs.</p>
          </div>
          <div className="wil-steps-grid">
            {steps.map((st) => (
              <article className="wil-step-card" key={st.num}>
                <p className="wil-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wil-closing">Uploading the whole catalogue and hoping is the common waste. We pick the lines local buyers actually search for first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>willhaben services by business goal</h2>
            <p className="lead">Start from the outcome — clearing returns, filling a local shop, moving vehicles or testing Austria before a webshop.</p>
          </div>
          <div className="wil-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wil-compare-row${i % 2 === 1 ? " wil-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for willhaben</h2>
            <p className="lead">Eight reasons grounded in how Austrian classifieds actually behave, including the parts agencies usually gloss over.</p>
          </div>
          <div className="wil-why-grid">
            {whyUs.map((w) => (
              <article className="wil-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>willhaben results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for furniture, refurbished electronics and dealer stock in Austria — directional outcomes, not guaranteed sales or acceptance into any programme.</p>
          </div>
          <div className="wil-case-grid">
            {cases.map((c) => (
              <article className="wil-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wil-case-sub">{c.sub}</p>
                <Image className="wil-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wil-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wil-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wil-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wil-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wil-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wil-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wil-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wil-case-btns">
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
      <section className="section wil-page">
        <div className="container">
          <div className="wil-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>willhaben FAQs</h2>
            <p className="lead">Eight questions Austrian retailers and dealers ask us first. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wil-page final-cta-blue wil-cta">
        <div className="container">
          <h2>Find out what willhaben could move for you in Austria</h2>
          <p className="lead">Book a willhaben audit. We will review your categories, German ad copy, photos, pricing against local listings, reply speed and handover safety, and name the two fixes worth doing first — whether or not you hire us.</p>
          <div className="btn-row wil-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a willhaben audit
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

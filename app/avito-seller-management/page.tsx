import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Avito Seller Management Agency | Classifieds & Marketplace Growth in Russia",
  description: "Avito seller management for businesses in Russia: Russian-language listings, category and city targeting, Avito Delivery readiness, promotion economics, ratings and safe-deal conversion.",
  alternates: { canonical: "https://dazzlecommerce.com/avito-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/avito-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Avito Seller Management Agency | Classifieds & Marketplace Growth in Russia",
    description: "Avito seller management for businesses in Russia: Russian-language listings, category and city targeting, Avito Delivery readiness, promotion economics, ratings and safe-deal conversion.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avito Seller Management Agency | Classifieds & Marketplace Growth in Russia",
    description: "Avito seller management for businesses in Russia: Russian-language listings, category and city targeting, Avito Delivery readiness, promotion economics, ratings and safe-deal conversion.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Avito?",
    "a": "Individuals can list, but businesses selling at volume generally need a proper shop or business account, a workable legal entity, tax and payment setup, and listings that pass moderation in their categories. Some categories are restricted or require documents. We prepare the account and listing file so you present credibly, but moderation and category decisions sit with Avito and acceptance is never guaranteed."
  },
  {
    "q": "How do Avito fees and promotion costs work?",
    "a": "Costs depend on category and model — listing or placement fees in some categories, optional paid promotion, and delivery or transaction costs where Avito Delivery and protected payment are used. We model cost per enquiry and per sale on your actual categories before scaling spend, rather than quoting generic rates."
  },
  {
    "q": "What sells well on Avito?",
    "a": "Almost everything Russians buy and sell — electronics, home and furniture, vehicles and parts, fashion, tools and services among them — provided condition, price and city demand line up. New-goods sellers compete with used offers, so positioning matters. If your category economics do not work against used supply, we will tell you first."
  },
  {
    "q": "Do listings need to be in Russian?",
    "a": "Yes. Buyers search, filter and message in Russian, and listings written in another language lose ranking, trust and enquiries. We write titles, parameters and condition descriptions natively, including the abbreviations and synonyms buyers actually type."
  },
  {
    "q": "How does Avito Delivery change selling?",
    "a": "It turns a local classified into a shippable order with protected payment, widening your buyer pool beyond your city — but it adds packing, dispatch-time and returns discipline. We set listings, packaging and dispatch routines up for it where your products suit delivery, and keep local pickup where they do not."
  },
  {
    "q": "How do sanctions, payments and shipping affect selling?",
    "a": "They can be decisive for foreign sellers. Banking, payment settlement, cross-border shipping and brand-authorisation restrictions change, and some routes no longer work. We check entity, payment and logistics feasibility for your situation first, and say plainly if a compliant route is not currently workable."
  },
  {
    "q": "Why do our listings get views but few messages?",
    "a": "Usually trust and comparison: thin photos, vague condition claims, price above comparable local offers, or slow replies that buyers can see in your profile. Avito buyers message the seller who looks safest, not always the cheapest."
  },
  {
    "q": "Who owns the Avito account and listings?",
    "a": "You do, always. The account, listings, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "City-level",
    "label": "Demand targeting"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Delivery",
    "label": "Avito Delivery ready"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Faster",
    "label": "Buyer responses"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & trust"
  }
];

const heroChecks = [
  "Honest model first: a workable Russian entity, tax, payment and shipping setup is a prerequisite under current sanctions and banking restrictions — we test feasibility first, and category access or moderation outcomes are never guaranteed",
  "Russian-language listings structured for how buyers search by category, city, condition and price, with honest condition grading that prevents disputes",
  "Promotion spend modelled per listing against margin and enquiry quality, so visibility is bought where it pays, not everywhere"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-user-slash",
    "title": "No business trust signals",
    "body": "A bare profile with no shop presentation, verification or reviews, asking buyers to take a leap."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Moderation rejections",
    "body": "Listings bounced for category, document or content issues nobody mapped in advance."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Russian",
    "body": "Titles buyers cannot search and descriptions that read as translated or evasive."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Stock images or dark snapshots beside honest multi-angle sets, losing every comparison."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Wrong city targeting",
    "body": "Promotion spent nationally for stock that only makes sense locally, or the reverse."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion without economics",
    "body": "Boosting every listing equally, including the ones that never convert to sales."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow buyer responses",
    "body": "Messages answered hours later, after the buyer has bought from someone else."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "No delivery offer",
    "body": "Pickup-only listings in categories where buyers now expect shipped, protected deals."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Condition disputes",
    "body": "Flaws discovered on delivery, turning sales into returns and rating damage."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price position blind",
    "body": "Priced against new retail while buyers compare against used offers in the same feed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale listings",
    "body": "Sold items still live and fresh stock unlisted, training buyers to ignore the shop."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No enquiry view",
    "body": "Views counted, messages and sales not, so promotion budget follows vanity metrics."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Avito Account Management",
    "body": "Shop setup, trust presentation and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Russian titles, parameters, condition grading and photo sets completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Avito SEO & Discovery",
    "body": "Keyword research for how buyers search category, model, condition and city in Russian.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion & Paid Visibility",
    "body": "Listing promotion and shop advertising where eligible, modelled per enquiry and sale.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Category Management",
    "body": "Category peaks planned ahead with stock, listings and promotion ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest multi-angle photo sets and shop presentation that earn the message.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Price position, delivery options and response routines that turn views into deals.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and sales by listing and city, plus a route across Russian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Russian buyer search behaviour",
      "Competitor offer and price analysis by category and city",
      "Category, moderation and document requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Russian titles with category, model and key detail clear",
      "Condition, completeness and flaws stated honestly",
      "Delivery, pickup and payment options explained plainly",
      "Copy written for buyers comparing new and used offers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings grouped the way buyers filter — category, price, condition",
      "City placement matched to real demand and stock location",
      "Photo and parameter standards for feed comparison",
      "Core range versus one-off and clearance listings"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and sale tracking by listing and city",
      "Dispute and returns analysis feeding listing fixes",
      "Stale listing refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — shop presentation, verification and trust signals",
    "Listing maintenance, parameters and seasonal refreshes included",
    "Pricing and competitor monitoring by category and city"
  ],
  [
    "Buyer message coordination in Russian within response-time targets",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Dispute handling and root-cause tracking by product"
  ],
  [
    "Promotion and listing-boost maintenance",
    "Performance reporting on enquiries, sales and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian buyer search behaviour",
    "Title optimization with model and condition terms up front",
    "Parameter completeness, which feeds search filtering"
  ],
  [
    "Category and city placement done properly",
    "Photo quality as a click-through factor in feeds",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable local offers",
    "Seasonal listings refreshed ahead of category peaks",
    "Competitor tracking across Russian marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion selection by margin, stock and enquiry history",
    "Visibility boosts tested by category and city",
    "Shop-level advertising where eligible and worthwhile"
  ],
  [
    "Campaign timing built around seasonal category peaks",
    "Honest creative and Russian copy for every promoted listing",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Promotion depth modelled against dispute and returns rate",
    "Budget split across Avito and other Russian channels",
    "Promotion measured against sales, not headline views"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and response-time monitoring",
    "Listing status — rejected, flagged or moderated adverts",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Dispute tracking with cause analysis by product",
    "Stock and enquiry monitoring by listing and city",
    "Pricing monitoring across local competitors"
  ],
  [
    "Document, category and product-data maintenance",
    "Seasonal category calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with a white curved sofa and sculptural armchairs",
    "title": "Furniture presentation"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing cameras and electronics in a brightly lit store",
    "title": "Electronics listings"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "A vintage silver car parked inside a warehouse of shelved boxes",
    "title": "Vehicles & parts"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & interior"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio & gadgets"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Avito Delivery handover"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Seller operations"
  }
];

const creativeLists: string[][] = [
  [
    "Honest multi-angle photo sets, not stock images",
    "Condition close-ups that prevent disputes",
    "Size, scale and completeness visuals",
    "Shop presentation that signals a real business"
  ],
  [
    "Consistent backgrounds across the catalogue",
    "Seasonal campaign and promotion creative",
    "Russian captions and parameter graphics",
    "Short walkaround clips for high-value items"
  ]
];

const journeyLabels = [
  "Search",
  "Listing page",
  "Message seller",
  "Delivery or pickup"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable local new and used offers",
      "Range architecture, core lines beside clearance heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive feed comparison",
      "Condition and completeness clarity",
      "Stock availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, verification and fast Russian replies",
      "Delivery and protected-payment options explained",
      "Flaws stated before the buyer asks"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh listings buyers return for",
      "Repeat-buyer service and honest grading",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Listings & documents",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Category Calendar",
    "items": [
      "Seasonal category peaks planned ahead",
      "Listings built around seasonal demand",
      "Stock and dispatch planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Boost selection with modelled cost per sale",
      "Price cadence by listing, not blanket cuts",
      "Price monitoring across local offers during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows",
      "Photo and title refresh ahead of season",
      "New-listing support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, promotion and delivery",
      "Enquiry quality from peak buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account trust, entity and payment feasibility, listing quality, city targeting, promotion spend, delivery readiness and disputes. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword research, competitor offer analysis by city, plus a margin model with promotion and delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around seasonal category peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, photos and condition grading before buying promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promotion timed to category peaks, scaled into demand city by city."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, response times and disputes monitored weekly, then scaling — more categories, cities or adjacent Russian channels."
  }
];

const fitRows = [
  {
    "goal": "Launch as a business seller",
    "fit": "Account readiness — shop presentation, documents, listings and delivery setup."
  },
  {
    "goal": "Fix listings that get no messages",
    "fit": "Listing management — Russian copy, photos, parameters and condition grading."
  },
  {
    "goal": "Improve feed discovery",
    "fit": "Avito SEO plus category and city placement and parameter completeness."
  },
  {
    "goal": "Spend promotion profitably",
    "fit": "Listing optimization plus promotion selection, in that order."
  },
  {
    "goal": "Win a seasonal peak",
    "fit": "Stock, listings and promotion planning for your category's surge."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast Russian replies, dispatch discipline and honest condition claims."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Price cadence, re-presentation and delivery offers for aged listings."
  },
  {
    "goal": "Expand across Russia",
    "fit": "Multi-channel strategy across Avito, VK Market and Lamoda on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Classifieds Focus",
    "body": "Avito buyers compare condition, price and trust in one feed, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Feasibility",
    "body": "Entity, payment and moderation realities checked first; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native Russian Copy",
    "body": "Listings written for Russian search habits and buyer slang, not translated."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "City-Level Targeting",
    "body": "Demand and promotion managed city by city, not as one national blur."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Response Discipline",
    "body": "Buyer messages answered fast in Russian, because speed closes classifieds deals."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, sales and dispute reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, promotion and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Avito alongside VK Market and Lamoda, with catalogue and pricing kept in harmony."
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
    "name": "DomTech Resale",
    "sub": "Avito — electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a phone, a smartwatch and a closed laptop on a desk",
    "gallery": "DomTech listing rebuild",
    "challenge": "Good stock, weak adverts: stock photos, vague condition claims and slow replies losing buyers to local rivals.",
    "services": "Listings, promotion economics and response routines.",
    "strategy": "Rebuild listings with honest grading and multi-angle photos, promote only proven lines, and answer messages within the hour.",
    "result": "Enquiries and completed sales up, with condition disputes down.",
    "metrics": [
      {
        "value": "More",
        "label": "Enquiries"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Higher",
        "label": "Sale rate"
      }
    ]
  },
  {
    "name": "Sever Mebel",
    "sub": "Avito — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with a sofa, armchairs and framed artwork",
    "gallery": "Sever seasonal range edit",
    "challenge": "Slow pieces tying up warehouse space and spring home-refresh demand missed because listings were stale.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Listing-level price cadence, seasonal refresh ahead of spring, and delivery offers on bulky stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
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
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "AvtoDetal Group",
    "sub": "Avito — auto parts & services",
    "img": "/images/aut-acquisition.webp",
    "alt": "A mechanic working on a car engine with the bonnet open",
    "gallery": "AvtoDetal promotion test",
    "challenge": "Promotion spent evenly across every listing, including parts with no local demand.",
    "services": "City targeting, promotion and listings.",
    "strategy": "Reallocate promotion to high-demand cities and models, and rewrite titles around how drivers search part numbers.",
    "result": "Cost per enquiry down and workshop bookings steadier through the season.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Cost/enquiry"
      },
      {
        "value": "Steadier",
        "label": "Bookings"
      },
      {
        "value": "Higher",
        "label": "Local visibility"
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
    <div className="avt-card-head">
      <span className="avt-tile avt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="avt-list-card">
      <div className="avt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AvitoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero avt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-rectangle-ad">Avito Seller Management</Pill>
              <h1>Avito Seller Management for Businesses Selling Across Russia</h1>
              <p className="lead">Avito is Russia's classifieds giant turned transactional marketplace — goods, vehicles, property and services in one feed, where buyers compare new and used side by side and increasingly expect delivery and protected payment rather than a meet-up. Visibility is earned listing by listing, city by city, and trust signals decide who gets the message. We run Avito like a sales channel, not a noticeboard: structured listings, promotion economics and delivery readiness included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row avt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Avito audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="avt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-channel-market.webp"
                  alt="A warehouse worker reaching for boxes on tall red shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="avt-hero-stats">
                {heroStats.map((s) => (
                  <div className="avt-hero-stat" key={s.label}>
                    <span className="avt-hero-stat-icon">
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
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Avito seller challenges we solve</h2>
            <p className="lead">Avito rewards sellers who look like a real business and answer like one. Most stalled accounts have a trust, targeting or response-speed problem long before price is the issue.</p>
          </div>
          <div className="avt-prob-grid">
            {problems.map((pr) => (
              <article className="avt-prob-card" key={pr.title}>
                <span className="avt-tile avt-tile-orange avt-tile-lg">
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
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Avito services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On Avito, listing quality, city targeting and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="avt-services-grid">
            {services.map((sv) => (
              <article className="avt-service-card" key={sv.num}>
                <p className="avt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="avt-closing">Selling in Russia elsewhere too? See <Link href="/vk-market-seller-management/">VK Market</Link>, <Link href="/lamoda-seller-management/">Lamoda</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Enquiry response speed and delivery discipline are the two things that most often hold an Avito seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="avt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Avito.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because moderation, search ranking and buyer trust all judge the advert before the buyer messages you.</p>
          </div>
          <div className="avt-ops-grid">
            {catalogCards.map((c) => (
              <article className="avt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="avt-closing">On the last few accounts we reviewed, most listings hid condition flaws that buyers found anyway. Stating them first is usually free trust and fewer disputes.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Avito search &amp; organic visibility</h2>
            <p className="lead">Avito discovery mixes search, category and city browsing, recommendations and paid promotion. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="avt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Avito advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Avito centre on listing promotion, visibility boosts and shop-level advertising where eligible. Spending them on the right listings in the right cities matters more than total budget.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="avt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the storefront in a classifieds feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="avt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="avt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="avt-bullets-card">
            <div className="avt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="avt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section avt-page avt-navy">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the chat, so optimization means everything upstream — and on Avito, honest condition detail, price position and delivery options do much of the selling.</p>
          </div>
          <div className="avt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="avt-journey-item">
                <h4 className="avt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right avt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="avt-conv-grid">
            {conversionCards.map((c) => (
              <article className="avt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list avt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="avt-closing avt-closing-navy">A seller who only competes on price quietly trains buyers to haggle. Building trust signals is often worth more than another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, response times and dispute outcomes affect buyer trust and account standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Demand concentrates around seasonal category peaks — tyres and cars in spring and autumn, home and garden in spring, electronics and gifting toward New Year. Planning listings and promotion around them decides a large share of the year.</p>
          </div>
          <div className="avt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="avt-timeline-item">
                <h4 className="avt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right avt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="avt-ops-grid">
            {campaignCards.map((c) => (
              <article className="avt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="avt-closing">Peak moments are won on listing and stock preparation, not last-minute promotion spend. Treating a seasonal surge as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Avito growth process</h2>
            <p className="lead">Six steps. Account trust, listing quality and delivery readiness sit at the front, because nothing else can start until buyers believe the advert.</p>
          </div>
          <div className="avt-steps-grid">
            {steps.map((st) => (
              <article className="avt-step-card" key={st.num}>
                <p className="avt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="avt-closing">Promoting weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Avito services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="avt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`avt-compare-row${i % 2 === 1 ? " avt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Avito</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="avt-why-grid">
            {whyUs.map((w) => (
              <article className="avt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Avito results &amp; case studies</h2>
            <p className="lead">Three businesses with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="avt-case-grid">
            {cases.map((c) => (
              <article className="avt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="avt-case-sub">{c.sub}</p>
                <Image className="avt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="avt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="avt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="avt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="avt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="avt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="avt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="avt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row avt-case-btns">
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
      <section className="section avt-page">
        <div className="container">
          <div className="avt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Avito FAQs</h2>
            <p className="lead">Eight questions that come up in most Avito conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section avt-page final-cta-blue avt-cta">
        <div className="container">
          <h2>Find out what your business could do on Avito</h2>
          <p className="lead">Book an Avito audit. We will review account trust, listing quality, city targeting, promotion economics, delivery readiness, ratings and dispute history, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row avt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Avito audit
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

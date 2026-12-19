import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OpenSooq Seller Management Agency | MENA Classifieds Growth",
  description: "OpenSooq seller management across Jordan and the Gulf: Arabic classified listings, featured ads, enquiry handling, safety and scam prevention, and local demand capture.",
  alternates: { canonical: "https://dazzlecommerce.com/opensooq-seller-management/" },
  openGraph: { images: ogDefaultImages, type: "article", locale: "en_US", url: "https://dazzlecommerce.com/opensooq-seller-management/", siteName: "Dazzle Commerce", title: "OpenSooq Seller Management Agency | MENA Classifieds Growth", description: "OpenSooq seller management across Jordan and the Gulf: Arabic classified listings, featured ads, enquiry handling, safety and scam prevention, and local demand capture." },
  twitter: { card: "summary_large_image", title: "OpenSooq Seller Management Agency | MENA Classifieds Growth", description: "OpenSooq seller management across Jordan and the Gulf: Arabic classified listings, featured ads, enquiry handling, safety and scam prevention, and local demand capture." },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  {
    "q": "Is OpenSooq a marketplace with checkout?",
    "a": "Primarily it is classifieds. Buyers find listings, then call or message and deal with the seller directly. In many categories there is no platform checkout, escrow, delivery or buyer protection, so inspection, payment and handover process matters enormously. Features vary by country and category; we check yours before planning."
  },
  {
    "q": "Where does OpenSooq operate?",
    "a": "It is a MENA classifieds platform with strength in Jordan and presence across Gulf and neighbouring markets. Demand, currency, language nuance and rules differ by country and city, so we plan city by city rather than as one region."
  },
  {
    "q": "What do businesses sell here?",
    "a": "Cars and parts, property, electronics and phones, furniture and home, jobs, services and more. It suits local stock and services buyers want to inspect or discuss, far more than shipped commodity retail."
  },
  {
    "q": "How do OpenSooq costs work?",
    "a": "Basic listings and business packages, featured and promoted ads and category options vary by country and category, rather than a single commission tariff. We measure spend against qualified calls, viewings and deals on your actual package."
  },
  {
    "q": "How do we prevent scams?",
    "a": "Never share verification codes or bank logins, refuse overpayment and fake courier or payment links, verify transfers in your own account, meet at business premises or safe public places, and keep identity and ownership documents checked for vehicles and property. We build this into staff checklists."
  },
  {
    "q": "Do listings need to be in Arabic?",
    "a": "Yes, if you want the demand. Buyers search in Arabic by city, brand and model, and call expecting Arabic service. English can support expatriate categories in the Gulf, but rarely replaces Arabic."
  },
  {
    "q": "Who owns the account and listings?",
    "a": "You do, always. The business account, listings and enquiry history sit with your business. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run OpenSooq alongside Dubizzle and Haraj?",
    "a": "Yes. One stock feed and photo set can serve several MENA classifieds, with pricing, city and language adapted so listings never contradict each other."
  }
];
const heroStats = [
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Classifieds",
    "label": "Enquiries, not checkout"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Arabic",
    "label": "Listings buyers search"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "City by city demand"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safety",
    "label": "Scam prevention built in"
  }
];
const heroChecks = [
  "Honest model first: in many categories there is no checkout, escrow, platform delivery or buyer protection — payment, inspection and handover are between you and the buyer, so process is your protection",
  "Arabic listings by city and category, with real photos, honest condition, price clarity and a phone number that actually gets answered",
  "Featured and promoted ads spent only where enquiry quality justifies it, measured in qualified calls rather than views"
];
type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating it like Amazon",
    "body": "Expecting checkout, escrow and platform delivery where the model is call, view and deal directly."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Licensing gaps",
    "body": "Business, dealer or category licences missing in the country you are advertising in."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "English-only titles",
    "body": "Listings invisible to buyers searching in Arabic by city and model."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock photos",
    "body": "Catalogue images for a used car or sofa, destroying trust before the first call."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Stale and sold stock",
    "body": "Sold items left listed, wasting featured spend and angering buyers."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Featured-ad dependence",
    "body": "Paying to promote weak listings instead of fixing price, photos and honesty."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak enquiries unanswered",
    "body": "Eid and salary-week calls going to voicemail while competitors answer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Scams and unsafe deals",
    "body": "Overpayment tricks, fake courier links, codes shared and strangers met carelessly."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow replies",
    "body": "Messages answered a day later, long after the buyer viewed another car."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Wrong city, wrong price",
    "body": "Amman pricing copied to Riyadh or Dubai, where demand and currency differ."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No enquiry view",
    "body": "No idea which listings produce calls, viewings or actual deals."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stock unconnected",
    "body": "One enquiry never shown the similar cars, sofas or services you also have."
  }
];
type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OpenSooq Account Management",
    "body": "Business account, cities, categories and the weekly listing rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Arabic listings with real photos, honest condition and price clarity."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OpenSooq SEO & Discovery",
    "body": "Keyword research for how Jordan and the Gulf search by city and model.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured Ads & Promotion",
    "body": "Featured and promoted ads tested against qualified enquiries, not views.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Ramadan, Eid and moving-season demand planned with stock and staff ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Real-item photography and walk-around clips that earn the call.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Price, trust and contact clarity that turn views into viewings.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, viewings and deals by category, plus a route across MENA classifieds.",
    "href": "/ecommerce-marketing/"
  }
];
type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in Arabic, from how buyers in Jordan and the Gulf actually search",
      "Competitor range and price analysis across cars, property, electronics, furniture and services",
      "Category, attribute and eligibility requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Arabic titles with brand, model, year or size, city and condition clear",
      "Honest condition, faults, mileage or measurements — no surprises at viewing",
      "Price, negotiability, location and contact hours up front",
      "Copy for a buyer deciding whether to call, not to click buy"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings organised by city and category the way buyers browse",
      "One real item per listing, with its own photos",
      "Business storefront and stock kept current, sold items removed",
      "Evergreen services separated from one-off stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Performance tracking by listing, variant and price band",
      "Enquiry and no-show analysis feeding listing fixes",
      "Seasonal refresh, markdown and re-presentation cycle",
      "Continuous updates on a documented weekly cycle"
    ]
  }
];
const operationsLists: string[][] = [
  [
    "Account management — business account, cities and categories",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across OpenSooq, Dubizzle, Haraj and local social channels"
  ],
  [
    "Customer communication in Arabic, inside platform response standards",
    "Operational monitoring — enquiries, calls, viewings and listing expiry",
    "Inspection, payment and handover checklists for every deal"
  ],
  [
    "Featured and promoted ads maintenance and eligibility checks",
    "Performance reporting on sell-through, costs and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];
const organicLists: string[][] = [
  [
    "Keyword research in Arabic, including local synonyms and spellings",
    "Titles with brand, model, city and condition terms up front",
    "Attribute completeness, which feeds search filters"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in results grids",
    "Account history, response speed and listing honesty as standing visibility inputs"
  ],
  [
    "Price position against comparable local offers, delivery included where it applies",
    "Seasonal content refreshed ahead of Ramadan and Eid",
    "Competitor tracking across the channels your buyers compare"
  ]
];
const paidLists: string[][] = [
  [
    "Featured and promoted ads constructed by margin and stock position",
    "Sponsored or featured visibility where the platform offers it, tested by category",
    "Related listings cross-referenced so one enquiry sees the whole stock"
  ],
  [
    "Campaign timing built around Ramadan and Eid, back to school, salary weeks and year-end moves",
    "Local-language creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Spend modelled against featured-ad spend, staff time, transport and no-shows",
    "Channel-level budget split so one platform never starves the rest",
    "Promotion measured against net margin and qualified demand, not clicks alone"
  ]
];
const healthLists: string[][] = [
  [
    "Account history, response speed and listing honesty and customer-message monitoring",
    "Listing status — rejected, flagged, expired or non-compliant items",
    "Enquiries, calls, viewings and listing expiry tracking"
  ],
  [
    "No-show, time-waster and scam-attempt tracking by category",
    "Stock, availability and sell-through monitoring by line and season",
    "Pricing monitoring across OpenSooq, Dubizzle, Haraj and local social channels"
  ],
  [
    "Local advertising, category and licensing and data maintenance",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];
type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "Cars presented for an online automotive catalogue",
    "title": "Cars and parts"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Electronics displayed on retail shelving",
    "title": "Phones and electronics"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Furniture and home products in a living space",
    "title": "Furniture and home"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Clothing rails in a bright retail space",
    "title": "Fashion listings"
  },
  {
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Jewellery presented for online buyers",
    "title": "Jewellery and watches"
  },
  {
    "img": "/images/dub-ind-sports.webp",
    "alt": "Sports and fitness equipment in use",
    "title": "Sports equipment"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A shopper browsing commerce on a phone",
    "title": "Mobile-first listings"
  },
  {
    "img": "/images/dub-journey-compare.webp",
    "alt": "A buyer comparing options before contacting a seller",
    "title": "Comparison-ready detail"
  }
];
const creativeLists: string[][] = [
  [
    "Real photos of the actual item, in daylight",
    "Faults and wear shown, not hidden",
    "Scale, measurements and model plates where relevant",
    "Location context without exposing a home address"
  ],
  [
    "Arabic graphics for price, condition and key specification",
    "Ramadan and Eid campaign creative where suitable",
    "Consistent business branding across every listing",
    "Short walk-around clips for cars, property and furniture"
  ]
];
const journeyLabels = [
  "Search by city",
  "Listing",
  "Call or message",
  "Viewing and deal"
];
type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable local offers, total cost included",
      "Price set against live local listings, with negotiability stated",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison on a phone",
      "Real photos, honest condition and exact location area",
      "Availability kept honest, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verified business details and consistent contact numbers",
      "Meet in safe, public or business premises — never share codes or bank logins",
      "No advance transfers to strangers, no overpayment or courier-link tricks"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Buyers who save your store for the next car or sofa",
      "Services customers who call again",
      "Referrals earned by honest condition descriptions"
    ]
  }
];
const campaignTimeline = [
  "Plan",
  "Stock and photos",
  "Listings live",
  "Featured push",
  "Peak enquiries",
  "Post-peak"
];
const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "MENA Demand Calendar",
    "items": [
      "Ramadan and eid, back to school, salary weeks and year-end moves planned well ahead",
      "Ranges built around cars, furniture, electronics and moving-season demand",
      "Staffing for calls and viewings planned against enquiry spikes"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across competing channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines introduced inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after featured-ad spend, staff time, transport and no-shows",
      "Buyer quality and repeat behaviour from event traffic",
      "Learnings written into the next peak plan"
    ]
  }
];
type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account standing, city and category fit, listing quality, Arabic copy, pricing, enquiry handling and safety process. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Arabic keyword research, competitor analysis, plus a margin model with featured-ad spend, staff time, transport and no-shows in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Ramadan and Eid, back to school, salary weeks and year-end moves, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, Arabic titles, prices and contact discipline before buying featured ads."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured and promoted ads and visibility timed to demand, scaled only where the margin holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, viewings and scams monitored weekly, then scaling — more cities, more categories, or adjacent MENA classifieds."
  }
];
const fitRows = [
  {
    "goal": "Launch in a new city",
    "fit": "Category, licensing, pricing and Arabic listing readiness."
  },
  {
    "goal": "Turn views into calls",
    "fit": "Real photos, honest condition, price and contact clarity."
  },
  {
    "goal": "Be found locally",
    "fit": "Arabic SEO by city, brand and model, plus recency discipline."
  },
  {
    "goal": "Spend featured budget well",
    "fit": "Promotion tested against qualified enquiries and deals."
  },
  {
    "goal": "Win Eid and moving season",
    "fit": "Stock, photos and staffing ready before enquiries spike."
  },
  {
    "goal": "Stop scams and no-shows",
    "fit": "Safety checklists, verification and viewing discipline."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Repricing, fresh photos and honest re-presentation."
  },
  {
    "goal": "Expand across MENA",
    "fit": "OpenSooq alongside Dubizzle and Haraj on one stock plan."
  }
];
const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Classifieds, Not Checkout",
    "body": "We optimize for calls, viewings and safe deals — the model as it is."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Protection",
    "body": "No escrow in many categories means process is protection. We say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Listing Discipline",
    "body": "Real items, real photos, sold stock removed the same day."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Trust",
    "body": "Response speed, honesty and safety monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "MENA Calendar Discipline",
    "body": "Ramadan, Eid, salary weeks and moves planned ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, viewings and deals drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per qualified enquiry and per deal, staff time included."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "OpenSooq alongside Dubizzle, Haraj and social channels."
  }
];
type CaseStudy = { name: string; href?: string; sub: string; img: string; alt: string; gallery: string; challenge: string; services: string; strategy: string; result: string; metrics: { value: string; label: string }[] };
const cases: CaseStudy[] = [
  {
    "name": "Amman Auto Exchange",
    "sub": "OpenSooq — cars, illustrative",
    "img": "/images/aut-hero.webp",
    "alt": "Cars prepared for sale and inspection",
    "gallery": "Listing and photo rebuild",
    "challenge": "Stock photos, sold cars still listed and calls answered a day late.",
    "services": "Listings, photography and enquiry discipline.",
    "strategy": "Real walk-around photos, honest condition, same-day sold removal and staffed phones.",
    "result": "More qualified calls and viewings kept.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified calls"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      }
    ]
  },
  {
    "name": "Gulf Home Trading",
    "sub": "OpenSooq — furniture, illustrative",
    "img": "/images/fur-hero.webp",
    "alt": "A living room with a light sofa and shelving",
    "gallery": "City-by-city range edit",
    "challenge": "One price list copied across cities, with no measurements or delivery clarity.",
    "services": "Range operations and featured ads.",
    "strategy": "City pricing, measurements in every listing, featured spend only on proven lines.",
    "result": "Better enquiry quality and less wasted promotion.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Enquiry quality"
      },
      {
        "value": "Lower",
        "label": "Wasted spend"
      },
      {
        "value": "More",
        "label": "Deals closed"
      }
    ]
  },
  {
    "name": "Levant Electronics",
    "sub": "OpenSooq — electronics, illustrative",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones, speakers and small devices on shelves",
    "gallery": "Safety and service creative",
    "challenge": "Scam attempts, time-wasters and no verification process for high-value phones.",
    "services": "Safety process, listings and analytics.",
    "strategy": "Verification checklists, business-premises handovers and Arabic specification listings.",
    "result": "Safer deals and steadier qualified demand.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Handovers"
      },
      {
        "value": "Fewer",
        "label": "Scam losses"
      },
      {
        "value": "Steadier",
        "label": "Demand"
      }
    ]
  }
];

function CheckList({ items }: { items: string[] }) {
  return (<ul className="check-list check-list-blue">{items.map((item) => (<li key={item}>{item}</li>))}</ul>);
}
function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (<div className="ops-card-head"><span className="ops-tile ops-tile-blue"><i className={icon} aria-hidden="true" /></span><h3>{href ? <Link href={href}>{title}</Link> : title}</h3></div>);
}
function ListCard({ lists }: { lists: string[][] }) {
  return (<div className="ops-list-card"><div className="ops-list-grid">{lists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>);
}
function Head({ icon, pill, title, lead, dark }: { icon: string; pill: string; title: string; lead: string; dark?: boolean }) {
  return (<div className="ops-head">{dark ? <Pill icon={icon} center tone="dark">{pill}</Pill> : <Pill icon={icon} center>{pill}</Pill>}<h2>{title}</h2><p className="lead">{lead}</p></div>);
}

export default function OpenSooqSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ops-page"><div className="container"><div className="hero-grid">
        <div>
          <Pill icon="fa-solid fa-store">OpenSooq Seller Management</Pill>
          <h1>OpenSooq Seller Management for Businesses Across Jordan and the Gulf</h1>
          <p className="lead">OpenSooq is a classifieds marketplace, not a checkout marketplace — and that distinction decides everything. Across Jordan, Saudi Arabia, the Emirates, Kuwait, Oman and neighbouring markets, buyers browse cars, property, electronics, furniture, jobs and services in Arabic, then call or message the seller and deal directly. There is often no platform checkout, escrow or delivery promise to hide behind. We run classifieds the way they actually work: sharp Arabic listings, fast enquiry handling, and safety discipline.</p>
          <ul className="check-list">{heroChecks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row ops-hero-btns">
            <Link className="btn" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a OpenSooq audit</Link>
            <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="ops-hero-imgcol">
          <div className="hero-img"><Image src="/images/dub-commerce-market.webp" alt="A busy Middle Eastern market with shoppers and stalls" width={1920} height={1280} priority /></div>
          <div className="ops-hero-stats">{heroStats.map((s) => (<div className="ops-hero-stat" key={s.label}><span className="ops-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span><div><strong>{s.value}</strong><span>{s.label}</span></div></div>))}</div>
        </div>
      </div></div></section>

      {/* 2. The Problem */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-triangle-exclamation" pill="The Problem" title="OpenSooq seller challenges we solve" lead="OpenSooq rewards sellers who are local, honest and quick to answer. Most wasted spend comes from stale listings, stock photos and phones nobody picks up." />
        <div className="ops-prob-grid">{problems.map((pr) => (<article className="ops-prob-card" key={pr.title}><span className="ops-tile ops-tile-orange ops-tile-lg"><i className={pr.icon} aria-hidden="true" /></span><div><h3>{pr.title}</h3><p>{pr.body}</p></div></article>))}</div>
      </div></section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-layer-group" pill="What We Do" title="Our OpenSooq services" lead="Eight services covering the whole classifieds operation. Listing honesty, enquiry speed and safety gate everything else, so that is where the work starts." />
        <div className="ops-services-grid">{services.map((sv) => (<article className="ops-service-card" key={sv.num}><p className="ops-service-num">{sv.num}</p><CardHead icon={sv.icon} title={sv.title} href={sv.href} /><p>{sv.body}</p></article>))}</div>
        <p className="ops-closing">Selling on other MENA classifieds too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
      </div></section>

      {/* 4. Operations */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-globe" pill="Operations" title="Marketplace account & store management" lead="The daily operational work. Keeping stock current and answering enquiries fast are the two things that most often hold a business back." />
        <ListCard lists={operationsLists} />
        <p className="ops-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to OpenSooq rather than copied onto it.</p>
      </div></section>

      {/* 5. Catalog */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-box-open" pill="Catalog" title="Product listings & catalog optimization" lead="Every listing is a promise a buyer will test in person. Catalogue work here means real items, real photos and condition stated before the call." />
        <div className="ops-ops-grid">{catalogCards.map((c) => (<article className="ops-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="ops-closing">The most common leak we find is sold stock still listed. Buyers call, feel misled, and never trust the store again.</p>
      </div></section>

      {/* 6. Organic */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-magnifying-glass" pill="Organic" title="OpenSooq search & organic visibility" lead="Discovery mixes Arabic search, city and category browsing, recency and featured placement. Keywords alone address one of four." />
        <ListCard lists={organicLists} />
        <p className="ops-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
      </div></section>

      {/* 7. Paid */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-bullseye" pill="Paid" title="OpenSooq advertising & paid growth" lead="Paid levers centre on featured and promoted ads and business packages where offered. Promoting an honest, well-priced listing works; promoting a stale one just buys disappointment faster." />
        <ListCard lists={paidLists} />
        <p className="ops-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
      </div></section>

      {/* 8. Creative */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-camera" pill="Creative" title="Product content & marketplace creative" lead="Photographs are the inspection before the inspection. Eight asset types below, in the order they usually matter." />
        <div className="ops-tiles-grid">{creativeTiles.map((t) => (<div className="ops-tile-card" key={t.title}><Image src={t.img} alt={t.alt} width={1920} height={1280} /><h4>{t.title}</h4></div>))}</div>
        <div className="ops-bullets-card"><div className="ops-bullets-grid">{creativeLists.map((items, i) => (<CheckList key={i} items={items} />))}</div></div>
        <p className="ops-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
      </div></section>

      {/* 9. Conversion — navy */}
      <section className="section ops-page ops-navy"><div className="container">
        <Head dark icon="fa-solid fa-arrow-trend-up" pill="Conversion" title="Conversion & marketplace performance optimization" lead="There is often no checkout to optimize, so conversion means earning a qualified call, a viewing and a safe deal." />
        <div className="ops-journey" aria-label="Customer journey">{journeyLabels.map((label, i) => (<span key={label} className="ops-journey-item"><h4 className="ops-journey-chip">{label}</h4>{i < journeyLabels.length - 1 ? (<i className="fa-solid fa-arrow-right ops-journey-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="ops-conv-grid">{conversionCards.map((c) => (<article className="ops-conv-card" key={c.title}><h3>{c.title}</h3><ul className="check-list ops-check-navy">{c.items.map((item) => (<li key={item}>{item}</li>))}</ul></article>))}</div>
        <p className="ops-closing ops-closing-navy">Views are vanity on classifieds. Qualified calls, viewings kept and deals closed safely are the numbers that pay rent.</p>
      </div></section>

      {/* 10. Health */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-shield-halved" pill="Health" title="Marketplace operations & seller performance" lead="The monitoring layer. Listing freshness, response speed, no-shows and scam attempts affect trust and results directly." />
        <ListCard lists={healthLists} />
      </div></section>

      {/* 11. Campaigns */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-compass" pill="Campaigns" title="Campaigns, promotions & regional peaks" lead="Demand concentrates around Ramadan and Eid, back to school, salary weeks, year-end moves and car-buying seasons. Stock, photos and staffing must be ready before the calls come." />
        <div className="ops-timeline" aria-label="Campaign timeline">{campaignTimeline.map((label, i) => (<span key={label} className="ops-timeline-item"><h4 className="ops-timeline-chip">{label}</h4>{i < campaignTimeline.length - 1 ? (<i className="fa-solid fa-arrow-right ops-timeline-arrow" aria-hidden="true" />) : null}</span>))}</div>
        <div className="ops-ops-grid">{campaignCards.map((c) => (<article className="ops-ops-card" key={c.title}><CardHead icon={c.icon} title={c.title} /><CheckList items={c.items} /></article>))}</div>
        <p className="ops-closing">Peak enquiries are won by businesses that answer. A featured ad with an unanswered phone is a donation.</p>
      </div></section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-diagram-project" pill="How It Works" title="Our OpenSooq growth process" lead="Six steps. Honest listings and enquiry discipline sit at the front, because featured spend cannot rescue stock nobody trusts." />
        <div className="ops-steps-grid">{steps.map((st) => (<article className="ops-step-card" key={st.num}><p className="ops-step-num">{st.num}</p><h3>{st.title}</h3><p>{st.body}</p></article>))}</div>
        <p className="ops-closing">Promoting a thin catalogue harder is the most common wasted effort here. The foundations come first.</p>
      </div></section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-map-location-dot" pill="Fit" title="OpenSooq services by business goal" lead="Start from the outcome you need this quarter. Most sellers need two of these, not eight." />
        <div className="ops-compare-head"><h4>Business goal</h4><h4>How we help</h4></div>
        {fitRows.map((r, i) => (<div className={`ops-compare-row${i % 2 === 1 ? " ops-compare-row-alt" : ""}`} key={r.goal}><h4>{r.goal}</h4><p>{r.fit}</p></div>))}
      </div></section>

      {/* 14. Why Us */}
      <section className="section section-soft ops-page"><div className="container">
        <Head icon="fa-solid fa-award" pill="Why Us" title="Why choose us for OpenSooq" lead="Eight reasons you can check rather than take on trust. Ask us for evidence on any of them." />
        <div className="ops-why-grid">{whyUs.map((w) => (<article className="ops-why-card" key={w.title}><CardHead icon={w.icon} title={w.title} /><p>{w.body}</p></article>))}</div>
      </div></section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ops-page"><div className="container">
        <Head icon="fa-solid fa-chart-line" pill="Proof" title="OpenSooq results & case studies" lead="Three illustrative MENA business scenarios showing the baseline, the work and the direction of outcome. Full write-ups on the case studies page." />
        <div className="ops-case-grid">{cases.map((c) => (
          <article className="ops-case-card" key={c.name}>
            <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
            <p className="ops-case-sub">{c.sub}</p>
            <Image className="ops-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
            <h4 className="ops-case-gallery">{c.gallery}</h4>
            <div><p className="ops-case-label">CHALLENGE</p><p>{c.challenge}</p></div>
            <div><p className="ops-case-label">SERVICES</p><p>{c.services}</p></div>
            <div><p className="ops-case-label">STRATEGY</p><p>{c.strategy}</p></div>
            <div><p className="ops-case-label">RESULT</p><p>{c.result}</p></div>
            <div className="ops-case-metrics">{c.metrics.map((m) => (<div className="ops-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>))}</div>
          </article>))}</div>
        <div className="btn-row ops-case-btns">
          <Link className="btn" href="/case-studies/">Read the full case studies</Link>
          <Link className="btn btn-outline" href="/portfolio/">See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>

      {/* 16. FAQs */}
      <section className="section ops-page"><div className="container">
        <div className="ops-head"><Pill icon="fa-solid fa-circle-question" center>FAQs</Pill><h2>OpenSooq FAQs</h2><p className="lead">Eight questions that come up in most OpenSooq conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p></div>
        <FaqAccordion faqs={faqs} rotateIcon />
      </div></section>

      {/* 17. Final CTA */}
      <section className="section ops-page final-cta-blue ops-cta"><div className="container">
        <h2>Find out what your business could do on OpenSooq</h2>
        <p className="lead">Book an OpenSooq audit. We will review city and category fit, Arabic listings, photos, pricing, enquiry handling and safety process, and tell you which two things to fix first — whether or not you hire us.</p>
        <div className="btn-row ops-cta-btns">
          <Link className="btn btn-light" href="/ecommerce-audit/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a OpenSooq audit</Link>
          <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>See pricing and packages <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
        </div>
      </div></section>
    </>
  );
}

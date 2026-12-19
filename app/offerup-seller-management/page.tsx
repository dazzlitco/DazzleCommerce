import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OfferUp Seller Management Agency | US Local Marketplace Growth",
  description: "OfferUp seller management for US local sellers: local pickup listings, shipping-eligible products, promoted visibility, ratings and safe meetups from neighbourhood to nationwide.",
  alternates: { canonical: "https://dazzlecommerce.com/offerup-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/offerup-seller-management/",
    siteName: "Dazzle Commerce",
    title: "OfferUp Seller Management Agency | US Local Marketplace Growth",
    description: "OfferUp seller management for US local sellers: local pickup listings, shipping-eligible products, promoted visibility, ratings and safe meetups from neighbourhood to nationwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OfferUp Seller Management Agency | US Local Marketplace Growth",
    description: "OfferUp seller management for US local sellers: local pickup listings, shipping-eligible products, promoted visibility, ratings and safe meetups from neighbourhood to nationwide.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can businesses sell on OfferUp, or is it only for individuals?",
    "a": "Both. Individuals sell locally, and businesses — furniture stores, resellers, auto dealers and more — can present themselves professionally and promote listings where available. The right setup depends on volume and category; we map current options before you commit spend."
  },
  {
    "q": "How do OfferUp fees work?",
    "a": "Local pickup sales and shipped sales are treated differently: shipping-eligible sales and optional promotions carry fees that vary and change over time. We model net margin per product on current terms rather than quoting generic rates."
  },
  {
    "q": "Which items can be shipped on OfferUp?",
    "a": "Only eligible items, categories and sellers can offer shipping; large, fragile or restricted goods are typically local-only. We check eligibility per product and build the local listing properly either way, rather than assuming nationwide reach."
  },
  {
    "q": "Why do we get messages but few completed sales?",
    "a": "Commonly vague condition notes, imprecise location, slow replies, or pricing with no anchor. On a local marketplace, the listing that answers condition, distance and price first usually wins the meetup."
  },
  {
    "q": "Who handles delivery and payment?",
    "a": "For local sales, buyer and seller arrange meetup and payment between themselves; for shipped sales, payment and labels run through the platform. We set up clear routines for both, and never advise shipping against unverified off-platform payment."
  },
  {
    "q": "How do we avoid scams on OfferUp?",
    "a": "Meet in a public, well-lit place — many communities offer designated safe-exchange spots — inspect before paying, verify payment has cleared rather than trusting screenshots, and be wary of overpayment or gift-card requests. We build these checks into your enquiry scripts."
  },
  {
    "q": "Who owns the OfferUp account and ratings?",
    "a": "You do, always. The account, listings, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run OfferUp alongside eBay and our own store?",
    "a": "Yes. OfferUp is strong for local, inspect-first demand while eBay suits shipped nationwide sales. One stock pool can serve both, with pricing and availability kept consistent. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local-first",
    "label": "Neighbourhood demand"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Shipping",
    "label": "Where eligible"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Ratings-led",
    "label": "Seller trust"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Safe meetups",
    "label": "Verified enquiries"
  }
];

const heroChecks = [
  "Honest model first: most OfferUp sales are local pickup after chat, and shipping applies only to eligible items and sellers — we optimise both routes deliberately",
  "Listings written for US buyers comparing condition, distance, price and seller rating before they message",
  "Promoted visibility and shipping fees modelled per completed sale, so boosting a listing still leaves margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings buyers cannot find",
    "body": "Vague titles missing the product, model and size terms buyers actually type."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition left vague",
    "body": "'Like new' with no detail, so buyers assume the worst and message elsewhere."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Location too imprecise",
    "body": "No neighbourhood named, so nearby buyers who would collect today never enquire."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide flaws",
    "body": "Stock images or dark photos that collapse trust at the meetup."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow message replies",
    "body": "Enquiries answered hours later, after the buyer has met another seller."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price games",
    "body": "'Make offer' with no anchor, inviting lowball chats instead of serious buyers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion without maths",
    "body": "Boosting every listing, including low-margin ones, with no cost-per-sale view."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Shipping assumed, not checked",
    "body": "Listings planned as nationwide when the item or seller is not shipping-eligible."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unsafe meetup habits",
    "body": "Meeting anywhere and accepting payment screenshots, learning about scams the hard way."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale listings left live",
    "body": "Sold items still listed, wasting enquiries and denting ratings."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No category strategy",
    "body": "Furniture, electronics and vehicles listed with one template and no local demand view."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Enquiries not tracked",
    "body": "No record of which listings produce buyers, so budget follows gut feel."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OfferUp Account Management",
    "body": "Seller setup, listing rhythm and enquiry handling once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition detail, location and photos completed to a trust standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OfferUp SEO & Discovery",
    "body": "Keyword research for how US buyers search locally and for shipped items.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Visibility",
    "body": "Promoted listings where eligible, modelled against cost per sale.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local & Shipping Strategy",
    "body": "Pickup radius, shipping eligibility and stock matched to demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright photography that survives in-person inspection.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Price clarity, condition proof and reply scripts that turn chats into meetups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and sell-through by category, plus a route across US channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US local search behaviour",
      "Competitor listing and price analysis in your metro and category",
      "Category, shipping-eligibility and attribute mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, model, size and key specification clear",
      "Honest condition notes, age, flaws and reason for selling",
      "Price, negotiability and neighbourhood stated plainly",
      "Copy written for buyers comparing nearby options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants and models listed the way buyers filter",
      "Local-only versus shipping-eligible stock separated",
      "Photo standards that show real condition, including flaws",
      "Core range versus one-off and clearance listings separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry tracking by listing, area and price band",
      "Drop-off analysis from chat to meetup to sale",
      "Stale listing refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — seller presentation, listing templates and brand consistency",
    "Listing maintenance, renewals and sold-item removal included",
    "Pricing checks against comparable local listings"
  ],
  [
    "Enquiry handling within agreed response windows",
    "Meetup scheduling and safe-handover checklists for your team",
    "Scam-pattern screening on unusual buyer requests"
  ],
  [
    "Promotion maintenance and budget pacing by category",
    "Performance reporting on enquiries, meetups and completed sales",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US buyer behaviour",
    "Title optimization with product and model terms up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "Location accuracy so nearby buyers actually see you",
    "Photo quality as a click-through factor in listing grids",
    "Ratings, freshness and renewal timing as standing visibility inputs"
  ],
  [
    "Price position against comparable local listings",
    "Seasonal content refreshed ahead of moving and holiday peaks",
    "Competitor tracking across US local marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion selection by margin, stock and enquiry history",
    "Visibility tested by category and metro before scaling",
    "Budget caps per listing, not open-ended boosting"
  ],
  [
    "Campaign timing around moving season, holidays and payday cycles",
    "Creative and copy refreshed before promotion starts",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Cost per completed sale as the headline metric",
    "Channel-level budget split across OfferUp and other US channels",
    "Promotion measured against completed sales, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry volume, reply time and chat-to-meetup tracking",
    "Listing status — expired, flagged or duplicated items",
    "Meetup completion, no-show and rating tracking"
  ],
  [
    "Scam-pattern and suspicious-enquiry logging",
    "Stock and sell-through monitoring by category and metro",
    "Pricing monitoring against local competitors"
  ],
  [
    "Seller presentation and verification maintenance",
    "Seasonal demand and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car in a workshop",
    "title": "Vehicle condition proof"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Shelves of headphones and audio devices in a dark store",
    "title": "Electronics presentation"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful patterned shirts in a boutique",
    "title": "Fashion listings"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "People exercising with resistance bands in a gym",
    "title": "Sports & fitness gear"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A courier with a parcel ringing a customer's doorbell",
    "title": "Shipped orders"
  },
  {
    "img": "/images/usa-channel-store.webp",
    "alt": "A laptop beside a miniature shopping cart on a desk",
    "title": "Online storefront"
  },
  {
    "img": "/images/usa-channel-market.webp",
    "alt": "A worker moving stacked cardboard boxes in a warehouse aisle",
    "title": "Stock handling"
  },
  {
    "img": "/images/usa-hero.webp",
    "alt": "Workers with palletised boxes in a large warehouse aisle",
    "title": "Fulfilment operations"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item, not catalogue shots",
    "Condition close-ups, including honest flaw shots",
    "Scale references for furniture and appliances",
    "Neighbourhood and pickup context where it builds trust"
  ],
  [
    "Consistent backgrounds across a seller's listings",
    "Seasonal campaign creative for moving and holiday peaks",
    "Brand presentation maintained across every listing",
    "Short walkaround clips for vehicles and electronics"
  ]
];

const journeyLabels = [
  "Search nearby",
  "Listing",
  "Chat",
  "Meet or ship"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable listings in the same metro",
      "Negotiability stated clearly, with a sensible anchor",
      "Promotion reserved for listings that already convert"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison and inspection",
      "Condition, age and flaw clarity",
      "Neighbourhood precise enough to plan a meetup"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Business identity and consistent seller presentation",
      "Fast, polite replies and kept appointments",
      "Safe meetup and payment-verification routines"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops local buyers return for",
      "Repeat-buyer pricing on accessories and consumables",
      "Honest dealing that earns ratings and referrals"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Listings ready",
  "Promotion test",
  "Peak demand",
  "Meetup push",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Local Calendar",
    "items": [
      "Moving season, back-to-school and holidays planned ahead",
      "Ranges built around seasonal local demand",
      "Stock and staffing planned against enquiry peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Promoted listings chosen by margin and conversion history",
      "Price adjustments by listing, not blanket cuts",
      "Competitor price monitoring during peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for high-demand windows",
      "Photo and title refresh ahead of peak",
      "Shipping-eligible stock supported inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Cost per enquiry and per completed sale reviewed",
      "Sell-through quality from promoted listings",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Seller presentation, listing quality, pricing, photos, reply speed, shipping eligibility and meetup safety. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US local keyword research, competitor analysis, plus a margin model with promotion and shipping fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix titles, condition detail, location and photos before spending on promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promoted visibility timed to demand peaks, scaled into proven listings."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, meetups, ratings and sales monitored weekly, then scaling — more categories, metros or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get found locally",
    "fit": "Listing optimization — titles, neighbourhood and category placement."
  },
  {
    "goal": "Fix listings that get views, not enquiries",
    "fit": "Condition detail, honest photos, price clarity and reply scripts."
  },
  {
    "goal": "Improve search discovery",
    "fit": "OfferUp SEO plus attribute completeness and freshness discipline."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Enquiry handling plus meetup scheduling plus safe handover routines."
  },
  {
    "goal": "Add shipping where eligible",
    "fit": "Eligibility checks, packaging standards and shipped-listing optimization."
  },
  {
    "goal": "Protect ratings",
    "fit": "Fast replies, accurate listings and sold items removed promptly."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Price cadence, re-presentation and bundle offers for aged items."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across OfferUp, eBay and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "US Local Focus",
    "body": "We write for how American buyers search nearby and inspect in person."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Shipping",
    "body": "Shipping applies only where eligible; we check per product and say so before you plan around it."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Honest condition detail treated as conversion work, not a risk."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reply speed, listing accuracy and meetup safety monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Moving season and holiday demand planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, meetups and sell-through drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per completed sale after promotion and fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "OfferUp alongside eBay and your own store, with stock and pricing kept in harmony."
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
    "name": "Austin Home Exchange",
    "sub": "OfferUp — furniture & home",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A white kitchen with a red pot on the counter and stove",
    "gallery": "Furniture listing standard",
    "challenge": "Good stock, weak listings: vague dimensions, no neighbourhood and photos that hid wear.",
    "services": "Listings, photography and enquiry handling.",
    "strategy": "Dimension and condition detail, neighbourhood-level location and honest photo sets, then promoted only proven pieces.",
    "result": "More qualified enquiries and steadier completed sales at firmer prices.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified enquiries"
      },
      {
        "value": "Firmer",
        "label": "Achieved prices"
      },
      {
        "value": "Faster",
        "label": "Reply times"
      }
    ]
  },
  {
    "name": "Denver Resale Depot",
    "sub": "OfferUp — electronics & goods",
    "img": "/images/usa-case-nutriblend.webp",
    "alt": "A customer paying at a counter in a stockroom-style store",
    "gallery": "Local and shipped mix",
    "challenge": "Shipping assumed for items that were not eligible, and slow stock tying up space.",
    "services": "Eligibility strategy, promotions and analytics.",
    "strategy": "Local-only and shipping-eligible stock separated, price cadence on aged items, and bundles to clear space.",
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
    "name": "Seattle Audio Resale",
    "sub": "OfferUp — audio & electronics",
    "img": "/images/usa-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Seller identity rebuild",
    "challenge": "A real reseller presenting like a one-off seller, with buyers wary on higher-value items.",
    "services": "Seller presentation, trust content and promotions.",
    "strategy": "Consistent business identity, testing and condition detail, and safe-meetup scripts for the team.",
    "result": "Higher enquiry-to-sale conversion and larger average baskets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Failed meetups"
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
    <div className="ofu-card-head">
      <span className="ofu-tile ofu-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ofu-list-card">
      <div className="ofu-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OfferUpSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ofu-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">OfferUp Seller Management</Pill>
              <h1>OfferUp Seller Management for US Local Marketplace Sellers</h1>
              <p className="lead">OfferUp is America's local-first marketplace, where buyers search nearby for furniture, electronics, vehicles and everyday goods — then meet, inspect and collect, or buy shipped items where eligible. That makes OfferUp a locality, trust and response-speed game, with a shipping channel layered on top for the right products. We build listings, seller presentation and enquiry handling that turn neighbourhood searches into verified, safe sales.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ofu-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OfferUp audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ofu-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-home.webp"
                  alt="A grey sofa in a bright apartment with city views through tall windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ofu-hero-stats">
                {heroStats.map((s) => (
                  <div className="ofu-hero-stat" key={s.label}>
                    <span className="ofu-hero-stat-icon">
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
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OfferUp seller challenges we solve</h2>
            <p className="lead">OfferUp rewards sellers who look local, reachable and honest about condition. Most stalled sellers have a trust, location or reply-speed problem long before price is the issue.</p>
          </div>
          <div className="ofu-prob-grid">
            {problems.map((pr) => (
              <article className="ofu-prob-card" key={pr.title}>
                <span className="ofu-tile ofu-tile-orange ofu-tile-lg">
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
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OfferUp services</h2>
            <p className="lead">Eight services covering the whole US local marketplace operation. On OfferUp, locality, ratings and reply speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ofu-services-grid">
            {services.map((sv) => (
              <article className="ofu-service-card" key={sv.num}>
                <p className="ofu-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ofu-closing">Selling shipped goods nationwide too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Reply speed and listing freshness are the two things that most often hold an OfferUp seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ofu-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to OfferUp.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a local buyer judges condition, distance and price before ever sending a message.</p>
          </div>
          <div className="ofu-ops-grid">
            {catalogCards.map((c) => (
              <article className="ofu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ofu-closing">On the last few sellers we took on, most listings never named the neighbourhood. Adding it is usually free enquiries from buyers who can collect today.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OfferUp search &amp; organic visibility</h2>
            <p className="lead">OfferUp discovery mixes local search, category browsing, distance filtering and promoted placements. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ofu-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OfferUp advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on OfferUp centre on promoted visibility for listings that already convert. Promoting a weak listing only buys faster rejection, so sequencing matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ofu-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photos are the inspection before the inspection on OfferUp. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ofu-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ofu-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ofu-bullets-card">
            <div className="ofu-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ofu-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ofu-page ofu-navy">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control a local checkout, so optimization means everything upstream — and on OfferUp, condition honesty, distance and reply speed do much of the selling.</p>
          </div>
          <div className="ofu-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ofu-journey-item">
                <h4 className="ofu-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ofu-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ofu-conv-grid">
            {conversionCards.map((c) => (
              <article className="ofu-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ofu-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ofu-closing ofu-closing-navy">A seller who hides flaws trains buyers to haggle hard or walk away. Honest condition notes are often worth more than a lower asking price.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Listing freshness, reply speed, ratings and meetup completion affect buyer trust and promotion efficiency directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">US local demand concentrates around moving season, back-to-school, holidays and payday cycles. Planning stock and promotions around them decides a large share of the year.</p>
          </div>
          <div className="ofu-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ofu-timeline-item">
                <h4 className="ofu-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ofu-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ofu-ops-grid">
            {campaignCards.map((c) => (
              <article className="ofu-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ofu-closing">Peak moments are won on listing quality and reply capacity, not last-minute boosting. Treating moving season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OfferUp growth process</h2>
            <p className="lead">Six steps. Listing quality, location accuracy and enquiry handling sit at the front, because nothing else can start until buyers trust the listing enough to message.</p>
          </div>
          <div className="ofu-steps-grid">
            {steps.map((st) => (
              <article className="ofu-step-card" key={st.num}>
                <p className="ofu-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ofu-closing">Promoting a weak listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OfferUp services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="ofu-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ofu-compare-row${i % 2 === 1 ? " ofu-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OfferUp</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ofu-why-grid">
            {whyUs.map((w) => (
              <article className="ofu-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OfferUp results &amp; case studies</h2>
            <p className="lead">Three US local sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ofu-case-grid">
            {cases.map((c) => (
              <article className="ofu-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ofu-case-sub">{c.sub}</p>
                <Image className="ofu-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ofu-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ofu-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ofu-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ofu-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ofu-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ofu-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ofu-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ofu-case-btns">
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
      <section className="section ofu-page">
        <div className="container">
          <div className="ofu-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OfferUp FAQs</h2>
            <p className="lead">Eight questions that come up in most OfferUp conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ofu-page final-cta-blue ofu-cta">
        <div className="container">
          <h2>Find out what your business could do on OfferUp</h2>
          <p className="lead">Book an OfferUp audit. We will review seller presentation, listing quality, local search coverage, pricing, photos, reply speed, shipping eligibility and meetup safety, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ofu-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OfferUp audit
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

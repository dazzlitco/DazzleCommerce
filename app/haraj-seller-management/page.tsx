import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Haraj Seller Management Agency | Saudi Classifieds Growth",
  description: "Haraj seller management for Saudi businesses: Arabic-first listings, cars and goods classifieds, local inspection trust, promoted visibility and safe handover across the Kingdom.",
  alternates: { canonical: "https://dazzlecommerce.com/haraj-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/haraj-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Haraj Seller Management Agency | Saudi Classifieds Growth",
    description: "Haraj seller management for Saudi businesses: Arabic-first listings, cars and goods classifieds, local inspection trust, promoted visibility and safe handover across the Kingdom.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haraj Seller Management Agency | Saudi Classifieds Growth",
    description: "Haraj seller management for Saudi businesses: Arabic-first listings, cars and goods classifieds, local inspection trust, promoted visibility and safe handover across the Kingdom.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can businesses sell on Haraj, or is it only for individuals?",
    "a": "Both. Individuals post classified ads, and businesses — showrooms, workshops, retailers — can present themselves more professionally and promote listings where available. The right setup depends on volume and category; we map current options before you commit spend."
  },
  {
    "q": "How do Haraj fees and commission work?",
    "a": "Terms vary by category and the visibility options you choose, and classifieds platforms in the Kingdom commonly charge commission or fees on completed sales in some categories. We model the full cost per completed sale on current terms rather than quoting generic rates."
  },
  {
    "q": "Should our listings be in Arabic or English?",
    "a": "Arabic first. Haraj buyers overwhelmingly search and negotiate in Arabic, with model names and specifications often typed in English. We write Arabic titles and descriptions that include those terms naturally, keeping price, condition and city unambiguous."
  },
  {
    "q": "Why do we get enquiries but few completed sales?",
    "a": "Commonly vague condition notes, missing inspection detail, slow replies, or pricing that invites haggling without an anchor. On a local classifieds platform, the listing that answers condition, city and price first usually wins the viewing."
  },
  {
    "q": "Who handles delivery and payment?",
    "a": "Typically buyer and seller arrange inspection, payment and transfer between themselves — for vehicles, through the official ownership-transfer process. We set up clear handover and payment-verification routines, and never advise releasing goods against unverified payment promises."
  },
  {
    "q": "How do we avoid scams on Haraj?",
    "a": "Meet in a public place, inspect before paying, verify payment has actually cleared rather than trusting screenshots or transfer receipts, and be wary of buyers who rush you or propose unusual payment routes. We build these checks into your enquiry scripts."
  },
  {
    "q": "Who owns the Haraj account and listings?",
    "a": "You do, always. The account, listings, ratings and enquiry history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Haraj alongside noon and our own store?",
    "a": "Yes. Haraj is strong for local, inspect-first demand while noon suits shipped eCommerce. One stock pool can serve both, with pricing and availability kept consistent. See our noon and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "City-by-city demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Arabic-first",
    "label": "Local search terms"
  },
  {
    "icon": "fa-solid fa-car",
    "value": "Cars & goods",
    "label": "Core categories"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Trust-led",
    "label": "Verified enquiries"
  }
];

const heroChecks = [
  "Honest model first: most Haraj sales close offline after inspection, so we optimise for qualified local enquiries and safe meetups, not a checkout funnel",
  "Listings written the way Saudi buyers actually search — Arabic titles and descriptions, clear condition, city and price up front",
  "Promotion and any commission or fees modelled per completed sale on current terms, so visibility still leaves margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings buyers cannot find",
    "body": "English-only titles missing the Arabic terms Saudi buyers actually type."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition left vague",
    "body": "'Clean' and 'excellent' with no detail, so buyers assume the worst."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "City too imprecise",
    "body": "No district named, so nearby buyers who would inspect today never call."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide flaws",
    "body": "Filtered or stock images that collapse trust at the viewing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow enquiry replies",
    "body": "Messages answered hours later, after the buyer has viewed another car or sofa."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price games",
    "body": "'On negotiation' with no anchor, inviting lowball chats instead of serious buyers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion without maths",
    "body": "Boosting every ad, including low-margin ones, with no cost-per-sale view."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No business identity",
    "body": "A serious showroom presenting like a one-off seller, losing trust on high-value items."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unsafe handover habits",
    "body": "Accepting transfer screenshots and releasing goods before funds clear."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale ads left live",
    "body": "Sold cars and items still listed, wasting enquiries and credibility."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No category strategy",
    "body": "Cars, furniture and phones listed with one template and no local demand view."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Enquiries not tracked",
    "body": "No record of which ads produce buyers, so budget follows gut feel."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Haraj Account Management",
    "body": "Seller setup, listing rhythm and enquiry handling once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Arabic titles, condition detail, city and photos completed to a trust standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Haraj SEO & Discovery",
    "body": "Keyword research for how Saudi buyers search in Arabic.",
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
    "title": "Local Demand Management",
    "body": "City and district targeting, seasonal demand and stock matched to local searches."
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
    "body": "Price clarity, condition proof and reply scripts that turn chats into viewings.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and sell-through by category, plus a route across Saudi channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Arabic search behaviour",
      "Competitor listing and price analysis in your city and category",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Arabic titles with product, model and key specification clear",
      "Honest condition notes, mileage or age, and service history where relevant",
      "Price, negotiability and district stated plainly",
      "Copy written for buyers comparing nearby options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Models and trims listed the way buyers filter",
      "Category placement matched to Haraj browsing habits",
      "Photo standards that show real condition, including flaws",
      "Core stock versus one-off and clearance listings separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry tracking by listing, district and price band",
      "Drop-off analysis from chat to viewing to sale",
      "Stale ad refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — seller presentation, listing templates and brand consistency",
    "Ad maintenance, renewals and sold-item removal included",
    "Pricing checks against comparable local listings"
  ],
  [
    "Enquiry handling within agreed response windows, in Arabic first",
    "Viewing scheduling and handover checklists for your team",
    "Scam-pattern screening on unusual buyer requests"
  ],
  [
    "Promotion maintenance and budget pacing by category",
    "Performance reporting on enquiries, viewings and completed sales",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Arabic buyer behaviour",
    "Title optimization with product and model terms up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "City and district accuracy so nearby buyers see you",
    "Photo quality as a click-through factor in listing grids",
    "Freshness and renewal timing as standing visibility inputs"
  ],
  [
    "Price position against comparable local listings",
    "Seasonal content refreshed ahead of Ramadan and year-end demand",
    "Competitor tracking across Saudi classifieds and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion selection by margin, stock and enquiry history",
    "Visibility tested by category and city before scaling",
    "Budget caps per listing, not open-ended boosting"
  ],
  [
    "Campaign timing around Ramadan, salary weeks and seasonal peaks",
    "Creative and copy refreshed before promotion starts",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Cost per completed sale as the headline metric",
    "Channel-level budget split across Haraj and other Saudi channels",
    "Promotion measured against completed sales, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry volume, reply time and chat-to-viewing tracking",
    "Listing status — expired, flagged or duplicated ads",
    "Viewing completion and no-show tracking"
  ],
  [
    "Scam-pattern and suspicious-enquiry logging",
    "Stock and sell-through monitoring by category and city",
    "Pricing monitoring against local competitors"
  ],
  [
    "Seller presentation and identity maintenance",
    "Seasonal demand and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "title": "Electronics presentation"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and speakers displayed on wooden shelving",
    "title": "Audio & devices"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "title": "Furniture & home imagery"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of orange and red dresses in a boutique",
    "title": "Fashion listings"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A paper shopping bag, smartphone and card on a teal surface",
    "title": "Mobile-first buying"
  },
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Sacks of colourful spices and brassware in a traditional market",
    "title": "Marketplace range"
  },
  {
    "img": "/images/dub-hero.webp",
    "alt": "A smiling woman in a headscarf working on a laptop in an office",
    "title": "Seller operations"
  },
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "A seller carrying a cardboard box among clothing rails and parcels",
    "title": "Stock handling"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item or vehicle, not catalogue shots",
    "Condition close-ups, including honest flaw shots",
    "Service records and document photos where they build trust",
    "District and viewing context where it helps buyers plan"
  ],
  [
    "Consistent backgrounds across a seller's listings",
    "Seasonal campaign creative for Ramadan and peak weeks",
    "Brand presentation maintained across every ad",
    "Short walkaround clips for vehicles and high-value goods"
  ]
];

const journeyLabels = [
  "Search",
  "Listing",
  "Chat / call",
  "Inspect & buy"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable listings in the same city",
      "Negotiability stated clearly, with a sensible anchor",
      "Promotion reserved for listings that already convert"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison and inspection",
      "Condition, age and history clarity",
      "District precise enough to plan a viewing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Business identity and consistent seller presentation",
      "Fast, polite replies in Arabic",
      "Safe meetup and payment-verification routines"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops local buyers return for",
      "Repeat-buyer pricing on parts and accessories",
      "Honest dealing that earns referrals"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Listings ready",
  "Promotion test",
  "Peak demand",
  "Viewing push",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Saudi Calendar",
    "items": [
      "Ramadan, Eid and year-end planned ahead",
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
      "New stock supported inside peak traffic"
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
    "body": "Seller presentation, listing quality, pricing, photos, reply speed and handover safety. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Arabic keyword research, local competitor analysis, plus a margin model with promotion and any commission costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Saudi retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix Arabic titles, condition detail, city and photos before spending on promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promoted visibility timed to demand peaks, scaled into proven listings."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, viewings and sales monitored weekly, then scaling — more categories, cities or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get found locally",
    "fit": "Listing optimization — Arabic titles, city and category placement."
  },
  {
    "goal": "Fix ads that get views, not enquiries",
    "fit": "Condition detail, honest photos, price clarity and reply scripts."
  },
  {
    "goal": "Improve search discovery",
    "fit": "Haraj SEO plus attribute completeness and freshness discipline."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Enquiry handling plus viewing scheduling plus safe handover routines."
  },
  {
    "goal": "Win Ramadan and peak season",
    "fit": "Stock, content and promotion planning for seasonal demand."
  },
  {
    "goal": "Protect seller reputation",
    "fit": "Fast replies, accurate ads and sold items removed promptly."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Price cadence, re-presentation and bundle offers for aged items."
  },
  {
    "goal": "Expand across Saudi Arabia",
    "fit": "Multi-channel strategy across Haraj, noon and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Saudi-First Focus",
    "body": "We write for how Saudi buyers search and inspect, Arabic first."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Sales close offline after inspection; we optimise enquiries and viewings, not a fictional checkout."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Honest condition detail treated as conversion work, not a risk."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reputation",
    "body": "Reply speed, ad accuracy and handover safety monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Ramadan and salary-cycle demand planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, viewings and sell-through drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per completed sale after promotion and fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Haraj alongside noon and your own store, with stock and pricing kept in harmony."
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
    "name": "Riyadh Auto Gallery",
    "sub": "Haraj — used cars",
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "gallery": "Listing photo standard",
    "challenge": "Good stock, weak ads: English titles, no service history and photos that hid condition.",
    "services": "Arabic listings, photography and enquiry handling.",
    "strategy": "Arabic titles with trim and mileage clear, honest condition sets and district-level location detail.",
    "result": "More qualified viewings and steadier completed sales at firmer prices.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified viewings"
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
    "name": "Jeddah Home Living",
    "sub": "Haraj — furniture & home",
    "img": "/images/dub-case-kitchenary.webp",
    "alt": "A white kitchen with red cookware on open shelves",
    "gallery": "Seasonal range re-presentation",
    "challenge": "Slow pieces tying up warehouse space and Ramadan demand missed because ads were stale.",
    "services": "Range operations, promotions and analytics.",
    "strategy": "Piece-level price cadence, seasonal listings planned ahead, and bundle offers on aged stock.",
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
    "name": "Dammam Retail Co.",
    "sub": "Haraj — electronics & goods",
    "img": "/images/dub-case-nutriblend.webp",
    "alt": "A shopkeeper serving a customer at a counter with shelved goods",
    "gallery": "Seller identity rebuild",
    "challenge": "A real retailer presenting like a one-off seller, with buyers wary on higher-value items.",
    "services": "Seller presentation, trust content and promotions.",
    "strategy": "Consistent business identity, warranty detail, and safe-handover scripts for the team.",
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
        "label": "Failed viewings"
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
    <div className="hrj-card-head">
      <span className="hrj-tile hrj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="hrj-list-card">
      <div className="hrj-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HarajSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hrj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Haraj Seller Management</Pill>
              <h1>Haraj Seller Management for Saudi Classifieds Sellers</h1>
              <p className="lead">Haraj is Saudi Arabia's homegrown classifieds giant, where buyers from Riyadh to Jeddah and Dammam search in Arabic for cars, property, electronics, furniture and services — then inspect, negotiate and collect locally. That makes Haraj a language, trust and locality game, not a checkout game. We build Arabic-first listings, seller presentation and enquiry handling that turn local searches into verified, safe sales.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row hrj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Haraj audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hrj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="A woman in a headscarf checking her phone beside a laptop at a desk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="hrj-hero-stats">
                {heroStats.map((s) => (
                  <div className="hrj-hero-stat" key={s.label}>
                    <span className="hrj-hero-stat-icon">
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
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Haraj seller challenges we solve</h2>
            <p className="lead">Haraj rewards sellers who look local, reachable and honest about condition. Most stalled sellers have a language, trust or reply-speed problem long before price is the issue.</p>
          </div>
          <div className="hrj-prob-grid">
            {problems.map((pr) => (
              <article className="hrj-prob-card" key={pr.title}>
                <span className="hrj-tile hrj-tile-orange hrj-tile-lg">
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
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Haraj services</h2>
            <p className="lead">Eight services covering the whole Saudi classifieds operation. On Haraj, Arabic search coverage and reply speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="hrj-services-grid">
            {services.map((sv) => (
              <article className="hrj-service-card" key={sv.num}>
                <p className="hrj-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="hrj-closing">Selling shipped goods in Saudi Arabia too? See <Link href="/noon-seller-management/">noon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Reply speed and ad freshness are the two things that most often hold a Haraj seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="hrj-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Haraj.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a classifieds buyer judges condition, city and price before ever sending a message.</p>
          </div>
          <div className="hrj-ops-grid">
            {catalogCards.map((c) => (
              <article className="hrj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hrj-closing">On the last few sellers we took on, most ads never named the district. Adding it is usually free enquiries from buyers who can inspect today.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Haraj search &amp; organic visibility</h2>
            <p className="lead">Haraj discovery mixes Arabic search, category browsing, city filtering and promoted placements. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="hrj-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Haraj advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Haraj centre on promoted visibility for listings that already convert. Promoting a weak ad only buys faster rejection, so sequencing matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="hrj-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photos are the inspection before the inspection on Haraj. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="hrj-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="hrj-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="hrj-bullets-card">
            <div className="hrj-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="hrj-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section hrj-page hrj-navy">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control a checkout, so optimization means everything upstream — and on Haraj, condition honesty, city and reply speed do much of the selling.</p>
          </div>
          <div className="hrj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="hrj-journey-item">
                <h4 className="hrj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hrj-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hrj-conv-grid">
            {conversionCards.map((c) => (
              <article className="hrj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list hrj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="hrj-closing hrj-closing-navy">A seller who hides flaws trains buyers to haggle hard or walk away. Honest condition notes are often worth more than a lower asking price.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ad freshness, reply speed and completed-sale records affect buyer trust and promotion efficiency directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Saudi demand concentrates around Ramadan, Eid, salary cycles and year-end. Planning stock and promotions around them decides a large share of the year.</p>
          </div>
          <div className="hrj-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="hrj-timeline-item">
                <h4 className="hrj-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right hrj-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="hrj-ops-grid">
            {campaignCards.map((c) => (
              <article className="hrj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="hrj-closing">Peak moments are won on listing quality and reply capacity, not last-minute boosting. Treating Ramadan as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Haraj growth process</h2>
            <p className="lead">Six steps. Arabic listing quality, city accuracy and enquiry handling sit at the front, because nothing else can start until buyers trust the ad enough to message.</p>
          </div>
          <div className="hrj-steps-grid">
            {steps.map((st) => (
              <article className="hrj-step-card" key={st.num}>
                <p className="hrj-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="hrj-closing">Promoting a weak listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Haraj services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="hrj-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`hrj-compare-row${i % 2 === 1 ? " hrj-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Haraj</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="hrj-why-grid">
            {whyUs.map((w) => (
              <article className="hrj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Haraj results &amp; case studies</h2>
            <p className="lead">Three Saudi sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="hrj-case-grid">
            {cases.map((c) => (
              <article className="hrj-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="hrj-case-sub">{c.sub}</p>
                <Image className="hrj-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="hrj-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="hrj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="hrj-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="hrj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="hrj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="hrj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="hrj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row hrj-case-btns">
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
      <section className="section hrj-page">
        <div className="container">
          <div className="hrj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Haraj FAQs</h2>
            <p className="lead">Eight questions that come up in most Haraj conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section hrj-page final-cta-blue hrj-cta">
        <div className="container">
          <h2>Find out what your business could do on Haraj</h2>
          <p className="lead">Book a Haraj audit. We will review seller presentation, Arabic listing quality, search coverage, pricing, photos, reply speed and handover safety, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row hrj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Haraj audit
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

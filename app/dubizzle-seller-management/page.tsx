import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dubizzle Seller Management Agency | UAE & Gulf Classifieds Growth",
  description: "Dubizzle seller management for the UAE and Gulf: motors, property and general classifieds listings, English and Arabic copy, pricing, featured ads, safety and account health.",
  alternates: { canonical: "https://dazzlecommerce.com/dubizzle-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dubizzle-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Dubizzle Seller Management Agency | UAE & Gulf Classifieds Growth",
    description: "Dubizzle seller management for the UAE and Gulf: motors, property and general classifieds listings, English and Arabic copy, pricing, featured ads, safety and account health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubizzle Seller Management Agency | UAE & Gulf Classifieds Growth",
    description: "Dubizzle seller management for the UAE and Gulf: motors, property and general classifieds listings, English and Arabic copy, pricing, featured ads, safety and account health.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Dubizzle?",
    "a": "Yes — dealers, agencies and businesses are a core part of Dubizzle, especially in motors and property, with account and package options that vary by category and market. Running business volume through a private account invites limits and credibility problems, so we set the account type up properly first."
  },
  {
    "q": "How do Dubizzle fees work?",
    "a": "Basic listing may be free or low-cost in some categories, while featured placements, premium visibility and dealer or agency packages are paid, with terms varying by category, emirate and market. We model cost per qualified call and achieved price on current terms before spending, rather than quoting generic rates."
  },
  {
    "q": "Is there checkout, delivery or buyer protection?",
    "a": "Generally no — Dubizzle is classifieds. Buyers enquire, inspect in person and agree payment and transfer directly, which is why listing honesty, documentation and inspection routines matter so much. Anyone asking for advance payment to 'reserve' or ship an item should be treated as a scam risk."
  },
  {
    "q": "Which countries and languages does Dubizzle cover?",
    "a": "Dubizzle is strongest in the UAE, with presence across other Gulf and regional markets that varies by category. Buyers search and enquire in English and Arabic, so bilingual listings and enquiry handling materially widen the audience. We will tell you plainly if your category or location has thin Dubizzle demand."
  },
  {
    "q": "How do we avoid scams on Dubizzle?",
    "a": "Never pay or accept advance payment, beware fake transfer confirmations and shipping-agent stories, inspect the asset and documents in person, and complete transfers through proper channels for cars and property. Most losses start with urgency and a payment request before viewing. We build those refusals into the enquiry routine."
  },
  {
    "q": "Why are our listings visible but getting no calls?",
    "a": "Usually price and presentation: asking above live comparables, dark photos, or missing the details buyers filter on — mileage, history, fees, furnishing, availability. Buyers compare similar listings quickly, and incomplete ads get skipped."
  },
  {
    "q": "Who owns the Dubizzle account and listings?",
    "a": "You do, always. The account, listings, enquiries and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Dubizzle alongside Noon and our own store?",
    "a": "Yes. Classifieds and checkout commerce do different jobs: Dubizzle earns calls for high-consideration and used goods, while Noon and your store handle shipped retail. One stock plan can serve both without undercutting. See our Noon and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Motors",
    "label": "Cars & parts"
  },
  {
    "icon": "fa-solid fa-building",
    "value": "Property",
    "label": "Rent & sale"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "EN + AR",
    "label": "Bilingual listings"
  },
  {
    "icon": "fa-solid fa-phone",
    "value": "More",
    "label": "Qualified calls"
  }
];

const heroChecks = [
  "Honest model first: Dubizzle is classifieds, not checkout commerce, so success is qualified calls and viewings — we set category, account type and expectations accordingly",
  "Listings written in English and Arabic for how UAE and Gulf buyers search, priced against live comparable ads rather than wishful asking prices",
  "Safety built into the routine: no advance-payment stories, inspection before money moves, and dealer or agent credentials presented verifiably"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced above the market",
    "body": "Asking prices set by hope while comparable cars and flats sit cheaper in the same search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that undersell the asset",
    "body": "Dark, cropped images of a car or apartment that buyers scroll straight past."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English-only listings",
    "body": "Missing the Arabic-speaking half of Gulf search and enquiry."
  },
  {
    "icon": "fa-solid fa-phone-slash",
    "title": "Calls answered too slowly",
    "body": "Buyers call three listings and view with whoever answers first."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Missing key details",
    "body": "No mileage, service history, furnishing, fees or availability — so enquiries stall."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Business volume, private account",
    "body": "Dealer or agency stock run as a private seller until limits or credibility questions arrive."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam enquiries entertained",
    "body": "Advance-payment, shipping-agent and fake-transfer stories answered instead of blocked."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Stale listings left live",
    "body": "Sold cars and let flats still advertised, burning trust and featured-ad spend."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Vague titles missing make, model, area and specification terms."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Location set imprecisely",
    "body": "Wrong area or emirate, so the listing misses the buyers who would actually view."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured spend on weak ads",
    "body": "Paying to promote listings whose photos and price would not convert anyway."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what works",
    "body": "No tracking of calls, viewings or time-to-sale by listing."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dubizzle Account Management",
    "body": "Account type, dealer or agency profile and the weekly listing and enquiry rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, specifications, attributes and photo sets completed for classifieds buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dubizzle SEO & Discovery",
    "body": "Keyword research for how UAE and Gulf buyers search in English and Arabic.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured Ads & Paid Visibility",
    "body": "Featured and premium placements tested against qualified calls, not clicks.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-phone",
    "title": "Enquiry & Viewing Operations",
    "body": "Call and chat handling, viewing scheduling and follow-up routines by category."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Bright, honest photography for cars, property and goods that earns the viewing.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Pricing Optimization",
    "body": "Price benchmarking against live comparables and enquiry-to-viewing conversion.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Calls, viewings and time-to-sale by category, plus a route across Gulf channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from English and Arabic buyer search behaviour",
      "Live comparable benchmarking for your category and area",
      "Category, attribute and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with make, model, area or key specification clear",
      "Condition, history and flaws stated honestly",
      "Fees, availability and what's-included detail",
      "Copy written for buyers comparing similar listings nearby"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings grouped the way buyers filter — category, area, price band",
      "Location set precisely by emirate and neighbourhood",
      "Photo standards that show exterior, interior and detail",
      "Seasonal range architecture, evergreen versus seasonal stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and viewing tracking by listing and price band",
      "Call-quality analysis feeding listing fixes",
      "Stale listing refresh, reprice and withdrawal cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — dealer, agency or private profile kept credible",
    "Listing maintenance, refreshes and sold-item removal included",
    "Pricing and competitor monitoring across UAE and Gulf listings"
  ],
  [
    "Call and chat handling within fast response standards, in English and Arabic",
    "Operational monitoring — enquiry quality, viewings and time-to-sale",
    "Follow-up routines so warm enquiries do not go cold"
  ],
  [
    "Featured-ad maintenance on proven listings",
    "Performance reporting on calls, viewings and achieved prices",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from English and Arabic search behaviour",
    "Title optimization with make, model and area terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Location settings matched to where the asset actually is",
    "Photo quality as a click-through factor in grids",
    "Seller profile and response speed as standing trust inputs"
  ],
  [
    "Price position against comparable live listings",
    "Seasonal listings refreshed ahead of demand peaks",
    "Competitor tracking across Gulf classifieds platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Featured selection by margin, category and proven enquiry demand",
    "Dealer and agency package options assessed where eligible",
    "Bundle and multi-listing pricing that moves slow stock"
  ],
  [
    "Campaign timing built around seasonal Gulf demand",
    "Listing creative refreshed before any paid visibility",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against listing and featured fees",
    "Budget split across Dubizzle and other Gulf channels",
    "Promotion measured against qualified calls and achieved prices"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry, call and viewing monitoring",
    "Listing status — removed, flagged or expired ads",
    "Response-time and follow-up tracking"
  ],
  [
    "Time-to-sale tracking with cause analysis by category",
    "Stock and sell-through monitoring by area and season",
    "Pricing monitoring across Gulf competitors"
  ],
  [
    "Dealer, agency and documentation obligations kept current",
    "Seasonal Gulf calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Motors & inspection"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "Bright living room with a light sofa and garden-facing windows",
    "title": "Property & home"
  },
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "Colourful headphones and speakers displayed on wooden wall shelves",
    "title": "Electronics resale"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of orange and red clothing inside a bright boutique",
    "title": "Fashion & goods"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A shopping bag, smartphone and payment card on a teal background",
    "title": "Mobile-first buyers"
  },
  {
    "img": "/images/dub-journey-discover.webp",
    "alt": "A woman checking her phone beside a laptop at a desk",
    "title": "Enquiry handling"
  },
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "A woman holding a cardboard box between clothing rails and stacked parcels",
    "title": "Seller operations"
  },
  {
    "img": "/images/noon-tile-arabic.webp",
    "alt": "Rows of glowing ornate lanterns in warm orange and teal",
    "title": "Arabic-market creative"
  }
];

const creativeLists: string[][] = [
  [
    "Bright hero photo that shows the whole asset, no filters",
    "Flaw and wear close-ups that prevent viewing disappointment",
    "Document, history and specification photos where relevant",
    "Scale and layout references for property and furniture"
  ],
  [
    "Colour-accurate imagery in natural light",
    "Seasonal campaign and featured-ad creative",
    "Profile presentation maintained to a consistent standard",
    "Short walkaround clips for cars and apartments"
  ]
];

const journeyLabels = [
  "Search & compare",
  "Listing & call",
  "Viewing & inspect",
  "Agree & transfer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against live comparables, not hope",
      "Area and category set precisely",
      "Negotiation floor set before the first call"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison",
      "History, fees and availability clarity",
      "Walkaround video for high-value assets"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verified profile and fast bilingual replies",
      "Inspection welcomed, documents ready",
      "No advance payment, from either side"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock alerts for repeat buyers",
      "Dealer and agency reputation compounding",
      "Honest descriptions that earn referrals"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Photograph & price",
  "Listings live",
  "Season peak",
  "Featured window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gulf Calendar",
    "items": [
      "Arrival, Ramadan and winter peaks planned ahead",
      "Ranges built around seasonal classifieds demand",
      "Viewing capacity planned against peak enquiries"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price drops timed to listing age and enquiries",
      "Markdown cadence by category, not blanket cuts",
      "Price monitoring across Gulf channels during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Featured visibility scaled for seasonal windows",
      "Photo and title refresh ahead of peak",
      "New stock supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Achieved price after listing and featured fees",
      "Enquiry quality from seasonal buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account type and eligibility, listing quality, pricing against comparables, photos and enquiry handling. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "English and Arabic keyword research, comparable analysis, plus a margin model with listing fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Gulf calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, details and photography before paying for featured placement."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured ads and seasonal drops timed to demand, scaled into proven categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Calls, viewings and time-to-sale monitored weekly, then scaling — more categories, or adjacent Gulf channels."
  }
];

const fitRows = [
  {
    "goal": "Start selling credibly",
    "fit": "Account setup — account type, verification and profile."
  },
  {
    "goal": "Fix listings that get no calls",
    "fit": "Listing management — photos, details, bilingual titles and location."
  },
  {
    "goal": "Improve discovery",
    "fit": "Dubizzle SEO plus category, area and freshness signals."
  },
  {
    "goal": "Increase qualified viewings",
    "fit": "Enquiry handling, follow-up and viewing scheduling."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Stock, content and featured planning for arrival and winter demand."
  },
  {
    "goal": "Protect reputation",
    "fit": "Fast bilingual replies, honest descriptions and stale-listing removal."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice cadence, refresh cycle and featured rotation for aged listings."
  },
  {
    "goal": "Expand across the Gulf",
    "fit": "Multi-channel strategy across Dubizzle, Noon and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-city",
    "title": "Gulf Classifieds Focus",
    "body": "Dubizzle buyers judge price, photos and area in seconds, and we build listings that earn the call."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "No checkout, no escrow theatre — we optimise for qualified calls, viewings and achieved prices."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "English & Arabic Copy",
    "body": "Listings and enquiry handling in the languages Gulf buyers search and negotiate in."
  },
  {
    "icon": "fa-solid fa-phone",
    "title": "We Protect Enquiry Quality",
    "body": "Calls answered fast and followed up, because the first reply usually wins the viewing."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam Prevention as Routine",
    "body": "No advance payments, inspection before money moves, fake-transfer stories refused."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Calls, viewings and time-to-sale drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Achieved price after listing and featured fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Dubizzle alongside Noon and your own store, with stock and pricing kept in harmony."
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
    "name": "Marina Motors Trading",
    "sub": "Dubizzle — used cars",
    "img": "/images/dub-hero.webp",
    "alt": "A smiling woman working on a laptop in a bright office",
    "gallery": "Marina Motors listing rebuild",
    "challenge": "Good cars, dark photos and no service history, so buyers called better-presented listings first.",
    "services": "Listing rebuild, bilingual copy and featured rotation.",
    "strategy": "Walkaround photos, history-led descriptions, prices benchmarked to live comparables.",
    "result": "More qualified calls and faster time-to-sale on core stock.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified calls"
      },
      {
        "value": "Faster",
        "label": "Time to sale"
      },
      {
        "value": "Steadier",
        "label": "Achieved prices"
      }
    ]
  },
  {
    "name": "JLT Home Listings",
    "sub": "Dubizzle — property & furniture",
    "img": "/images/international-ecommerce-expansion-market-dubai.webp",
    "alt": "Dubai skyline and marina at sunset with towers along the water",
    "gallery": "JLT Home seasonal edit",
    "challenge": "Apartments and furniture listed without fees, furnishing or availability, so enquiries stalled.",
    "services": "Range operations, seasonal campaigns and analytics.",
    "strategy": "Complete-detail listings, area-precise titles and arrival-season drops planned ahead.",
    "result": "Viewings up and fewer enquiries wasted on mismatched expectations.",
    "metrics": [
      {
        "value": "More",
        "label": "Viewings"
      },
      {
        "value": "Fewer",
        "label": "Wasted enquiries"
      },
      {
        "value": "Faster",
        "label": "Letting cycle"
      }
    ]
  },
  {
    "name": "Deira Electronics Resale",
    "sub": "Dubizzle — electronics & goods",
    "img": "/images/dub-journey-delivery.webp",
    "alt": "A courier in red handing a parcel to a customer at her front door",
    "gallery": "Deira Electronics condition grading",
    "challenge": "Working electronics described vaguely, so buyers lowballed or asked endless questions.",
    "services": "Condition grading, photography and pricing.",
    "strategy": "Tested-and-graded listings with flaw photos, serial details and prices set against live comparables.",
    "result": "Steadier achieved prices and shorter enquiry threads before purchase.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Achieved prices"
      },
      {
        "value": "Shorter",
        "label": "Time to sale"
      },
      {
        "value": "Higher",
        "label": "Repeat buyers"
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
    <div className="dbz-card-head">
      <span className="dbz-tile dbz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dbz-list-card">
      <div className="dbz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DubizzleSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dbz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-city">Dubizzle Seller Management</Pill>
              <h1>Dubizzle Seller Management for UAE and Gulf Classifieds</h1>
              <p className="lead">Dubizzle is the Gulf's classifieds habit — born in Dubai and strongest across the UAE — where cars, property, jobs, furniture, electronics and services change hands through listings, calls and in-person inspection. There is no marketplace checkout to hide behind: the listing earns the call, the call earns the viewing, and trust is built or lost in between. We run Dubizzle as a classifieds channel in English and Arabic, with pricing, featured-ad spend and scam prevention handled per category.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dbz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dubizzle audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dbz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-skyline.webp"
                  alt="Dubai Marina skyscrapers reflected in the water under a clear sky"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dbz-hero-stats">
                {heroStats.map((s) => (
                  <div className="dbz-hero-stat" key={s.label}>
                    <span className="dbz-hero-stat-icon">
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
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dubizzle seller challenges we solve</h2>
            <p className="lead">Dubizzle rewards complete, honestly priced listings that earn a call. Most stalled sellers have a pricing, presentation or trust problem long before demand is the issue.</p>
          </div>
          <div className="dbz-prob-grid">
            {problems.map((pr) => (
              <article className="dbz-prob-card" key={pr.title}>
                <span className="dbz-tile dbz-tile-orange dbz-tile-lg">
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
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dubizzle services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On Dubizzle, category fit, bilingual presentation and call handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dbz-services-grid">
            {services.map((sv) => (
              <article className="dbz-service-card" key={sv.num}>
                <p className="dbz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dbz-closing">Selling in the Gulf elsewhere too? See <Link href="/noon-seller-management/">Noon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Enquiry speed and listing freshness are the two things that most often hold a Dubizzle seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dbz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Dubizzle.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a classifieds listing is judged on its photos and key details before anyone picks up the phone.</p>
          </div>
          <div className="dbz-ops-grid">
            {catalogCards.map((c) => (
              <article className="dbz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dbz-closing">On the last few classifieds accounts we took on, most listings had no service history, fees or availability. Adding them is usually free enquiry quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Dubizzle search &amp; organic visibility</h2>
            <p className="lead">Dubizzle discovery mixes search, category browsing, location and listing freshness. Keywords alone address one of four, and price against comparables quietly decides the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dbz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Dubizzle advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Dubizzle centre on featured and premium listing placements, with dealer and agency packages in motors and property. Featuring a weak ad just pays to show it to more people who will not call.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dbz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation earns the call in classifieds. Eight asset types below, in the order they usually matter across motors, property and goods.</p>
          </div>
          <div className="dbz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dbz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dbz-bullets-card">
            <div className="dbz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dbz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dbz-page dbz-navy">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">There is no checkout to optimize, so conversion means everything upstream — and on Dubizzle, price against comparables, photo honesty and answer speed do much of the selling.</p>
          </div>
          <div className="dbz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dbz-journey-item">
                <h4 className="dbz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dbz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dbz-conv-grid">
            {conversionCards.map((c) => (
              <article className="dbz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dbz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dbz-closing dbz-closing-navy">A seller who only discounts trains buyers to wait and lowball. Pricing right against comparables is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Listing freshness, enquiry quality and account standing affect buyer trust and visibility directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Gulf classifieds calendar concentrates around expat arrival and departure cycles, Ramadan and Eid, summer slowdowns and winter property and motors demand. Listing ahead of them decides a large share of the year.</p>
          </div>
          <div className="dbz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dbz-timeline-item">
                <h4 className="dbz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dbz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dbz-ops-grid">
            {campaignCards.map((c) => (
              <article className="dbz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dbz-closing">Seasonal classifieds are won on listing preparation, not last-minute price cuts. Listing after the arrival wave is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dubizzle growth process</h2>
            <p className="lead">Six steps. Category, account type and pricing against comparables sit at the front, because nothing else can start until listings are credible and callable.</p>
          </div>
          <div className="dbz-steps-grid">
            {steps.map((st) => (
              <article className="dbz-step-card" key={st.num}>
                <p className="dbz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dbz-closing">Featuring a thin listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Dubizzle services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="dbz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dbz-compare-row${i % 2 === 1 ? " dbz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Dubizzle</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dbz-why-grid">
            {whyUs.map((w) => (
              <article className="dbz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dubizzle results &amp; case studies</h2>
            <p className="lead">Three Gulf sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dbz-case-grid">
            {cases.map((c) => (
              <article className="dbz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dbz-case-sub">{c.sub}</p>
                <Image className="dbz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dbz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dbz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dbz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dbz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dbz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dbz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dbz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dbz-case-btns">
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
      <section className="section dbz-page">
        <div className="container">
          <div className="dbz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dubizzle FAQs</h2>
            <p className="lead">Eight questions that come up in most Dubizzle conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dbz-page final-cta-blue dbz-cta">
        <div className="container">
          <h2>Find out what your listings could do on Dubizzle</h2>
          <p className="lead">Book a Dubizzle audit. We will review account type, listing quality, pricing against live comparables, photography, bilingual copy and enquiry handling, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dbz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dubizzle audit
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

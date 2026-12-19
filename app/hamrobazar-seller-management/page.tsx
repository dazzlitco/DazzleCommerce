import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Hamrobazar Seller Management Agency | Nepal Classifieds Growth",
  description: "Hamrobazar seller management in Nepal: classified ad strategy, listing content and photos, featured promotions, buyer inquiry handling and trust building for shops, dealers and service businesses.",
  alternates: { canonical: "https://dazzlecommerce.com/hamrobazar-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/hamrobazar-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Hamrobazar Seller Management Agency | Nepal Classifieds Growth",
    description: "Hamrobazar seller management in Nepal: classified ad strategy, listing content and photos, featured promotions, buyer inquiry handling and trust building for shops, dealers and service businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamrobazar Seller Management Agency | Nepal Classifieds Growth",
    description: "Hamrobazar seller management in Nepal: classified ad strategy, listing content and photos, featured promotions, buyer inquiry handling and trust building for shops, dealers and service businesses.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Hamrobazar a marketplace with checkout?",
    "a": "No, and that distinction matters. Hamrobazar is a Nepal classifieds platform: you post ads, buyers contact you directly, and payment and handover are arranged between buyer and seller. There is generally no platform checkout, escrow or buyer-protection refund to hide behind, so listing honesty, safe meeting practice and response speed carry the whole sale."
  },
  {
    "q": "What does it cost to sell on Hamrobazar?",
    "a": "Basic ads are often free within the platform's limits, with paid options generally covering featured or boosted placement, extra listings and business packages. Prices and packages change, so we check the current rate card and model cost per genuine inquiry before recommending any promotion spend."
  },
  {
    "q": "What sells well on Hamrobazar?",
    "a": "Mobiles and electronics, vehicles, furniture and home goods, property, jobs and local services are the habitual categories, new and second-hand alike. Demand is strongly local — the Kathmandu Valley is the deepest pool, with Pokhara, Chitwan, Butwal, Dharan and other cities worth targeting deliberately rather than by accident."
  },
  {
    "q": "How do buyers pay, and how do we stay safe?",
    "a": "Between the parties: cash on meeting is common, alongside bank transfer and wallets such as eSewa or Khalti where both sides agree. We build in sensible practice — verify payment before handover, meet in a public place for high-value items, keep documents for vehicles and phones, and never ship against a screenshot alone."
  },
  {
    "q": "Do we need a registered business in Nepal?",
    "a": "Individuals post ads too, but a shop or dealer trading at volume should expect to show its real identity and, where relevant, business registration and PAN or VAT details for invoicing. A verifiable business profile, real address and consistent phone number are trust signals buyers check before calling."
  },
  {
    "q": "Why do our ads get views but no calls?",
    "a": "Usually price hidden or unrealistic, stock photos instead of the actual item, condition left vague, or the wrong city and category. Classifieds buyers compare ten ads in minutes; the honest, complete, fairly priced one gets the call."
  },
  {
    "q": "Who owns the Hamrobazar account and leads?",
    "a": "You do, always. The account, ads, phone numbers and buyer contacts belong to your business. We operate with the access you grant, and the listing and lead records stay with you."
  },
  {
    "q": "Can Hamrobazar run alongside Daraz Nepal and Facebook?",
    "a": "Yes, and it should. Classifieds suit second-hand, high-value, local and negotiable stock; Daraz suits packaged new goods with delivery. One stock list can serve both, with pricing kept consistent so channels do not embarrass each other."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bullhorn",
    "value": "Classifieds",
    "label": "Ads, not checkout"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Nepal",
    "label": "City-by-city demand"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Direct",
    "label": "Calls & messages"
  },
  {
    "icon": "fa-solid fa-arrow-trend-up",
    "value": "Featured",
    "label": "Boosted visibility"
  }
];

const heroChecks = [
  "Honest model first: Hamrobazar generates calls and messages, not platform orders — there is no Hamrobazar checkout or escrow holding your money, so trust and fast replies do the selling",
  "Ads written for how Nepali buyers actually search, with price, condition, location and real photos stated plainly instead of copied supplier text",
  "Featured and boosted promotion spent only where margin and inquiry quality justify it, measured per genuine lead rather than per view"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating it like a checkout store",
    "body": "Waiting for platform orders that never come, because nobody is working the calls and messages."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Thin, copied ad text",
    "body": "Supplier descriptions with no condition, warranty, location or reason-to-call detail."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers do not search",
    "body": "Internal stock codes instead of brand, model and the words Nepali buyers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock photos, not the item",
    "body": "Catalogue images that make buyers assume the real item is worse, or does not exist."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Inquiries answered late",
    "body": "Calls and chats picked up hours later, after the buyer has bought from the next ad."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price hidden or fantasy",
    "body": "'Call for price' or an asking price far above the local market, filtering you out of comparison."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dashain demand missed",
    "body": "Festival buying arriving with stale ads, no featured placement and stock unlisted."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Sold items still listed",
    "body": "Buyers calling about gone stock and learning not to trust your other ads."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam and safety exposure",
    "body": "Shipping against fake payment screenshots, or meeting carelessly with high-value goods."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Wrong city, wrong category",
    "body": "Kathmandu stock buried under the wrong location while local buyers never see it."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No lead-quality view",
    "body": "Views counted, calls never logged, so featured spend cannot be judged."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channels in silos",
    "body": "Hamrobazar, Daraz and Facebook priced differently for the same item, confusing every buyer."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Hamrobazar Account Management",
    "body": "Business profile, ad volume and the daily inquiry rhythm, run as a sales channel rather than a noticeboard.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classified Ad & Listing Management",
    "body": "Titles, condition, price, location and photos completed ad by ad, with sold stock removed promptly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Hamrobazar SEO & Discovery",
    "body": "Keyword research for how buyers in Nepal search brands, models and services, in English and local terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Featured Ads & Paid Promotion",
    "body": "Boosted and featured placement where margin supports it, modelled per genuine inquiry.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Festival & Peak Management",
    "body": "Dashain, Tihar and New Year demand planned with stock listed and staff ready to answer."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Real-item photography that proves condition instead of asking buyers to imagine it.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Inquiry Conversion Optimization",
    "body": "Reply templates, negotiation guardrails and safe-meeting practice that close more calls.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Calls and sales by category and city, plus a route across Nepal's other channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Nepali buyer search behaviour",
      "Local price benchmarking against comparable live ads",
      "Category, city and condition conventions mapped per product type"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model, key specification and condition clear",
      "Honest condition notes, faults included, with warranty stated",
      "Price, negotiability, location and delivery options up front",
      "Copy written for a buyer comparing ten ads on a phone"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Ads grouped by category and city the way buyers browse",
      "Variants and stock depth shown without duplicate-ad spam",
      "Business profile with address, hours and verifiable phone",
      "New arrivals and clearance kept visibly separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Inquiry tracking by ad, category and city",
      "No-call ads re-priced, re-photographed or retired on a cycle",
      "Sold items removed the same day, every time",
      "Continuous refresh on a documented cadence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — profile, ad limits and business packages",
    "Listing maintenance and new-stock additions included",
    "Local competitor and asking-price monitoring"
  ],
  [
    "Call and message coverage within business hours",
    "Negotiation, viewing and handover coordination",
    "Buyer communication in Nepali and English as needed"
  ],
  [
    "Featured and boosted ad maintenance",
    "Reporting on inquiries, viewings and closed sales",
    "Weekly optimization queued by lead impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local buyer search terms",
    "Title optimization with brand and model up front",
    "Category, city and attribute completeness feeding filters"
  ],
  [
    "Real photos as the click-through factor in ad grids",
    "Freshness discipline — current stock, current prices",
    "Business profile trust signals kept complete"
  ],
  [
    "Asking price positioned against comparable live ads",
    "Ads refreshed ahead of festival demand",
    "Competitor tracking across Nepal classifieds and social"
  ]
];

const paidLists: string[][] = [
  [
    "Featured placement tested by category and margin",
    "Boost timing around paydays, weekends and festivals",
    "High-value stock promoted, commodity stock left organic"
  ],
  [
    "Campaign creative and ad copy for every promotion",
    "New-arrival support separated from evergreen listings",
    "City-level targeting where the platform allows it"
  ],
  [
    "Spend modelled per genuine inquiry, not per view",
    "Budget split across Hamrobazar, Daraz and social",
    "Promotion stopped quickly where calls do not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Ad status — rejected, expired or duplicated listings",
    "Inquiry response-time tracking",
    "Sold-stock removal discipline"
  ],
  [
    "Scam-pattern and fake-payment vigilance",
    "Price position against local competitors",
    "Profile, phone and address consistency"
  ],
  [
    "Platform rule and package changes monitored",
    "Festival and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "Shoppers browsing glass counters in a busy electronics store",
    "title": "Mobiles & electronics ads"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and garden windows",
    "title": "Furniture & home listings"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse and stylus arranged on a desk",
    "title": "Real-item phone photos"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Pump bottles and toiletries styled on a wooden surface",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/ind-ind-auto.webp",
    "alt": "A mechanic working under an open car bonnet in a workshop",
    "title": "Vehicles & services"
  },
  {
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "Cast-iron pans with tomatoes and herbs on a blue surface",
    "title": "Kitchen & appliances"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing and labelling parcels beside a laptop",
    "title": "Shop dispatch & handover"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A phone on a tripod recording video outdoors",
    "title": "Walk-around ad videos"
  }
];

const creativeLists: string[][] = [
  [
    "Real-item photos in daylight, faults shown honestly",
    "Close-ups of model numbers, IMEI plates and documents where safe",
    "Scale and condition shots that prevent wasted viewings",
    "Shop-front and team photos that prove you exist"
  ],
  [
    "Short walk-around videos for vehicles and high-value items",
    "Festival campaign creative for Dashain and Tihar",
    "Consistent backgrounds so your ads look like one business",
    "Price and offer graphics kept readable on small phones"
  ]
];

const journeyLabels = [
  "Ad search",
  "Call or chat",
  "Viewing & negotiation",
  "Handover & payment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Asking price against comparable local ads",
      "Negotiability decided before the first call",
      "Featured spend only where margin supports it"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real photos that survive grid comparison",
      "Condition, warranty and documents stated plainly",
      "Location and delivery options up front"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verifiable business profile and phone number",
      "Fast, straight answers on calls and chat",
      "Safe meeting and verified-payment practice"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Buyers who return for the next phone or sofa",
      "Trade-in and upgrade offers for past customers",
      "Reputation that earns referrals in a small market"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Profile & stock",
  "Ads live",
  "Festival launch",
  "Dashain peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Nepal Buying Calendar",
    "items": [
      "Dashain, Tihar, Nepali New Year and wedding season planned ahead",
      "Stock listed before festival search volume climbs",
      "Staffing planned for inquiry spikes, not just ad volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Featured placement with modelled cost per inquiry",
      "Festival pricing decided by line, not blanket discounts",
      "Competitor asking prices monitored through peak"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for festival windows",
      "Ad and photo refresh ahead of demand",
      "New arrivals supported inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Cost per genuine inquiry by category",
      "Call-to-sale rate from festival buyers",
      "Learnings fed into the next festival plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Profile, live ads, pricing, photos, response times and sold-stock hygiene. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword and asking-price research, plus a lead-economics model with promotion costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Nepal's festival calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix ads, photos and the reply system before buying featured placement."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Featured visibility timed to paydays and festivals, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Calls, viewings and sales weekly, then scaling — more categories, more cities, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Start getting genuine calls",
    "fit": "Profile and ads built to classifieds standard, with a reply system behind them."
  },
  {
    "goal": "Fix ads that get views, not buyers",
    "fit": "Real photos, honest condition, local pricing and searchable titles."
  },
  {
    "goal": "Sell high-value stock faster",
    "fit": "Featured placement, walk-around video and negotiation guardrails."
  },
  {
    "goal": "Clear second-hand and trade-in stock",
    "fit": "Condition-graded listings priced against the local market."
  },
  {
    "goal": "Win Dashain and Tihar",
    "fit": "Stock, ads and staffing ready before festival demand."
  },
  {
    "goal": "Reduce scams and wasted viewings",
    "fit": "Verified-payment practice and complete ad detail."
  },
  {
    "goal": "Expand beyond Kathmandu",
    "fit": "City-by-city listing and delivery offers for Pokhara and beyond."
  },
  {
    "goal": "Run classifieds with Daraz",
    "fit": "One stock and pricing plan across Nepal channels."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Nepal-Local Focus",
    "body": "Hamrobazar buyers compare nearby ads and call the credible one; we build listings for exactly that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Classifieds deliver inquiries, not orders. We say so, and optimize everything after the call."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Real-Item Discipline",
    "body": "Actual photos and honest condition notes, because stock images quietly kill trust."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Fast Inquiry Handling",
    "body": "Calls and chats answered while the buyer is still comparing, not the next morning."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Festival Calendar Discipline",
    "body": "Dashain and Tihar planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Lead-Quality Data",
    "body": "Calls, viewings and closed sales drive decisions, not view counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per genuine inquiry — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Hamrobazar alongside Daraz Nepal and social, with one stock list and consistent pricing."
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
    "name": "Valley Mobile Exchange",
    "sub": "Hamrobazar — phones & accessories, Kathmandu",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and phone accessories packed in an organiser case",
    "gallery": "Valley ad rebuild",
    "challenge": "Good second-hand phones, invisible ads: stock photos, hidden prices and replies that took hours.",
    "services": "Listings, photography and inquiry handling.",
    "strategy": "Real-item photos with condition grades, local price benchmarking and a same-hour reply rota.",
    "result": "More genuine calls per ad and fewer wasted viewings.",
    "metrics": [
      {
        "value": "More",
        "label": "Genuine calls"
      },
      {
        "value": "Faster",
        "label": "Reply time"
      },
      {
        "value": "Fewer",
        "label": "Wasted viewings"
      }
    ]
  },
  {
    "name": "Pokhara Home Furnish",
    "sub": "Hamrobazar — furniture & home goods",
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being loaded with boxed furniture on a street",
    "gallery": "Pokhara city expansion",
    "challenge": "A strong showroom listing only under Kathmandu, while Pokhara buyers never saw the stock.",
    "services": "City targeting, delivery offers and festival planning.",
    "strategy": "City-correct ads, clear delivery pricing and Dashain featured placement on hero lines.",
    "result": "Local inquiries up through festival season, with sold stock kept clean.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Local inquiries"
      },
      {
        "value": "Steadier",
        "label": "Festival sales"
      },
      {
        "value": "Cleaner",
        "label": "Ad hygiene"
      }
    ]
  },
  {
    "name": "Sajilo General Store",
    "sub": "Hamrobazar — appliances & household",
    "img": "/images/ind-case-nutriblend.webp",
    "alt": "A shopkeeper serving a customer across a stocked store counter",
    "gallery": "Sajilo trust profile",
    "challenge": "Buyers hesitated: no shop photos, inconsistent phone numbers and prices that differed from Facebook.",
    "services": "Profile, pricing consistency and promotion.",
    "strategy": "Verifiable business profile, one price list across channels and featured spend only on margin lines.",
    "result": "Better call quality and repeat buyers from the same neighbourhoods.",
    "metrics": [
      {
        "value": "Better",
        "label": "Call quality"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Lower",
        "label": "Cost per lead"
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
    <div className="ham-card-head">
      <span className="ham-tile ham-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ham-list-card">
      <div className="ham-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function HamrobazarSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ham-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Hamrobazar Seller Management</Pill>
              <h1>Hamrobazar Seller Management for Nepal Businesses</h1>
              <p className="lead">Hamrobazar (hamrobazaar.com) is one of Nepal's best-known online classifieds, where people buy and sell mobiles, vehicles, furniture, property, jobs and services city by city. It is a listings platform, not a checkout marketplace: buyers find your ad, then call or message you and the deal happens between the two of you. We run Hamrobazar presences for shops, dealers and service businesses so good stock gets found in Kathmandu, Pokhara and beyond — and inquiries get answered before a competitor does.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ham-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hamrobazar audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ham-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="A crowded South Asian bazaar alley lined with colourful market stalls"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ham-hero-stats">
                {heroStats.map((s) => (
                  <div className="ham-hero-stat" key={s.label}>
                    <span className="ham-hero-stat-icon">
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
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Hamrobazar seller challenges we solve</h2>
            <p className="lead">Hamrobazar rewards complete, honest, local ads and sellers who answer. Most stalled businesses have a listing or response problem long before demand is the issue.</p>
          </div>
          <div className="ham-prob-grid">
            {problems.map((pr) => (
              <article className="ham-prob-card" key={pr.title}>
                <span className="ham-tile ham-tile-orange ham-tile-lg">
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
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Hamrobazar services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. Ad quality, local pricing and inquiry handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ham-services-grid">
            {services.map((sv) => (
              <article className="ham-service-card" key={sv.num}>
                <p className="ham-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ham-closing">Selling elsewhere in Nepal too? See <Link href="/daraz-seller-management/">Daraz</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; ad management</h2>
            <p className="lead">The daily operational work. Response speed and sold-stock hygiene are the two things that most often hold a classifieds seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ham-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Hamrobazar.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; catalogue optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because buyers shortlist from the ad grid before any conversation starts.</p>
          </div>
          <div className="ham-ops-grid">
            {catalogCards.map((c) => (
              <article className="ham-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ham-closing">On the last few Nepal shops we took on, most ads hid the price or the condition. Stating both plainly is usually free call quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Hamrobazar search &amp; organic visibility</h2>
            <p className="lead">Hamrobazar discovery mixes search, category and city browsing, freshness and featured placement. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ham-closing">Platform search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Hamrobazar advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Hamrobazar centre on featured and boosted ads and business packages. Timing them to paydays and festivals matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ham-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Ad content &amp; classifieds creative</h2>
            <p className="lead">The photo set is the shopfront when the buyer may never visit. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ham-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ham-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ham-bullets-card">
            <div className="ham-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ham-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ham-page ham-navy">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; inquiry performance optimization</h2>
            <p className="lead">There is no platform checkout to optimize, so the work is everything from ad grid to handover — price, trust and reply speed do most of the selling.</p>
          </div>
          <div className="ham-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ham-journey-item">
                <h4 className="ham-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ham-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ham-conv-grid">
            {conversionCards.map((c) => (
              <article className="ham-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ham-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ham-closing ham-closing-navy">A seller who only chases ad views drowns in time-wasters. Building qualification into the ad itself is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Classifieds operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ad status, response times and scam vigilance affect buyer trust and closed sales directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; festival peaks</h2>
            <p className="lead">Nepal's buying calendar concentrates around Dashain, Tihar, Nepali New Year and wedding season. Planning stock, ads and staffing around them decides a large share of the year.</p>
          </div>
          <div className="ham-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ham-timeline-item">
                <h4 className="ham-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ham-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ham-ops-grid">
            {campaignCards.map((c) => (
              <article className="ham-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ham-closing">Festival peaks are won on listing and staffing preparation, not last-minute boosts. Treating Dashain as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Hamrobazar growth process</h2>
            <p className="lead">Six steps. Profile credibility and ad completeness sit at the front, because nothing else can start until buyers can find and trust you.</p>
          </div>
          <div className="ham-steps-grid">
            {steps.map((st) => (
              <article className="ham-step-card" key={st.num}>
                <p className="ham-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ham-closing">Buying featured placement for thin ads is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Hamrobazar services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most businesses need two of these, not eight.</p>
          </div>
          <div className="ham-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ham-compare-row${i % 2 === 1 ? " ham-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Hamrobazar</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ham-why-grid">
            {whyUs.map((w) => (
              <article className="ham-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Hamrobazar results &amp; case studies</h2>
            <p className="lead">Three Nepal businesses with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ham-case-grid">
            {cases.map((c) => (
              <article className="ham-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ham-case-sub">{c.sub}</p>
                <Image className="ham-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ham-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ham-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ham-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ham-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ham-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ham-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ham-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ham-case-btns">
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
      <section className="section ham-page">
        <div className="container">
          <div className="ham-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Hamrobazar FAQs</h2>
            <p className="lead">Eight questions that come up in most Hamrobazar conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ham-page final-cta-blue ham-cta">
        <div className="container">
          <h2>Find out what your business could do on Hamrobazar</h2>
          <p className="lead">Book a Hamrobazar audit. We will review your profile, live ads, local pricing, photos, response times and promotion spend, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ham-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Hamrobazar audit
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

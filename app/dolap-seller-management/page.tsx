import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Dolap Seller Management | Turkey Secondhand Fashion",
  description: "Dolap seller management for secondhand fashion in Turkey: honest condition, Turkish listings, C2C realities, fees, scam and returns handling, and the real limits of business scale.",
  alternates: { canonical: "https://dazzlecommerce.com/dolap-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dolap-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Dolap Seller Management | Turkey Secondhand Fashion",
    description: "Dolap seller management for secondhand fashion in Turkey: honest condition, Turkish listings, C2C realities, fees, scam and returns handling, and the real limits of business scale.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dolap Seller Management | Turkey Secondhand Fashion",
    description: "Dolap seller management for secondhand fashion in Turkey: honest condition, Turkish listings, C2C realities, fees, scam and returns handling, and the real limits of business scale.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Dolap, exactly?",
    "a": "Turkey's secondhand fashion marketplace, part of the Trendyol group: wardrobes full of pre-owned clothing, shoes, bags and accessories, mostly sold person to person through the app. It is C2C at heart — individual items, individual condition, individual negotiation — and everything about selling there follows from that."
  },
  {
    "q": "Can a business scale on Dolap?",
    "a": "Only so far, and we will be blunt about the ceiling. One-off items mean photographing, measuring, describing and shipping everything individually; there is no catalogue leverage, no restocking a winner, and platform rules and account types may limit commercial selling. It can work for curated resale, vintage, outlet and returns stock in modest volume. It is not a scalable fashion channel, and budgets should reflect that."
  },
  {
    "q": "Do I need a Turkish presence?",
    "a": "In practice yes: Turkish language, local delivery and returns, local payment and banking, and — for commercial selling — the tax and invoicing position that goes with it. Current account and seller rules should be verified before building anything on the channel."
  },
  {
    "q": "How strict is condition honesty?",
    "a": "It is the whole business. Stains, pilling, stretched collars, worn soles, missing buttons, odours and alterations must be photographed and stated. Secondhand buyers forgive wear they were told about and punish wear they discover — in ratings, returns and disputes."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect a commission or service charge on sales and delivery arrangements under the platform's current terms, which differ by account type and change over time. We model net per item including fees, cargo, packaging, photography time and returns, because labour per one-off item is usually the biggest cost nobody counts."
  },
  {
    "q": "What about scams?",
    "a": "Keep payment and communication inside the platform, always. Off-platform payment links, overpayment stories, fake cargo messages and pressure to ship before payment clears are the standard tricks in every C2C market. We train whoever runs the account to recognise them and to document valuable items before dispatch."
  },
  {
    "q": "How do returns and disputes work?",
    "a": "Under the platform's current buyer-protection and returns rules, with condition disputes at the centre. Honest photographs and measurements taken before dispatch are your evidence. Sellers who describe optimistically end up funding return cargo and relisting the same dress."
  },
  {
    "q": "What sells best here?",
    "a": "Recognisable brands in genuinely good condition, seasonal pieces listed before the season, vintage with a story, and sizes and measurements stated properly. Anonymous fast fashion in tired condition competes with thousands of near-identical listings and usually loses to its own postage."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Secondhand",
    "label": "Fashion, shoes, bags"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C",
    "label": "Person to person"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Condition",
    "label": "Wear stated plainly"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Modest scale",
    "label": "One item at a time"
  }
];

const heroChecks = [
  "Condition honesty as the operating system: flaws photographed, measurements real, and wear stated before a buyer can discover it",
  "C2C economics counted properly — photography, listing and shipping labour per one-off item, fees, cargo and returns in every price",
  "Blunt scale planning: curated resale, vintage and outlet stock in modest volume, never sold to you as a scalable fashion channel"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Condition by optimism",
    "body": "Stains and pilling described as like new, discovered on delivery."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Measurements missing",
    "body": "Size labels trusted while the garment tells another story."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Labour never counted",
    "body": "An hour of photography and listing for a low-value top."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Off-platform payment tricks",
    "body": "Fake links and cargo messages accepted in a hurry."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fast fashion at a loss",
    "body": "Anonymous tired pieces losing to their own postage."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Season listed too late",
    "body": "Coats photographed in February, swimwear in August."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Photographs in the dark",
    "body": "Colour, fabric and flaws all guessed at by buyers."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Offers answered slowly",
    "body": "Negotiation left hanging while the buyer moves on."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No evidence before dispatch",
    "body": "Condition disputes argued from memory."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Wardrobe with no identity",
    "body": "Random items, no curation, no reason to follow."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Commercial rules untested",
    "body": "Business volume built on an account type that may not allow it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns without analysis",
    "body": "The same flaws causing the same disputes monthly."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Dolap Account & Wardrobe Management",
    "href": "/ecommerce-management/",
    "body": "Account type and current rules verified, wardrobe identity, ratings and performance."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Secondhand Catalogue & Condition",
    "body": "Individual items photographed, measured, graded and described in proper Turkish."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Dolap Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Brand, size, category and terms Turkish buyers actually search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Offer Management",
    "href": "/ecommerce-ppc/",
    "body": "Lira pricing, offers and discounts modelled after fees, cargo and labour."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Wardrobe Timing",
    "body": "Seasons, Ramadan and Eid dressing, weddings and November planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Resale Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Honest light, flaws shown, fabric and fit made legible on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing & Negotiation Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Measurements, condition and fast answers that close individual sales."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per item after labour, and honest routing between Dolap, Trendyol, your store and clearance."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Brand and category demand in Turkish resale",
      "Current fees, account rules and buyer protection",
      "Seasonal timing for the stock you actually hold"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Item Content",
    "items": [
      "Brand, size, fabric and real measurements",
      "Flaws photographed and stated in Turkish",
      "Condition graded to a written standard",
      "Authenticity information for valuable pieces"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Wardrobe Structure",
    "items": [
      "Curated identity buyers can follow",
      "Vintage, branded and outlet lines separated",
      "Items located so dispatch is fast",
      "Dead items repriced or removed"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and disputes by brand and category",
      "Prices reviewed as seasons turn",
      "Slow items bundled or cleared",
      "Grading errors traced and fixed"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Items graded, measured and photographed to a standard",
    "Stock located in Turkey, ready to dispatch",
    "Lira pricing with fees and labour included"
  ],
  [
    "Pack and ship inside the promised window",
    "Valuable items documented before dispatch",
    "Turkish messages and offers answered fast"
  ],
  [
    "Fees, cargo, returns and labour reconciled",
    "Reporting on net per item and sell-through",
    "Exceptions — disputes, scam attempts — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact brand, size and category terms",
    "Measurements and fabric in every listing",
    "Seasonal words Turkish buyers search"
  ],
  [
    "Price positioned against similar wardrobes",
    "Fresh listings before the season turns",
    "A wardrobe identity worth following"
  ],
  [
    "Competing sellers tracked brand by brand",
    "Trend and season demand watched",
    "No condition inflation or brand baiting"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility or promotion only where offered and economical",
    "Price moves before promotion, always",
    "Seasonal demand met with listed stock, not adverts"
  ],
  [
    "Campaigns around seasons, Eid and November",
    "Branded and vintage pieces featured honestly",
    "Tired stock repriced or removed, not promoted"
  ],
  [
    "Fees, cargo, labour and returns in the margin model",
    "Budget kept honest against C2C scale",
    "Measured on net per item, never on likes"
  ]
];

const healthLists: string[][] = [
  [
    "Disputes, returns and ratings monitored",
    "Condition claims logged by grader and category",
    "Counterfeit suspicion quarantined, never listed"
  ],
  [
    "Payment and communication kept on-platform",
    "Scam patterns briefed to whoever runs the account",
    "Valuable shipments documented before dispatch"
  ],
  [
    "Tax and invoicing position kept correct for commercial selling",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Curated wardrobe"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Item photography"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Shoes & streetwear"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Folded shirt styled with a phone, watch and sneakers",
    "title": "Measurements & detail"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Dresses & occasion"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing & returns"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "App buyers & offers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Dispatch"
  }
];

const creativeLists: string[][] = [
  [
    "Front, back, label and fabric close up",
    "Every flaw photographed in honest light",
    "Measurements shown, not just claimed",
    "Colour kept truthful on a phone screen"
  ],
  [
    "Soles, heels and lining for shoes and bags",
    "Scale and fit context where it helps",
    "Authenticity details for valuable pieces",
    "No filter standing between buyer and condition"
  ]
];

const journeyLabels = [
  "Brand search",
  "Condition & size",
  "Offer",
  "Delivered & rated"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against similar items, with a floor",
      "Offers handled with rules, not panic",
      "Brands and seasons buyers are hunting"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Flaws shown before they are found",
      "Real measurements and fabric",
      "Turkish descriptions that answer questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Condition grades kept consistently",
      "Payment kept on-platform, always",
      "Disputes met with photographs and records"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast dispatch, clean packaging",
      "Items as described, every time",
      "Ratings protected item by item"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade & photograph",
  "List before season",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "items": [
      "Seasons, Ramadan and Eid dressing, wedding months, November",
      "Stock listed before demand, not during it",
      "Photography capacity planned for intakes"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Lira pricing with fees, cargo and labour floors",
      "Offer rules and seasonal markdowns",
      "Bundles for items that stop moving"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Wardrobe Traffic",
    "items": [
      "Branded and vintage pieces leading",
      "A followed wardrobe, not random listings",
      "No condition baiting or phantom items"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after fees, cargo, labour and returns",
      "Sell-through by brand and category",
      "Learnings fed into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account rules, condition standards, labour per item and net. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Brand demand and fee economics, plus a model with photography time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal calendar, with Dolap, Trendyol, direct and clearance decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Grading, measurements and photography fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal listing and wardrobe identity, at honest C2C scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Disputes, ratings and net monitored weekly, then more intake only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Stop condition disputes",
    "fit": "Flaws photographed and graded to a written standard."
  },
  {
    "goal": "Make labour pay",
    "fit": "Net per item exposed honestly, tired stock refused."
  },
  {
    "goal": "Sell vintage properly",
    "fit": "Story, measurements and authenticity presented well."
  },
  {
    "goal": "Clear outlet stock",
    "fit": "Modest-volume resale without damaging the main brand."
  },
  {
    "goal": "Avoid scams",
    "fit": "On-platform payment and documented valuable items."
  },
  {
    "goal": "Time the seasons",
    "fit": "Coats listed before winter, not during the sale."
  },
  {
    "goal": "Build a followed wardrobe",
    "fit": "Curation buyers return to, item by item."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Dolap for one-offs, Trendyol and direct for real scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Resale-First Thinking",
    "body": "We run Dolap as C2C secondhand fashion, not as a catalogue marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "No scalable-channel promises on one-off items; we say the ceiling plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Wear treated as the product, because for resale it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Disputes, returns and scam attempts monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while photography can still happen."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per item after labour drives decisions, not likes."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after fees, cargo and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Dolap, the big Turkish marketplaces and direct, each used for what it is good at."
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
    "name": "Vintage curator",
    "sub": "Dolap — vintage & branded",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Curation that is followed",
    "challenge": "Good vintage listed randomly, condition argued weekly.",
    "services": "Grading standard, measurements and wardrobe identity.",
    "strategy": "Flaws photographed, seasons listed early, offers handled with rules.",
    "result": "Firmer prices and calmer disputes.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Outlet and returns stock",
    "sub": "Dolap — outlet resale",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "gallery": "Labour counted",
    "challenge": "Returns stock listed item by item at a quiet loss.",
    "services": "Net-per-item analysis, intake rules and batch photography.",
    "strategy": "Only worthwhile pieces listed, the rest cleared elsewhere, dispatch documented.",
    "result": "Better net per item and less dead stock.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net per item"
      },
      {
        "value": "Less",
        "label": "Dead stock"
      },
      {
        "value": "Cleaner",
        "label": "Intake"
      }
    ]
  },
  {
    "name": "Branded resale seller",
    "sub": "Dolap — brands & bags",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "gallery": "Trust on valuable pieces",
    "challenge": "Bags and branded pieces attracting disputes and scam attempts.",
    "services": "Authenticity detail, on-platform discipline and evidence before dispatch.",
    "strategy": "Soles, linings and labels photographed, payment never taken off-platform.",
    "result": "Safer sales and protected ratings.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Scams"
      },
      {
        "value": "Protected",
        "label": "Ratings"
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
    <div className="dol-card-head">
      <span className="dol-tile dol-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dol-list-card">
      <div className="dol-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DolapSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dol-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Dolap Seller Management</Pill>
              <h1>Dolap Seller Management for Secondhand Fashion in Turkey</h1>
              <p className="lead">Dolap, part of the Trendyol group, is Turkey's secondhand fashion wardrobe: pre-owned clothing, shoes, bags and accessories sold mostly person to person, one individual item at a time. That C2C reality decides everything. There is no catalogue leverage and no restocking a winner; every piece must be graded, measured, photographed, described in Turkish, negotiated and shipped on its own. Done honestly, it suits curated resale, vintage and modest outlet volume very well. Sold to you as a scalable fashion channel, it will disappoint — and we will say so before you budget it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dol-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dolap audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dol-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ebay-hero.webp"
                  alt="Rails of assorted clothing in a resale store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dol-hero-stats">
                {heroStats.map((s) => (
                  <div className="dol-hero-stat" key={s.label}>
                    <span className="dol-hero-stat-icon">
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
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Dolap seller challenges we solve</h2>
            <p className="lead">Most losses here are condition, labour and scam problems dressed up as marketing ones. Turkish resale buyers forgive wear they were told about; they punish wear they discover, and they move on quickly from sellers who answer offers slowly.</p>
          </div>
          <div className="dol-prob-grid">
            {problems.map((pr) => (
              <article className="dol-prob-card" key={pr.title}>
                <span className="dol-tile dol-tile-orange dol-tile-lg">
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
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Dolap services</h2>
            <p className="lead">Eight services in the order this channel judges you: condition and account rules, individual item listings, then pricing, seasons and channel mix.</p>
          </div>
          <div className="dol-services-grid">
            {services.map((sv) => (
              <article className="dol-service-card" key={sv.num}>
                <p className="dol-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dol-closing">Selling fashion in Turkey at real scale too? Compare <Link href="/trendyol-seller-management/">Trendyol</Link>, <Link href="/pttavm-seller-management/">PttAVM</Link>, <Link href="/vinted-seller-management/">Vinted</Link> and <Link href="/depop-seller-management/">Depop</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Secondhand wardrobe operations</h2>
            <p className="lead">Daily operations for one-off items — graded and measured to a standard, dispatched fast from Turkey, offers answered in Turkish, and disputes met with evidence.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dol-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a condition-honesty gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Item, condition &amp; measurement optimization</h2>
            <p className="lead">Brand, size, fabric, measurements and flaws are the listing. In secondhand fashion, a small condition omission is not a conversion leak; it is a return with a rating attached.</p>
          </div>
          <div className="dol-ops-grid">
            {catalogCards.map((c) => (
              <article className="dol-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dol-closing">On many wardrobes we review, the real condition standard lives in one person's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Dolap search &amp; wardrobe discovery</h2>
            <p className="lead">Discovery is brand, size and season. Buyers hunt specific pieces, so exact terms, measurements and a followed wardrobe matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dol-closing">App search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Dolap pricing, offers &amp; visibility</h2>
            <p className="lead">Visibility matters less than a lira price that survives fees, cargo and your own labour, and offers answered while the buyer still wants the piece.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dol-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, honest item economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Resale photography &amp; creative</h2>
            <p className="lead">Photographs are the condition report. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="dol-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dol-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dol-bullets-card">
            <div className="dol-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dol-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dol-page dol-navy">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from brand search to five-star delivery</h2>
            <p className="lead">Conversion is being the seller whose condition is believed, measurements are real, price is fair and parcel arrives as described.</p>
          </div>
          <div className="dol-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dol-journey-item">
                <h4 className="dol-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dol-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dol-conv-grid">
            {conversionCards.map((c) => (
              <article className="dol-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dol-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dol-closing dol-closing-navy">An honest flaw photographed well is worth more than a like-new claim nobody believes. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Disputes, returns, counterfeit risk and off-platform scam attempts affect proceeds far more than likes.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, Eid &amp; wardrobe peaks</h2>
            <p className="lead">The calendar runs on fashion seasons, Ramadan and Eid dressing, wedding months and November — planned with items graded and photographed before demand.</p>
          </div>
          <div className="dol-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dol-timeline-item">
                <h4 className="dol-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dol-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dol-ops-grid">
            {campaignCards.map((c) => (
              <article className="dol-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dol-closing">Season peaks are won on stock listed weeks earlier, not on coats photographed during the cold snap.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Dolap growth process</h2>
            <p className="lead">Six steps, with condition and labour maths deliberately first. Promoting items that lose money per parcel is effort spent in the wrong order.</p>
          </div>
          <div className="dol-steps-grid">
            {steps.map((st) => (
              <article className="dol-step-card" key={st.num}>
                <p className="dol-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dol-closing">Listing more one-offs only helps if each one pays. Grading and net per item come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Dolap services by business goal</h2>
            <p className="lead">Start from the outcome: fewer disputes, vintage sold properly, or outlet stock cleared without illusions about scale.</p>
          </div>
          <div className="dol-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dol-compare-row${i % 2 === 1 ? " dol-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Dolap</h2>
            <p className="lead">Eight reasons you can check. Ask us which stock we would refuse to list at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="dol-why-grid">
            {whyUs.map((w) => (
              <article className="dol-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Dolap results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for vintage, outlet and branded resale — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="dol-case-grid">
            {cases.map((c) => (
              <article className="dol-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dol-case-sub">{c.sub}</p>
                <Image className="dol-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dol-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dol-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dol-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dol-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dol-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dol-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dol-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dol-case-btns">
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
      <section className="section dol-page">
        <div className="container">
          <div className="dol-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Dolap FAQs</h2>
            <p className="lead">Eight questions that come up in most Dolap conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dol-page final-cta-blue dol-cta">
        <div className="container">
          <h2>Sell secondhand fashion one honest item at a time</h2>
          <p className="lead">Book a Dolap audit. We will review account rules, condition standards, fees, cargo, labour per item, scam exposure and returns, and tell you which stock belongs here, which belongs on Trendyol or in clearance, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dol-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Dolap audit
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

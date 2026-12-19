import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Tayara Seller Management | Tunisia Classifieds",
  description: "Tayara seller management in Tunisia: French and Arabic classifieds, small-market C2C, cash and meetups, payment limits, scam prevention and honest local scale.",
  alternates: { canonical: "https://dazzlecommerce.com/tayara-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tayara-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Tayara Seller Management | Tunisia Classifieds",
    description: "Tayara seller management in Tunisia: French and Arabic classifieds, small-market C2C, cash and meetups, payment limits, scam prevention and honest local scale.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayara Seller Management | Tunisia Classifieds",
    description: "Tayara seller management in Tunisia: French and Arabic classifieds, small-market C2C, cash and meetups, payment limits, scam prevention and honest local scale.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Tayara, exactly?",
    "a": "Tunisia's best-known classifieds site: cars, property, phones, furniture, appliances, clothing and services, listed by individuals and small local traders and bought mostly within the same city. It is a noticeboard with search, not a checkout marketplace — the phone call and the meetup are where sales happen."
  },
  {
    "q": "How big is the opportunity, honestly?",
    "a": "Tunisia is a small market, and Tayara should be budgeted as one. Tunis and its suburbs carry much of the demand, with Sfax, Sousse, Monastir and Nabeul behind them. It can keep a car lot, phone shop or furniture trader in steady enquiries; it will not absorb national catalogue volume, and we will say so before you spend."
  },
  {
    "q": "French or Arabic?",
    "a": "Both, deliberately. French carries many written adverts, Arabic and Tunisian dialect carry searches and most phone conversations. We write clear titles with the variants buyers actually type and make sure negotiation can happen in whichever language the buyer opens with."
  },
  {
    "q": "How do payment and delivery work?",
    "a": "Predominantly cash in person, cash on delivery where a local courier is arranged, and domestic transfers between parties. Payment options in Tunisia remain limited compared with larger markets, and you should not assume platform escrow, card checkout or buyer protection unless currently offered and verified for that category."
  },
  {
    "q": "How do fees generally work?",
    "a": "Classifieds economics: basic posting is often free or low cost, with visibility options, featured placement or professional packages under current terms, and categories like vehicles and property sometimes treated differently. We confirm the live Tunisian price list and judge every dinar against enquiries that became sales."
  },
  {
    "q": "Can a business scale on Tayara?",
    "a": "Modestly, and within current business and listing rules, which should be verified before volume. Duplicate adverts, bait prices and catalogue dumping risk the account and annoy a small buyer pool that notices. Think steady local enquiry flow, not scale."
  },
  {
    "q": "What scams should we expect?",
    "a": "Fake transfer screenshots, overpayment stories, buyers abroad who want shipping, couriers you did not book, and pressure to release goods before money is confirmed. Meet publicly, count cash, confirm transfers in your own account, record serial numbers and papers, and slow down whenever urgency appears."
  },
  {
    "q": "Do I need a Tunisian presence?",
    "a": "In practice yes: stock in Tunisia, a local number, dinar pricing, meetups or domestic couriers, and the correct tax and business position for commercial selling. Cross-border catalogue selling fits a small, cash-based classifieds market badly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Tunisia",
    "label": "Small, local market"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C",
    "label": "Person to person"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "FR · AR",
    "label": "Dialect on the phone"
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "value": "Cash first",
    "label": "Limited payments"
  }
];

const heroChecks = [
  "Small-market honesty: Tunis-led demand budgeted as enquiry flow, never sold to you as national scale",
  "French and Arabic listings with Tunisian dialect terms, and calls answered in the buyer's language",
  "Cash, meetup and scam discipline for a market with limited payment options and no escrow assumed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Scale imagined, not measured",
    "body": "National volume expected from a small buyer pool."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Tunis demand ignored",
    "body": "Stock and adverts spread where buyers are not."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "One language only",
    "body": "Arabic and dialect searches never finding you."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Checkout assumed",
    "body": "Escrow and card payment planned where cash rules."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Courier costs argued late",
    "body": "Refused deliveries eating thin margins."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bait prices",
    "body": "A small market remembers traders who waste its time."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Catalogue photographs",
    "body": "The real car, phone or sofa never shown."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Calls missed",
    "body": "The buyer rings the next advert, not back."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Duplicate adverts",
    "body": "Volume that risks the account and the reputation."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition polished",
    "body": "Faults discovered at the meetup instead of online."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Business rules untested",
    "body": "Trader volume before current terms are checked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Visibility bought blind",
    "body": "Spend never tied to enquiries or sales."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Tayara Account & Business Rules",
    "href": "/ecommerce-management/",
    "body": "Current Tunisian account, category and professional rules verified first."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classifieds Listings & Condition",
    "body": "Real items in French and Arabic, faults shown plainly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Tayara Search & City Discovery",
    "href": "/ecommerce-seo/",
    "body": "Tunis, Sfax, Sousse — model, neighbourhood and dialect terms."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Visibility & Negotiation",
    "href": "/ecommerce-ppc/",
    "body": "Dinar pricing with floors; promotion judged on sales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Demand Timing",
    "body": "Ramadan, Eid, summer returns, rentrée and wedding months."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "The actual item and its condition, legible on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Meetup Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Fast calls, clear terms and safe handover."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Cost per real enquiry, and honest routing beyond a small market."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand by city in a small market",
      "Current fees, visibility and business rules",
      "Competing adverts priced in dinars"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Make, model, year, size and condition",
      "French copy with Arabic and dialect terms",
      "City, neighbourhood and delivery stated",
      "Faults photographed, never hidden"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Categories kept clean, no duplicate sprawl",
      "Stock where the advert says it is",
      "Sold items removed the same day",
      "Reputation protected in a small pool"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiries and sales by city",
      "Prices reviewed against live adverts",
      "Slow items repriced before promotion",
      "Refusals traced to their cause"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock in Tunisia, priced in dinars",
    "Condition checked before listing",
    "Meetup and courier areas agreed"
  ],
  [
    "Local phone answered quickly",
    "Cash counted or transfer confirmed first",
    "Serial numbers and papers recorded"
  ],
  [
    "Visibility, courier and refusals reconciled",
    "Reporting on enquiries that became sales",
    "Scams and no-shows escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model and neighbourhood terms",
    "French, Arabic and dialect variants",
    "Filters and category completed"
  ],
  [
    "Price against the same city",
    "Fresh honest adverts, not duplicates",
    "Photographs that earn the call"
  ],
  [
    "Local competitors tracked",
    "Summer and seasonal demand watched",
    "No bait prices in a market that remembers"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility only where it can repay itself",
    "Price and photos fixed before promotion",
    "Professional options checked against current terms"
  ],
  [
    "Ramadan, Eid and summer demand with real stock",
    "High-value items featured selectively",
    "Cities kept to where you can deliver"
  ],
  [
    "Courier, refusals and time in the model",
    "Budget sized to a small market",
    "Measured on sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "No-shows, refusals and disputes monitored",
    "Condition claims logged by category",
    "Counterfeit and stolen-goods risk quarantined"
  ],
  [
    "No goods against screenshots or stories",
    "Public meetups, cash verified",
    "Scam patterns briefed to phone staff"
  ],
  [
    "Tax and invoicing correct for traders",
    "Fee and policy changes reviewed as they land",
    "An exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Cars & parts"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Phones"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and large windows",
    "title": "Furniture & home"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful clothing inside a two-level fashion store",
    "title": "Clothing"
  },
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Bowls of colourful spices and goods at a covered market stall",
    "title": "Local trade"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A man handing a parcel to a woman beside a white van",
    "title": "Delivery & handover"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "A woman carrying a canister vacuum cleaner across a living room",
    "title": "Appliances"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing a shoe into a box among stacked parcels and a laptop",
    "title": "Packing"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item, front, back and close up",
    "Faults in honest light",
    "Labels, plates and sizes legible",
    "No catalogue photo for used stock"
  ],
  [
    "Mileage and interior for vehicles",
    "Screen and battery for phones",
    "Scale in a real room for furniture",
    "Colour truthful on a phone"
  ]
];

const journeyLabels = [
  "City search",
  "Call",
  "Meetup",
  "Cash paid"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Dinar price with a floor",
      "Negotiation room decided first",
      "Neighbourhood stated up front"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before the trip",
      "Real model and condition",
      "Copy that answers first questions"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "No escrow assumed",
      "Public meetups",
      "Papers and serials kept"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers, either language",
      "Sold adverts removed",
      "A reputation a small market trusts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Check stock",
  "List by city",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Tunisian Calendar",
    "items": [
      "Ramadan and Eid, summer, rentrée, weddings",
      "Diaspora summer demand anticipated",
      "Phone cover for busy weeks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Dinar floors after courier costs",
      "Negotiation decided in advance",
      "Promotion only where it repays"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Tunis first, then real secondary cities",
      "Real photographs leading",
      "No bait or duplicate sprawl"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Sales after spend and time",
      "Enquiry quality by city",
      "Learnings into the next intake"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Rules, condition, calls and cost per sale. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "City demand in a small market, checked on live adverts."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "Seasons planned; classifieds, social and shop decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Photos, language and scam discipline before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Selective visibility at honest Tunisian scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries and refusals weekly; more stock only where it pays."
  }
];

const fitRows = [
  {
    "goal": "Feed a Tunis shop enquiries",
    "fit": "Adverts that make the local phone ring."
  },
  {
    "goal": "Sell cars without wasted viewings",
    "fit": "Condition and papers up front."
  },
  {
    "goal": "Move phones safely",
    "fit": "Serials logged, cash verified."
  },
  {
    "goal": "Clear furniture locally",
    "fit": "Real rooms, dimensions, delivery area."
  },
  {
    "goal": "Reach Arabic-speaking buyers",
    "fit": "Terms and calls in their language."
  },
  {
    "goal": "Catch summer demand",
    "fit": "Stock listed before returns and weddings."
  },
  {
    "goal": "Test Sfax or Sousse",
    "fit": "Enquiry quality before committing stock."
  },
  {
    "goal": "Know the ceiling",
    "fit": "Classifieds for local, other channels beyond it."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Tunisia-First Thinking",
    "body": "A small, cash-based market run as itself, not as a big marketplace."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "Enquiry flow promised, national volume never."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Language Discipline",
    "body": "French, Arabic and dialect as conversion."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Cash",
    "body": "Scams and refusals monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Summer and Eid planned early."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Cost per enquiry, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after promotion, courier and time."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Classifieds, social and direct, each for what it does best."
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
    "name": "Phone shop, Tunis",
    "sub": "Tayara — phones",
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "gallery": "Calls answered",
    "challenge": "Good devices buried under duplicates and missed calls.",
    "services": "Clean listings, dialect terms, phone cover.",
    "strategy": "Real devices, serials logged, cash verified.",
    "result": "Steadier enquiries and safer sales.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Enquiries"
      },
      {
        "value": "Fewer",
        "label": "Scams"
      },
      {
        "value": "Cleaner",
        "label": "Account"
      }
    ]
  },
  {
    "name": "Furniture trader, Sousse",
    "sub": "Tayara — furniture",
    "img": "/images/uk-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "gallery": "Honest rooms",
    "challenge": "Catalogue photos causing doorstep refusals.",
    "services": "Real photography and delivery rules.",
    "strategy": "Dimensions, faults and courier cost first.",
    "result": "Fewer refusals, calmer negotiation.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Better",
        "label": "Calls"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Used-car seller, Sfax",
    "sub": "Tayara — vehicles",
    "img": "/images/aut-fitment.webp",
    "alt": "A polished car engine with blue hoses and chrome fittings",
    "gallery": "Serious viewers",
    "challenge": "Polished adverts, wasted inspections.",
    "services": "Condition and papers standard.",
    "strategy": "Mileage shown, floors set, public viewings.",
    "result": "Viewers who arrive ready to buy.",
    "metrics": [
      {
        "value": "Serious",
        "label": "Viewers"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Protected",
        "label": "Margin"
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
    <div className="tay-card-head">
      <span className="tay-tile tay-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tay-list-card">
      <div className="tay-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TayaraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tay-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Tayara Seller Management</Pill>
              <h1>Tayara Seller Management for Classifieds in Tunisia</h1>
              <p className="lead">Tayara is where Tunisia buys and sells locally: cars, property, phones, furniture and services, listed by individuals and small traders and closed by phone, meetup and cash. Tunis leads, Sfax and Sousse follow, and the whole market is small enough that reputation travels and bait prices are remembered. Payment options are limited, escrow should never be assumed, and French, Arabic and Tunisian dialect all do real work. Run honestly, Tayara keeps a local business in steady enquiries. Budgeted as a national checkout channel, it will disappoint — and we will say so first.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tay-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tayara audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tay-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-mena.webp"
                  alt="Aerial view of a dense city of sand-coloured buildings under a hazy sky"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tay-hero-stats">
                {heroStats.map((s) => (
                  <div className="tay-hero-stat" key={s.label}>
                    <span className="tay-hero-stat-icon">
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
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Tayara seller challenges we solve</h2>
            <p className="lead">Most losses here are scale, language and payment problems dressed up as marketing ones. In a small market, a wasted trip across Tunis costs more than the advert ever earned.</p>
          </div>
          <div className="tay-prob-grid">
            {problems.map((pr) => (
              <article className="tay-prob-card" key={pr.title}>
                <span className="tay-tile tay-tile-orange tay-tile-lg">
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
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Tayara services</h2>
            <p className="lead">Eight services in the order this channel judges you: Tunisian rules and condition, city listings in both languages, then pricing, seasons and the honest ceiling.</p>
          </div>
          <div className="tay-services-grid">
            {services.map((sv) => (
              <article className="tay-service-card" key={sv.num}>
                <p className="tay-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tay-closing">Comparing classifieds? See <Link href="/leboncoin-seller-management/">Leboncoin</Link>, <Link href="/dubizzle-seller-management/">Dubizzle</Link>, <Link href="/olx-seller-management/">OLX</Link> and <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local classifieds operations in Tunisia</h2>
            <p className="lead">Daily operations for cash-and-meetup selling — stock where the advert says, calls answered in French or Arabic, money verified before handover.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tay-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a small-market and scam-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; city optimization</h2>
            <p className="lead">Model, neighbourhood and faults are the listing. A small omission is not a conversion leak; it is an argument at the meetup.</p>
          </div>
          <div className="tay-ops-grid">
            {catalogCards.map((c) => (
              <article className="tay-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tay-closing">In a market this size, your last advert is your reputation. Consistency is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Tayara search &amp; city discovery</h2>
            <p className="lead">Discovery is city, category and exact model, in French, Arabic and dialect. Relevance beats advert volume every time.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tay-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Tayara pricing, visibility &amp; negotiation</h2>
            <p className="lead">Visibility matters less than a dinar price that survives negotiation and courier costs, in a pool too small for wasted spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tay-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, small-market enquiry economics is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the condition report. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="tay-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tay-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tay-bullets-card">
            <div className="tay-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tay-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tay-page tay-navy">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from advert to cash in hand</h2>
            <p className="lead">Conversion is being the trader a small market believes: item as described, phone answered, price fair before negotiation.</p>
          </div>
          <div className="tay-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tay-journey-item">
                <h4 className="tay-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tay-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tay-conv-grid">
            {conversionCards.map((c) => (
              <article className="tay-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tay-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tay-closing tay-closing-navy">Trust compounds faster in Tunis than visibility does. Honest adverts quietly out-earn boosted ones.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller safety</h2>
            <p className="lead">The monitoring layer. Fake transfers, no-shows, refusals and duplicate-ad risk matter far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Ramadan, summer &amp; rentrée peaks</h2>
            <p className="lead">The calendar runs on Ramadan and Eid, summer returns, the rentrée and wedding months — stock ready before demand.</p>
          </div>
          <div className="tay-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tay-timeline-item">
                <h4 className="tay-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tay-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tay-ops-grid">
            {campaignCards.map((c) => (
              <article className="tay-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tay-closing">Summer is won on stock listed in spring, not photographed in August.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Tayara growth process</h2>
            <p className="lead">Six steps, with market size and payment safety deliberately first.</p>
          </div>
          <div className="tay-steps-grid">
            {steps.map((st) => (
              <article className="tay-step-card" key={st.num}>
                <p className="tay-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tay-closing">More adverts only help if each call is answered and each payment is real.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Tayara services by business goal</h2>
            <p className="lead">Start from the outcome: a ringing Tunis phone, safer sales, or a second city tested properly.</p>
          </div>
          <div className="tay-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tay-compare-row${i % 2 === 1 ? " tay-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Tayara</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list here, and why.</p>
          </div>
          <div className="tay-why-grid">
            {whyUs.map((w) => (
              <article className="tay-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Tayara results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for phones, furniture and vehicles — directional outcomes only, never guaranteed sales or prices. Full write-ups on the case studies page.</p>
          </div>
          <div className="tay-case-grid">
            {cases.map((c) => (
              <article className="tay-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tay-case-sub">{c.sub}</p>
                <Image className="tay-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tay-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tay-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tay-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tay-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tay-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tay-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tay-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tay-case-btns">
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
      <section className="section tay-page">
        <div className="container">
          <div className="tay-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Tayara FAQs</h2>
            <p className="lead">Eight questions that come up in most Tayara conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tay-page final-cta-blue tay-cta">
        <div className="container">
          <h2>Sell in Tunisia at the scale Tunisia offers</h2>
          <p className="lead">Book a Tayara audit. We will review rules, language, city listings, visibility spend, courier costs and scam exposure, and tell you what belongs here, what belongs elsewhere, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tay-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Tayara audit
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

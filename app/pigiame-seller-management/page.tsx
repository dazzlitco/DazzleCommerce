import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PigiaMe Seller Management | Kenya Classifieds",
  description: "PigiaMe seller management in Kenya: English and Swahili classifieds, M-Pesa payment discipline, meetup safety, scam prevention and the local C2C ceiling versus Jumia and Jiji.",
  alternates: { canonical: "https://dazzlecommerce.com/pigiame-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/pigiame-seller-management/",
    siteName: "Dazzle Commerce",
    title: "PigiaMe Seller Management | Kenya Classifieds",
    description: "PigiaMe seller management in Kenya: English and Swahili classifieds, M-Pesa payment discipline, meetup safety, scam prevention and the local C2C ceiling versus Jumia and Jiji.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PigiaMe Seller Management | Kenya Classifieds",
    description: "PigiaMe seller management in Kenya: English and Swahili classifieds, M-Pesa payment discipline, meetup safety, scam prevention and the local C2C ceiling versus Jumia and Jiji.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is PigiaMe, exactly?",
    "a": "A Kenyan classifieds site — cars, property, phones, electronics, furniture, jobs and services listed by individuals and small traders, bought mostly locally. Pigia means call, and that is the model: find the advert, phone the seller, meet, inspect and pay. It is not a checkout marketplace."
  },
  {
    "q": "How does it compare with Jiji and Jumia?",
    "a": "Jiji is the larger classifieds rival in Kenya; Jumia and Kilimall are checkout eCommerce with logistics and buyer processes. PigiaMe's value is local, low-friction enquiry flow for used and one-off stock. If you need catalogue scale, delivery networks and card-style checkout, that is Jumia territory — we will route stock accordingly rather than force it here."
  },
  {
    "q": "How should M-Pesa be handled?",
    "a": "M-Pesa is central to Kenyan commerce generally, but treat every payment as unverified until it appears in your own account or till — never trust a screenshot, a forwarded message or a fake confirmation text. Confirm the sender name and amount, beware reversal and overpayment tricks, and do not release goods on a promise. Do not assume PigiaMe escrow unless currently offered and verified."
  },
  {
    "q": "English or Swahili?",
    "a": "English carries most written adverts; Swahili and Sheng terms carry many searches and phone calls, especially for local services and used goods. We write clear English with the Swahili variants buyers actually use, and negotiation should be comfortable in both."
  },
  {
    "q": "How do fees generally work?",
    "a": "Classifieds economics: basic posting is often free or low cost, with visibility, featured or business options under current terms and some categories treated differently. We confirm the live Kenyan price list and judge spend against real calls and sales, not views."
  },
  {
    "q": "What are the safety rules for meetups?",
    "a": "Meet in busy public places in daylight, bring someone for valuable items, keep goods in hand until cash is counted or M-Pesa is confirmed in your account, record IMEI and serial numbers, and refuse remote-buyer, courier and urgency stories. Nairobi common sense, written down and followed every time."
  },
  {
    "q": "Can a business scale on PigiaMe?",
    "a": "Only to a local ceiling, within current business and listing rules. A phone shop in Nairobi, car yard, furniture trader or services business can earn steady calls; catalogue volume, national delivery and returns belong on checkout channels. Duplicate adverts and bait prices risk the account and the reputation."
  },
  {
    "q": "Do I need to be in Kenya?",
    "a": "In practice yes: local stock, a Kenyan number buyers will call, shilling pricing, M-Pesa or cash, meetups in Nairobi, Mombasa, Kisumu or Nakuru, and the correct tax and business position. Remote dropshipping fits local classifieds badly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Kenya",
    "label": "Local classifieds"
  },
  {
    "icon": "fa-solid fa-phone",
    "value": "Call first",
    "label": "Pigia means call"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "M-Pesa",
    "label": "Verified, not screenshotted"
  },
  {
    "icon": "fa-solid fa-people-arrows",
    "value": "C2C",
    "label": "Honest ceiling"
  }
];

const heroChecks = [
  "M-Pesa discipline that survives fake texts: money confirmed in your own account before goods move, no escrow assumed",
  "English listings with Swahili terms, city by city, and a phone actually answered",
  "Meetup safety and an honest ceiling — local calls here, catalogue scale routed to Jumia or Jiji as fits"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Screenshot payments accepted",
    "body": "Fake M-Pesa messages releasing real phones."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Escrow assumed",
    "body": "No platform holding the money you are counting on."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Unsafe meetups",
    "body": "Quiet places, valuable goods, predictable risk."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Catalogue scale expected",
    "body": "Checkout volume demanded of a noticeboard."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Swahili ignored",
    "body": "Local searches and calls never landing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bait prices",
    "body": "Callers who learn not to trust your adverts."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Stock photographs",
    "body": "The real car, sofa or phone never shown."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Calls missed",
    "body": "The next advert gets the buyer."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Duplicate adverts",
    "body": "Account and reputation risk for no gain."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition polished",
    "body": "Faults argued in a parking lot."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "IMEI never recorded",
    "body": "Stolen-goods and dispute risk unowned."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Visibility bought blind",
    "body": "Spend never tied to calls or sales."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "PigiaMe Account & Business Rules",
    "href": "/ecommerce-management/",
    "body": "Current Kenyan account, category and trader rules verified."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Classifieds Listings & Condition",
    "body": "Real items, honest faults, English and Swahili terms."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "PigiaMe Search & City Discovery",
    "href": "/ecommerce-seo/",
    "body": "Nairobi, Mombasa, Kisumu — model and neighbourhood."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Visibility & Negotiation",
    "href": "/ecommerce-ppc/",
    "body": "Shilling floors; promotion judged on sales."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Demand Timing",
    "body": "School terms, holidays, harvest cash and month-end."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Listing Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "The actual item and its condition, phone-legible."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Call, Meetup & Payment Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Safe handover and verified M-Pesa or cash."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Calls to sales, and routing versus Jiji and Jumia."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand by city and category",
      "Current fees and business rules",
      "Competing adverts in shillings"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Make, model, year and condition",
      "English copy, Swahili variants",
      "Town, estate and delivery stated",
      "Faults photographed plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Account Structure",
    "items": [
      "Categories clean, no duplicates",
      "Stock where the advert says",
      "IMEI and serials recorded",
      "Sold items removed promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Calls and sales by city",
      "Prices against live adverts",
      "Slow stock repriced first",
      "Scam attempts logged"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock in Kenya, shilling pricing",
    "Condition and IMEI checked",
    "Meetup places agreed in advance"
  ],
  [
    "Kenyan phone answered quickly",
    "M-Pesa confirmed in your account",
    "Public, daylight handovers"
  ],
  [
    "Visibility and transport reconciled",
    "Calls that became sales reported",
    "Scams and no-shows escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Exact model and estate terms",
    "English and Swahili variants",
    "Filters completed fully"
  ],
  [
    "Price against the same town",
    "Honest adverts, not duplicates",
    "Photos that earn the call"
  ],
  [
    "Local traders tracked",
    "Month-end and term demand watched",
    "No bait or phantom stock"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility only where calls repay it",
    "Price and photos fixed first",
    "Business options checked against terms"
  ],
  [
    "Holidays and school terms with real stock",
    "Valuables featured selectively",
    "Towns kept to where you can meet"
  ],
  [
    "Transport, time and risk in the model",
    "Budget sized to the C2C ceiling",
    "Measured on sales, never views"
  ]
];

const healthLists: string[][] = [
  [
    "Scams, no-shows and disputes monitored",
    "Fake M-Pesa patterns briefed",
    "Stolen-goods risk quarantined"
  ],
  [
    "No release against screenshots",
    "Sender and amount verified directly",
    "Safe meetup rules followed"
  ],
  [
    "Tax and business position correct",
    "Policy changes reviewed as they land",
    "An exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "title": "Cars & parts"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room with a light sofa, shelving and large windows",
    "title": "Furniture"
  },
  {
    "img": "/images/cs-vac-hero.webp",
    "alt": "A woman carrying a canister vacuum cleaner across a living room",
    "title": "Appliances"
  },
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Bowls of colourful spices and goods at a covered market stall",
    "title": "Local trade"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A man handing a parcel to a woman beside a white van",
    "title": "Handover"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Phone-first buyers"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing a shoe into a box among stacked parcels and a laptop",
    "title": "Packing"
  }
];

const creativeLists: string[][] = [
  [
    "Actual item, front, back and close up",
    "Faults in honest light",
    "Labels and sizes legible",
    "No catalogue stand-ins"
  ],
  [
    "Mileage and logbook context for cars",
    "Screen, battery and IMEI care for phones",
    "Scale in a real room",
    "Colour truthful on a phone"
  ]
];

const journeyLabels = [
  "Town search",
  "Call",
  "Public meetup",
  "M-Pesa verified"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Shilling price with a floor",
      "Estate and terms up front",
      "Negotiation decided first"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Faults shown before travel",
      "Real model and condition",
      "Copy in buyers' words"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Payment verified in account",
      "Public meetups, daylight",
      "IMEI and records kept"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers",
      "Sold adverts removed",
      "Callers who come back"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Check stock",
  "List by town",
  "Season peak",
  "Offers & clearance",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Kenyan Calendar",
    "items": [
      "School terms, holidays, month-end, harvest",
      "Stock ready before demand",
      "Phone cover for busy weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Floors after transport and time",
      "Negotiation room decided",
      "Promotion only where calls repay"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Town and estate relevance",
      "Real photographs leading",
      "No bait or duplicates"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Sales after spend and transport",
      "Call quality by town",
      "Learnings into channel mix"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Rules, condition, calls and payment safety. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Town demand and rival classifieds checked live."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "PigiaMe, Jiji, Jumia and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Photos, Swahili terms and M-Pesa discipline first."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Selective visibility at honest local scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Calls and scams weekly; scale routed where it belongs."
  }
];

const fitRows = [
  {
    "goal": "Get local calls ringing",
    "fit": "Town adverts buyers actually find."
  },
  {
    "goal": "Sell phones safely",
    "fit": "IMEI logged, M-Pesa verified."
  },
  {
    "goal": "Move cars and furniture",
    "fit": "Condition shown before travel."
  },
  {
    "goal": "Reach Swahili-speaking buyers",
    "fit": "Terms and calls in their language."
  },
  {
    "goal": "Test Mombasa or Kisumu",
    "fit": "Call quality before committing stock."
  },
  {
    "goal": "Stop fake-payment losses",
    "fit": "Verification rules staff actually follow."
  },
  {
    "goal": "Clear one-off stock",
    "fit": "Used and single items in their natural home."
  },
  {
    "goal": "Choose the right ceiling",
    "fit": "Classifieds here, checkout on Jumia."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Kenya-First Thinking",
    "body": "Calls, meetups and M-Pesa run as the model, not exceptions."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Scale",
    "body": "Local enquiry flow, never catalogue promises."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Language Discipline",
    "body": "English and Swahili as conversion."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect the Money",
    "body": "Fake payments and scams monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Terms, holidays and month-end planned."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Calls to sales, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after promotion, transport and time."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "PigiaMe, Jiji, Jumia and direct in their places."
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
    "name": "Phone shop, Nairobi",
    "sub": "PigiaMe — phones",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "Verified payments",
    "challenge": "Busy adverts, one phone lost to a fake confirmation text.",
    "services": "M-Pesa verification, IMEI log, meetup rules.",
    "strategy": "Real devices, Swahili terms, public handovers.",
    "result": "Safer sales and steadier calls.",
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
        "value": "Steadier",
        "label": "Calls"
      }
    ]
  },
  {
    "name": "Furniture trader, Nakuru",
    "sub": "PigiaMe — furniture",
    "img": "/images/uk-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "gallery": "Honest rooms",
    "challenge": "Catalogue photos and wasted trips across town.",
    "services": "Real photography and delivery terms.",
    "strategy": "Dimensions, faults and estate stated first.",
    "result": "Serious callers, fewer wasted journeys.",
    "metrics": [
      {
        "value": "Serious",
        "label": "Callers"
      },
      {
        "value": "Fewer",
        "label": "Trips"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Car yard, Mombasa",
    "sub": "PigiaMe — vehicles",
    "img": "/images/aut-conversion.webp",
    "alt": "Close-up of a car's brake disc and suspension assembly",
    "gallery": "Papers ready",
    "challenge": "Polished adverts attracting viewers who walked away.",
    "services": "Condition and documents standard.",
    "strategy": "Mileage shown, floors set, daylight viewings.",
    "result": "Viewers who arrive ready to decide.",
    "metrics": [
      {
        "value": "Ready",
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
    <div className="pig-card-head">
      <span className="pig-tile pig-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="pig-list-card">
      <div className="pig-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PigiaMeSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pig-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">PigiaMe Seller Management</Pill>
              <h1>PigiaMe Seller Management for Local Classifieds in Kenya</h1>
              <p className="lead">PigiaMe is Kenya's call-and-meet classifieds: cars, phones, furniture, property and services listed locally, negotiated by phone in English or Swahili, inspected in person and paid in cash or M-Pesa. That is a useful, bounded thing. It will keep a Nairobi phone shop or a Mombasa car yard in real calls; it will not give you Jumia's checkout, logistics or catalogue scale, and Jiji sits alongside it as the larger classifieds rival. Run with verified payments, safe meetups and honest condition, it earns its place. Run on screenshots and bait prices, it loses phones.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pig-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PigiaMe audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pig-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-lang-street.webp"
                  alt="A colourful street mural and small shops along a busy road"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pig-hero-stats">
                {heroStats.map((s) => (
                  <div className="pig-hero-stat" key={s.label}>
                    <span className="pig-hero-stat-icon">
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
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>PigiaMe seller challenges we solve</h2>
            <p className="lead">Most losses here are payment, safety and expectation problems dressed up as marketing ones. A fake M-Pesa text costs more than a year of visibility spend.</p>
          </div>
          <div className="pig-prob-grid">
            {problems.map((pr) => (
              <article className="pig-prob-card" key={pr.title}>
                <span className="pig-tile pig-tile-orange pig-tile-lg">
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
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our PigiaMe services</h2>
            <p className="lead">Eight services in the order this channel judges you: rules and safety, town listings in both languages, then pricing, seasons and the honest ceiling.</p>
          </div>
          <div className="pig-services-grid">
            {services.map((sv) => (
              <article className="pig-service-card" key={sv.num}>
                <p className="pig-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="pig-closing">Choosing Kenyan channels? Compare <Link href="/jiji-seller-management/">Jiji</Link>, <Link href="/jumia-seller-management/">Jumia</Link>, <Link href="/kilimall-seller-management/">Kilimall</Link> and <Link href="/facebook-marketplace-seller-management/">Facebook Marketplace</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Call, meetup &amp; M-Pesa operations</h2>
            <p className="lead">Daily operations for local selling — phones answered, meetups public, and money confirmed in your own account before goods change hands.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="pig-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a payment-verification and meetup-safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listing, condition &amp; town optimization</h2>
            <p className="lead">Model, estate and faults are the listing. An omission becomes an argument in a parking lot, not a return label.</p>
          </div>
          <div className="pig-ops-grid">
            {catalogCards.map((c) => (
              <article className="pig-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pig-closing">On many accounts we review, the scam rules live in one person's head. Writing them down protects every handover.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>PigiaMe search &amp; town discovery</h2>
            <p className="lead">Discovery is town, category and exact model, in English and Swahili. Relevance and real photos beat advert volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="pig-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>PigiaMe pricing, visibility &amp; negotiation</h2>
            <p className="lead">Visibility matters less than a shilling price with a floor and calls that turn into verified payments.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="pig-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, call-to-cash economics is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Classifieds photography &amp; creative</h2>
            <p className="lead">Photographs are the condition report. Eight asset types below — illustrative pool photography, not platform screenshots.</p>
          </div>
          <div className="pig-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="pig-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="pig-bullets-card">
            <div className="pig-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="pig-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section pig-page pig-navy">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from advert to verified payment</h2>
            <p className="lead">Conversion is a call answered, a safe meetup kept, and M-Pesa confirmed in your account — not a message thread.</p>
          </div>
          <div className="pig-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pig-journey-item">
                <h4 className="pig-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pig-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pig-conv-grid">
            {conversionCards.map((c) => (
              <article className="pig-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pig-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pig-closing pig-closing-navy">A verified payment is worth more than ten interested callers. Discipline is the checkout here.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; meetup safety</h2>
            <p className="lead">The monitoring layer. Fake texts, reversals, no-shows and stolen-goods risk matter far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Terms, holidays &amp; month-end peaks</h2>
            <p className="lead">The calendar runs on school terms, holidays, harvest cash and month-end pay — stock ready before the calls.</p>
          </div>
          <div className="pig-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="pig-timeline-item">
                <h4 className="pig-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right pig-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pig-ops-grid">
            {campaignCards.map((c) => (
              <article className="pig-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pig-closing">Month-end is won on stock listed mid-month, not photographed on payday.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our PigiaMe growth process</h2>
            <p className="lead">Six steps, with payment safety and the local ceiling deliberately first.</p>
          </div>
          <div className="pig-steps-grid">
            {steps.map((st) => (
              <article className="pig-step-card" key={st.num}>
                <p className="pig-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="pig-closing">Scale belongs on checkout channels. Here, every call answered and every payment verified.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>PigiaMe services by business goal</h2>
            <p className="lead">Start from the outcome: ringing phones in Nairobi, safer handovers, or one-off stock cleared locally.</p>
          </div>
          <div className="pig-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`pig-compare-row${i % 2 === 1 ? " pig-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for PigiaMe</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would route to Jumia instead, and why.</p>
          </div>
          <div className="pig-why-grid">
            {whyUs.map((w) => (
              <article className="pig-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>PigiaMe results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for phones, furniture and vehicles — directional outcomes only, never guaranteed sales or prices. Full write-ups on the case studies page.</p>
          </div>
          <div className="pig-case-grid">
            {cases.map((c) => (
              <article className="pig-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="pig-case-sub">{c.sub}</p>
                <Image className="pig-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="pig-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="pig-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pig-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pig-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pig-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pig-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pig-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pig-case-btns">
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
      <section className="section pig-page">
        <div className="container">
          <div className="pig-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>PigiaMe FAQs</h2>
            <p className="lead">Eight questions that come up in most PigiaMe conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section pig-page final-cta-blue pig-cta">
        <div className="container">
          <h2>Turn Kenyan calls into verified payments</h2>
          <p className="lead">Book a PigiaMe audit. We will review rules, language, town listings, visibility spend, M-Pesa discipline and meetup safety, and tell you what belongs here, what belongs on Jiji or Jumia, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pig-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a PigiaMe audit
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

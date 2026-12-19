import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Go4WorldBusiness Agency | Buy Leads for Indian Exporters",
  description: "Work Go4WorldBusiness buy and sell offers properly: profile, product posts and lead checks for exporters. Ask for a straight-talking audit.",
  alternates: { canonical: "https://dazzlecommerce.com/go4worldbusiness-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/go4worldbusiness-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "Go4WorldBusiness Agency | Buy Leads for Indian Exporters",
    description: "Work Go4WorldBusiness buy and sell offers properly: profile, product posts and lead checks for exporters. Ask for a straight-talking audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Go4WorldBusiness Agency | Buy Leads for Indian Exporters",
    description: "Work Go4WorldBusiness buy and sell offers properly: profile, product posts and lead checks for exporters. Ask for a straight-talking audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Go4WorldBusiness?",
    "a": "Create a supplier profile, post products and sell offers with quantities and terms, and respond to matching buy offers and inquiries. Negotiation, samples, payment and shipment then happen directly between you and the buyer — the platform introduces, it does not transact."
  },
  {
    "q": "What are Go4WorldBusiness seller fees and premium costs?",
    "a": "Basic registration is generally free, with premium membership and visibility services sold in packages that change over time. We verify what lead access, contact details and placement a current package actually includes, and compare it with your free results before advising."
  },
  {
    "q": "Who is eligible to join Go4WorldBusiness?",
    "a": "Manufacturers, exporters, traders and importers with a genuine business. Indian exporters should have their IEC and export paperwork in order first; a profile that wins an inquiry you cannot legally ship helps nobody."
  },
  {
    "q": "Are Go4WorldBusiness buy leads verified?",
    "a": "Treat every lead as unverified until you have checked it, whatever label it carries. Real buyers exist alongside vague postings, intermediaries and occasional fraud. Company evidence, specific quantities, destination and a sensible payment conversation separate them."
  },
  {
    "q": "Can Go4WorldBusiness guarantee export orders?",
    "a": "No directory can, and we will not pretend otherwise. Orders follow samples, price, compliance and trust built off-platform. Anyone guaranteeing containers from a membership fee should be shown the door."
  },
  {
    "q": "Buy offers or sell offers — which matter on Go4WorldBusiness?",
    "a": "Both, differently. Sell offers and product posts make you findable; buy offers reward speed and specificity. Most exporters do one lazily and ignore the other, then blame the platform."
  },
  {
    "q": "Which Indian clusters suit Go4WorldBusiness?",
    "a": "Export-oriented manufacturing generally: metalware, textiles and knitwear, engineering goods, handicrafts, agro and food lines among others. Regulated products need their compliance ready before any listing."
  },
  {
    "q": "How should Go4WorldBusiness sit with IndiaMART or Alibaba?",
    "a": "IndiaMART is largely domestic demand, Alibaba global product search, Go4WorldBusiness an additional trade-lead net. One catalogue, one price discipline and one lead log should govern all three."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-circle-check",
    "value": "Buy offers",
    "label": "Checked before reply"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Sell offers",
    "label": "Posted with terms"
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "India + global",
    "label": "Exporter clusters"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Direct deals",
    "label": "No platform payment"
  }
];

const heroChecks = [
  "Go4WorldBusiness trades in introductions — buy offers, sell offers and supplier profiles — so we build the checking system the platform cannot give you",
  "Especially relevant for Indian manufacturing clusters selling abroad, provided IEC, samples and freight basics are already in place",
  "Premium membership only after free activity shows which categories and countries produce buyers worth quoting"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Sell offers posted once, forgotten",
    "body": "A product post from two seasons ago, with old prices, representing your factory today."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Buy offers answered in bulk",
    "body": "The same copied message sent to every lead, including the obviously hopeless ones."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No buyer checking",
    "body": "Company name taken on faith until a fake order wastes a week of the export desk."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Quantities left vague",
    "body": "Offers without MOQ, packing or port, attracting retail questions on a wholesale platform."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Cluster rivals, identical photos",
    "body": "Every unit in the town using similar images, so buyers choose on price alone."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "IEC and documents not ready",
    "body": "Inquiry won, then paperwork scrambled while the buyer’s confidence cools."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Premium sold, basics missing",
    "body": "Membership purchased before profile, products and reply system existed."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Samples without a policy",
    "body": "Free pieces couriered worldwide, untracked, to addresses nobody verified."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "English that undersells the factory",
    "body": "Capable production described in copy no importer would forward to a boss."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Countries chosen by hope",
    "body": "Leads chased in markets with no freight economics or compliance route."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Intermediaries everywhere",
    "body": "Agents and resellers treated as end buyers, distorting price and effort."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No lead log",
    "body": "Nobody can say which offers produced samples, so renewal is a guess."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Go4WorldBusiness Profile Management",
    "body": "Company profile, documents and contacts kept buyer-ready.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Posts and Sell Offers",
    "body": "Quantities, packing, port and specifications on everything posted."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Category and Keyword Placement",
    "body": "Terms importers use for your cluster’s products, precisely filed.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Buy-Offer Response Desk",
    "body": "Checked leads, specific replies, speed where it counts."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Premium Membership Advice",
    "body": "Packages interrogated against free-tier evidence.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Cluster-Beating Photography",
    "body": "Your unit and products, distinct from every neighbour’s listings.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Sample and Quotation System",
    "body": "Policy, tracking and follow-up until a yes or a no.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Lead Log and Market Reporting",
    "body": "Offers, samples and quotes by country, intermediaries labelled.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Export Readiness",
    "items": [
      "IEC, registrations and certificates confirmed",
      "Lines with freight economics selected",
      "Cluster competitors and MOQs reviewed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Offers With Terms",
    "items": [
      "Specifications and materials per product",
      "MOQ, packing and loading port stated",
      "Lead time and customisation limits clear",
      "Sell offers refreshed, not abandoned"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Profile Buyers Can Check",
    "items": [
      "Factory, capacity and quality steps shown",
      "Main markets and ports named",
      "Documents current and legible",
      "A contact who answers export mail"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Rhythm of Posting",
    "items": [
      "New lines timed to buying windows",
      "Stale offers retired on schedule",
      "Prices reviewed as inputs move",
      "Seasonal ranges prepared with samples"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Profile and offers maintained on a rhythm",
    "Documents and verification watched",
    "Cluster rivals checked for price moves"
  ],
  [
    "Buy offers screened before any reply",
    "Credible leads answered specifically, fast",
    "Intermediaries and fraud patterns logged"
  ],
  [
    "Samples and quotations followed to outcome",
    "Monthly lead log by country",
    "Work ordered by order potential"
  ]
];

const organicLists: string[][] = [
  [
    "Importer vocabulary for your products",
    "Material, finish and application terms",
    "Categories filed without wishful thinking"
  ],
  [
    "Complete fields for platform filters",
    "Quantities and port visible in results",
    "Factory evidence behind every offer"
  ],
  [
    "Fresh posts before buying seasons",
    "Photography distinct from the cluster",
    "Rival offers re-read each quarter"
  ]
];

const paidLists: string[][] = [
  [
    "Current premium packages decoded",
    "Contact and lead access verified in writing",
    "Free evidence required before upgrading"
  ],
  [
    "Visibility tested where buyers already respond",
    "Renewal and contract terms challenged",
    "No package bought on a sales call alone"
  ],
  [
    "Cost per checked, qualified lead",
    "Markets dropped when noise dominates",
    "Spend balanced with Alibaba and fairs"
  ]
];

const healthLists: string[][] = [
  [
    "IEC and certificate currency",
    "Stale offers and old prices",
    "Contacts who no longer answer"
  ],
  [
    "Reply speed on checked leads",
    "Sample-to-quotation rate",
    "Fraud and intermediary log"
  ],
  [
    "Fair and festival buying calendars",
    "Freight and input price shifts",
    "A short monthly exception note"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/b2b-hero.webp",
    "alt": "Skilled workers in an Indian export unit",
    "title": "The unit at work"
  },
  {
    "img": "/images/b2b-acquisition.webp",
    "alt": "Finished goods with export packing",
    "title": "Products and packing"
  },
  {
    "img": "/images/b2b-conversion.webp",
    "alt": "Registration and test documents",
    "title": "Paperwork"
  },
  {
    "img": "/images/b2b-insight-demand.webp",
    "alt": "Final inspection before carton sealing",
    "title": "Inspection"
  },
  {
    "img": "/images/mic-tile-custom.webp",
    "alt": "An export desk checking a buyer inquiry",
    "title": "Buyer checks"
  },
  {
    "img": "/images/mic-tile-drawings.webp",
    "alt": "Demand by destination market",
    "title": "Destination demand"
  },
  {
    "img": "/images/b2b-insight-capability.webp",
    "alt": "Cartons stacked for container stuffing",
    "title": "Container loading"
  },
  {
    "img": "/images/b2b-insight-growth.webp",
    "alt": "A short film of production for buyers",
    "title": "Factory film"
  }
];

const creativeLists: string[][] = [
  [
    "Photography that separates you from the cluster",
    "Packing and carton shots importers request",
    "Process and QC images with captions",
    "Documents presented legibly"
  ],
  [
    "Range catalogue for buyer teams",
    "Sample kit with printed specifications",
    "Subtitled factory film",
    "Seasonal sheets per destination"
  ]
];

const journeyLabels = [
  "Buy offer posted",
  "Buyer checked",
  "Sample approved",
  "Order shipped"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Specificity",
    "items": [
      "Replies that quote the buyer’s own specs",
      "Quantities and port in the first message",
      "No copied bulk pitches"
    ]
  },
  {
    "title": "Proof",
    "items": [
      "Your unit, your workers, your packing",
      "Documents ready before they are asked",
      "Capacity stated without inflation"
    ]
  },
  {
    "title": "Caution",
    "items": [
      "Buyer identity checked every time",
      "Payment terms that protect the factory",
      "Intermediaries priced as intermediaries"
    ]
  },
  {
    "title": "Persistence",
    "items": [
      "Sample follow-up with dates and owners",
      "Seasonal re-contact of real buyers",
      "Reliability that turns trial into repeat"
    ]
  }
];

const campaignTimeline = [
  "Documents ready",
  "Offers live",
  "Leads checked",
  "Buying window",
  "Fairs and samples",
  "Log reviewed"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Windows",
    "items": [
      "Festival and retail seasons worked backwards",
      "Capacity and sample stock planned",
      "Freight checked before promises"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Timing",
    "items": [
      "Sell offers refreshed for peaks",
      "Buy-offer desk staffed when leads flow",
      "Cluster pricing watched closely"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Fair Follow-Up",
    "items": [
      "Profile ready when contacts search you",
      "Catalogues matching platform offers",
      "Fair and platform leads in one log"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "The Reckoning",
    "items": [
      "Checked leads, samples and quotes counted",
      "Countries and categories ranked",
      "Renewal decided from the log"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Read the account and the leads",
    "body": "Profile, offers and recent buy leads examined, with the junk separated from the plausible."
  },
  {
    "num": "02",
    "title": "Get export-ready",
    "body": "Documents, range, MOQs and markets settled before another offer is posted."
  },
  {
    "num": "03",
    "title": "Repost with terms",
    "body": "Products and sell offers rebuilt with specifications, packing, port and real photography."
  },
  {
    "num": "04",
    "title": "Staff the buy-offer desk",
    "body": "Checking routine, specific reply templates and a lead log your team will keep."
  },
  {
    "num": "05",
    "title": "Decide premium on evidence",
    "body": "Upgrade only if free activity proves buyers in your categories and countries."
  },
  {
    "num": "06",
    "title": "Renew or walk away",
    "body": "Each season judged from samples and quotations, not from a salesperson’s summary."
  }
];

const fitRows = [
  {
    "goal": "Buy leads that waste the week",
    "fit": "Screening and specific replies, junk refused early."
  },
  {
    "goal": "Indistinguishable from the cluster",
    "fit": "Photography, terms and proof that separate your unit."
  },
  {
    "goal": "Premium renewal under pressure",
    "fit": "Package decoded against your own lead log."
  },
  {
    "goal": "Samples disappearing abroad",
    "fit": "Policy, verification and tracked follow-up."
  },
  {
    "goal": "First export market to test",
    "fit": "Countries chosen on freight and compliance, not hope."
  },
  {
    "goal": "Agents posing as buyers",
    "fit": "Intermediaries identified and priced accordingly."
  },
  {
    "goal": "Offers nobody can act on",
    "fit": "Quantities, packing, port and specs on every post."
  },
  {
    "goal": "IndiaMART and Alibaba also running",
    "fit": "One catalogue and lead log across all three."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Fine Print First",
    "body": "Packages, labels and lead claims read sceptically, always."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Checking as a Service",
    "body": "Buyer verification built into the routine, not left to instinct."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Cluster Awareness",
    "body": "We position you against the units buyers compare you with."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "No Container Promises",
    "body": "Introductions are introductions. Orders are earned later."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Documents Before Offers",
    "body": "IEC and compliance ready before inquiries arrive."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "A Log, Not Impressions",
    "body": "Renewal decided from samples and quotes."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Specific Replies",
    "body": "Buyers get answers to their offer, not a brochure."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Your Account, Your Buyers",
    "body": "Profile, offers and history stay in your hands."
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
    "name": "Moradabad Metal Exports",
    "sub": "Illustrative example — Moradabad metalware unit",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Illustrative cluster differentiation",
    "gallery": "Illustrative scenario",
    "challenge": "Good brassware hidden among near-identical listings, competing on price alone.",
    "services": "Photography, terms and offer rhythm.",
    "strategy": "Distinct imagery, packing and MOQ clarity, seasonal reposting.",
    "result": "Illustrative outcome: buyers able to tell the unit apart and ask better questions.",
    "metrics": [
      {
        "value": "Distinct",
        "label": "Listings"
      },
      {
        "value": "Clear",
        "label": "Terms"
      },
      {
        "value": "Better",
        "label": "Inquiries"
      }
    ]
  },
  {
    "name": "Tirupur Knitwear Co",
    "sub": "Illustrative example — Rajkot engineering works",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Illustrative buy-offer desk",
    "gallery": "Illustrative scenario",
    "challenge": "Every buy offer answered with the same message, real RFQs lost among intermediaries.",
    "services": "Screening and specific reply templates.",
    "strategy": "Leads checked, specs quoted back, agents labelled in the log.",
    "result": "Illustrative outcome: engineering time spent on drawings that existed.",
    "metrics": [
      {
        "value": "Checked",
        "label": "Leads"
      },
      {
        "value": "Specific",
        "label": "Replies"
      },
      {
        "value": "Logged",
        "label": "Outcomes"
      }
    ]
  },
  {
    "name": "Rajkot Engineering Works",
    "sub": "Illustrative example — Tirupur knitwear exporter",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Illustrative sample discipline",
    "gallery": "Illustrative scenario",
    "challenge": "Garment samples couriered free to unverified addresses each season.",
    "services": "Sample policy and buyer checks.",
    "strategy": "Verified buyers, priced samples, dated follow-up.",
    "result": "Illustrative outcome: fewer parcels, more quotations per parcel.",
    "metrics": [
      {
        "value": "Verified",
        "label": "Buyers"
      },
      {
        "value": "Tracked",
        "label": "Samples"
      },
      {
        "value": "Honest",
        "label": "Renewal call"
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
    <div className="g4w-card-head">
      <span className="g4w-tile g4w-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="g4w-list-card">
      <div className="g4w-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Go4worldbusinessB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero g4w-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Go4WorldBusiness B2B Agency</Pill>
              <h1>Go4WorldBusiness Agency for Exporters Who Read the Fine Print</h1>
              <p className="lead">Go4WorldBusiness is an India-rooted trade platform of supplier profiles, product posts, sell offers and buy offers connecting exporters with importers worldwide. Nothing is paid for or shipped through it. That openness is its value and its hazard: genuine buyers sit beside intermediaries, vague postings and the occasional fraud. We run the profile and offers properly, check leads before your team invests in them, and keep a log that makes renewal an evidence decision.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row g4w-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Go4WorldBusiness audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="g4w-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-demand.webp"
                  alt="An Indian export unit preparing goods for an overseas order"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="g4w-hero-stats">
                {heroStats.map((s) => (
                  <div className="g4w-hero-stat" key={s.label}>
                    <span className="g4w-hero-stat-icon">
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
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>How Go4WorldBusiness wastes an exporter’s week</h2>
            <p className="lead">Most wasted weeks on this platform are predictable — stale offers, bulk replies, unchecked buyers. Twelve patterns we see across export clusters.</p>
          </div>
          <div className="g4w-prob-grid">
            {problems.map((pr) => (
              <article className="g4w-prob-card" key={pr.title}>
                <span className="g4w-tile g4w-tile-orange g4w-tile-lg">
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
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Profile, offers and a checking desk</h2>
            <p className="lead">Eight services arranged defensively as well as commercially, because on an open lead platform screening is a sales activity.</p>
          </div>
          <div className="g4w-services-grid">
            {services.map((sv) => (
              <article className="g4w-service-card" key={sv.num}>
                <p className="g4w-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="g4w-closing">Comparing nets? See <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Posting, screening, following up</h2>
            <p className="lead">The rhythm that keeps offers fresh, leads checked and samples followed until somebody decides.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="g4w-closing">Run with the same discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to trade leads.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Sell offers an importer can act on</h2>
            <p className="lead">Quantities, packing, port and specifications in the post itself, so an importer need not start an email chain to judge fit.</p>
          </div>
          <div className="g4w-ops-grid">
            {catalogCards.map((c) => (
              <article className="g4w-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="g4w-closing">Refreshing stale offers with terms and packing costs nothing and changes who replies.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Categories and terms buyers search</h2>
            <p className="lead">Precise categories and importer vocabulary, aimed at buyers with quantities rather than browsers with curiosity.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="g4w-closing">Platform search is its own craft; our Google method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Go4WorldBusiness seller fees and premium, decoded</h2>
            <p className="lead">Free registration and premium packages change over time; what matters is verified lead access and terms, which we get in writing.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="g4w-closing">How we interrogate paid packages generally is on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Looking different from the rest of the cluster</h2>
            <p className="lead">When every unit in town lists similar goods, real photography and paperwork are how a buyer tells you apart.</p>
          </div>
          <div className="g4w-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="g4w-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="g4w-bullets-card">
            <div className="g4w-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="g4w-closing">Cluster-beating photography comes from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section g4w-page g4w-navy">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From buy offer to shipped order</h2>
            <p className="lead">An introduction becomes an order through specificity, proof, caution and persistence — in roughly that order.</p>
          </div>
          <div className="g4w-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="g4w-journey-item">
                <h4 className="g4w-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right g4w-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="g4w-conv-grid">
            {conversionCards.map((c) => (
              <article className="g4w-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list g4w-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="g4w-closing g4w-closing-navy">Answering every buy offer is not diligence. Checking them is.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Documents, stale offers and fake buyers</h2>
            <p className="lead">Expired documents, old prices and unbriefed staff cost more than poor rankings. This layer watches them.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Festival seasons, fairs and freight</h2>
            <p className="lead">Retail and festival seasons, fairs and freight swings set the tempo. Offers planned around them beat constant noise.</p>
          </div>
          <div className="g4w-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="g4w-timeline-item">
                <h4 className="g4w-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right g4w-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="g4w-ops-grid">
            {campaignCards.map((c) => (
              <article className="g4w-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="g4w-closing">Seasonal ranges are ready while rivals are still reposting last year’s offers.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How to sell on Go4WorldBusiness, cautiously</h2>
            <p className="lead">Six steps, with premium membership near the end and walking away kept as a respectable option.</p>
          </div>
          <div className="g4w-steps-grid">
            {steps.map((st) => (
              <article className="g4w-step-card" key={st.num}>
                <p className="g4w-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="g4w-closing">If the free tier shows no buyers in your category, premium rarely invents them.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Pick the pain you recognise</h2>
            <p className="lead">Junk leads, cluster sameness and renewal pressure need different responses. Find yours.</p>
          </div>
          <div className="g4w-compare-head">
            <h4>Where it hurts</h4>
            <h4>The practical response</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`g4w-compare-row${i % 2 === 1 ? " g4w-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why exporters keep us between them and the pitch</h2>
            <p className="lead">Eight reasons, mostly about scepticism and records. Test them against any sales pitch you have heard.</p>
          </div>
          <div className="g4w-why-grid">
            {whyUs.map((w) => (
              <article className="g4w-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Go4WorldBusiness scenarios</h2>
            <p className="lead">Illustrative scenarios from common cluster situations, clearly labelled — not client results, not promised orders.</p>
          </div>
          <div className="g4w-case-grid">
            {cases.map((c) => (
              <article className="g4w-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="g4w-case-sub">{c.sub}</p>
                <Image className="g4w-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="g4w-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="g4w-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="g4w-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="g4w-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="g4w-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="g4w-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="g4w-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row g4w-case-btns">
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
      <section className="section g4w-page">
        <div className="container">
          <div className="g4w-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Go4WorldBusiness questions, no gloss</h2>
            <p className="lead">Eligibility, IEC readiness, fees and lead quality. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section g4w-page final-cta-blue g4w-cta">
        <div className="container">
          <h2>Have your buy leads checked before you renew</h2>
          <p className="lead">Book an audit before you renew anything. We will check your offers and recent leads and tell you what the log really says.</p>
          <div className="btn-row g4w-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Go4WorldBusiness audit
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

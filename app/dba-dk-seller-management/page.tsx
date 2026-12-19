import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "DBA Seller Management Denmark | Den Blå Avis Agency",
  description: "DBA seller management in Denmark: Danish classified ads, business eligibility, local pricing, boosts, MobilePay, safe collection and fees.",
  alternates: { canonical: "https://dazzlecommerce.com/dba-dk-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/dba-dk-seller-management/",
    siteName: "Dazzle Commerce",
    title: "DBA Seller Management Denmark | Den Blå Avis Agency",
    description: "DBA seller management in Denmark: Danish classified ads, business eligibility, local pricing, boosts, MobilePay, safe collection and fees.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DBA Seller Management Denmark | Den Blå Avis Agency",
    description: "DBA seller management in Denmark: Danish classified ads, business eligibility, local pricing, boosts, MobilePay, safe collection and fees.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on DBA in Denmark?",
    "a": "Create the account the platform expects, write the ad in Danish, state where the item is, and decide honestly whether it ships or is collected. DBA — Den Blå Avis, now part of the Schibsted classifieds family — is built around Danish towns, postcodes and used things, so location and condition do more work than any brand story."
  },
  {
    "q": "Who is eligible — private seller or business?",
    "a": "Private sellers and businesses use DBA under different expectations, and a Danish business should present itself as one, with CVR details where required and consumer rules respected. Pretending a warehouse is a private clear-out is how ads and accounts get into trouble."
  },
  {
    "q": "What are DBA fees and costs?",
    "a": "Many private ads have historically been free or cheap, while businesses, certain categories such as cars and housing, extra ads and visibility products like boosts carry charges. The schedule changes, so we check current DBA terms and count boosts, transport and your time in the real cost per sale."
  },
  {
    "q": "DBA, GulogGratis or Facebook Marketplace?",
    "a": "DBA is the Danish habit for design furniture, bikes, cars and local used goods; Facebook is fast and chaotic; GulogGratis is the smaller alternative. Bulky Danish stock usually starts on DBA, with the others tested for overflow."
  },
  {
    "q": "How does payment and delivery work?",
    "a": "Expect a mix: platform-supported payment and shipping options where offered, MobilePay between Danes, and plain collection from a driveway in Odense. We set terms per category and never let a buyer invent a courier link for you."
  },
  {
    "q": "What about VAT and tax?",
    "a": "A business selling used goods in Denmark has moms (VAT) questions, including margin schemes for secondhand goods where they apply, plus income reporting. Your Danish accountant decides; we make sure ad prices and records match that advice."
  },
  {
    "q": "How do you handle scams and no-shows?",
    "a": "Keep communication and payment on recognised rails, refuse strange shipping links and overpayments, confirm collection times, and price fairly enough that serious buyers replace time-wasters. Safety is an operating routine here, not a warning page."
  },
  {
    "q": "Do ads really need to be in Danish?",
    "a": "Yes. Buyers search spisebord, ladcykel and barnevogn, filter by postcode and read condition notes in Danish. English ads signal distance, and distance kills local classifieds."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-chair",
    "value": "Den Blå Avis",
    "label": "Danish classifieds habit"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Postnummer",
    "label": "Location decides demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "MobilePay",
    "label": "How Danes settle"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Afhentning",
    "label": "Collection for bulky stock"
  }
];

const heroChecks = [
  "Business presented as a business — CVR, consumer rules and moms advice in place before the first ad, not a private account in disguise",
  "Danish ads with dimensions, defects and town in the first lines, because a Wegner-style chair is bought by postcode as much as by design",
  "Boosts spent only where price and photograph already deserve attention, with scam and no-show routines behind every sale"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Warehouse posing as private",
    "body": "Business volume on private terms until DBA or a buyer objects."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "English ads in Denmark",
    "body": "Spisebord buyers never see a 'dining table' written for nobody local."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "No dimensions on furniture",
    "body": "Forty messages asking what the tape measure could have said once."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Designer names used loosely",
    "body": "'Wegner-style' drifting into claims the chair cannot support."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Postcode treated as detail",
    "body": "Bulky stock priced for Copenhagen while sitting in Aalborg."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Boosting a bad ad",
    "body": "Paying for visibility before price, photo or condition note is fixed."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Courier-link scams",
    "body": "Fake shipping and payment links accepted in a hurry."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No-shows unplanned",
    "body": "Evenings lost to buyers who never confirmed collection."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Cars and bikes undocumented",
    "body": "Mileage, service, frame number or defects left for the viewing to reveal."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Children's items vague on safety",
    "body": "Age, wear and missing parts unstated on prams and seats."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Price set by sentiment",
    "body": "Danish used prices are knowable; pride is not a comparable."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Stock also on Facebook",
    "body": "One sofa promised to two towns on the same afternoon."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "DBA Account and Business Setup",
    "body": "Private versus business terms, CVR presentation and category rules sorted first.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Danish Ad Writing",
    "body": "Condition, dimensions, defects, town and terms in the words buyers search."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Local Search and Categories",
    "body": "Spisebord, ladcykel, barnevogn — titles and filters matched to Danish habits.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts and Pricing",
    "body": "Visibility products tested against price cuts, category by category.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Student Moves and Summer Houses",
    "body": "Spring bikes, August flats, sommerhus furnishing and January clear-outs planned."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Daylight Item Photography",
    "body": "The actual chair, its scratches and its scale in a real room.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Messages, Viewings and Safety",
    "body": "Fast Danish replies, confirmed collections and scam routines.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Proceeds Reporting",
    "body": "Kroner kept after fees, boosts and transport, plus what belongs elsewhere.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Danish price homework",
    "items": [
      "Comparable DBA ads by town, condition and maker",
      "Words and spellings buyers type in Danish",
      "Category and business-rule checks"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The ad itself",
    "items": [
      "Dimensions, materials and defects in the first lines",
      "Town, postcode and collection or shipping terms",
      "Age, service history or frame details where relevant",
      "Honest designer attribution, never inflated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock by place",
    "items": [
      "Bulky lines priced for their own region",
      "Shippable smalls separated from collection-only",
      "One record per unit across DBA and Facebook",
      "Seasonal stock held for its month"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After the ad runs",
    "items": [
      "Views without messages read as price or photo",
      "Repeated questions added to the template",
      "Stale ads repriced or withdrawn, not boosted blindly",
      "Sold units removed everywhere at once"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Messages answered in Danish while interest is warm",
    "Viewings and collections confirmed, not assumed",
    "Ads checked for expiry and accuracy"
  ],
  [
    "MobilePay or platform payment verified before handover",
    "Scam patterns briefed to whoever replies",
    "No-shows and disputes logged by category"
  ],
  [
    "Boost spend reviewed against sales, not views",
    "Stock reconciled across channels",
    "Weekly kroner-kept report"
  ]
];

const organicLists: string[][] = [
  [
    "Danish nouns buyers search, with maker and model",
    "Correct category and filters for size and place",
    "Postcode accurate enough to trust"
  ],
  [
    "First photo showing the whole item in daylight",
    "Condition words Danes use, defects included",
    "Seller profile that looks like a real business"
  ],
  [
    "Price against local comparables, transport considered",
    "Bikes in spring, student furniture before August",
    "Facebook and GulogGratis watched for price drift"
  ]
];

const paidLists: string[][] = [
  [
    "Boosts on ads already priced to sell",
    "Category products for cars and housing where they pay",
    "Renewals timed to weekend browsing"
  ],
  [
    "Price cut tested before visibility spend",
    "Fresh first photograph before any boost",
    "Bulky stock promoted locally, smalls nationally"
  ],
  [
    "Fees and boosts in the margin per unit",
    "Spend stopped when messages blame the ad",
    "Counted in kroner kept, not ad views"
  ]
];

const healthLists: string[][] = [
  [
    "Flagged or removed ads and the reason",
    "Scam attempts and strange payment links",
    "No-shows by category and town"
  ],
  [
    "Disputes over condition or attribution",
    "Stock age on bulky lines",
    "Local comparable prices moving"
  ],
  [
    "Business terms, moms records and rule changes",
    "Holiday and student-move demand",
    "Exceptions list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "Material and fabric swatches with a white ball on a red surface",
    "title": "Design chairs and tables"
  },
  {
    "img": "/images/aus-ind-auto.webp",
    "alt": "A mechanic repairing an engine in a workshop",
    "title": "Cargo bikes and cycles"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a clay cup on a pottery wheel",
    "title": "Prams and children's kit"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Bright patterned clothes on rails in a two-level shop",
    "title": "Cars with documents"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "People training with resistance bands in a dark studio",
    "title": "Appliances tested"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "An amber dropper bottle beside gel and two brown eggs on white",
    "title": "Garden and tools"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "A woman holding a phone showing a clothing item",
    "title": "Sommerhus furniture"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a small black presentation box",
    "title": "Collection and loading"
  }
];

const creativeLists: string[][] = [
  [
    "Whole item in a real room, daylight first",
    "Scratches, stains and wear close up",
    "Tape measure or scale reference",
    "Labels, frame numbers and plates where safe"
  ],
  [
    "Cushions, drawers and mechanisms shown working",
    "No showroom image for a used unit",
    "Danish annotation only where useful",
    "Accessories included, laid out"
  ]
];

const journeyLabels = [
  "Search in Danish",
  "Filter by postcode",
  "Message the seller",
  "Collect or ship"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Place",
    "items": [
      "Town and postcode up front",
      "Collection times that are real",
      "Transport cost considered in price"
    ]
  },
  {
    "title": "Condition",
    "items": [
      "Defects named before viewing",
      "Dimensions in centimetres",
      "Attribution honest"
    ]
  },
  {
    "title": "Safety",
    "items": [
      "Recognised payment rails only",
      "No courier links from buyers",
      "Confirmed appointments"
    ]
  },
  {
    "title": "Speed",
    "items": [
      "Replies while the buyer still cares",
      "Fair price over forty messages",
      "Sold ads removed promptly"
    ]
  }
];

const campaignTimeline = [
  "Sort by town",
  "Measure",
  "Photograph",
  "Weekend browsing",
  "Season peak",
  "Clear the rest"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Denmark's used-goods year",
    "items": [
      "Spring bikes and gardens, sommerhus furnishing, August student moves, autumn design hunting, January clear-outs",
      "Copenhagen flat turnover noted for furniture",
      "Holiday collection times stated plainly"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price and boosts",
    "items": [
      "Local comparables before any visibility spend",
      "Weekend timing for renewals",
      "Bundles for student flats and summer houses"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Attention",
    "items": [
      "Danish seasonal words in titles",
      "Best room photograph first",
      "Fresh stock into existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Kroner after fees, boosts and transport",
      "No-show and scam patterns reviewed",
      "Unsold bulky lines repriced by region"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility and stock audit",
    "body": "Business terms, CVR, moms advice, categories and where stock physically sits."
  },
  {
    "num": "02",
    "title": "Local price research",
    "body": "DBA comparables by town and condition, plus Facebook drift."
  },
  {
    "num": "03",
    "title": "Channel split",
    "body": "Bulky to DBA, shippable smalls tested wider, cars and housing on their own terms."
  },
  {
    "num": "04",
    "title": "Ads built in Danish",
    "body": "Dimensions, defects, photographs and collection terms."
  },
  {
    "num": "05",
    "title": "Work the messages",
    "body": "Fast replies, safe payment, confirmed viewings."
  },
  {
    "num": "06",
    "title": "Prune by region",
    "body": "Drop lines a town will not absorb; expand where collections are easy."
  }
];

const fitRows = [
  {
    "goal": "Sell as a business lawfully",
    "fit": "CVR presentation, consumer rules and moms records."
  },
  {
    "goal": "Move bulky furniture",
    "fit": "Local pricing, dimensions and collection routines."
  },
  {
    "goal": "Be found in Danish",
    "fit": "Nouns, makers and filters buyers use."
  },
  {
    "goal": "Stop wasting boosts",
    "fit": "Price and photo fixed before visibility."
  },
  {
    "goal": "Catch student season",
    "fit": "Flats furnished before August, not during."
  },
  {
    "goal": "Cut scams and no-shows",
    "fit": "Payment rails and confirmed appointments."
  },
  {
    "goal": "Clear a warehouse corner",
    "fit": "Regional pricing and honest condition."
  },
  {
    "goal": "Add Facebook safely",
    "fit": "One unit record across channels."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Danish, not translated",
    "body": "Ads written for spisebord searches and local trust."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Postcode realism",
    "body": "Bulky stock priced where it stands."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Attribution honesty",
    "body": "Design claims the piece can defend."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Scam routines",
    "body": "Courier links refused as policy."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Boost discipline",
    "body": "Visibility after price, never instead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Business transparency",
    "body": "CVR and consumer rules respected."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Kroner-kept reporting",
    "body": "Fees, boosts and transport included."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Seasonal timing",
    "body": "Bikes, sommerhus and student moves prepared."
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
    "name": "Illustrative: Aarhus design furniture",
    "sub": "DBA — used Danish design",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling woman seated in a living room beside a camera on a tripod",
    "gallery": "Dimensions and attribution rebuild",
    "challenge": "Good chairs with vague maker claims and no measurements.",
    "services": "Danish ads and photography.",
    "strategy": "Honest attribution, centimetres and scratch close-ups.",
    "result": "Illustrative aim: serious buyers instead of forty questions.",
    "metrics": [
      {
        "value": "Clear",
        "label": "Maker and size"
      },
      {
        "value": "Local",
        "label": "Priced by town"
      },
      {
        "value": "Safer",
        "label": "Viewings"
      }
    ]
  },
  {
    "name": "Illustrative: Copenhagen cargo bikes",
    "sub": "DBA — bikes and family",
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers, a mouse and power bank strapped in a black case",
    "gallery": "Frame details and spring timing",
    "challenge": "Ladcykler listed in November with no service notes.",
    "services": "Season planning and documentation.",
    "strategy": "Frame, battery and service detail, spring release.",
    "result": "Illustrative aim: family buyers who can judge the bike.",
    "metrics": [
      {
        "value": "Timed",
        "label": "Spring demand"
      },
      {
        "value": "Documented",
        "label": "Frame and service"
      },
      {
        "value": "Confirmed",
        "label": "Collections"
      }
    ]
  },
  {
    "name": "Illustrative: Odense warehouse clear-out",
    "sub": "DBA — bulky mixed stock",
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands laid on weathered wooden planks",
    "gallery": "Regional pricing and boosts test",
    "challenge": "Everything boosted, nothing measured, no-shows weekly.",
    "services": "Pricing, safety and operations.",
    "strategy": "Boosts only on priced-to-sell ads, appointments confirmed.",
    "result": "Illustrative aim: kroner kept instead of ad views.",
    "metrics": [
      {
        "value": "Spent",
        "label": "Boosts with reason"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Cleared",
        "label": "By region"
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
    <div className="dba-card-head">
      <span className="dba-tile dba-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dba-list-card">
      <div className="dba-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DbaDkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dba-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Den Blå Avis, worked locally</Pill>
              <h1>DBA Seller Management for Danish Classifieds and Used Goods</h1>
              <p className="lead">DBA is where Denmark buys the used spisebord, the ladcykel and the sommerhus sofa — searching in Danish, filtering by postcode and often collecting in person. That makes it superb for bulky, local, one-off stock and poor at pretending to be a checkout marketplace. We run DBA for Danish businesses that present themselves honestly, price by town and want messages that turn into safe collections.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dba-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my DBA ads
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dba-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-insight-seo.webp"
                  alt="A pale sofa in a high-ceilinged living room at sunset"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dba-hero-stats">
                {heroStats.map((s) => (
                  <div className="dba-hero-stat" key={s.label}>
                    <span className="dba-hero-stat-icon">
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
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why Danish ads sit unsold</h2>
            <p className="lead">No dimensions, English titles, a Copenhagen price on Aalborg stock, or boosts poured over a bad photograph. The twelve usual culprits:</p>
          </div>
          <div className="dba-prob-grid">
            {problems.map((pr) => (
              <article className="dba-prob-card" key={pr.title}>
                <span className="dba-tile dba-tile-orange dba-tile-lg">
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
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Ads, messages and safe collections</h2>
            <p className="lead">Eight jobs from CVR presentation to kroner-kept reporting, built for classifieds rather than carts.</p>
          </div>
          <div className="dba-services-grid">
            {services.map((sv) => (
              <article className="dba-service-card" key={sv.num}>
                <p className="dba-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dba-closing">Weighing DBA against checkout marketplaces and your own store? See <Link href="/platforms/">all platforms we support</Link> for where each kind of stock belongs.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Messages, viewings and MobilePay</h2>
            <p className="lead">Classifieds operations are human: replies in Danish, confirmed appointments and payment verified before the chair leaves.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dba-closing">The backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> method, with a scam routine bolted to the front.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ads with centimetres, defects and a town</h2>
            <p className="lead">How to sell on DBA is mostly writing the ad a Danish buyer can act on without sending six questions first.</p>
          </div>
          <div className="dba-ops-grid">
            {catalogCards.map((c) => (
              <article className="dba-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dba-closing">Every missing dimension becomes a message. Every message you answer slowly becomes someone else's sale.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Found by Danish noun and postcode</h2>
            <p className="lead">Buyers type ladcykel, set a radius and sort by price. We build titles, categories and locations for exactly that.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dba-closing">Google behaves differently; that craft is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boosts, renewals and knowing when to cut price</h2>
            <p className="lead">DBA fees for businesses and visibility products are modest until they are wasted. A fair price and a daylight photograph usually outperform a boosted vague ad.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dba-closing">Broader media buying lives on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>The actual chair, scratches included</h2>
            <p className="lead">Used goods are bought on evidence. Eight photograph types Danish buyers zoom into before driving over.</p>
          </div>
          <div className="dba-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dba-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dba-bullets-card">
            <div className="dba-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dba-closing">Studio process on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page, adapted to driveways and daylight.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dba-page dba-navy">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>From ad view to driveway handover</h2>
            <p className="lead">There is no universal checkout to optimise. Place, condition, safety and reply speed are the conversion rate.</p>
          </div>
          <div className="dba-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dba-journey-item">
                <h4 className="dba-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dba-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dba-conv-grid">
            {conversionCards.map((c) => (
              <article className="dba-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dba-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dba-closing dba-closing-navy">A fairly priced sofa collected tomorrow beats a proud price and a month of messages.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Scams, no-shows and flagged ads</h2>
            <p className="lead">The monitoring that protects proceeds in a market where strangers come to collect.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Bikes, sommerhus and student August</h2>
            <p className="lead">Denmark's used-goods year has obvious swells. Stock measured and photographed before them catches the buyers; stock listed during them queues behind everyone else's.</p>
          </div>
          <div className="dba-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dba-timeline-item">
                <h4 className="dba-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dba-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dba-ops-grid">
            {campaignCards.map((c) => (
              <article className="dba-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dba-closing">Local peaks are won weeks earlier, with a tape measure.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Six stages, eligibility first</h2>
            <p className="lead">Business terms and stock location before photography, because a warehouse in the wrong town changes every price.</p>
          </div>
          <div className="dba-steps-grid">
            {steps.map((st) => (
              <article className="dba-step-card" key={st.num}>
                <p className="dba-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dba-closing">Boosting a vague ad just shows more Danes the missing dimensions.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What needs moving, and where is it?</h2>
            <p className="lead">Furniture in Aarhus and bikes in Copenhagen are different jobs. Pick the row that matches.</p>
          </div>
          <div className="dba-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dba-compare-row${i % 2 === 1 ? " dba-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why businesses hand us the messages</h2>
            <p className="lead">Danish ads, postcode realism and a refusal to click courier links.</p>
          </div>
          <div className="dba-why-grid">
            {whyUs.map((w) => (
              <article className="dba-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative DBA engagements</h2>
            <p className="lead">Design furniture, cargo bikes and a warehouse clear-out — labelled patterns, no invented proceeds.</p>
          </div>
          <div className="dba-case-grid">
            {cases.map((c) => (
              <article className="dba-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dba-case-sub">{c.sub}</p>
                <Image className="dba-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dba-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dba-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dba-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dba-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dba-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dba-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dba-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dba-case-btns">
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
      <section className="section dba-page">
        <div className="container">
          <div className="dba-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>DBA fees, business eligibility and safety</h2>
            <p className="lead">How to sell on DBA, what businesses pay and how collections stay safe. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dba-page final-cta-blue dba-cta">
        <div className="container">
          <h2>What is your Danish stock worth, town by town?</h2>
          <p className="lead">Tell us what you hold and where it sits. We will check business terms, moms questions for your accountant, local comparables, ad quality and scam exposure, then say what belongs on DBA and what should ship elsewhere.</p>
          <div className="btn-row dba-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Audit my DBA ads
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

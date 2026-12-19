import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Blocket Seller Management | Swedish Classifieds Agency",
  description: "Blocket seller management for Sweden: local pricing, Swedish ads, scam screening and collection logistics. See what your stock would fetch.",
  alternates: { canonical: "https://dazzlecommerce.com/blocket-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blocket-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Blocket Seller Management | Swedish Classifieds Agency",
    description: "Blocket seller management for Sweden: local pricing, Swedish ads, scam screening and collection logistics. See what your stock would fetch.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blocket Seller Management | Swedish Classifieds Agency",
    description: "Blocket seller management for Sweden: local pricing, Swedish ads, scam screening and collection logistics. See what your stock would fetch.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Blocket without wasting weekends?",
    "a": "Photograph the actual item in daylight, write a Swedish ad with dimensions, defects, neighbourhood and collection terms, price it against nearby ads, then answer messages fast and agree payment before anyone travels. Most Blocket pain is missing detail, not missing buyers."
  },
  {
    "q": "What are Blocket seller fees?",
    "a": "Blocket seller fees depend on category and whether you are private or a business — some ads are free or cheap, vehicles and business packages cost more, and bumps or extra visibility are paid extras. Check the current price list; we model ad cost, bumps and your time per sold item."
  },
  {
    "q": "Who can sell on Blocket — what is the eligibility?",
    "a": "Private people in Sweden and registered companies, with business accounts, identity verification and category rules for traders, dealers and landlords. Selling commercially through a private profile breaks the rules and Swedish consumer law still applies to you."
  },
  {
    "q": "Is there checkout or escrow on Blocket?",
    "a": "Do not assume either. Blocket has its own payment and shipping options in some categories, but much trade is still Swish and collection in person. Never follow a payment link a stranger sends you, and confirm money in your own bank app."
  },
  {
    "q": "How do we stop scam messages?",
    "a": "Expect fake courier links, overpayment tricks and BankID phishing on popular electronics. Keep chat in Blocket, refuse external links, meet safely for value items, and never approve a BankID request someone else initiated."
  },
  {
    "q": "Cars, sofas or phones — what actually moves?",
    "a": "Local, bulky and urgent: furniture in Stockholm and Gothenburg, cars with honest besiktning status, prams, bikes, tools and appliances. Small collectibles often earn more at auction on Tradera; new retail stock belongs in a real shop."
  },
  {
    "q": "What about VAT, DAC7 and Skatteverket?",
    "a": "Traders owe Swedish moms and must offer consumer rights; DAC7 reporting can send qualifying seller data to Skatteverket. A hobby that turns weekly is a business — take advice before volume, not after a letter."
  },
  {
    "q": "Can you run ads in several towns?",
    "a": "Yes, where stock genuinely sits there. Duplicate ads for one sofa across Sweden get removed and waste trust; we place each item where collection is real and ship only what parcels well."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local first",
    "label": "Near beats perfect"
  },
  {
    "icon": "fa-solid fa-couch",
    "value": "Bulky & used",
    "label": "Furniture, cars, tools"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Messages",
    "label": "Speed wins the sale"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safe handover",
    "label": "No payment links"
  }
];

const heroChecks = [
  "Classifieds, not guaranteed checkout: many categories end in messages, collection and payment arranged between parties, so scam prevention and handover rules are part of the service",
  "Business eligibility and ad packages verified category by category; a trader posing as a private seller risks removal and legal trouble",
  "Swedish ads with exact location, dimensions, condition, defects and collection terms — the details that stop fifty pointless messages"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A web shop pasted into classifieds",
    "body": "National catalogue copy with no location, collection or local reason to buy."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No checkout, no plan",
    "body": "Sales assumed complete at 'interested', with payment and handover improvised."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Trader dressed as private seller",
    "body": "Business stock in private ads until the account or the law objects."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dimensions missing",
    "body": "Sofas and wardrobes that buyers cannot check against a doorway or car."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Defects photographed around",
    "body": "Stains, scratches and faults discovered at the door, sale dead."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price with no local logic",
    "body": "Asking Stockholm money in a small town, or inviting only lowball messages."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Replies two days late",
    "body": "The buyer bought the identical sofa three streets away yesterday."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment-link scams",
    "body": "Fake couriers, overpayment and external links aimed at hurried sellers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Collection chaos",
    "body": "No appointment, no help with stairs, no plan for a no-show."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Cars sold on adjectives",
    "body": "Mileage, service history, faults and ownership paperwork left vague."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Prohibited goods and duplicates",
    "body": "Restricted items or the same ad spammed across regions."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Ads left live after sale",
    "body": "Weeks of messages about an item that left on Saturday."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Blocket Business Account Setup",
    "body": "Company profile, verification, category packages and dealer rules sorted for Swedish traders who sell every week.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Swedish Ad Writing",
    "body": "Dimensions, defects, floor and lift details, mileage and besiktning — the facts that stop forty identical questions."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Local Search Placement",
    "body": "Category, kommun and filter accuracy so a buyer in Malmö never wades through Umeå furniture.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Bumps and Extra Visibility",
    "body": "Renewals timed to Thursday-to-Sunday browsing, bought only when the item value carries them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Moving-Season Timing",
    "body": "Student moves, spring gardens, summer bikes and boats, winter tyres — stock listed before the rush."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "In-Person Photography",
    "body": "The sofa in the room, the scratch on the door, the odometer — evidence a collector can verify on arrival.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Message Handling",
    "body": "Fast Swedish replies, viewing slots, no-show discipline and scam screening on every thread.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Channel Triage",
    "body": "Bulky local stock here, collectibles to Tradera, repeatable new goods to your store or a checkout marketplace.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Local Price Check",
    "items": [
      "Nearby live ads compared by kommun, condition and age",
      "How long similar items sit before they vanish",
      "Ad fee and bump cost weighed against item value"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The Ad Itself",
    "items": [
      "Swedish headline with item, brand, size and place",
      "Defects, smells, pet homes and repairs disclosed",
      "Width, depth and whether it fits a lift",
      "Collection window, Swish terms and no-haggle lines"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock by Geography",
    "items": [
      "Each item listed where it physically stands",
      "Shippable smalls separated from collection-only bulky",
      "Cars and boats given document-complete ads",
      "Sold ads deleted the same day"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Message Feedback",
    "items": [
      "Views to messages to viewings counted per ad",
      "Price drops after evidence, not panic",
      "Repeated questions edited into the text",
      "No-shows and scammers blocked and logged"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Inbox answered in Swedish within the hour at peak",
    "Viewing slots booked with address shared late",
    "Swish or platform payment verified in your own app"
  ],
  [
    "Collection, loading help and lift access agreed first",
    "Cars: ownership, besiktning and paperwork ready",
    "Sold ads closed so messages stop"
  ],
  [
    "Bumps bought Thursday, not Monday morning",
    "Ad spend tracked per town and category",
    "Weekly note on no-shows, scams and stale stock"
  ]
];

const organicLists: string[][] = [
  [
    "Words Swedes type: soffa, barnvagn, vinterdäck, bortskänkes never falsely",
    "Brand and model before adjectives",
    "Right kommun and category, every time"
  ],
  [
    "First photo bright, whole item, no clutter",
    "Price inside the local band buyers filter by",
    "Fresh ads before weekend browsing"
  ],
  [
    "Rival ads in your town checked weekly",
    "Season words for student, garden and ski demand",
    "No duplicate ads or bait pricing"
  ]
];

const paidLists: string[][] = [
  [
    "Bumps for items with margin, not sentiment",
    "Extra visibility in Stockholm where feeds move fast",
    "Vehicle packages judged per enquiry quality"
  ],
  [
    "Student-move and spring-garden weeks booked early",
    "Payday weekends for appliances and furniture",
    "Stale ads re-photographed before re-bumped"
  ],
  [
    "Fee, fuel and your hours in the item maths",
    "Budget split with Facebook Marketplace where it wins",
    "Success is a collected item, not a view count"
  ]
];

const healthLists: string[][] = [
  [
    "Removed or flagged ads explained and fixed",
    "Courier-link and BankID scams screened daily",
    "No-show rate tracked by category"
  ],
  [
    "Stolen-goods and serial-number caution on electronics",
    "Payment confirmed before keys or goods change hands",
    "Safe meeting routines for cash-value items"
  ],
  [
    "Moms, DAC7 and consumer-law duties for traders",
    "Car ads honest on faults and besiktning",
    "Exception list weekly, not a dashboard dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-home.webp",
    "alt": "A pale sofa, round table and dark shelving beside large windows",
    "title": "Furniture"
  },
  {
    "img": "/images/can-ind-auto.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Cars & parts"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on pale wooden shelves",
    "title": "Electronics"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses, watch and shoe in a flat lay",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/aus-ind-sports.webp",
    "alt": "People training with weights and equipment in a gym",
    "title": "Sports equipment"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a cardboard parcel to a woman beside a van",
    "title": "Local handover"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Boxes being unloaded from a truck on a city street",
    "title": "Bulky collection"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and round speakers in an audio shop",
    "title": "Tested tech"
  }
];

const creativeLists: string[][] = [
  [
    "Whole item in its room, daylight on",
    "Scratches, stains and wear up close",
    "Odometer, labels and model plates",
    "Tape measure across the sofa"
  ],
  [
    "Lift, stairs and doorway where relevant",
    "Engine bay and tyres on cars",
    "Short clip of the machine actually running",
    "No IKEA catalogue shot passed off as yours"
  ]
];

const journeyLabels = [
  "Local search",
  "Ad & photos",
  "Message",
  "Safe handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Local Price",
    "items": [
      "Inside the band your town already pays",
      "Haggle room decided before messages",
      "Free only when removal is the goal"
    ]
  },
  {
    "title": "Complete Ad",
    "items": [
      "Dimensions and defects up front",
      "Neighbourhood, floor and lift stated",
      "Collection times that are real"
    ]
  },
  {
    "title": "Safe Terms",
    "items": [
      "Swish verified, links refused",
      "Trader status declared openly",
      "Receipts for business sales"
    ]
  },
  {
    "title": "Speed",
    "items": [
      "Replies while the buyer still cares",
      "Viewings confirmed the same day",
      "Sold ads deleted immediately"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Eligibility & rules",
  "Ads ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Swedish Moving Year",
    "items": [
      "Spring gardens, August student moves, summer boats and bikes",
      "Winter tyres listed before the first snow",
      "January clear-outs priced to actually leave"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price Cadence",
    "items": [
      "Asking prices from local evidence",
      "Drops planned at day seven and fourteen",
      "Bumps saved for browsing peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Town by Town",
    "items": [
      "Stockholm speed versus small-town patience",
      "University towns timed to term starts",
      "No spam duplicates across regions"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Rush",
    "items": [
      "Net after ad fees, fuel and hours",
      "What sold, what sat, what to donate",
      "Next season stock bought accordingly"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Stock and Town Audit",
    "body": "What you have, where it stands, and whether Blocket is its best buyer."
  },
  {
    "num": "02",
    "title": "Price Evidence",
    "body": "Local bands and ad-fee maths per category before anything is listed."
  },
  {
    "num": "03",
    "title": "Season Plan",
    "body": "Moving, garden, student and winter peaks mapped to your stock."
  },
  {
    "num": "04",
    "title": "Ads Built",
    "body": "Swedish text, real photographs and safe-sale terms as standard."
  },
  {
    "num": "05",
    "title": "Weekend Selling",
    "body": "Bumps, replies and viewings run when Sweden browses."
  },
  {
    "num": "06",
    "title": "Clear or Redirect",
    "body": "Stale items re-priced, donated, or moved to auction or store."
  }
];

const fitRows = [
  {
    "goal": "Clear a warehouse locally",
    "fit": "Bulky stock priced by town with collection routines that work."
  },
  {
    "goal": "Sell cars without time-wasters",
    "fit": "Besiktning, faults and paperwork in the ad from the start."
  },
  {
    "goal": "Trade as a company, lawfully",
    "fit": "Business account, moms, receipts and consumer rights handled."
  },
  {
    "goal": "Stop scam messages",
    "fit": "Screening, Swish verification and BankID discipline on every thread."
  },
  {
    "goal": "Catch student-move demand",
    "fit": "Furniture listed in university towns before term begins."
  },
  {
    "goal": "Spend less on bumps",
    "fit": "Better photos and prices first; paid renewal only with evidence."
  },
  {
    "goal": "Know your real proceeds",
    "fit": "Ad fees, fuel, hours and no-shows in one number."
  },
  {
    "goal": "Choose Blocket or Tradera",
    "fit": "Local and bulky here, collectible and shippable at auction."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Noticeboard Realism",
    "body": "Blocket is local classifieds, not a checkout — we run it that way."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Escrow Pretence",
    "body": "We tell you exactly where protection ends and Swish begins."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Dimensions in Every Ad",
    "body": "The lift question answered before it is asked."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Scam Screening Daily",
    "body": "Courier links and BankID tricks spotted in the inbox."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Weekend Rhythm",
    "body": "Replies and viewings when Swedish buyers actually move."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Town-Level Pricing",
    "body": "Södermalm and Skövde are different markets; we price so."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Hours Counted",
    "body": "Your time is a cost in our reports, not a rounding error."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Redirects",
    "body": "Tradera, Marketplace or your store when Blocket is wrong."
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
    "name": "Furniture reseller",
    "sub": "Blocket — Stockholm furniture",
    "img": "/images/fur-merchandising.webp",
    "alt": "A white curved sofa and sculptural chairs in a pale room",
    "gallery": "Dimensions and defects",
    "challenge": "Good sofas generating messages instead of viewings.",
    "services": "Swedish ad rebuild, photography and pricing by area.",
    "strategy": "Measurements, fabric, flaws, floor and lift details in every ad; replies within the hour.",
    "result": "Fewer time-wasting messages and faster collections.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Collection"
      },
      {
        "value": "Fewer",
        "label": "Dead messages"
      },
      {
        "value": "Clearer",
        "label": "Condition"
      }
    ]
  },
  {
    "name": "Used clothing trader",
    "sub": "Blocket — fashion bundles",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothes stacked inside an open cardboard box",
    "gallery": "Bundles that make sense",
    "challenge": "Single low-value garments whose ad cost and messages exceeded the price.",
    "services": "Eligibility check, bundling and safe-payment routine.",
    "strategy": "Size-and-season bundles, honest grading and no off-platform payment links.",
    "result": "Better value per ad and fewer disputes.",
    "metrics": [
      {
        "value": "Better",
        "label": "Ad value"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "Safer",
        "label": "Payment"
      }
    ]
  },
  {
    "name": "Home-goods clearance",
    "sub": "Blocket — regional home goods",
    "img": "/images/aus-ind-home.webp",
    "alt": "A grey sectional sofa in a room with full-height windows",
    "gallery": "Local before national",
    "challenge": "Bulky clearance stock advertised as if postage were free.",
    "services": "Regional pricing, collection scheduling and ad refresh rhythm.",
    "strategy": "Right town, right price, appointment windows and ads removed when sold.",
    "result": "Space cleared without carrier bills eating the proceeds.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Logistics cost"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Cleaner",
        "label": "Ad hygiene"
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
    <div className="bkt-card-head">
      <span className="bkt-tile bkt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bkt-list-card">
      <div className="bkt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BlocketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bkt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Blocket Seller Management</Pill>
              <h1>Blocket Seller Management for Swedish Local Classifieds</h1>
              <p className="lead">Blocket is Sweden's noticeboard at national scale: sofas in Södermalm, cars outside Gothenburg, prams, tools, phones and garden furniture bought because they are near, available now and priced honestly. There is no universal basket doing the selling for you. The ad, the photographs, the location, the reply speed and a safe handover are the whole funnel. We manage Blocket as local classifieds — useful for used, bulky and local stock, and the wrong tool for pretending it is Amazon.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bkt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blocket audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bkt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A grey sofa and wooden shelving in a bright room with garden windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bkt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bkt-hero-stat" key={s.label}>
                    <span className="bkt-hero-stat-icon">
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
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Blocket seller challenges we solve</h2>
            <p className="lead">Blocket ads die of vagueness: no dimensions, a dark photo, a price from Stockholm applied in Växjö, or a seller who answers on Monday what was asked on Friday. The buyers were there.</p>
          </div>
          <div className="bkt-prob-grid">
            {problems.map((pr) => (
              <article className="bkt-prob-card" key={pr.title}>
                <span className="bkt-tile bkt-tile-orange bkt-tile-lg">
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
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Blocket services</h2>
            <p className="lead">Eight jobs, from business-account setup to the moment a sofa leaves in someone else's trailer.</p>
          </div>
          <div className="bkt-services-grid">
            {services.map((sv) => (
              <article className="bkt-service-card" key={sv.num}>
                <p className="bkt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bkt-closing">Selling through checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Sweden classifieds account management</h2>
            <p className="lead">Inbox, viewings, Swish verification and sold-ad hygiene — the unglamorous daily work that decides whether classifieds pay.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bkt-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a classifieds safety gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>How to sell on Blocket, week to week</h2>
            <p className="lead">How to sell on Blocket is mostly answering questions before they are asked. Blocket seller fees are modest; wasted weekends are the expensive part.</p>
          </div>
          <div className="bkt-ops-grid">
            {catalogCards.map((c) => (
              <article className="bkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkt-closing">If three buyers ask whether it fits a lift, the ad was unfinished. We edit the answer in and stop paying for the same message.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Blocket search &amp; local visibility</h2>
            <p className="lead">Buyers filter by kommun, category and price, then scan photographs. Placement and the first image do the work keywords do elsewhere.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bkt-closing">Local classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Blocket boosts &amp; paid visibility</h2>
            <p className="lead">A bump puts you back on top of a fast feed. Useful in Stockholm on a Thursday; pointless for an overpriced wardrobe in February.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bkt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Blocket seller fees, bumps and visibility</h2>
            <p className="lead">Photographs a buyer can verify at your door — scratches included. Illustrative pool images below; your ads always show the real item.</p>
          </div>
          <div className="bkt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bkt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bkt-bullets-card">
            <div className="bkt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bkt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bkt-page bkt-navy">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from view to safe sale</h2>
            <p className="lead">There is no basket to optimise. Conversion is a nearby buyer trusting the ad enough to travel, pay and carry the thing away.</p>
          </div>
          <div className="bkt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bkt-journey-item">
                <h4 className="bkt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bkt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bkt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bkt-closing bkt-closing-navy">A fairly priced bike collected tonight beats a proud price and a month of prutning. Speed and honesty are the discount that works.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, scams &amp; seller performance</h2>
            <p className="lead">Scam links, no-shows and flagged ads are the real cost centre. We watch them like a shop watches chargebacks.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, towns &amp; local peaks</h2>
            <p className="lead">Student moves in August, gardens in May, boats before midsummer, winter tyres before snow — Sweden's calendar, stocked in advance.</p>
          </div>
          <div className="bkt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bkt-timeline-item">
                <h4 className="bkt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bkt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bkt-ops-grid">
            {campaignCards.map((c) => (
              <article className="bkt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bkt-closing">The sofa photographed in July sells to the student in August. The one listed in September meets the leftovers.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Blocket growth process</h2>
            <p className="lead">Six stages starting with geography, because an item's town matters as much as its price.</p>
          </div>
          <div className="bkt-steps-grid">
            {steps.map((st) => (
              <article className="bkt-step-card" key={st.num}>
                <p className="bkt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bkt-closing">Bumping a vague ad just invites more people to ask the same question. Fix the ad first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Blocket services by business goal</h2>
            <p className="lead">Warehouse clearance, car sales, lawful trading or fewer scams — pick the outcome, we build the ad system.</p>
          </div>
          <div className="bkt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bkt-compare-row${i % 2 === 1 ? " bkt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Blocket</h2>
            <p className="lead">Ask us what we would not list on Blocket. Collectibles and new retail stock usually top that list.</p>
          </div>
          <div className="bkt-why-grid">
            {whyUs.map((w) => (
              <article className="bkt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Blocket results &amp; case studies</h2>
            <p className="lead">Three illustrative patterns from Swedish furniture, vehicles and household stock — directional only, never guaranteed sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="bkt-case-grid">
            {cases.map((c) => (
              <article className="bkt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bkt-case-sub">{c.sub}</p>
                <Image className="bkt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bkt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bkt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bkt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bkt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bkt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bkt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bkt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bkt-case-btns">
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
      <section className="section bkt-page">
        <div className="container">
          <div className="bkt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Blocket FAQs</h2>
            <p className="lead">Fees, eligibility, Swish scams and DAC7, answered plainly. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bkt-page final-cta-blue bkt-cta">
        <div className="container">
          <h2>Sell local stock where Sweden actually looks</h2>
          <p className="lead">Book a Blocket audit. We will price a sample of your stock town by town, check account status, ad fees, moms and scam exposure, and say what belongs here, at auction or in a proper store — whether or not you hire us.</p>
          <div className="btn-row bkt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blocket audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "VarageSale Seller Management | Local Community Buy & Sell",
  description: "VarageSale seller management for Canada and US local communities: neighbourhood buy and sell, local pickup, trust and safety, community rules and honest C2C limits.",
  alternates: { canonical: "https://dazzlecommerce.com/varagesale-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/varagesale-seller-management/",
    siteName: "Dazzle Commerce",
    title: "VarageSale Seller Management | Local Community Buy & Sell",
    description: "VarageSale seller management for Canada and US local communities: neighbourhood buy and sell, local pickup, trust and safety, community rules and honest C2C limits.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VarageSale Seller Management | Local Community Buy & Sell",
    description: "VarageSale seller management for Canada and US local communities: neighbourhood buy and sell, local pickup, trust and safety, community rules and honest C2C limits.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is VarageSale a place for businesses?",
    "a": "Mostly no, and we say so first. It is a consumer-to-consumer neighbourhood buy-and-sell community built on real identities and local pickup. Some local selling may be permitted under community rules, but catalogue retail, dropshipping and national shipping operations do not belong there."
  },
  {
    "q": "How does the community model work?",
    "a": "Members join a local community, post items, message or comment, and usually meet for pickup and payment. Reputation, responsiveness and following that community's rules matter more than any marketing tactic."
  },
  {
    "q": "Can you scale us nationally on it?",
    "a": "No, and anyone promising that is selling something else. Value is hyperlocal: clearing household, kids, furniture and seasonal stock near you, and learning what your neighbourhood actually pays."
  },
  {
    "q": "What sells best?",
    "a": "Kids' clothing and gear, furniture, household goods, seasonal equipment, tools and local bargains a neighbour can collect today. High-value items needing buyer protection usually belong on a checkout marketplace."
  },
  {
    "q": "How do fees generally work?",
    "a": "The model has historically centred on free local posting with optional paid features in places, but terms change. We check current rules and judge cost in your time, travel and no-shows, which is the real fee."
  },
  {
    "q": "How do we stay safe meeting buyers?",
    "a": "Meet in daylight or a public place where practical, confirm payment before goods leave, never follow payment or courier links, beware overpayment, and keep communication on the platform where possible."
  },
  {
    "q": "What gets sellers removed?",
    "a": "Spam, duplicate posts, business advertising where it is not allowed, no-shows, misdescribed items and ignoring community admins. Local trust is the account; losing it is final in a way a marketplace warning is not."
  },
  {
    "q": "Should a retailer use it at all?",
    "a": "Sometimes, narrowly: local clearance, returns and open-box stock where rules allow it, handled transparently. We will tell you when classifieds, a checkout marketplace or your own store is the honest answer."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-people-group",
    "value": "Community",
    "label": "Neighbours, named"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local pickup",
    "label": "Near beats perfect"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Trust",
    "label": "Reputation is currency"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Messages",
    "label": "Speed wins the sale"
  }
];

const heroChecks = [
  "Consumer-to-consumer first: community rules, real identities and local pickup, so we check what your community permits before any business stock is posted",
  "Hyperlocal economics stated plainly — your time, travel and no-shows are the real cost, and national scale is not on offer here",
  "Trust and safety routines for meeting neighbours: payment confirmed, no external links, honest condition and appointments kept"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A web shop pasted into a neighbourhood",
    "body": "Catalogue posts and shipping copy in a community built for pickup."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Business advertising uninvited",
    "body": "Retail promotion until an admin or the neighbours object."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Priced for eBay, posted locally",
    "body": "National auction money asked of someone three streets away."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Condition softened for neighbours",
    "body": "The stain discovered at the door by someone you will see again."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Kids' sizes left vague",
    "body": "Age, size, season and brand missing from the fastest category there is."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Replies a day late",
    "body": "The stroller bought from the next street yesterday evening."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "No-show roulette",
    "body": "No confirmed time, no address discipline, an afternoon held hostage."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Payment-link scams",
    "body": "Fake couriers and overpayment aimed at trusting local sellers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Duplicate posts everywhere",
    "body": "The same item spammed across communities until trust evaporates."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Porch pickup improvised",
    "body": "Goods left out, payment assumed, neither verified."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Seasonal stock posted late",
    "body": "Snow gear in March, patio furniture in October."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sold items left live",
    "body": "Weeks of messages about a crib that left on Saturday."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "VarageSale Community & Rules Management",
    "body": "Community membership, local rules and an honest check of what business or clearance selling is actually permitted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Post Management",
    "body": "Clear local posts with size, condition, defects, pickup area and terms for kids' gear, furniture, household goods, clothing, tools and seasonal equipment."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "VarageSale Search & Discovery",
    "body": "Words, categories and sizes built on how neighbours browse a community feed, not how a catalogue is organised.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Visibility & Timing",
    "body": "Posting times, refreshes and any optional paid features only where offered and where the item value justifies them.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Community Timing",
    "body": "Stock timed to back-to-school, winter gear, spring clean-outs, summer patio and camping, and holiday clearances."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Actual-Item Photography",
    "body": "The real item in daylight, flaws included — the trust currency of selling to people nearby.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing & Message Conversion",
    "body": "Neighbourhood price logic, fast replies and firm pickup arrangements that turn comments into collections.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Proceeds against your time, sell-through by category, and an honest route to classifieds or checkout marketplaces where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Community rules, admins and what selling is permitted",
      "Local sold prices by category, size and season",
      "Which categories move in your neighbourhood, and which never do"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Post Content",
    "items": [
      "Item, brand, size and pickup area up front",
      "Condition honest, defects named and photographed",
      "Age, accessories and what is not included",
      "Pickup, payment and hold terms stated before messages"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Stock Structure",
    "items": [
      "Unique items singly; kids' clothing bundled by size and season",
      "Local, bulky and shippable stock separated",
      "Clearance and open-box lines labelled transparently",
      "Sold items marked and removed promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, comments, messages and pickups tracked per post",
      "Price drops timed to weekends and season",
      "Repeated questions fed back into the post",
      "No-show and dispute patterns reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Community rules and admin expectations kept current",
    "Posting, refresh and sold-item hygiene",
    "Pricing in Canadian or US dollars against local comparables"
  ],
  [
    "Fast, friendly message handling in the community's tone",
    "Pickup appointments confirmed, holds given sparingly",
    "Payment verified before goods leave"
  ],
  [
    "Time and travel tracked as a real cost",
    "Reporting on proceeds per hour and sell-through",
    "Exceptions — no-shows, disputes, admin warnings — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Brand, size, age and season in the title",
    "Category and community chosen correctly",
    "Pickup area named, exact address kept private"
  ],
  [
    "First photograph that earns the tap honestly",
    "Price positioned against the local feed",
    "Posting when neighbours are actually browsing"
  ],
  [
    "Competing posts tracked in the same community",
    "Seasonal words added before demand peaks",
    "No duplicate spam or keyword stuffing"
  ]
];

const paidLists: string[][] = [
  [
    "Optional features only where offered and worth it",
    "Refreshes timed to evenings, weekends and payday",
    "Good photographs before any money is spent"
  ],
  [
    "Campaigns around back-to-school, winter gear and spring clean-outs",
    "Bundles built so one pickup is worth the trip",
    "Stale posts rewritten, not merely bumped"
  ],
  [
    "Your time, travel and no-shows in the margin model",
    "Budget kept for channels that can actually scale",
    "Measured on items collected, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Admin warnings, removed posts and complaints monitored",
    "Scam messages and fake payment attempts logged",
    "Reply speed and no-show rate tracked"
  ],
  [
    "Disputes by cause, with post fixes",
    "Payment confirmed before handover, every time",
    "Recalled, unsafe or prohibited items never posted"
  ],
  [
    "Tax and trader obligations considered if selling becomes regular",
    "Community rule changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Kids & clothing bundles"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and floor-to-ceiling windows",
    "title": "Furniture"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Clothing & accessories"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in an audio store",
    "title": "Household tech"
  },
  {
    "img": "/images/can-ind-sports.webp",
    "alt": "A group training together in a gym",
    "title": "Sports & seasonal"
  },
  {
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets displayed on cushioned stands in a wooden tray",
    "title": "Small valuables"
  },
  {
    "img": "/images/can-journey-delivery.webp",
    "alt": "A courier handing parcels to a customer beside a delivery van",
    "title": "Local handover"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "Shopper browsing an online store on a smartphone at home",
    "title": "Community feed"
  }
];

const creativeLists: string[][] = [
  [
    "The actual item from every side, in daylight",
    "Flaws, stains and wear photographed close",
    "Size labels, tags and model detail",
    "Everything included in one frame"
  ],
  [
    "Scale shown against a door, rug or person",
    "Colour kept honest across fabric and wood",
    "Working condition shown for electronics",
    "No stock photo passed off as the used item"
  ]
];

const journeyLabels = [
  "Community feed",
  "Post & photos",
  "Message",
  "Safe pickup"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against the neighbourhood feed, not the internet",
      "Bundles where single items waste a trip",
      "Drops planned, not begged in messages"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Actual-item photographs with flaws visible",
      "Size, age and accessories up front",
      "Pickup area and availability current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Real identity and a kept reputation",
      "Business or clearance status declared",
      "Payment and pickup rules plain"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Replies while the neighbour still cares",
      "Appointments confirmed, no-shows managed",
      "Sold posts closed and buyers thanked"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Rules check",
  "Posts ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Community Calendar",
    "items": [
      "Back-to-school, winter gear, spring clean-outs, patio and camping, holidays",
      "Stock photographed before the season turns",
      "Pickup availability planned for peak weekends"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Neighbourhood asking prices with evidence",
      "Bundle and price-drop cadence by category",
      "Holds given rarely and briefly"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Local Traffic",
    "items": [
      "Posting times matched to community habits",
      "Seasonal words and photographs refreshed",
      "No spam across neighbouring communities"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Proceeds against time, travel and no-shows",
      "Sell-through by category and size",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Community rules, stock fit and whether local selling is worth your time at all. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local prices and sell-through, plus an honest model with time, travel and no-shows in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal local calendar, with VarageSale, classifieds, checkout marketplace or store decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Posts, photography, bundles and safe-pickup routines fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal timing and community goodwill, inside the rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "No-shows, disputes and proceeds per hour monitored weekly — and stopped where the model does not work."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Community rules first: VarageSale is consumer-to-consumer, and business or clearance selling only where that community permits it."
  },
  {
    "goal": "Clear local or bulky stock",
    "fit": "Neighbourhood pricing, bundles and pickup routines that respect your time."
  },
  {
    "goal": "Sell kids' gear in season",
    "fit": "Size-and-season bundles posted before back-to-school and winter."
  },
  {
    "goal": "Stop time-wasting messages",
    "fit": "Size, condition, area and terms in the post itself."
  },
  {
    "goal": "Avoid no-shows",
    "fit": "Confirmed appointments, brief holds and a next-buyer list."
  },
  {
    "goal": "Meet buyers safely",
    "fit": "Payment verification, public meeting where practical, no external links."
  },
  {
    "goal": "Protect a local reputation",
    "fit": "Honest condition and admin rules treated as the asset they are."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Community for local and used, checkout marketplaces for protection and scale."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Community-First Thinking",
    "body": "We run VarageSale as neighbours selling to neighbours, not as a pretend retail channel."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Limits",
    "body": "No national scale, buyer protection or business rights where none exist; we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Post Discipline",
    "body": "Size, condition and pickup terms treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Admin warnings, disputes and no-shows monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local seasons planned while stock can still be photographed."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Pickups and proceeds per hour drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after time and travel — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Community, classifieds, marketplaces and your own store, each used for what it is good at."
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
    "name": "Kids' gear reseller",
    "sub": "VarageSale — kids & seasonal",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Bundles by size",
    "challenge": "Single garments whose messages cost more than the price.",
    "services": "Size-and-season bundling, honest grading and pickup discipline.",
    "strategy": "Bundles posted before back-to-school, flaws photographed, holds kept brief.",
    "result": "Fewer trips, faster collections and a better local name.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Trips"
      },
      {
        "value": "Faster",
        "label": "Pickup"
      },
      {
        "value": "Better",
        "label": "Reputation"
      }
    ]
  },
  {
    "name": "Local retailer clearance",
    "sub": "VarageSale — open-box clearance",
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "gallery": "Transparent clearance",
    "challenge": "Open-box returns gathering dust, rules unclear.",
    "services": "Community rules check, transparent labelling and local pricing.",
    "strategy": "Only what the community permits, declared as clearance, collected in store hours.",
    "result": "Space cleared without an admin warning.",
    "metrics": [
      {
        "value": "Cleaner",
        "label": "Compliance"
      },
      {
        "value": "Lower",
        "label": "Storage"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      }
    ]
  },
  {
    "name": "Household downsizing",
    "sub": "VarageSale — furniture & home",
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "gallery": "Neighbours first",
    "challenge": "A house to clear on a deadline, carriers quoting silly money.",
    "services": "Seasonal posting plan, bundles and appointment windows.",
    "strategy": "Bulky pieces local first, valuables routed to protected channels.",
    "result": "House cleared with far fewer no-shows.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Lower",
        "label": "Logistics cost"
      },
      {
        "value": "Clearer",
        "label": "Routing"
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
    <div className="vrg-card-head">
      <span className="vrg-tile vrg-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vrg-list-card">
      <div className="vrg-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VarageSaleSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vrg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">VarageSale Seller Management</Pill>
              <h1>VarageSale Seller Management for Local Community Selling</h1>
              <p className="lead">VarageSale is the neighbourhood noticeboard with names attached: parents in Canadian and US communities passing on strollers, snow gear, dressers and patio sets to people a few streets away, usually collected in person. That trust is the product, and it is also the limit. This is consumer-to-consumer selling governed by community rules and admins, not a national retail channel with a friendly logo. We manage it honestly for local, used and clearance stock where the rules allow — and tell you quickly when your money belongs elsewhere.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vrg-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VarageSale audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vrg-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-ind-home.webp"
                  alt="Light sofa and shelving beside large windows"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vrg-hero-stats">
                {heroStats.map((s) => (
                  <div className="vrg-hero-stat" key={s.label}>
                    <span className="vrg-hero-stat-icon">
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
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>VarageSale seller challenges we solve</h2>
            <p className="lead">Most frustration here is time, not traffic. Neighbours who browse a feed, message fast and collect today will forgive a plain post; they will not forgive a wasted trip or a stain found at the door.</p>
          </div>
          <div className="vrg-prob-grid">
            {problems.map((pr) => (
              <article className="vrg-prob-card" key={pr.title}>
                <span className="vrg-tile vrg-tile-orange vrg-tile-lg">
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
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our VarageSale services</h2>
            <p className="lead">Eight services in the order this channel judges you: community rules, honest local posts, then timing, bundles and safe pickups.</p>
          </div>
          <div className="vrg-services-grid">
            {services.map((sv) => (
              <article className="vrg-service-card" key={sv.num}>
                <p className="vrg-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="vrg-closing">Selling through classifieds, checkout marketplaces and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Canada &amp; US community account management</h2>
            <p className="lead">Daily operations for a local community marketplace — fast friendly replies, confirmed appointments, payment verified and no improvising when a stranger sends a link.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vrg-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a community-rules gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Posts, bundles &amp; condition optimization</h2>
            <p className="lead">Size, condition, defects, pickup area and terms are the post. In neighbourhood trade, missing detail is not a conversion leak; it is a dispute with someone you will meet again.</p>
          </div>
          <div className="vrg-ops-grid">
            {catalogCards.map((c) => (
              <article className="vrg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vrg-closing">On many posts we review, the size, stains and pickup terms live only in the seller's head. Putting them in the post saves everyone a trip.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>VarageSale search &amp; community visibility</h2>
            <p className="lead">Discovery is the community feed, categories, sizes and season. Words must match how neighbours look, not how a warehouse labels things.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vrg-closing">Community feed search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>VarageSale timing &amp; paid features</h2>
            <p className="lead">Visibility here is mostly timing, bundles and the first photograph. Posting snow gear before the snow beats any optional feature.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vrg-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, timing and bundles are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Actual-item photography &amp; creative</h2>
            <p className="lead">Photographs must show the actual item, flaws included. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="vrg-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vrg-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vrg-bullets-card">
            <div className="vrg-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vrg-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vrg-page vrg-navy">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comment to safe pickup</h2>
            <p className="lead">There is no checkout doing the work, so conversion is upstream: the right community, an honest price, complete detail and a reply while the neighbour still cares.</p>
          </div>
          <div className="vrg-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vrg-journey-item">
                <h4 className="vrg-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vrg-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vrg-conv-grid">
            {conversionCards.map((c) => (
              <article className="vrg-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vrg-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vrg-closing vrg-closing-navy">A fairly priced stroller collected tonight is worth more than a proud price and forty messages. Honest detail and fast replies quietly out-earn any feature.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. No-shows, admin warnings, scams and disputes affect proceeds far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons &amp; community peaks</h2>
            <p className="lead">The calendar runs on back-to-school, winter gear, spring clean-outs, patio and camping season and the holidays — planned with stock photographed and pickup time ready.</p>
          </div>
          <div className="vrg-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vrg-timeline-item">
                <h4 className="vrg-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vrg-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vrg-ops-grid">
            {campaignCards.map((c) => (
              <article className="vrg-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vrg-closing">Community peaks are won on stock photographed weeks earlier, not on posts written after the first snowfall.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our VarageSale growth process</h2>
            <p className="lead">Six steps, with community rules and channel fit deliberately first. Photographing stock your community will not allow is money spent in the wrong order.</p>
          </div>
          <div className="vrg-steps-grid">
            {steps.map((st) => (
              <article className="vrg-step-card" key={st.num}>
                <p className="vrg-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="vrg-closing">Posting more of what the rules forbid only gets you removed faster. Permission and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>VarageSale services by business goal</h2>
            <p className="lead">Start from the outcome: a house cleared, kids' gear sold in season, or clearance moved without breaking local rules.</p>
          </div>
          <div className="vrg-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vrg-compare-row${i % 2 === 1 ? " vrg-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for VarageSale</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to post in your community, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="vrg-why-grid">
            {whyUs.map((w) => (
              <article className="vrg-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>VarageSale results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for kids' gear, furniture, household goods, clothing and seasonal equipment in Canada and the United States — directional outcomes only, never guaranteed sales, prices or permission to sell. Full write-ups on the case studies page.</p>
          </div>
          <div className="vrg-case-grid">
            {cases.map((c) => (
              <article className="vrg-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vrg-case-sub">{c.sub}</p>
                <Image className="vrg-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vrg-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vrg-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vrg-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vrg-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vrg-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vrg-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vrg-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vrg-case-btns">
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
      <section className="section vrg-page">
        <div className="container">
          <div className="vrg-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>VarageSale FAQs</h2>
            <p className="lead">Eight questions that come up in most VarageSale conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vrg-page final-cta-blue vrg-cta">
        <div className="container">
          <h2>Sell locally where your neighbours already look</h2>
          <p className="lead">Book a VarageSale audit. We will review community rules, stock fit, local pricing, bundles, pickup safety and the true cost of your time, and tell you which lines belong here, which belong on a checkout marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vrg-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VarageSale audit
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

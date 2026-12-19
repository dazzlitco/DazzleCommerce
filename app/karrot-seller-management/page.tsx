import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Karrot Seller Management Agency | Korea Hyperlocal Resale Growth",
  description: "Karrot (Daangn) seller management for South Korea: hyperlocal neighbourhood listings, Korean copy, local meetup sales, manner ratings, pricing, safety and account health.",
  alternates: { canonical: "https://dazzlecommerce.com/karrot-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/karrot-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Karrot Seller Management Agency | Korea Hyperlocal Resale Growth",
    description: "Karrot (Daangn) seller management for South Korea: hyperlocal neighbourhood listings, Korean copy, local meetup sales, manner ratings, pricing, safety and account health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karrot Seller Management Agency | Korea Hyperlocal Resale Growth",
    description: "Karrot (Daangn) seller management for South Korea: hyperlocal neighbourhood listings, Korean copy, local meetup sales, manner ratings, pricing, safety and account health.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a business sell on Karrot?",
    "a": "Carefully, and only within the rules. Karrot is built for verified local individuals, with separate options for neighbourhood businesses and local advertising where eligible. Running shop volume through a personal account invites limits and reports. We check the right account type and local footing before listing anything."
  },
  {
    "q": "How do Karrot fees work?",
    "a": "Core neighbourhood selling has generally been low-cost for individuals, while local advertising, business options and in-app payment services can carry charges that vary by category and current platform rules. We model net margin per item on the terms that actually apply to your account before pricing, rather than quoting generic rates."
  },
  {
    "q": "Local meetup or delivery — which should we offer?",
    "a": "Meetup is the Karrot default and suits bulky, fragile or inspect-first goods; delivery or in-app payment routes fit smaller items where available. The radius matters more than the method: a listing nobody nearby wants will not be saved by shipping. We set the route per item deliberately."
  },
  {
    "q": "Which language and location does Karrot require?",
    "a": "Korean, and a real neighbourhood in South Korea. Verification ties accounts to locality, buyers search and chat in Korean, and manner ratings reward neighbours who show up. A seller without Korean presence, or listing in English, should expect weak discovery and trust. That is structural, not a copy problem."
  },
  {
    "q": "How do we avoid scams and no-shows?",
    "a": "Meet in public, well-lit places, keep payment in-app where available, refuse courier-collection and off-platform payment stories, and confirm the meetup shortly before leaving. Clear condition notes prevent most renegotiation. We build those steps into the chat routine for every sale."
  },
  {
    "q": "Why are our listings visible but not selling?",
    "a": "Usually condition and comparison: thin photos, no measurements, or a price set against national retail while a neighbour nearby sells the same item cheaper. Buyers compare within walking distance, and listings that withhold detail get skipped or lowballed."
  },
  {
    "q": "Who owns the Karrot account and listings?",
    "a": "The verified local account holder does — which is why the Korean presence and account structure must be right from the start. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Karrot alongside other resale channels?",
    "a": "Yes. One stock pool can serve several channels, with pricing planned so they do not undercut each other and sold items are delisted everywhere promptly. See our Mercari and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Hyperlocal",
    "label": "Neighbourhood radius"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Native listing copy"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Meetup",
    "label": "In-person handover"
  },
  {
    "icon": "fa-solid fa-thermometer-half",
    "value": "Warmer",
    "label": "Manner ratings"
  }
];

const heroChecks = [
  "Honest model first: Karrot is built for verified local individuals, so Korean presence, phone verification and business-selling limits are checked before any listing plan is promised",
  "Every listing written in Korean and priced against what neighbours nearby are actually selling, not against national retail or other platforms",
  "Safety built into the routine: public meetup places, in-app payment where available, and chat habits that keep scams and no-shows out of the day"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-location-dot",
    "title": "No local presence",
    "body": "Trying to sell into a verified-neighbourhood platform from outside Korea, or from the wrong district."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Business volume, personal account",
    "body": "Shop-level stock run as an individual neighbour until limits or reports arrive."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Listings not in Korean",
    "body": "Translated titles missing the item, brand and condition terms neighbours type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Dark, cropped images that make a neighbour assume the worst before walking over."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced against national retail",
    "body": "Second-hand prices set near shop prices while the same item sells cheaper two streets away."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat answered too slowly",
    "body": "Buyers message three neighbours and meet whoever replies clearly first."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Meetups handled ad hoc",
    "body": "Vague places, late arrivals and no-shows that cool the manner rating."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam messages entertained",
    "body": "Fake payment and courier-collection requests answered instead of reported and blocked."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Condition described vaguely",
    "body": "'Good condition' with no flaws listed, so the meetup ends in renegotiation or refusal."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles neighbours cannot search",
    "body": "Brand-only titles missing the item, size and model terms people type."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal stock listed late",
    "body": "Fans in autumn, heaters in spring — neighbourhood demand is seasonal and listings miss it."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sells",
    "body": "Dead listings never refreshed, repriced or withdrawn, cluttering the profile."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Karrot Account Management",
    "body": "Local verification, profile, manner rating and the weekly listing and chat rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition grading, attributes and photo sets completed for neighbourhood buyers."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Karrot SEO & Discovery",
    "body": "Keyword research for how Korean neighbours search used items, brands and models.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Local Advertising & Boosts",
    "body": "Neighbourhood ad and visibility options where eligible, tested against margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-handshake",
    "title": "Meetup & Local Operations",
    "body": "Safe meetup routines, pickup windows and local delivery where it genuinely fits."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright condition photography that sells used goods without overselling them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Pricing Optimization",
    "body": "Price benchmarking against nearby sold listings, offer handling and bundle deals.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by neighbourhood and category, plus a route into wider Korean channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Korean buyer search behaviour",
      "Nearby sold-price benchmarking by category and condition",
      "Category, attribute and prohibited-goods requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, item, size or model clear in Korean",
      "Condition graded honestly, every flaw named and photographed",
      "Measurements, compatibility and what's-included detail",
      "Copy written for neighbours comparing similar items nearby"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Listings grouped the way neighbours filter — category, size, condition",
      "Meetup, pickup, or delivery set deliberately per item",
      "Photo standards that show front, back, labels and flaws",
      "Seasonal range architecture, evergreen versus seasonal stock"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by neighbourhood, category and price band",
      "Offer and chat analysis feeding listing fixes",
      "Stale listing refresh, reprice and withdrawal cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — neighbourhood verification and manner-rating care",
    "Listing maintenance, refreshes and seasonal relisting included",
    "Pricing and competitor monitoring across nearby listings"
  ],
  [
    "Chat handling within fast response standards, in Korean",
    "Operational monitoring — meetup completion, no-shows and ratings",
    "Dispute handling with chat and photo evidence kept per sale"
  ],
  [
    "Local ad and visibility maintenance where eligible",
    "Performance reporting on sell-through, offers and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Korean search behaviour",
    "Title optimization with item, brand and model terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Neighbourhood settings matched to where stock actually is",
    "Photo quality as a click-through factor in feeds",
    "Manner rating and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable nearby listings",
    "Seasonal listings refreshed ahead of demand peaks",
    "Competitor tracking across Korean resale platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility selection by margin, condition and proven local demand",
    "Neighbourhood business ad options assessed where eligible",
    "Bundle pricing that moves slow stock with fast lines"
  ],
  [
    "Campaign timing built around seasonal neighbourhood peaks",
    "Listing creative refreshed before any paid visibility",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against any platform and payment fees",
    "Budget split across Karrot and other Korean channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Manner rating, reviews and chat response monitoring",
    "Listing status — removed, flagged or restricted products",
    "Meetup completion and no-show tracking"
  ],
  [
    "Dispute tracking with cause analysis by category",
    "Stock and sell-through monitoring by neighbourhood and season",
    "Pricing monitoring across nearby competitors"
  ],
  [
    "Verification, tax and platform-rule obligations kept current",
    "Seasonal neighbourhood calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Living room with a white sofa, bookshelves and garden views",
    "title": "Furniture & home"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing shoes into boxes among stacked parcels",
    "title": "Seller operations"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck loaded with boxes parked on a residential street",
    "title": "Bulky local pickup"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral garments on a clothing rail beside a garment steamer",
    "title": "Fashion resale"
  },
  {
    "img": "/images/sft-community.webp",
    "alt": "Five women lifting small dumbbells together in a fitness studio",
    "title": "Local classes & fitness"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Local handover"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "A white t-shirt on a rail in front of pinned clothing patterns",
    "title": "Everyday clothing"
  },
  {
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Pottery tools, bowls and a wheel covered in clay on a workbench",
    "title": "Craft & hobby goods"
  }
];

const creativeLists: string[][] = [
  [
    "Bright hero photo on a plain background, no filters",
    "Flaw close-ups that prevent meetup renegotiation",
    "Size, label and serial-number photos where relevant",
    "Scale references for furniture and bulky items"
  ],
  [
    "Colour-accurate imagery in natural light",
    "Seasonal campaign and bundle creative",
    "Profile presentation maintained to a consistent standard",
    "Short clips for working electronics and moving parts"
  ]
];

const journeyLabels = [
  "Search nearby",
  "Listing & chat",
  "Meetup & inspect",
  "Review & repeat"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against nearby sold listings, not retail",
      "Meetup radius set honestly per item",
      "Offer floor set before the first message arrives"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive feed comparison",
      "Condition and flaw clarity",
      "Measurements neighbours can trust"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Manner rating and fast Korean-language chat",
      "Public meetup places and times as standard",
      "In-app payment used where available"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops neighbours return for",
      "Bundle deals for repeat buyers",
      "Honest grading that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade & photograph",
  "Listings live",
  "Season peak",
  "Boost window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Neighbourhood Calendar",
    "items": [
      "Moving season and seasonal peaks planned ahead",
      "Ranges built around local second-hand demand",
      "Meetup capacity planned against peak enquiries"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Price drops timed to listing age and views",
      "Markdown cadence by category, not blanket cuts",
      "Price monitoring across nearby listings during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for seasonal windows",
      "Photo and title refresh ahead of peak",
      "New stock supported inside seasonal traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net margin after any platform and payment fees",
      "Sell-through quality from seasonal buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Local presence and eligibility, listing quality, pricing against nearby sold items, photos and manner rating. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean keyword research, nearby sold-price analysis, plus a margin model with fees in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the neighbourhood calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, condition notes and photography before paying for visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Local ads and seasonal drops timed to demand, scaled into proven categories."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Manner rating, no-shows and chat monitored weekly, then scaling — more neighbourhoods, or adjacent Korean channels."
  }
];

const fitRows = [
  {
    "goal": "Check if you can sell at all",
    "fit": "Eligibility review — Korean presence, verification and business limits."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — condition grading, photos, Korean titles and measurements."
  },
  {
    "goal": "Improve neighbourhood discovery",
    "fit": "Karrot SEO plus location, freshness and manner-rating signals."
  },
  {
    "goal": "Reduce failed meetups",
    "fit": "Meetup routines, clear condition notes and chat discipline."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Stock, content and visibility planning for moving season and summer."
  },
  {
    "goal": "Protect manner rating",
    "fit": "Chat speed, punctual meetups and honest condition notes."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice cadence, refresh cycle and bundle offers for aged listings."
  },
  {
    "goal": "Expand across Korean resale",
    "fit": "Multi-channel strategy across Karrot, Mercari-style resale and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-carrot",
    "title": "Hyperlocal Focus",
    "body": "Karrot buyers judge condition, price and distance in seconds, and we build listings that win that judgement."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local Limits",
    "body": "Verified neighbourhood presence decides who can trade; we check first and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Korean Copy & Chat",
    "body": "Listings and negotiation written in the language neighbours search and chat in."
  },
  {
    "icon": "fa-solid fa-thermometer-half",
    "title": "We Protect Manner Ratings",
    "body": "Chat, meetups and disputes monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Scam Prevention as Routine",
    "body": "Public meetups, in-app payment where available, off-platform requests refused."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, offer quality and listing age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Karrot alongside other resale channels and your own store, with stock and pricing kept in harmony."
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
    "name": "Mapo Home Cycle",
    "sub": "Karrot — furniture & home",
    "img": "/images/aus-ind-home.webp",
    "alt": "Bright living room with a grey sofa and large garden-facing windows",
    "gallery": "Mapo Home moving-season edit",
    "challenge": "Good furniture listed without dimensions, so neighbours asked questions instead of arranging pickup.",
    "services": "Listing rebuild, Korean copy and meetup operations.",
    "strategy": "Dimension-led listings, honest flaw photos and spring moving-season drops planned ahead.",
    "result": "Furniture cleared faster and fewer meetups fell through.",
    "metrics": [
      {
        "value": "Faster",
        "label": "Sell-through"
      },
      {
        "value": "Fewer",
        "label": "Failed meetups"
      },
      {
        "value": "Warmer",
        "label": "Manner rating"
      }
    ]
  },
  {
    "name": "Seongsu Style Loop",
    "sub": "Karrot — pre-loved fashion",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A woman seated in a photo studio beside a softbox light",
    "gallery": "Seongsu Style listing refresh",
    "challenge": "Branded fashion with translated titles and one photo per item, invisible to Korean search.",
    "services": "Listing rebuild, photography and pricing.",
    "strategy": "Korean keyword titles, label and measurement photos, prices benchmarked to nearby sold listings.",
    "result": "Views and quality offers up, with shorter chat threads before meetup.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Quality offers"
      },
      {
        "value": "Shorter",
        "label": "Time to sale"
      }
    ]
  },
  {
    "name": "Busan Sound Resale",
    "sub": "Karrot — audio & electronics",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones photographed on a bright yellow background",
    "gallery": "Busan Sound condition grading",
    "challenge": "Working audio gear described vaguely, so buyers lowballed or renegotiated at the meetup.",
    "services": "Condition grading, photography and pricing.",
    "strategy": "Tested-and-graded listings with flaw photos, serial details and prices set against nearby sold items.",
    "result": "Steadier full-price sales and warmer reviews.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Renegotiations"
      },
      {
        "value": "Higher",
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
    <div className="kar-card-head">
      <span className="kar-tile kar-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kar-list-card">
      <div className="kar-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KarrotSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kar-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-carrot">Karrot Seller Management</Pill>
              <h1>Karrot Seller Management for Korea's Neighbourhood Market</h1>
              <p className="lead">Karrot — Daangn at home in South Korea — is hyperlocal by design: verified neighbours buying and selling second-hand goods, local services and community life within a few kilometres, judged by manner ratings and met in person. That radius is the whole strategy. A listing is not competing with Korea, it is competing with the next street, in Korean, for a buyer who expects to walk over today. We run Karrot as a neighbourhood channel, with local presence, Korean copy and meetup operations handled properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kar-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Karrot audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kar-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-journey-discover.webp"
                  alt="Hands holding a phone showing a shopping app beside a blue payment card"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kar-hero-stats">
                {heroStats.map((s) => (
                  <div className="kar-hero-stat" key={s.label}>
                    <span className="kar-hero-stat-icon">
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
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Karrot seller challenges we solve</h2>
            <p className="lead">Karrot rewards verified neighbours with honest listings and warm manner ratings. Most stalled sellers have a locality, language or trust problem long before demand is the issue.</p>
          </div>
          <div className="kar-prob-grid">
            {problems.map((pr) => (
              <article className="kar-prob-card" key={pr.title}>
                <span className="kar-tile kar-tile-orange kar-tile-lg">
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
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Karrot services</h2>
            <p className="lead">Eight services covering the whole neighbourhood operation. On Karrot, local verification, Korean language and manner ratings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kar-services-grid">
            {services.map((sv) => (
              <article className="kar-service-card" key={sv.num}>
                <p className="kar-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kar-closing">Selling pre-loved elsewhere too? See <Link href="/mercari-seller-management/">Mercari</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; listing management</h2>
            <p className="lead">The daily operational work. Chat speed in Korean and meetup reliability are the two things that most often hold a Karrot seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kar-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Karrot.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a neighbour judges the listing before deciding whether the walk is worth it.</p>
          </div>
          <div className="kar-ops-grid">
            {catalogCards.map((c) => (
              <article className="kar-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kar-closing">On the last few neighbourhood profiles we took on, most listings had no measurements and one photo. Fixing both is usually free conversion and fewer failed meetups.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Karrot search &amp; organic visibility</h2>
            <p className="lead">Karrot discovery mixes search, distance, category browsing and freshness. Keywords alone address one of four, and the neighbourhood radius quietly decides the rest.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kar-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Karrot advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Karrot centre on local advertising and listing visibility for eligible sellers and neighbourhood businesses. Paying to promote a weak listing just shows it to more neighbours who will not walk over.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kar-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shopfront in neighbourhood resale. Eight asset types below, in the order they usually matter for second-hand goods.</p>
          </div>
          <div className="kar-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kar-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kar-bullets-card">
            <div className="kar-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kar-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kar-page kar-navy">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Karrot, condition honesty, nearby price and manner rating do much of the selling.</p>
          </div>
          <div className="kar-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kar-journey-item">
                <h4 className="kar-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kar-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kar-conv-grid">
            {conversionCards.map((c) => (
              <article className="kar-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kar-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kar-closing kar-closing-navy">A seller who only discounts trains neighbours to wait and lowball. Pricing right against nearby listings is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Manner ratings, no-shows and account standing affect buyer trust and selling limits directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Korean neighbourhood calendar concentrates around spring moving season, summer fans and air-conditioning, Chuseok clear-outs and winter heaters. Listing ahead of them decides a large share of the year.</p>
          </div>
          <div className="kar-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kar-timeline-item">
                <h4 className="kar-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kar-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kar-ops-grid">
            {campaignCards.map((c) => (
              <article className="kar-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kar-closing">Seasonal neighbourhood resale is won on listing preparation, not last-minute price cuts. Listing heaters after winter is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Karrot growth process</h2>
            <p className="lead">Six steps. Local verification, Korean copy and condition grading sit at the front, because nothing else can start until the profile is a trusted neighbour.</p>
          </div>
          <div className="kar-steps-grid">
            {steps.map((st) => (
              <article className="kar-step-card" key={st.num}>
                <p className="kar-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kar-closing">Boosting a thin listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Karrot services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="kar-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kar-compare-row${i % 2 === 1 ? " kar-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Karrot</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kar-why-grid">
            {whyUs.map((w) => (
              <article className="kar-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Karrot results &amp; case studies</h2>
            <p className="lead">Three neighbourhood sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kar-case-grid">
            {cases.map((c) => (
              <article className="kar-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kar-case-sub">{c.sub}</p>
                <Image className="kar-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kar-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kar-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kar-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kar-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kar-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kar-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kar-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kar-case-btns">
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
      <section className="section kar-page">
        <div className="container">
          <div className="kar-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Karrot FAQs</h2>
            <p className="lead">Eight questions that come up in most Karrot conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kar-page final-cta-blue kar-cta">
        <div className="container">
          <h2>Find out what your stock could do on Karrot</h2>
          <p className="lead">Book a Karrot audit. We will review local eligibility, listing quality, pricing against nearby sold items, photography, meetup operations and manner rating, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kar-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Karrot audit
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

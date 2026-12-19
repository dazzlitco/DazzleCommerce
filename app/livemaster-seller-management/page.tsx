import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Livemaster Seller Management | Russia Handmade Marketplace",
  description: "Livemaster seller management for handmade in Russia: Russian listings, maker capacity, local entity and ruble realities, sanctions, payment and shipping restrictions, and lawful planning only.",
  alternates: { canonical: "https://dazzlecommerce.com/livemaster-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/livemaster-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Livemaster Seller Management | Russia Handmade Marketplace",
    description: "Livemaster seller management for handmade in Russia: Russian listings, maker capacity, local entity and ruble realities, sanctions, payment and shipping restrictions, and lawful planning only.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Livemaster Seller Management | Russia Handmade Marketplace",
    description: "Livemaster seller management for handmade in Russia: Russian listings, maker capacity, local entity and ruble realities, sanctions, payment and shipping restrictions, and lawful planning only.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Livemaster?",
    "a": "Livemaster — Ярмарка Мастеров, the Masters Fair — is Russia's long-established marketplace for handmade goods, craft supplies, vintage and design: independent makers selling ceramics, jewellery, textiles, dolls, art and gifts, overwhelmingly in Russian and to buyers in Russia. It is a maker community with a marketplace attached, not a general catalogue."
  },
  {
    "q": "Can a foreign business sell there?",
    "a": "In most cases, not straightforwardly, and often not lawfully at all. Sanctions regimes, banking and payment restrictions, card-scheme and courier withdrawals, export controls and Russian local requirements together mean a foreign seller usually cannot open, get paid, ship and repatriate money in any normal way. Take specialist legal advice in your own jurisdiction first. We do not help evade sanctions, route payments through intermediaries, or disguise origin — ever."
  },
  {
    "q": "Who is this page actually for?",
    "a": "Makers and small studios already lawfully operating inside Russia with a local entity or self-employed status, ruble banking and domestic delivery, and businesses assessing honestly whether the channel is even open to them. For most international brands the correct answer today is to wait and sell elsewhere, and we will say so."
  },
  {
    "q": "What does local operation require?",
    "a": "Russian language throughout, ruble pricing, local payment and tax position, domestic postal and courier routes across a very large country, and compliance with current Russian consumer, labelling, data and platform rules. Rules change; verify the current position with local advisers rather than old guides."
  },
  {
    "q": "How do fees generally work?",
    "a": "Historically Livemaster has charged for shop plans and listing capacity and taken charges on sales and promotion under its current terms, which change over time. We model net per piece including plan cost spread over real sales, materials, making time, packaging, domestic delivery and returns. Making time is usually the cost makers undercount."
  },
  {
    "q": "How does handmade capacity limit growth?",
    "a": "Absolutely. A potter or jeweller can only make so much, made-to-order queues lengthen, and quality falls when orders outrun hands. Growth here means better prices, better mix and fewer wasted listings — not catalogue scale. Anyone promising marketplace volume from a one-person workshop is selling something."
  },
  {
    "q": "What sells and when?",
    "a": "Gifts with a story: ceramics, jewellery, textiles, dolls, art and seasonal pieces, with demand around New Year, 8 March, 23 February, weddings and birthdays. Stock must be made well before the date; handmade cannot be rushed in December."
  },
  {
    "q": "What about copies and craft supplies?",
    "a": "Original work should be documented with dated photographs and process records, and copycats challenged through the platform. Supplies and materials are a different, more catalogue-like business with thinner margins and delivery-weight problems; do not mix the two models in one plan."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-hands",
    "value": "Handmade",
    "label": "Makers & small studios"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Russian",
    "label": "Language and buyers"
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "value": "Restricted",
    "label": "Sanctions & payments"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Capacity",
    "label": "Hands set the ceiling"
  }
];

const heroChecks = [
  "Lawfulness first: sanctions, banking, payment and shipping restrictions assessed before any marketing, with no evasion of any kind",
  "Maker economics counted properly — making time, materials, plan costs, domestic delivery and returns in every price",
  "Russian, story-led listings at handmade capacity: better prices and mix, never catalogue-scale promises"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Foreign access assumed",
    "body": "Plans built before sanctions and banking reality is checked."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Payment routes improvised",
    "body": "Intermediaries and workarounds that must never be used."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Making time uncounted",
    "body": "Hours at the wheel priced as if they were free."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Russian by machine",
    "body": "Listings no Russian buyer would trust or search for."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery across Russia ignored",
    "body": "Distance, winter and postal times wished away."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Plan costs spread over hope",
    "body": "Listing capacity bought for sales that never come."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Photographs that hide handwork",
    "body": "Glaze, stitch and detail lost in poor light."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Made-to-order queues",
    "body": "Orders accepted faster than hands can make them."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Story without specifics",
    "body": "Handmade claimed with no maker, material or process."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "December panic",
    "body": "New Year stock started when it should be shipping."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Copycats unchallenged",
    "body": "Original designs copied with no dated records."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Returns of fragile work",
    "body": "Ceramics packed for a van, not a continent."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Livemaster Shop & Compliance Management",
    "href": "/ecommerce-management/",
    "body": "Eligibility, local entity, current terms and shop identity."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Handmade Catalogue & Process",
    "body": "Pieces, materials, dimensions, making time and story in Russian."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Livemaster Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Craft, material, occasion and gift terms Russian buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Plan Economics",
    "href": "/ecommerce-ppc/",
    "body": "Ruble pricing after making time, plan, delivery and returns."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Making Calendar",
    "body": "New Year, 8 March and wedding seasons planned around hands."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Maker Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Glaze, stitch, scale and workshop made legible on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Dimensions, lead time and delivery honesty that close gift buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per piece, and honest routing between Livemaster, local marketplaces and direct."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Eligibility, sanctions and payment position first",
      "Demand by craft, material and occasion",
      "Domestic delivery reality by region"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Piece Content",
    "items": [
      "Dimensions, materials and care in Russian",
      "Made, made-to-order, or one of a kind",
      "Variation in handmade work explained",
      "Packaging and fragility stated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shop Structure",
    "items": [
      "Collections buyers can understand",
      "Gift, home and collectible lines separated",
      "Best pieces kept available, not sold out",
      "Dead listings repriced or retired"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns by craft and price",
      "Making time traced against net",
      "Prices reviewed as materials move",
      "Supplies kept separate from original work"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Lawful local entity, ruble banking and tax position",
    "Capacity and queues planned honestly",
    "Fragile packaging to a written standard"
  ],
  [
    "Dispatch inside the promised window",
    "Russian messages answered by the maker",
    "Delivery times stated by region"
  ],
  [
    "Plan, fees, materials and returns reconciled",
    "Reporting on net per piece and queue",
    "Exceptions — breakage, delays, copies — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Craft, material and occasion terms in Russian",
    "Gift recipient and holiday language",
    "Dimensions and materials in every listing"
  ],
  [
    "Collections refreshed before key dates",
    "A maker identity worth following",
    "Community and editorial presence, honestly earned"
  ],
  [
    "Comparable makers tracked respectfully",
    "Seasonal gift demand watched",
    "No inflated handmade or vintage claims"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where offered and economical",
    "Price and capacity fixed before visibility",
    "Holiday demand met with made stock, not adverts"
  ],
  [
    "New Year, 8 March and wedding moments",
    "Signature pieces leading the shop",
    "Slow lines repriced, not promoted at a loss"
  ],
  [
    "Plan, fees, making time and returns in the model",
    "Budget kept honest against workshop capacity",
    "Measured on net per piece, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Returns, breakage and ratings monitored",
    "Quality claims logged by piece and batch",
    "Copycats challenged with dated records"
  ],
  [
    "Sanctions, banking and platform changes watched",
    "No payment workarounds, ever",
    "Delivery failures documented by region"
  ],
  [
    "Tax, labelling and consumer duties kept correct locally",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding a tall unfinished clay vessel on a pottery wheel",
    "title": "At the wheel"
  },
  {
    "img": "/images/etsy-tile-banner.webp",
    "alt": "Hands shaping a clay bowl on a wheel in a workshop",
    "title": "Maker process"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "title": "Jewellery bench"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over design sketches",
    "title": "Colour & materials"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure on a plain white background",
    "title": "Dimensions"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Fragile packing"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace in a lit jewellery display case",
    "title": "Gifts & occasions"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a shopping app",
    "title": "Buyers & messages"
  }
];

const creativeLists: string[][] = [
  [
    "Front, detail, base and scale",
    "Glaze, stitch and material close up",
    "Dimensions shown, not just claimed",
    "Colour kept truthful on a phone screen"
  ],
  [
    "The maker and the workshop, honestly",
    "Piece in a home, at real size",
    "Packaging that survives distance",
    "No filter between buyer and handwork"
  ]
];

const journeyLabels = [
  "Gift search",
  "Maker & material",
  "Lead time",
  "Delivered intact"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price that pays for making time",
      "Signature pieces, not everything at once",
      "Occasions buyers are actually gifting for"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Dimensions, materials and process",
      "Lead time stated before purchase",
      "Variation explained as character"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Handmade claims that are true",
      "Lawful payment and delivery only",
      "Disputes met with records and photographs"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fragile packing, honest dispatch",
      "Pieces as described, every time",
      "Collectors who return for the next firing"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Make",
  "Photograph",
  "List before date",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Maker Calendar",
    "items": [
      "New Year, 8 March, 23 February, weddings",
      "Making time counted backwards from the date",
      "Postal deadlines by region allowed for"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Ruble floors with making time inside",
      "Made-to-order terms stated plainly",
      "No discounting below materials and hours"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Shop Traffic",
    "items": [
      "Signature pieces and maker story leading",
      "Gift buyers addressed specifically",
      "No phantom stock or copied designs"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after plan, fees and returns",
      "Sell-through by craft and price",
      "Learnings fed into the next making cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, sanctions and payment position, capacity and net. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand and fee economics, plus a model with making time in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A making calendar, with Livemaster, local channels and direct decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Dimensions, Russian copy and photography fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal collections and maker identity, at workshop scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Queues, breakage and net monitored weekly, then more making only where hands allow."
  }
];

const fitRows = [
  {
    "goal": "Know if you may sell at all",
    "fit": "Sanctions, banking and eligibility assessed first, lawfully."
  },
  {
    "goal": "Make making time pay",
    "fit": "Net per piece exposed honestly, unprofitable lines refused."
  },
  {
    "goal": "Sell gifts in season",
    "fit": "Stock made before New Year and 8 March, not during."
  },
  {
    "goal": "Reduce breakage",
    "fit": "Fragile packaging and regional delivery honesty."
  },
  {
    "goal": "Protect original work",
    "fit": "Dated records and copycats challenged."
  },
  {
    "goal": "Manage the queue",
    "fit": "Made-to-order lead times buyers agreed to."
  },
  {
    "goal": "Build a maker name",
    "fit": "Collections and story, not random listings."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Livemaster for handmade, other routes for catalogue goods."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Maker-First Thinking",
    "body": "We run Livemaster as a handmade community, not a general catalogue."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Lawful, Without Exception",
    "body": "No sanctions evasion, no payment workarounds, no disguised origin."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Capacity Discipline",
    "body": "Hands treated as the ceiling, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Breakage, queues and copies monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Holidays planned while making can still happen."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per piece after making time drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after plan, materials and hours — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Handmade, local marketplaces and direct, each used lawfully for what it is good at."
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
    "name": "Ceramics studio",
    "sub": "Livemaster — pottery & gifts",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel in a workshop",
    "gallery": "Made before the holiday",
    "challenge": "New Year orders accepted faster than the kiln could fire.",
    "services": "Making calendar, queue limits and fragile packaging.",
    "strategy": "Signature sets made early, lead times stated plainly.",
    "result": "Calmer peaks and less breakage.",
    "metrics": [
      {
        "value": "Calmer",
        "label": "Peaks"
      },
      {
        "value": "Less",
        "label": "Breakage"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      }
    ]
  },
  {
    "name": "Jewellery maker",
    "sub": "Livemaster — original jewellery",
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "gallery": "Hours in the price",
    "challenge": "Skilled work priced by materials alone.",
    "services": "Net-per-piece analysis, Russian story copy and detail photography.",
    "strategy": "Fewer, better pieces, copycats challenged with records.",
    "result": "Better net and a following.",
    "metrics": [
      {
        "value": "Better",
        "label": "Net"
      },
      {
        "value": "Fewer",
        "label": "Copies"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Foreign brand assessment",
    "sub": "Livemaster — eligibility review",
    "img": "/images/uk-channel-market.webp",
    "alt": "A warehouse worker reaching for boxes on tall red shelving",
    "gallery": "The honest no",
    "challenge": "An international label assuming it could simply open a shop.",
    "services": "Sanctions, banking, payment and shipping review with legal referral.",
    "strategy": "Channel paused lawfully, budget routed to open markets.",
    "result": "Money and risk saved.",
    "metrics": [
      {
        "value": "Lawful",
        "label": "Decision"
      },
      {
        "value": "Saved",
        "label": "Budget"
      },
      {
        "value": "Open",
        "label": "Markets"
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
    <div className="lvm-card-head">
      <span className="lvm-tile lvm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="lvm-list-card">
      <div className="lvm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function LivemasterSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lvm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Livemaster Seller Management</Pill>
              <h1>Livemaster Seller Management for Handmade Makers in Russia</h1>
              <p className="lead">Livemaster, Ярмарка Мастеров, is Russia's handmade marketplace: ceramics, jewellery, textiles, dolls, art, vintage and craft supplies from independent makers, in Russian, for buyers mostly in Russia. Before any marketing comes law. Sanctions, banking and payment restrictions, courier withdrawals and local requirements mean most foreign businesses cannot sell, get paid or ship there in any normal lawful way, and we will not help evade that. For makers lawfully operating inside Russia, the work is capacity, Russian story-led listings, fragile delivery across a huge country, and prices that finally pay for making time.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lvm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Livemaster audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lvm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lvm-hero-stats">
                {heroStats.map((s) => (
                  <div className="lvm-hero-stat" key={s.label}>
                    <span className="lvm-hero-stat-icon">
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
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Livemaster seller challenges we solve</h2>
            <p className="lead">Most losses here are eligibility, capacity and delivery problems dressed up as marketing ones. A beautiful shop nobody may lawfully pay, or a kiln that cannot fire December's orders, is not a traffic problem.</p>
          </div>
          <div className="lvm-prob-grid">
            {problems.map((pr) => (
              <article className="lvm-prob-card" key={pr.title}>
                <span className="lvm-tile lvm-tile-orange lvm-tile-lg">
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
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Livemaster services</h2>
            <p className="lead">Eight services in the order this channel judges you: lawfulness and capacity, measured pieces in Russian, then pricing, holidays and channel mix.</p>
          </div>
          <div className="lvm-services-grid">
            {services.map((sv) => (
              <article className="lvm-service-card" key={sv.num}>
                <p className="lvm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="lvm-closing">Comparing handmade and regional routes? See <Link href="/etsy-shop-management/">Etsy</Link>, <Link href="/ozon-seller-management/">Ozon</Link>, <Link href="/wildberries-seller-management/">Wildberries</Link> and <Link href="/avito-seller-management/">Avito</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Maker shop operations</h2>
            <p className="lead">Daily operations for a workshop — queues planned, fragile work packed properly, Russian messages answered, and delivery times stated by region.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="lvm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a lawfulness-and-capacity gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Piece, material &amp; dimension optimization</h2>
            <p className="lead">Maker, material, dimensions and lead time are the listing. In handmade, a vague dimension is not a conversion leak; it is a returned gift.</p>
          </div>
          <div className="lvm-ops-grid">
            {catalogCards.map((c) => (
              <article className="lvm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lvm-closing">On many shops we review, the real making time lives in one maker's head. Writing it down is safer and better priced.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Livemaster search &amp; maker discovery</h2>
            <p className="lead">Discovery is craft, material, occasion and recipient. Buyers hunt a specific gift, so accurate Russian terms and a maker identity matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="lvm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Livemaster pricing, plans &amp; visibility</h2>
            <p className="lead">Visibility matters less than a ruble price that survives plan costs, materials, making time, delivery and returns.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="lvm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, workshop economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Maker photography &amp; creative</h2>
            <p className="lead">Photographs must carry glaze, stitch and scale. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="lvm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="lvm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="lvm-bullets-card">
            <div className="lvm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="lvm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section lvm-page lvm-navy">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from gift search to a piece delivered intact</h2>
            <p className="lead">Conversion is being the maker whose work is believed, dimensions are real, lead time is clear and parcel arrives intact.</p>
          </div>
          <div className="lvm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="lvm-journey-item">
                <h4 className="lvm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lvm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lvm-conv-grid">
            {conversionCards.map((c) => (
              <article className="lvm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list lvm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lvm-closing lvm-closing-navy">Real handwork, measured and priced properly, is worth more than handmade language nobody can verify. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, compliance &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Sanctions and banking changes, breakage, copycats and queues affect proceeds far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>New Year, 8 March &amp; making peaks</h2>
            <p className="lead">The calendar runs on New Year, 8 March, 23 February and weddings — planned backwards from making and postal time.</p>
          </div>
          <div className="lvm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="lvm-timeline-item">
                <h4 className="lvm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right lvm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="lvm-ops-grid">
            {campaignCards.map((c) => (
              <article className="lvm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="lvm-closing">Holiday peaks are won on pieces made weeks earlier, not on a kiln fired during the postal deadline.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Livemaster growth process</h2>
            <p className="lead">Six steps, with lawfulness and capacity maths deliberately first. Promoting pieces you cannot make or be paid for is effort in the wrong order.</p>
          </div>
          <div className="lvm-steps-grid">
            {steps.map((st) => (
              <article className="lvm-step-card" key={st.num}>
                <p className="lvm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="lvm-closing">Listing more pieces only helps if hands and law allow. Eligibility and net per piece come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Livemaster services by business goal</h2>
            <p className="lead">Start from the outcome: eligibility known, making time paid, or holidays met with stock already made.</p>
          </div>
          <div className="lvm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`lvm-compare-row${i % 2 === 1 ? " lvm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Livemaster</h2>
            <p className="lead">Eight reasons you can check. Ask us which orders we would refuse to accept at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="lvm-why-grid">
            {whyUs.map((w) => (
              <article className="lvm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Livemaster results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for studios, makers and eligibility reviews — directional outcomes only, never guaranteed sales or access. Full write-ups on the case studies page.</p>
          </div>
          <div className="lvm-case-grid">
            {cases.map((c) => (
              <article className="lvm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="lvm-case-sub">{c.sub}</p>
                <Image className="lvm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="lvm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="lvm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lvm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lvm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lvm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lvm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lvm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lvm-case-btns">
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
      <section className="section lvm-page">
        <div className="container">
          <div className="lvm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Livemaster FAQs</h2>
            <p className="lead">Eight questions that come up in most Livemaster conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section lvm-page final-cta-blue lvm-cta">
        <div className="container">
          <h2>Sell handmade work lawfully, at the speed of hands</h2>
          <p className="lead">Book a Livemaster audit. We will review eligibility, sanctions and payment position, capacity, plan costs, delivery and returns, and tell you whether the channel is lawfully open to you at all — and if it is, which two things to fix first.</p>
          <div className="btn-row lvm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Livemaster audit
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

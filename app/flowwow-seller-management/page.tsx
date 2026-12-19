import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Flowwow Seller Management | Flowers & Gifts Marketplace",
  description: "Flowwow seller management for florists and gift shops: local same-day delivery radius, freshness, perishable stock, peak dates, country and payment eligibility, and honest shop economics.",
  alternates: { canonical: "https://dazzlecommerce.com/flowwow-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/flowwow-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Flowwow Seller Management | Flowers & Gifts Marketplace",
    description: "Flowwow seller management for florists and gift shops: local same-day delivery radius, freshness, perishable stock, peak dates, country and payment eligibility, and honest shop economics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flowwow Seller Management | Flowers & Gifts Marketplace",
    description: "Flowwow seller management for florists and gift shops: local same-day delivery radius, freshness, perishable stock, peak dates, country and payment eligibility, and honest shop economics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Flowwow?",
    "a": "A marketplace for flowers, cakes and gifts fulfilled by local shops: florists, bakers, plant, beauty and gift sellers in the recipient's own city, ordered by buyers who are often somewhere else entirely. Founded in Russia, it now operates across multiple markets in Europe, the Middle East, Central Asia and beyond; the exact footprint, entities and seller terms change, so verify your city and country currently rather than trusting old lists."
  },
  {
    "q": "Why does locality decide everything?",
    "a": "Because flowers are perishable and occasions are today. Your real market is a delivery radius around your shop, your real competitors are the florists in that radius, and your real product is a bouquet that arrives fresh, on time, looking like its photograph. National catalogue thinking fails here completely."
  },
  {
    "q": "Can my shop join, and how do I get paid?",
    "a": "Eligibility, contracting entity, currency, payment routes and tax duties differ by country, and the company's Russian origins make banking, sanctions and compliance checks a real step for some sellers and buyers. Verify current country eligibility and payout arrangements in writing, take local advice where needed, and never use payment workarounds."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect commission on orders and charges for promotion or services under the current local seller terms, which vary by market and category. We model net per order after commission, stems and waste, courier, packaging, card and message handling, and refunds. Waste and peak-day courier cost are usually the lines nobody counts."
  },
  {
    "q": "How strict is the photograph promise?",
    "a": "It is the contract. Buyers sending flowers from abroad judge you on whether the delivered bouquet matches the listing in size, stems, colour and freshness. Seasonal substitution must be stated and agreed, never discovered by the recipient."
  },
  {
    "q": "How do peak dates work?",
    "a": "Valentine's Day, 8 March in many markets, Mother's Day (a different date in different countries), New Year, weddings and birthdays every day. Stems, staff, couriers and order caps must be planned weeks ahead; accepting orders you cannot make fresh destroys ratings in a single afternoon."
  },
  {
    "q": "What about cakes, plants and gifts?",
    "a": "The same locality with different clocks: cakes need making time and careful transport, plants need condition and care notes, gift sets need stock accuracy. Each category needs its own lead time, radius and packaging, not one delivery promise for everything."
  },
  {
    "q": "Should Flowwow be my only channel?",
    "a": "No. It is strong for distant gift-givers discovering a local shop, but your own regulars, weddings, corporate accounts and direct orders should not all pay marketplace commission. Route each kind of order deliberately."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-seedling",
    "value": "Local shops",
    "label": "Florists, bakers, gifts"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Radius",
    "label": "Same-day delivery"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "Perishable",
    "label": "Freshness is the product"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Peak dates",
    "label": "Occasions decide the year"
  }
];

const heroChecks = [
  "Delivery radius, lead times and order caps set by what the shop can make fresh — not by what the app will accept",
  "Perishable economics counted properly: stems, waste, commission, courier, peak labour and refunds in every price",
  "Country, payment and eligibility verified currently, market by market, before any shop is built"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Radius drawn by optimism",
    "body": "Bouquets wilting at the edge of an impossible zone."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Photograph bigger than life",
    "body": "Delivered stems judged against a studio fantasy."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Waste never counted",
    "body": "Unsold stems eating the margin every week."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Peak orders uncapped",
    "body": "Valentine's accepted beyond hands and couriers."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Substitution unannounced",
    "body": "Seasonal flowers swapped without a word."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Courier cost ignored",
    "body": "Same-day delivery priced like a parcel."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Eligibility assumed",
    "body": "Country and payout terms taken from old pages."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "One lead time for everything",
    "body": "Cakes, bouquets and gift sets promised alike."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messages answered slowly",
    "body": "Distant buyers anxious about a surprise."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock listed, not held",
    "body": "Sold-out flowers still taking orders."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Mother's Day, wrong country",
    "body": "Peak dates copied from another market."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Refunds without analysis",
    "body": "The same freshness failures every peak."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Flowwow Shop & Eligibility Management",
    "href": "/ecommerce-management/",
    "body": "Country terms, payouts, radius, hours and shop identity."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Bouquet & Gift Catalogue",
    "body": "Stems, size, substitution, lead times and stock kept true."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Flowwow Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Occasion, flower, recipient and city terms buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Perishable Economics",
    "href": "/ecommerce-ppc/",
    "body": "Commission, stems, waste and courier modelled per order."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Date Planning",
    "body": "Valentine's, 8 March, Mother's Day and New Year staffed ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Floral Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "True size, colour and freshness on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery windows and messages that reassure distant buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per order, and honest routing between Flowwow, direct and corporate."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Current country, payout and fee terms verified",
      "Occasion demand in your actual city",
      "Competing florists inside the radius"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Stems, size and vase or wrap stated",
      "Substitution policy in plain language",
      "Lead time and cut-off by category",
      "Card message and add-ons handled"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shop Structure",
    "items": [
      "Occasions buyers can shop by",
      "Flowers, cakes, plants and gifts separated",
      "Best sellers kept in stock, not phantom",
      "Dead listings retired before peaks"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, waste and refunds by line",
      "Radius and cut-offs adjusted on evidence",
      "Prices reviewed as stem costs move",
      "Peak menus simplified on purpose"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stems bought to forecast, not habit",
    "Radius, hours and caps set honestly",
    "Cold chain and water handling to a standard"
  ],
  [
    "Make, photograph and dispatch in window",
    "Couriers briefed on fragile, timed delivery",
    "Buyers updated before they have to ask"
  ],
  [
    "Commission, waste, courier and refunds reconciled",
    "Reporting on net per order and freshness",
    "Exceptions — late, wilted, substituted — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Occasion, flower and recipient terms",
    "City and same-day language",
    "Size and stems in every listing"
  ],
  [
    "Seasonal collections before key dates",
    "A local shop identity worth choosing",
    "Distant gift-giver reassurance throughout"
  ],
  [
    "Florists in the radius tracked",
    "Peak demand watched by country",
    "No borrowed photographs or phantom stock"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where offered and economical",
    "Capacity fixed before visibility, always",
    "Peak demand met with stems and staff, not adverts"
  ],
  [
    "Valentine's, 8 March and Mother's Day by market",
    "Signature bouquets leading the shop",
    "Slow lines repriced or retired, not promoted"
  ],
  [
    "Commission, waste, courier and refunds in the model",
    "Budget kept honest against shop capacity",
    "Measured on net per order, never on views"
  ]
];

const healthLists: string[][] = [
  [
    "Late, wilted and refund claims monitored",
    "Freshness failures logged by line and courier",
    "Substitutions agreed, never improvised"
  ],
  [
    "Country, banking and platform changes watched",
    "No payment workarounds, ever",
    "Delivery proof kept for disputes"
  ],
  [
    "Tax, food and consumer duties kept correct locally",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fdb-subscription.webp",
    "alt": "An open gift box of pastries, strawberries, cheese and chocolate",
    "title": "Gift boxes"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty gifts"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "title": "Made by local shops"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over design sketches",
    "title": "Colour & palettes"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Packing & cards"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Same-day delivery"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a shopping app",
    "title": "Distant gift-givers"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Plants & home"
  }
];

const creativeLists: string[][] = [
  [
    "True size against a hand or vase",
    "Stems and colour as delivered",
    "Wrap, ribbon and card shown",
    "Light that keeps petals honest"
  ],
  [
    "The shop and the florist, really",
    "Cake and gift scale made clear",
    "Seasonal versions rephotographed",
    "No stock photograph standing in for your work"
  ]
];

const journeyLabels = [
  "Occasion search",
  "Local shop chosen",
  "Made fresh",
  "Delivered on time"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price that survives waste and courier",
      "Signature bouquets, not everything at once",
      "Occasions your city actually celebrates"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Stems, size and substitution plain",
      "Cut-offs and windows stated",
      "Photographs the shop can repeat"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Freshness promised and kept",
      "Updates before buyers ask",
      "Refunds handled without argument where due"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "On time, intact, as photographed",
      "Recipients who become local regulars",
      "Ratings protected peak by peak"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Order stems",
  "Staff & couriers",
  "Simplify menu",
  "Peak day",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion Calendar",
    "items": [
      "Valentine's, 8 March, Mother's Day, New Year, weddings",
      "Dates checked for your country, not copied",
      "Stems, staff and couriers booked early"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Peak pricing with waste and courier inside",
      "Order caps and cut-offs enforced",
      "Add-ons that help, not clutter"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Shop Traffic",
    "items": [
      "Signature bouquets and local trust leading",
      "Distant buyers reassured specifically",
      "No phantom stock on the big day"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after commission, waste and refunds",
      "Sell-through by line and radius",
      "Learnings fed into the next peak"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, radius, waste and net per order. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Occasion demand and fee economics, plus a model with couriers in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A peak calendar, with Flowwow, direct and corporate decided per order type."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, photographs and cut-offs fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal collections and local identity, at shop scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Freshness, refunds and net monitored weekly, then more radius only where quality holds."
  }
];

const fitRows = [
  {
    "goal": "Win distant gift-givers",
    "fit": "Local trust and updates for buyers in another country."
  },
  {
    "goal": "Survive Valentine's",
    "fit": "Caps, stems, staff and couriers planned weeks ahead."
  },
  {
    "goal": "Cut stem waste",
    "fit": "Forecast buying and a menu the shop can repeat."
  },
  {
    "goal": "Match the photograph",
    "fit": "True size, stems and agreed substitution."
  },
  {
    "goal": "Price same-day properly",
    "fit": "Courier and peak labour in the floor."
  },
  {
    "goal": "Sell cakes and gifts too",
    "fit": "Separate lead times by category."
  },
  {
    "goal": "Protect ratings",
    "fit": "Freshness failures traced and fixed."
  },
  {
    "goal": "Keep regulars direct",
    "fit": "Marketplace for discovery, direct for loyalty."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Florist-First Thinking",
    "body": "We run Flowwow as local perishable retail, not a catalogue."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Capacity",
    "body": "No radius or peak promises hands cannot keep."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Freshness Discipline",
    "body": "The photograph treated as a contract, because it is."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Late and wilted claims monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Peaks planned while stems can still be ordered."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per order after waste drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after commission, courier and refunds — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Flowwow, direct, weddings and corporate, each used for what it is good at."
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
    "name": "City florist",
    "sub": "Flowwow — bouquets & same-day",
    "img": "/images/fdb-freshness.webp",
    "alt": "A man carrying a cardboard box of fresh produce outdoors",
    "gallery": "Radius brought back to reality",
    "challenge": "Wilted deliveries at the edge of an optimistic zone.",
    "services": "Radius, cut-off and catalogue reset with true-size photography.",
    "strategy": "Fewer, repeatable bouquets, caps on peak days.",
    "result": "Fresher deliveries and protected ratings.",
    "metrics": [
      {
        "value": "Fresher",
        "label": "Deliveries"
      },
      {
        "value": "Fewer",
        "label": "Refunds"
      },
      {
        "value": "Protected",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Bakery and gift shop",
    "sub": "Flowwow — cakes & gifts",
    "img": "/images/fdb-hero.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "gallery": "Clocks separated",
    "challenge": "Cakes promised on bouquet lead times.",
    "services": "Category lead times, transport packaging and occasion menus.",
    "strategy": "Peaks staffed early, phantom stock removed.",
    "result": "Calmer peaks and better net.",
    "metrics": [
      {
        "value": "Calmer",
        "label": "Peaks"
      },
      {
        "value": "Better",
        "label": "Net"
      },
      {
        "value": "Cleaner",
        "label": "Catalogue"
      }
    ]
  },
  {
    "name": "Multi-city gift seller",
    "sub": "Flowwow — several markets",
    "img": "/images/uk-channel-market.webp",
    "alt": "A warehouse worker reaching for boxes on tall red shelving",
    "gallery": "Country by country",
    "challenge": "One set of terms and peak dates copied across markets.",
    "services": "Eligibility, payout and calendar verified per country.",
    "strategy": "Local menus, local couriers, local prices.",
    "result": "Safer expansion.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Expansion"
      },
      {
        "value": "Local",
        "label": "Calendars"
      },
      {
        "value": "Clearer",
        "label": "Payouts"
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
    <div className="flw-card-head">
      <span className="flw-tile flw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="flw-list-card">
      <div className="flw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function FlowwowSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero flw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Flowwow Seller Management</Pill>
              <h1>Flowwow Seller Management for Florists and Local Gift Shops</h1>
              <p className="lead">Flowwow connects gift-givers — often in another city or country — with florists, bakers, plant and gift shops where the recipient actually lives. Founded in Russia and now operating across multiple markets, its footprint and seller terms differ by country and change over time, so eligibility and payouts are verified first. Then locality rules: a delivery radius you can keep fresh, bouquets that match their photographs, stems bought to forecast, and peak dates staffed weeks ahead. It is perishable local retail with an app in front of it, and we run it that way.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row flw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Flowwow audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="flw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="Rings and a necklace in a lit jewellery display case"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="flw-hero-stats">
                {heroStats.map((s) => (
                  <div className="flw-hero-stat" key={s.label}>
                    <span className="flw-hero-stat-icon">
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
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Flowwow seller challenges we solve</h2>
            <p className="lead">Most losses here are radius, waste and peak-capacity problems dressed up as marketing ones. A bouquet that arrives wilted or smaller than its photograph costs more than any advert earns.</p>
          </div>
          <div className="flw-prob-grid">
            {problems.map((pr) => (
              <article className="flw-prob-card" key={pr.title}>
                <span className="flw-tile flw-tile-orange flw-tile-lg">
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
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Flowwow services</h2>
            <p className="lead">Eight services in the order this channel judges you: eligibility and radius, a true catalogue, then perishable pricing, peaks and channel mix.</p>
          </div>
          <div className="flw-services-grid">
            {services.map((sv) => (
              <article className="flw-service-card" key={sv.num}>
                <p className="flw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="flw-closing">Selling gifts and flowers elsewhere too? Compare <Link href="/ciceksepeti-seller-management/">ÇiçekSepeti</Link>, <Link href="/etsy-shop-management/">Etsy</Link>, <Link href="/kaspi-seller-management/">Kaspi</Link> and <Link href="/ozon-seller-management/">Ozon</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Local shop operations</h2>
            <p className="lead">Daily operations for a local shop — stems to forecast, cut-offs enforced, couriers briefed, and anxious distant buyers updated first.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="flw-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a freshness-and-radius gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Bouquet, cake &amp; gift optimization</h2>
            <p className="lead">Stems, size, substitution and lead time are the listing. In flowers, a vague photograph is not a conversion leak; it is a refund.</p>
          </div>
          <div className="flw-ops-grid">
            {catalogCards.map((c) => (
              <article className="flw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="flw-closing">On many shops we review, the real cut-off lives in one florist's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Flowwow search &amp; local discovery</h2>
            <p className="lead">Discovery is occasion, recipient, city and same-day. Buyers need a local shop they can trust today, so clarity matters more than catalogue size.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="flw-closing">App search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Flowwow pricing, waste &amp; visibility</h2>
            <p className="lead">Visibility matters less than a price that survives commission, stems, waste, courier and peak labour.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="flw-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, perishable economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Floral photography &amp; creative</h2>
            <p className="lead">Photographs are the contract with someone who will never see the bouquet. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="flw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="flw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="flw-bullets-card">
            <div className="flw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="flw-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section flw-page flw-navy">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from occasion search to a doorbell rung on time</h2>
            <p className="lead">Conversion is being the local shop whose freshness is believed, windows are clear and doorbell rings on time.</p>
          </div>
          <div className="flw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="flw-journey-item">
                <h4 className="flw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right flw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="flw-conv-grid">
            {conversionCards.map((c) => (
              <article className="flw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list flw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="flw-closing flw-closing-navy">A bouquet delivered exactly as photographed is worth more than a grander picture nobody can repeat. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, freshness &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Late and wilted claims, substitutions, banking changes and refunds affect proceeds far more than views.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Valentine's, 8 March &amp; peak dates</h2>
            <p className="lead">The calendar runs on Valentine's Day, 8 March, Mother's Day in your country's date, New Year and weddings — staffed weeks ahead.</p>
          </div>
          <div className="flw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="flw-timeline-item">
                <h4 className="flw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right flw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="flw-ops-grid">
            {campaignCards.map((c) => (
              <article className="flw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="flw-closing">Peak days are won on stems and staff booked weeks earlier, not on heroics at midnight.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Flowwow growth process</h2>
            <p className="lead">Six steps, with radius and waste maths deliberately first. Promoting bouquets you cannot make fresh is effort in the wrong order.</p>
          </div>
          <div className="flw-steps-grid">
            {steps.map((st) => (
              <article className="flw-step-card" key={st.num}>
                <p className="flw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="flw-closing">Widening the radius only helps if freshness holds. Capacity and net per order come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Flowwow services by business goal</h2>
            <p className="lead">Start from the outcome: peaks survived, waste cut, or distant gift-givers won without losing regulars to commission.</p>
          </div>
          <div className="flw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`flw-compare-row${i % 2 === 1 ? " flw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Flowwow</h2>
            <p className="lead">Eight reasons you can check. Ask us which orders we would refuse on Valentine's Day, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="flw-why-grid">
            {whyUs.map((w) => (
              <article className="flw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Flowwow results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for florists, bakeries and multi-city sellers — directional outcomes only, never guaranteed orders or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="flw-case-grid">
            {cases.map((c) => (
              <article className="flw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="flw-case-sub">{c.sub}</p>
                <Image className="flw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="flw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="flw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="flw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="flw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="flw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="flw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="flw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row flw-case-btns">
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
      <section className="section flw-page">
        <div className="container">
          <div className="flw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Flowwow FAQs</h2>
            <p className="lead">Eight questions that come up in most Flowwow conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section flw-page final-cta-blue flw-cta">
        <div className="container">
          <h2>Deliver fresh, on time, exactly as photographed</h2>
          <p className="lead">Book a Flowwow audit. We will review country eligibility, payouts, radius, waste, catalogue truth, peak capacity and refunds, and tell you which orders belong here, which belong direct, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row flw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Flowwow audit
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

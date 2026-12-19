import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Afrikrea Seller Management | African Fashion Marketplace",
  description: "Afrikrea seller management for made-in-Africa fashion and design: curated listings, sizing, lead times, cross-border shipping and duties, print authenticity, and honest channel planning.",
  alternates: { canonical: "https://dazzlecommerce.com/afrikrea-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/afrikrea-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Afrikrea Seller Management | African Fashion Marketplace",
    description: "Afrikrea seller management for made-in-Africa fashion and design: curated listings, sizing, lead times, cross-border shipping and duties, print authenticity, and honest channel planning.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afrikrea Seller Management | African Fashion Marketplace",
    description: "Afrikrea seller management for made-in-Africa fashion and design: curated listings, sizing, lead times, cross-border shipping and duties, print authenticity, and honest channel planning.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What is Afrikrea, and what happened to ANKA?",
    "a": "Afrikrea began as a marketplace for fashion, art and craft made by independent creators in Africa and the diaspora, later sat inside the broader ANKA commerce business, and has since been relaunched under its original consumer name under new ownership, with ANKA retained for business-to-business payment and shipping tools. Names and structures have moved more than once, so current seller terms, payouts and shipping arrangements should be verified in writing before you build a plan on them."
  },
  {
    "q": "Who actually belongs on Afrikrea?",
    "a": "Designers and makers whose work is genuinely made in Africa or by the diaspora — garments, textiles, jewellery, accessories, art and craft with a point of view. It is a curated, story-led marketplace, not a general catalogue. Anonymous imported stock, print-on-demand basics and dropshipped lookalikes fit neither the audience nor, usually, the rules."
  },
  {
    "q": "How hard is shipping from Africa to global buyers?",
    "a": "It is the central operating problem. Courier cost, export paperwork, customs, duties and taxes in the destination, and variable transit times decide whether a beautiful garment arrives as a delight or a dispute. We model landed cost per destination, state who pays duties plainly, and never promise delivery windows the route cannot keep."
  },
  {
    "q": "How should sizing and lead times be handled?",
    "a": "With measurements, not labels. International buyers cannot try anything on, returns across borders are expensive, and many pieces are made to order or in small runs. Garment measurements, fit notes, fabric behaviour and a realistic making-plus-shipping lead time belong in every listing."
  },
  {
    "q": "How do fees generally work?",
    "a": "Expect marketplace commission and payment or shipping charges under the platform's current seller terms, which have changed as the business has changed hands and structure. We model net per piece after commission, courier, packaging, duties exposure, currency conversion and returns — cross-border postage, not commission, is usually the line that breaks the price."
  },
  {
    "q": "What about print authenticity and intellectual property?",
    "a": "Wax prints, kente, bogolan, adire and other textiles carry origin, authorship and sometimes sacred or community meaning. Say what a fabric really is, who made it and where, and do not label industrially printed cloth as handwoven or traditional when it is not. Protect your own designs with dated records, and never copy another designer's work."
  },
  {
    "q": "Can quality be consistent in small runs?",
    "a": "Consistent enough, if it is managed: approved samples, measurements checked before dispatch, finishing standards, colour-fastness and packaging that survives a long journey. Handmade variation should be explained as character; loose stitching and wrong measurements are not character."
  },
  {
    "q": "Should Afrikrea be my only channel?",
    "a": "Rarely. Given the platform's history of restructuring, treat it as a discovery and credibility channel alongside your own store and other marketplaces, keep your customer and product data portable, and avoid inventory or cash-flow commitments that assume any single platform's permanence."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Made in Africa",
    "label": "Designers & makers"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Cross-border",
    "label": "Diaspora & global buyers"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Measured",
    "label": "Fit without a fitting room"
  },
  {
    "icon": "fa-solid fa-plane",
    "value": "Landed cost",
    "label": "Courier, duties, returns"
  }
];

const heroChecks = [
  "Curated, story-led listings that prove origin: who made it, where, from what cloth, and why it costs what it costs",
  "Cross-border economics counted first — courier, duties, taxes, currency and expensive returns in every price",
  "Honest platform-risk planning after the ANKA years and relaunch: terms verified, data portable, no single-channel dependence"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Terms assumed, not verified",
    "body": "Seller, payout and shipping rules taken from old ANKA-era pages."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Duties as a surprise",
    "body": "Buyers meeting customs charges nobody mentioned at checkout."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Size labels only",
    "body": "International buyers guessing fit, then facing cross-border returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Print claims inflated",
    "body": "Industrial cloth described as handwoven or traditional."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Lead times wished",
    "body": "Made-to-order pieces promised like warehouse stock."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Courier cost ignored",
    "body": "Beautiful garments priced before postage is known."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Photographs that flatten cloth",
    "body": "Colour, drape and detail lost in poor light."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Quality checked by hope",
    "body": "Finishing and measurements never inspected before dispatch."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Story without specifics",
    "body": "African-inspired language with no maker, place or material."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One channel, all the risk",
    "body": "Cash flow built on a single restructured platform."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Returns with no policy",
    "body": "Expensive reverse shipping improvised dispute by dispute."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Currency and payout drift",
    "body": "Conversion and payout timing never reconciled."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Afrikrea Shop & Seller Management",
    "href": "/ecommerce-management/",
    "body": "Current terms verified, shop identity, payouts and performance."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Designer Catalogue & Origin",
    "body": "Garments, cloth, measurements, makers and lead times stated properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Afrikrea Search & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Garment, textile, occasion and origin terms global buyers search."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing, Duties & Landed Cost",
    "href": "/ecommerce-ppc/",
    "body": "Commission, courier, duties and currency modelled per destination."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Collections & Seasonal Timing",
    "body": "Wedding, festive, Black History and gifting moments planned around making time."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Fashion Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Colour-true cloth, drape, detail and maker story on a phone."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Listing Conversion",
    "href": "/conversion-rate-optimization/",
    "body": "Measurements, fit and delivery honesty that close distant buyers."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "href": "/ecommerce-marketing/",
    "body": "Net per piece, and honest routing between Afrikrea, Etsy, direct and wholesale."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Current seller, payout and shipping terms verified",
      "Buyer demand by garment, textile and occasion",
      "Courier and duties reality per destination"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Garment Content",
    "items": [
      "Real garment measurements and fit notes",
      "Cloth, origin and maker stated accurately",
      "Made-to-order or in-stock, with lead time",
      "Care, colour-fastness and variation explained"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shop Structure",
    "items": [
      "Collections buyers can understand",
      "Occasion, textile and price lines separated",
      "Best pieces kept available, not sold out",
      "Dead listings repriced or retired"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and returns by size and style",
      "Measurement errors traced and fixed",
      "Prices reviewed as courier rates move",
      "Wholesale interest routed properly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Samples approved, finishing standards written",
    "Measurements checked before dispatch",
    "Landed-cost pricing per destination"
  ],
  [
    "Export paperwork and packaging for long journeys",
    "Buyers updated through making and transit",
    "Duties responsibility stated before purchase"
  ],
  [
    "Commission, courier, currency and returns reconciled",
    "Reporting on net per piece and lead time",
    "Exceptions — delays, customs, damage — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Garment, textile and occasion terms",
    "Country, city and maker in the story",
    "Measurements and fabric in every listing"
  ],
  [
    "Collections refreshed before key moments",
    "A designer identity worth following",
    "Diaspora and gifting search language"
  ],
  [
    "Comparable designers tracked respectfully",
    "Trend and occasion demand watched",
    "No inflated origin or handmade claims"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion only where offered and economical",
    "Landed price fixed before visibility, always",
    "Occasion demand met with made stock, not adverts"
  ],
  [
    "Wedding, festive and gifting moments",
    "Signature pieces leading the shop",
    "Slow lines repriced, not promoted at a loss"
  ],
  [
    "Commission, courier, duties and returns in the model",
    "Budget kept honest against small-run capacity",
    "Measured on net per piece, never on likes"
  ]
];

const healthLists: string[][] = [
  [
    "Returns, disputes and ratings monitored",
    "Sizing and quality claims logged by style",
    "Copycat listings and IP misuse challenged"
  ],
  [
    "Payouts, currency and platform changes watched",
    "Customer and catalogue data kept portable",
    "Customs and courier failures documented"
  ],
  [
    "Export, tax and labelling duties kept correct",
    "Fee and policy changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of patterned garments beside sketches on a studio wall",
    "title": "Designer studio"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Garment photography"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Dresses & occasion"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over design sketches",
    "title": "Colour & cloth"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "title": "Maker at work"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Packing for export"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a fashion shopping app",
    "title": "Global buyers"
  },
  {
    "img": "/images/trk-packing.webp",
    "alt": "Hands packing a parcel beside a laptop and checklist",
    "title": "Dispatch & paperwork"
  }
];

const creativeLists: string[][] = [
  [
    "Front, back, drape and cloth close up",
    "Colour kept truthful on a phone screen",
    "Measurements shown, not just claimed",
    "Finishing and lining made visible"
  ],
  [
    "The maker and the workshop, honestly",
    "Scale and fit on a real body",
    "Packaging that signals care",
    "No filter between buyer and fabric"
  ]
];

const journeyLabels = [
  "Origin search",
  "Fit & lead time",
  "Landed price",
  "Delivered & worn"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price that survives courier and duties",
      "Signature pieces, not everything at once",
      "Occasions buyers are actually dressing for"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Measurements, cloth and maker",
      "Lead time stated before checkout",
      "Variation explained as character"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Origin claims that are true",
      "Duties responsibility made plain",
      "Disputes met with records and photographs"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Updates through making and transit",
      "Garments as described, every time",
      "Repeat buyers and diaspora loyalty"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Sample & approve",
  "Make",
  "List before moment",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Fashion Calendar",
    "items": [
      "Weddings, festive seasons, gifting and cultural moments",
      "Making time counted backwards from the date",
      "Courier capacity and holidays allowed for"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Landed-cost floors per destination",
      "Made-to-order deposits where terms allow",
      "No discounting below the cost of the cloth"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Shop Traffic",
    "items": [
      "Signature garments and maker story leading",
      "Diaspora audiences addressed specifically",
      "No phantom stock or borrowed designs"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net after commission, courier and returns",
      "Sell-through by style, size and country",
      "Learnings fed into the next collection"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Current terms, courier routes, sizing and net per piece. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Demand, duties and fee economics, plus a model with returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A collection calendar, with Afrikrea, Etsy, direct and wholesale decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Measurements, origin copy and photography fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Occasion collections and designer identity, at small-run scale."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Delays, returns and net monitored weekly, then more making only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Reach diaspora buyers",
    "fit": "Origin, occasion and maker presented for people searching home."
  },
  {
    "goal": "Stop duties disputes",
    "fit": "Landed cost and responsibility stated before purchase."
  },
  {
    "goal": "Reduce sizing returns",
    "fit": "Real measurements and fit notes on every garment."
  },
  {
    "goal": "Protect your designs",
    "fit": "Dated records, accurate cloth claims, copycats challenged."
  },
  {
    "goal": "Price small runs properly",
    "fit": "Making, courier and currency in the floor, not after it."
  },
  {
    "goal": "Sell made-to-order calmly",
    "fit": "Lead times buyers agreed to, with updates."
  },
  {
    "goal": "Build a designer name",
    "fit": "Collections and story, not random listings."
  },
  {
    "goal": "Avoid single-channel risk",
    "fit": "Afrikrea alongside direct and other marketplaces."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Designer-First Thinking",
    "body": "We run Afrikrea as curated made-in-Africa design, not a general catalogue."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Platform Risk",
    "body": "Restructuring history named plainly; terms verified before commitments."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Origin Discipline",
    "body": "Cloth and maker claims treated as the product, because they are."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Delays, customs and returns monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Collections planned while making can still happen."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Net per piece after courier drives decisions, not likes."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after duties exposure and currency — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Afrikrea, Etsy, direct and wholesale, each used for what it is good at."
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
    "name": "Occasion dress designer",
    "sub": "Afrikrea — garments & wedding",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Fit without a fitting room",
    "challenge": "Beautiful dresses returning over sizing and surprise duties.",
    "services": "Measurements, landed-cost pricing and lead-time honesty.",
    "strategy": "Occasion collections made early, duties stated plainly.",
    "result": "Fewer returns and firmer prices.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Firmer",
        "label": "Prices"
      },
      {
        "value": "Calmer",
        "label": "Delivery"
      }
    ]
  },
  {
    "name": "Textile and accessories maker",
    "sub": "Afrikrea — cloth & craft",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel in a workshop",
    "gallery": "Origin told properly",
    "challenge": "Real craft described in generic African-inspired language.",
    "services": "Maker, material and process copy with honest photography.",
    "strategy": "Signature pieces leading, variation explained.",
    "result": "Better conversion from distant buyers.",
    "metrics": [
      {
        "value": "Better",
        "label": "Conversion"
      },
      {
        "value": "Clearer",
        "label": "Origin"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Small fashion label",
    "sub": "Afrikrea — small runs",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "No single-channel dependence",
    "challenge": "All cash flow resting on one restructured platform.",
    "services": "Channel mix, portable data and net-per-piece analysis.",
    "strategy": "Afrikrea for discovery, direct and wholesale for stability.",
    "result": "Safer growth and cleaner margins.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Growth"
      },
      {
        "value": "Cleaner",
        "label": "Margins"
      },
      {
        "value": "Portable",
        "label": "Data"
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
    <div className="afk-card-head">
      <span className="afk-tile afk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="afk-list-card">
      <div className="afk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function AfrikreaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero afk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Afrikrea Seller Management</Pill>
              <h1>Afrikrea Seller Management for Made-in-Africa Fashion and Design</h1>
              <p className="lead">Afrikrea is the marketplace for fashion, art and craft by independent creators in Africa and the diaspora — relaunched under its original name after the ANKA years and a change of ownership, with ANKA retained for business payment and shipping tools. That history matters: verify current seller, payout and shipping terms before committing, and never depend on one platform alone. What has not changed is the work. Buyers are far away, cloth and origin are the product, sizing cannot be tried on, and courier, duties and lead times decide whether a remarkable garment earns a repeat customer or a dispute.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row afk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Afrikrea audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="afk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/can-ind-fashion.webp"
                  alt="Boutique interior with rails of colourful patterned garments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="afk-hero-stats">
                {heroStats.map((s) => (
                  <div className="afk-hero-stat" key={s.label}>
                    <span className="afk-hero-stat-icon">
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
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Afrikrea seller challenges we solve</h2>
            <p className="lead">Most losses here are courier, sizing and duties problems dressed up as marketing ones. Global buyers will wait for something real; they will not forgive a surprise customs bill or a dress that never had a chance of fitting.</p>
          </div>
          <div className="afk-prob-grid">
            {problems.map((pr) => (
              <article className="afk-prob-card" key={pr.title}>
                <span className="afk-tile afk-tile-orange afk-tile-lg">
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
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Afrikrea services</h2>
            <p className="lead">Eight services in the order this channel judges you: verified terms and origin, measured garments, then landed pricing, collections and channel mix.</p>
          </div>
          <div className="afk-services-grid">
            {services.map((sv) => (
              <article className="afk-service-card" key={sv.num}>
                <p className="afk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="afk-closing">Selling African design elsewhere too? Compare <Link href="/etsy-shop-management/">Etsy</Link>, <Link href="/jumia-seller-management/">Jumia</Link>, <Link href="/farfetch-seller-management/">Farfetch</Link> and <Link href="/faire-wholesale-management/">Faire</Link>, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Designer shop operations</h2>
            <p className="lead">Daily operations for small runs — samples approved, measurements checked, export paperwork right, and buyers updated through making and a long transit.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="afk-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an origin-and-measurement gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Garment, cloth &amp; measurement optimization</h2>
            <p className="lead">Maker, cloth, measurements and lead time are the listing. In cross-border fashion, a small sizing omission is not a conversion leak; it is an expensive return.</p>
          </div>
          <div className="afk-ops-grid">
            {catalogCards.map((c) => (
              <article className="afk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="afk-closing">On many shops we review, the real size chart lives in one tailor's head. Writing it down is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Afrikrea search &amp; designer discovery</h2>
            <p className="lead">Discovery is garment, textile, occasion and origin. Buyers hunt something specific and real, so accurate terms and a designer identity matter more than volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="afk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Afrikrea pricing, duties &amp; visibility</h2>
            <p className="lead">Visibility matters less than a price that survives commission, courier, duties and currency, in the country the parcel is actually going to.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="afk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, landed-cost economics are the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Fashion photography &amp; creative</h2>
            <p className="lead">Photographs must carry colour, drape and handwork across an ocean. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="afk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="afk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="afk-bullets-card">
            <div className="afk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="afk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section afk-page afk-navy">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from origin search to a garment worn</h2>
            <p className="lead">Conversion is being the designer whose origin is believed, measurements are real, landed price is clear and parcel arrives when promised.</p>
          </div>
          <div className="afk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="afk-journey-item">
                <h4 className="afk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right afk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="afk-conv-grid">
            {conversionCards.map((c) => (
              <article className="afk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list afk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="afk-closing afk-closing-navy">A true cloth story, measured properly, is worth more than African-inspired language nobody can verify. Trust quietly out-earns visibility.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, IP &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Customs delays, copycats, payout changes and returns affect proceeds far more than likes.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Weddings, festive seasons &amp; cultural moments</h2>
            <p className="lead">The calendar runs on weddings, festive seasons, gifting and cultural moments — planned backwards from making time, not forwards from hope.</p>
          </div>
          <div className="afk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="afk-timeline-item">
                <h4 className="afk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right afk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="afk-ops-grid">
            {campaignCards.map((c) => (
              <article className="afk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="afk-closing">Occasion peaks are won on garments made weeks earlier, not on sewing during the wedding week.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Afrikrea growth process</h2>
            <p className="lead">Six steps, with terms and landed-cost maths deliberately first. Promoting garments that lose money per parcel is effort spent in the wrong order.</p>
          </div>
          <div className="afk-steps-grid">
            {steps.map((st) => (
              <article className="afk-step-card" key={st.num}>
                <p className="afk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="afk-closing">Listing more styles only helps if each one pays after courier. Terms and net per piece come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Afrikrea services by business goal</h2>
            <p className="lead">Start from the outcome: diaspora buyers reached, sizing returns reduced, or a label no longer dependent on one platform.</p>
          </div>
          <div className="afk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`afk-compare-row${i % 2 === 1 ? " afk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Afrikrea</h2>
            <p className="lead">Eight reasons you can check. Ask us which pieces we would refuse to ship internationally at all, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="afk-why-grid">
            {whyUs.map((w) => (
              <article className="afk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Afrikrea results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for occasion, craft and small labels — directional outcomes only, never guaranteed sales, prices or ratings. Full write-ups on the case studies page.</p>
          </div>
          <div className="afk-case-grid">
            {cases.map((c) => (
              <article className="afk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="afk-case-sub">{c.sub}</p>
                <Image className="afk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="afk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="afk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="afk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="afk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="afk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="afk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="afk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row afk-case-btns">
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
      <section className="section afk-page">
        <div className="container">
          <div className="afk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Afrikrea FAQs</h2>
            <p className="lead">Eight questions that come up in most Afrikrea conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section afk-page final-cta-blue afk-cta">
        <div className="container">
          <h2>Sell made-in-Africa design with the maths done first</h2>
          <p className="lead">Book an Afrikrea audit. We will review current terms, courier routes, duties, sizing, cloth claims, lead times and returns, and tell you which pieces belong here, which belong direct or wholesale, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row afk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Afrikrea audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Reverb Seller Management Agency | Music Gear Marketplace Growth",
  description: "Reverb seller management for music gear shops: condition grading, listing quality, offer strategy, shipping for instruments and fee-aware pricing.",
  alternates: { canonical: "https://dazzlecommerce.com/reverb-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/reverb-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Reverb Seller Management Agency | Music Gear Marketplace Growth",
    description: "Reverb seller management for music gear shops: condition grading, listing quality, offer strategy, shipping for instruments and fee-aware pricing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reverb Seller Management Agency | Music Gear Marketplace Growth",
    description: "Reverb seller management for music gear shops: condition grading, listing quality, offer strategy, shipping for instruments and fee-aware pricing.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do Reverb seller fees work?",
    "a": "Sellers generally pay a selling fee on the total sale amount including shipping, plus a payment-processing fee, and optional promoted-listing costs if you use them. Rates and caps can change and vary by region, so we model net proceeds per instrument on the current published fees before pricing, rather than quoting a single percentage from memory."
  },
  {
    "q": "How should condition be graded?",
    "a": "Conservatively and specifically. Reverb condition grades \u2014 from brand new through mint, excellent, very good, good, fair and poor, plus non-functioning \u2014 set buyer expectations and dispute risk. A guitar graded excellent with undisclosed fret wear will come back; the same guitar graded very good with close-up photos sells and stays sold."
  },
  {
    "q": "What sells best on Reverb?",
    "a": "Recognisable guitars, basses, pedals, synths, drum gear and studio equipment with clear model, year and finish information. Vintage and limited pieces reward provenance and originality; modern gear rewards competitive pricing and fast, insured shipping."
  },
  {
    "q": "Should I accept offers?",
    "a": "Usually, with rules. Offers are how much of Reverb trades, and watchers who receive a sensible offer often buy. We set floor prices per instrument after fees, respond fast, and use timed price drops and watcher offers deliberately rather than discounting in panic."
  },
  {
    "q": "How do I ship instruments safely?",
    "a": "Detune stringed instruments, support the neck and headstock, immobilise anything loose, double-box with padding, insure for full value and require signature on high-value pieces. Most Reverb damage claims are packing failures, and we build packing standards per instrument type."
  },
  {
    "q": "What about returns and disputes?",
    "a": "Buyer protection means items significantly not as described can come back at your cost. Accurate grading, serial photos and function testing are the cheapest insurance. We track return reasons and fix listing templates where they repeat."
  },
  {
    "q": "Who owns the shop and listings?",
    "a": "You do, always. The shop, listings, feedback and sales history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Reverb alongside eBay and our own store?",
    "a": "Yes. One inventory pool can serve several channels, with pricing planned so channels do not undercut each other and sold items delisted everywhere immediately \u2014 double-selling a one-off vintage piece is the mistake to design out."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-guitar",
    "value": "Musician-led",
    "label": "Gear-literate buyers"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Graded",
    "label": "Honest condition calls"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Protected",
    "label": "Instrument-grade shipping"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Net per instrument"
  }
];

const heroChecks = [
  "Honest model first: Reverb is an open marketplace with selling and payment-processing fees — we price after fees and shipping, never on headline price alone",
  "Condition grading, serials, modifications and service history documented the way knowledgeable buyers check them",
  "Offers, watchers and price drops managed as a system, so interest converts instead of expiring"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-guitar",
    "title": "Vague listings",
    "body": "Model, year, finish and modifications missing, so knowledgeable buyers scroll past to a better-documented listing."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Optimistic grading",
    "body": "Mint claimed on played instruments, inviting returns, disputes and feedback damage."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Stock-photo listings",
    "body": "Manufacturer images on used gear, hiding exactly the wear buyers need to judge."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Fees ignored in pricing",
    "body": "Prices set on gross ambition, then selling and payment fees plus shipping quietly take the margin."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Offers left hanging",
    "body": "Watcher offers answered days later, after the buyer has bought the same pedal elsewhere."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fragile shipping",
    "body": "Single-boxed guitars and uninsured amps arriving damaged, turning profit into a claim."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Unsearchable titles",
    "body": "Brand nicknames instead of the model and year terms musicians actually type."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Panic price drops",
    "body": "Random markdowns with no floor price, training watchers to wait for the next cut."
  },
  {
    "icon": "fa-solid fa-wrench",
    "title": "Service history missing",
    "body": "Refrets, recaps, replaced parts and repairs undisclosed until a buyer asks \u2014 or returns."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One-offs double-sold",
    "body": "Unique vintage pieces sold in store and online because inventory was never synchronised."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No watcher view",
    "body": "Watchers, views and offer history ignored, so stale listings never get re-presented."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Feedback drift",
    "body": "Slow dispatch and slow replies denting the shop rating that gates buyer trust."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Reverb Shop Management",
    "body": "Shop setup, listing rhythm and the weekly trading routine once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Model, year, finish, serial and condition detail completed to dealer standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Reverb SEO & Discovery",
    "body": "Keyword research for how musicians search models, years and finishes.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promoted Listings & Offers",
    "body": "Bump and promotion spend plus offer strategy, modelled against net proceeds.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Release Management",
    "body": "Holiday demand, new-model launches and vintage-market moments planned ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Instrument Photography",
    "body": "Detail photography of wear, hardware, serials and electronics that buyers trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Watcher Optimization",
    "body": "Watcher offers, price-drop timing and listing refreshes that convert interest.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Net proceeds by category and condition grade, plus a route across gear channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": ["Keyword research from musician search behaviour", "Sold-price analysis by model, year and condition", "Fee and shipping modelling at target prices"]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": ["Titles with brand, model, year and finish clear", "Condition grade with specific wear described, not implied", "Modifications, repairs and service history stated plainly", "Serial numbers and provenance where they add value"]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": ["Variants grouped the way players filter \u2014 finish, handedness, configuration", "Category placement matched to instrument taxonomy", "Photography standards for used and vintage pieces", "New, used and vintage ranges presented distinctly"]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": ["Watcher and view tracking by listing age", "Return-reason analysis feeding grading fixes", "Stale listing refresh and re-photography cycle", "Continuous updates on a documented cycle"]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — listings, policies and brand presentation",
    "Catalogue maintenance, condition detail and seasonal refreshes included",
    "Pricing and sold-listing monitoring across gear marketplaces"
  ],
  [
    "Buyer message coordination within fast response standards",
    "Operational monitoring — dispatch time, feedback and disputes",
    "Returns handling and root-cause tracking by instrument"
  ],
  [
    "Offer and watcher-offer maintenance",
    "Performance reporting on net proceeds after fees and shipping",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from musician search behaviour",
    "Title optimization with model and year terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Photography quality as a click-through factor in grids",
    "Feedback and shop rating as standing visibility inputs"
  ],
  [
    "Price position against comparable sold listings",
    "Seasonal content refreshed ahead of holiday demand",
    "Competitor tracking across gear marketplaces and dealers"
  ]
];

const paidLists: string[][] = [
  [
    "Promoted listing spend tested by category and price band",
    "Watcher offers constructed from floor prices, not guesswork",
    "Bundle pricing for rigs, pedalboards and studio packages"
  ],
  [
    "Campaign timing built around holidays and product launches",
    "Dealer-grade creative and copy for every promotion",
    "Launch support separated from evergreen used-gear trading"
  ],
  [
    "Discount depth modelled against fees and return risk",
    "Channel-level budget split across Reverb and other gear channels",
    "Promotion measured against net proceeds, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Feedback, messages and dispute monitoring",
    "Listing status — flagged, expired or non-compliant items",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by instrument",
    "Watcher, view and offer monitoring by listing age",
    "Pricing monitoring across dealer competitors"
  ],
  [
    "Condition-grading and serial-file maintenance",
    "Holiday and launch calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Gear retail presentation"
  },
  {
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop",
    "title": "Studio & listening gear"
  },
  {
    "img": "/images/ebay-tile-infographic.webp",
    "alt": "A smartphone, mouse, keyboard and stylus on a desk",
    "title": "Specification detail"
  },
  {
    "img": "/images/ebay-tile-branding.webp",
    "alt": "A frosted cosmetic jar on stacked white stones",
    "title": "Brand presentation"
  },
  {
    "img": "/images/etsy-tile-video.webp",
    "alt": "A smartphone on a tripod set up to film outdoors",
    "title": "Demo video setup"
  },
  {
    "img": "/images/ebay-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white background",
    "title": "Measurements & scale"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Insured instrument delivery"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Dealer packing bench"
  }
];

const creativeLists: string[][] = [
  [
    "Full-instrument hero shots on clean backgrounds",
    "Wear close-ups — frets, corners, hardware, finish checking",
    "Serial, label and electronics cavity detail where relevant",
    "Scale and measurement graphics that prevent returns"
  ],
  [
    "Colour-accurate finishes under consistent lighting",
    "Demo clips for amps, pedals and synths that prove function",
    "Case, accessories and included-items photography",
    "Shop branding maintained to dealer standard"
  ]
];

const journeyLabels = [
  "Search",
  "Listing page",
  "Offer",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": ["Price against comparable sold listings", "Range architecture, new beside used and vintage", "Offer floors planned, not panicked"]
  },
  {
    "title": "Presentation",
    "items": ["Photography that survives grid comparison", "Condition and modification clarity", "Function tested and stated before purchase"]
  },
  {
    "title": "Trust",
    "items": ["Feedback and fast, knowledgeable replies", "Insured, well-packed shipping promises kept", "Returns process explained before purchase"]
  },
  {
    "title": "Retention",
    "items": ["Fresh used arrivals players return to check", "Accessory and consumable replenishment", "Grading honesty that earns the second purchase"]
  }
];

const campaignTimeline = [
  "Plan",
  "Grade & photograph",
  "Listings ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Music Retail Calendar",
    "items": ["Holiday gifting, tax-refund season and launch windows planned ahead", "Ranges built around seasonal demand", "Stock and packing capacity planned against peak demand"]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": ["Sale construction with modelled net proceeds", "Price-drop cadence by listing age, not blanket cuts", "Price monitoring across channels during events"]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": ["Promoted visibility scaled for event windows", "Photography and title refresh ahead of peak", "New-arrival support inside event traffic"]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": ["Net proceeds after fees, shipping and returns", "Sell-through quality from event buyers", "Learnings fed into the next peak plan"]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop presentation, grading accuracy, listing quality, pricing after fees, photography, shipping and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Musician keyword research, sold-price analysis, plus a net-proceeds model with fees and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the music retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix grading, photography and listing detail before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promoted listings, watcher offers and sale events timed to demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Feedback, dispatch and returns monitored weekly, then scaling \u2014 more categories, or adjacent gear channels."
  }
];

const fitRows = [
  {
    "goal": "Launch or relaunch a shop",
    "fit": "Shop setup \u2014 policies, grading standards, photography and listing templates."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management \u2014 condition detail, serials, titles and photography."
  },
  {
    "goal": "Improve search discovery",
    "fit": "Reverb SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Convert watchers into buyers",
    "fit": "Offer strategy, watcher offers and price-drop timing with floor prices."
  },
  {
    "goal": "Win holiday season",
    "fit": "Stock, content and promotion planning for gifting demand."
  },
  {
    "goal": "Protect feedback",
    "fit": "Message speed, dispatch discipline and grading honesty."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Refresh, re-photography and markdown cadence for aged listings."
  },
  {
    "goal": "Expand across gear channels",
    "fit": "Multi-channel strategy across Reverb, eBay and your own store on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-guitar",
    "title": "Music Gear Focus",
    "body": "Reverb buyers check model years, finishes and fret wear, and we build listings that answer before they ask."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fees",
    "body": "Selling and payment fees are real costs; we model net proceeds before pricing, not after the sale."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Grading Discipline",
    "body": "Condition calls treated as conversion work, not optimism."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Feedback",
    "body": "Messages, dispatch and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Holiday and launch windows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Watchers, sold prices and return reasons drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after fees and shipping \u2014 less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Reverb alongside eBay and your own store, with one-off inventory kept in harmony."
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
    "name": "Cadence Audio",
    "sub": "Reverb \u2014 studio & listening gear",
    "img": "/images/ecommerce-creative-content-cadence-audio.webp",
    "alt": "White wired earbuds arranged in loops on a white background",
    "gallery": "Cadence listing rebuild",
    "challenge": "Strong gear, thin listings: no condition detail and photography that lost every grid comparison.",
    "services": "Catalogue, photography and offer strategy.",
    "strategy": "Rebuild listings with grading and detail photography, then set watcher-offer floors after fees.",
    "result": "Conversion and watcher-to-buyer rate up, with returns down on core lines.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Steadier",
        "label": "Net proceeds"
      }
    ]
  },
  {
    "name": "Hartfield Vintage Guitars",
    "sub": "Reverb \u2014 vintage instruments",
    "img": "/images/marketplace-management-marketing-cadence-audio.webp",
    "alt": "Black over-ear headphones photographed against a grey background",
    "gallery": "Hartfield provenance listings",
    "challenge": "Valuable vintage pieces described like modern stock, with originality and repairs left for buyers to guess.",
    "services": "Provenance files, grading and pricing research.",
    "strategy": "Serial and service documentation per instrument, sold-price research by year and finish.",
    "result": "Stronger prices on documented pieces and fewer disputes after sale.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Sale prices"
      },
      {
        "value": "Fewer",
        "label": "Disputes"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Brightpath Pedal Co.",
    "sub": "Reverb \u2014 pedals & effects",
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "gallery": "Brightpath demo content",
    "challenge": "Pedals listed without demo clips or power requirements, generating questions instead of orders.",
    "services": "Content, merchandising and promotions.",
    "strategy": "Demo video, specification clarity and bundle pricing for pedalboard builds.",
    "result": "Steadier full-price sales and larger baskets through peak.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Higher",
        "label": "Watcher conversion"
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
    <div className="rvb-card-head">
      <span className="rvb-tile rvb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rvb-list-card">
      <div className="rvb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ReverbSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rvb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-guitar">Reverb Seller Management</Pill>
              <h1>Reverb Seller Management for Music Gear Shops</h1>
              <p className="lead">Reverb is the marketplace musicians actually search: new, used and vintage instruments, pedals, synths and studio gear, bought by players who know model years, finishes and what a refret does to value. That expertise cuts both ways — precise listings with honest condition grading sell at strong prices, while vague descriptions and stock photos sit under watchers who never buy. We run Reverb shops like instrument dealers: graded honestly, photographed in detail, priced after selling and payment fees, and shipped like the fragile, high-value objects they are.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rvb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Reverb audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rvb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-hero.webp"
                  alt="A retail display of headphones, audio devices and a speaker"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rvb-hero-stats">
                {heroStats.map((s) => (
                  <div className="rvb-hero-stat" key={s.label}>
                    <span className="rvb-hero-stat-icon">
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
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Reverb seller challenges we solve</h2>
            <p className="lead">Reverb rewards dealers who grade honestly and document instruments the way players check them. Most stalled shops have a listing or trust problem long before price is the issue.</p>
          </div>
          <div className="rvb-prob-grid">
            {problems.map((pr) => (
              <article className="rvb-prob-card" key={pr.title}>
                <span className="rvb-tile rvb-tile-orange rvb-tile-lg">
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
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Reverb services</h2>
            <p className="lead">Eight services covering the whole gear operation. On Reverb, grading, photography and fee-aware pricing gate everything else, so that is where the work starts.</p>
          </div>
          <div className="rvb-services-grid">
            {services.map((sv) => (
              <article className="rvb-service-card" key={sv.num}>
                <p className="rvb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rvb-closing">Selling gear elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Offer response speed and dispatch discipline are the two things that most often hold a shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rvb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Reverb.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because knowledgeable buyers judge the listing — grading, serials, modifications — before they ever message.</p>
          </div>
          <div className="rvb-ops-grid">
            {catalogCards.map((c) => (
              <article className="rvb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rvb-closing">On the last few shops we took on, most used listings had no wear close-ups at all. Adding them is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Reverb search &amp; organic visibility</h2>
            <p className="lead">Reverb discovery mixes site search, category browsing, watcher alerts and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rvb-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Reverb advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Reverb centre on promoted listings, watcher offers and sale events. Timing them to the music retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rvb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the shopfront in gear comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="rvb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rvb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rvb-bullets-card">
            <div className="rvb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rvb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rvb-page rvb-navy">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Reverb, grading clarity, photography and offer handling do much of the selling.</p>
          </div>
          <div className="rvb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rvb-journey-item">
                <h4 className="rvb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rvb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rvb-conv-grid">
            {conversionCards.map((c) => (
              <article className="rvb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rvb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rvb-closing rvb-closing-navy">A shop that only trades on price drops quietly trains watchers to wait. Building full-price credibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Feedback, dispatch performance and dispute outcomes affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The music retail calendar concentrates around holiday gifting, tax-refund season, product launches and vintage-market moments. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="rvb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rvb-timeline-item">
                <h4 className="rvb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rvb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rvb-ops-grid">
            {campaignCards.map((c) => (
              <article className="rvb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rvb-closing">Peak moments are won on catalogue and packing preparation, not last-minute price cuts. Treating holiday season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Reverb growth process</h2>
            <p className="lead">Six steps. Grading, photography and listing quality sit at the front, because nothing else can start until instruments are documented and shoppable.</p>
          </div>
          <div className="rvb-steps-grid">
            {steps.map((st) => (
              <article className="rvb-step-card" key={st.num}>
                <p className="rvb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rvb-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Reverb services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="rvb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rvb-compare-row${i % 2 === 1 ? " rvb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Reverb</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="rvb-why-grid">
            {whyUs.map((w) => (
              <article className="rvb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Reverb results &amp; case studies</h2>
            <p className="lead">Three gear sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="rvb-case-grid">
            {cases.map((c) => (
              <article className="rvb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rvb-case-sub">{c.sub}</p>
                <Image className="rvb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rvb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rvb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rvb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rvb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rvb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rvb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rvb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rvb-case-btns">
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
      <section className="section rvb-page">
        <div className="container">
          <div className="rvb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Reverb FAQs</h2>
            <p className="lead">Eight questions that come up in most Reverb conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rvb-page final-cta-blue rvb-cta">
        <div className="container">
          <h2>Find out what your shop could do on Reverb</h2>
          <p className="lead">Book a Reverb audit. We will review grading accuracy, listing quality, pricing after fees, photography, shipping and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rvb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Reverb audit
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

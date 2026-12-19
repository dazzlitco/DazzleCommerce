import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Groupon Seller Management Agency | Deals, Goods & Offer Growth",
  description: "Groupon seller management for brands and merchants: deal and Goods offer construction, honest discount economics, catalogue content, fulfilment, vouchers, returns and peak promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/groupon-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/groupon-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Groupon Seller Management Agency | Deals, Goods & Offer Growth",
    description: "Groupon seller management for brands and merchants: deal and Goods offer construction, honest discount economics, catalogue content, fulfilment, vouchers, returns and peak promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Groupon Seller Management Agency | Deals, Goods & Offer Growth",
    description: "Groupon seller management for brands and merchants: deal and Goods offer construction, honest discount economics, catalogue content, fulfilment, vouchers, returns and peak promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Groupon right for a full-price brand?",
    "a": "Often not, and we will tell you. Groupon's audience is trained to expect a substantial saving, so brands that cannot discount without damaging price integrity elsewhere usually do better on other channels. It fits clearance, excess stock, customer acquisition, experiences and ranges with genuine margin headroom."
  },
  {
    "q": "What is the difference between Groupon deals and Goods?",
    "a": "Groupon began with local deals and experiences sold as vouchers, and has also sold physical products through its Goods-style product offers. Availability, categories and the route in vary by country and over time, so we check what is actually open to your business in your market before planning anything."
  },
  {
    "q": "How do Groupon fees work?",
    "a": "Expect Groupon to take a negotiated share of the deal price rather than a single flat published tariff, on top of the discount itself. The combined effect is large, which is why we model what you actually keep per unit — after product cost, shipping and returns — before any offer is agreed."
  },
  {
    "q": "Can we cap how many deals sell?",
    "a": "Caps, validity windows and redemption terms are central controls and should be agreed up front wherever the programme allows. Uncapped volume is how a good promotion becomes a warehouse and cash-flow problem, so limits are part of the offer design, not an afterthought."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "For product offers, plan on your own fulfilment, tracking and returns unless your agreement says otherwise. For voucher deals, you handle redemption and the customer experience. Either way, delivery times and terms must be stated plainly on the offer."
  },
  {
    "q": "Will discounting on Groupon hurt our other channels?",
    "a": "It can, if the same product sits at full price elsewhere with no explanation. We separate ranges, bundles or pack sizes where possible, time offers deliberately, and watch price-matching and brand-search effects across your other channels."
  },
  {
    "q": "Who owns the Groupon merchant account?",
    "a": "You do. The merchant account, offers and customer relationships sit with your business. We operate with the access you grant, and the offer models and documentation stay with you."
  },
  {
    "q": "Can you run Groupon alongside Amazon and eBay?",
    "a": "Yes, and usually should: Groupon works best as the promotional and clearance layer in a wider channel plan, not as the whole business. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-tags",
    "value": "Deals-first",
    "label": "Discount-led audience"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Vouchers",
    "label": "Redemption to manage"
  },
  {
    "icon": "fa-solid fa-box-open",
    "value": "Goods",
    "label": "Product offers"
  },
  {
    "icon": "fa-solid fa-calculator",
    "value": "Net margin",
    "label": "Modelled before launch"
  }
];

const heroChecks = [
  "Honest model first: Groupon buyers expect a real discount, so an offer that only works at full price does not belong here — we say so before you list",
  "Every deal costed after discount depth, platform share, shipping, returns and voucher breakage assumptions, with caps set before volume surprises you",
  "Offers written so the saving is credible and the terms are unmistakable, because disappointed redeemers become refunds and bad reviews"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Discount built backwards",
    "body": "Picking a headline percentage first and discovering the loss after the deal sells."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No volume caps",
    "body": "A popular offer overselling stock, staff capacity or courier limits in a weekend."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Unbelievable savings",
    "body": "Inflated reference prices shoppers and regulators both see through."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Thin offer pages",
    "body": "One photo and two lines of copy against deals that explain exactly what is included."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Terms buried in small print",
    "body": "Validity, exclusions and delivery times discovered only after purchase."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Voucher chaos",
    "body": "Redemptions arriving faster than the team or the booking system can absorb."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "Black Friday, gifting and January value-seeking arriving with no offer ready."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unpriced",
    "body": "Bargain buyers returning at rates the deal price never allowed for."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "One-and-done customers",
    "body": "No plan to turn a discounted first order into a repeat full-price buyer."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Channel price conflicts",
    "body": "The same SKU discounted here and full price everywhere else, unexplained."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Excess stock still sitting",
    "body": "Clearance lines never bundled, re-presented or timed to demand."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No post-deal review",
    "body": "Deals repeated on instinct because net margin per offer was never calculated."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Groupon Account & Offer Management",
    "body": "Merchant setup, offer planning and the trading rhythm once deals are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Deal & Goods Listing Management",
    "body": "Titles, inclusions, terms, imagery and delivery information completed properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Groupon SEO & Discovery",
    "body": "Keyword and category work for how bargain hunters search inside Groupon.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Featured Placement",
    "body": "Seasonal events and paid visibility where eligible, costed against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak & Gifting Campaigns",
    "body": "Black Friday, Christmas gifting and January value periods planned with stock capped."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery that proves value fast, because the discount alone does not sell.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Bundle and pack-size architecture that protects margin while looking generous.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Net margin per deal, repeat rate, and Groupon's place in your wider channel mix.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Competitor deal analysis — discount depth, inclusions and price points",
      "Keyword research from deal-seeking search behaviour",
      "Category and eligibility mapping for your market"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that state the product, quantity and saving plainly",
      "What is included, and what is not, before the small print",
      "Validity, delivery times and redemption terms up front",
      "Reference prices that are real and defensible"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Bundles and pack sizes that separate Groupon from full-price channels",
      "Core offers versus clearance and seasonal heroes",
      "Variant structure shoppers can choose without confusion",
      "Caps and windows set per offer, not per account"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through and redemption tracking by offer",
      "Refund and complaint reasons feeding copy fixes",
      "Re-pricing or retiring deals that lose money quietly",
      "A documented refresh cycle for evergreen offers"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Merchant account management and offer calendar",
    "Caps, validity windows and stock checks before every launch",
    "Price monitoring across your full-price channels"
  ],
  [
    "Redemption and voucher process coordination",
    "Dispatch, tracking and delivery performance monitoring",
    "Returns and refunds handled with cause tracking"
  ],
  [
    "Customer questions answered inside Groupon standards",
    "Reporting on net margin per deal, not gross sales",
    "Weekly optimization queue ordered by money at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Titles built around the terms deal hunters type",
    "Category placement matched to how Groupon browses",
    "Attribute and inclusion completeness for filtering"
  ],
  [
    "Imagery quality as the click factor in deal grids",
    "Ratings and review volume as standing visibility inputs",
    "Saving credibility — real reference prices convert better"
  ],
  [
    "Seasonal offers refreshed ahead of gifting peaks",
    "Local relevance where deals are location-based",
    "Competitor deal tracking week by week"
  ]
];

const paidLists: string[][] = [
  [
    "Featured and sponsored visibility where eligible",
    "Event placement for Black Friday and gifting periods",
    "Email and push-worthy offers built to Groupon standards"
  ],
  [
    "Discount depth tested rather than guessed",
    "Bundles that raise basket value without deeper cuts",
    "Clearance spend separated from acquisition spend"
  ],
  [
    "Budget split between Groupon and full-price channels",
    "Creative refreshed for every major event",
    "Paid measured on net margin after platform share"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and complaint monitoring",
    "Offer status — rejected, flagged or expiring deals",
    "Redemption rates and voucher breakage tracking"
  ],
  [
    "Dispatch and delivery performance by offer",
    "Returns and refunds with cause analysis",
    "Stock against caps, checked before weekends"
  ],
  [
    "Reference-price and terms compliance",
    "Cash-flow timing on payouts versus stock bought",
    "Exception reporting, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/usa-ind-home.webp",
    "alt": "Home and living products presented for a promotional offer",
    "title": "Home & living deals"
  },
  {
    "img": "/images/usa-ind-electronics.webp",
    "alt": "Consumer electronics arranged for a value-led listing",
    "title": "Electronics offers"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Beauty and skincare products grouped as a bundle",
    "title": "Beauty bundles"
  },
  {
    "img": "/images/usa-ind-health.webp",
    "alt": "Health and wellness products on display",
    "title": "Wellness ranges"
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "Sports and fitness activity suitable for experience offers",
    "title": "Fitness & experiences"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Clothing rails prepared for a seasonal clearance offer",
    "title": "Fashion clearance"
  },
  {
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Jewellery pieces presented for a gifting promotion",
    "title": "Gifting & jewellery"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A parcel being handed to a customer at the door",
    "title": "Delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that shows quantity and value at a glance",
    "What's-included graphics that prevent disputes",
    "Size and dimension visuals for product offers",
    "Real photography for experiences, not stock gloss"
  ],
  [
    "Bundle flat-lays that justify the saving",
    "Gifting creative for Christmas and Valentine's",
    "Terms and validity designed to be read, not hidden",
    "Short clips for experience and demonstration offers"
  ]
];

const journeyLabels = [
  "Deal hunt",
  "Saving check",
  "Terms check",
  "Repeat at full price"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Discount depth set from margin, not rivals",
      "Bundles that look generous and cost less",
      "Ranges separated from full-price channels"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Value proven in the first image",
      "Inclusions and exclusions unmistakable",
      "Caps that create urgency without chaos"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Real reference prices, always",
      "Ratings protected by honest terms",
      "Refunds handled fast and fairly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Post-purchase offers at sustainable prices",
      "Email capture where the rules allow",
      "Seasonal reasons to come back"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Cost the deal",
  "Caps & terms",
  "Launch",
  "Peak",
  "Post-deal review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Deal Calendar",
    "items": [
      "Black Friday, Christmas gifting, January value and seasonal experiences",
      "Stock and staffing planned against redemption spikes",
      "Clearance timed while the product is still wanted"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Discount, bundle and pack-size construction with modelled margin",
      "Caps and validity windows agreed before launch",
      "Price conflicts with other channels checked"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Featured placement and event visibility where eligible",
      "Creative and title refresh ahead of peak",
      "New offers tested small before they scale"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Deal Truth",
    "items": [
      "Net margin after platform share, shipping and returns",
      "Repeat-purchase rate from deal buyers",
      "Keep, fix or kill decided on evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Offer economics, range fit, capacity, terms and channel conflicts. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Competitor deals, keyword research and a per-unit margin model with every cost in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month deal calendar with caps, windows and target net margin per offer."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, imagery and terms before any deal goes live."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Launch small, prove the economics, then scale into peak events."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Redemptions, returns and ratings monitored weekly; winners repeated, losers retired."
  }
];

const fitRows = [
  {
    "goal": "Clear excess stock",
    "fit": "Clearance offers costed to recover cash without training buyers to wait."
  },
  {
    "goal": "Acquire new customers",
    "fit": "Acquisition deals with a repeat-purchase plan attached, not hope."
  },
  {
    "goal": "Fill quiet capacity",
    "fit": "Experience and service offers windowed to off-peak demand."
  },
  {
    "goal": "Launch a new product",
    "fit": "Introductory bundles that buy reviews and trial at a known cost."
  },
  {
    "goal": "Win gifting season",
    "fit": "Gifting ranges, caps and delivery cut-offs planned a quarter out."
  },
  {
    "goal": "Protect full-price channels",
    "fit": "Range and bundle separation so discounts do not leak."
  },
  {
    "goal": "Fix losing deals",
    "fit": "Per-offer margin audit, then re-price, re-bundle or retire."
  },
  {
    "goal": "Expand the channel mix",
    "fit": "Groupon as the promotional layer beside Amazon, eBay and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Bargain-Buyer Focus",
    "body": "Groupon shoppers compare the saving first; we build offers for that behaviour without faking it."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fit",
    "body": "If your margin cannot carry a real discount plus platform share, we say so before you spend."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Offer Discipline",
    "body": "Caps, terms and inclusions treated as profit protection, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Honest terms and fast refunds, because deal buyers review loudly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Gifting, Black Friday and January planned well ahead, stock capped."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Redemption, returns and repeat rate drive every repeat deal."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "What you kept per unit after everything — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Groupon beside Amazon, eBay and your own store, prices kept in harmony."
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
    "name": "Home-Goods Seller",
    "sub": "Worked example — Groupon product offers",
    "img": "/images/fur-hero.webp",
    "alt": "A calm living room setting for a home-goods range",
    "gallery": "Bundle and pack-size rebuild",
    "challenge": "Excess homeware discounted SKU by SKU, undercutting the same lines at full price elsewhere.",
    "services": "Offer construction, bundles and caps.",
    "strategy": "Groupon-only bundles and pack sizes, caps per offer, delivery terms stated up front.",
    "result": "The measure of success: stock cleared at a known net recovery, with full-price channels left intact.",
    "metrics": [
      {
        "value": "Track",
        "label": "Net recovery"
      },
      {
        "value": "Track",
        "label": "Stock age"
      },
      {
        "value": "Track",
        "label": "Channel conflicts"
      }
    ]
  },
  {
    "name": "Beauty Brand",
    "sub": "Worked example — acquisition bundles",
    "img": "/images/bty-hero.webp",
    "alt": "Beauty tubes and bottles arranged on shelves",
    "gallery": "Seasonal bundle creative",
    "challenge": "A deep discount on a hero product bought one-time buyers and no repeat orders.",
    "services": "Bundles, creative and retention.",
    "strategy": "Discovery sets instead of hero-SKU cuts, with a sustainable follow-up offer for repeat purchase.",
    "result": "The measure of success: cost per acquired customer against repeat rate, not units shifted.",
    "metrics": [
      {
        "value": "Track",
        "label": "Repeat rate"
      },
      {
        "value": "Track",
        "label": "Margin per deal"
      },
      {
        "value": "Track",
        "label": "Reviews"
      }
    ]
  },
  {
    "name": "Electronics Range",
    "sub": "Worked example — peak deal events",
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and audio devices on display shelves",
    "gallery": "Peak event offer plan",
    "challenge": "Black Friday volume oversold stock, and returns arrived at rates the price never covered.",
    "services": "Caps, fulfilment planning and terms.",
    "strategy": "Capped offers, returns priced in, and dispatch capacity booked before the event.",
    "result": "The measure of success: a peak that sells out cleanly instead of refunding loudly.",
    "metrics": [
      {
        "value": "Track",
        "label": "Sell-out quality"
      },
      {
        "value": "Track",
        "label": "Returns"
      },
      {
        "value": "Track",
        "label": "Net margin"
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
    <div className="grp-card-head">
      <span className="grp-tile grp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="grp-list-card">
      <div className="grp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function GrouponSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero grp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Groupon Seller Management</Pill>
              <h1>Groupon Seller Management for Deals That Still Make Money</h1>
              <p className="lead">Groupon shoppers arrive hunting a bargain, not browsing at full price. Across local deals, experiences and Goods-style product offers, the headline discount gets the click — and quietly destroys margin when the offer was built backwards. We construct Groupon offers from the net number up: what you keep after the discount, Groupon's share, fulfilment and returns, and whether the customers a deal brings are worth having again.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row grp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Groupon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="grp-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-hero.webp" alt="A busy fulfilment and retail operation prepared for high-volume promotional orders" width={1920} height={1280} priority />
              </div>
              <div className="grp-hero-stats">
                {heroStats.map((s) => (
                  <div className="grp-hero-stat" key={s.label}>
                    <span className="grp-hero-stat-icon">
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
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Groupon seller challenges we solve</h2>
            <p className="lead">Groupon rewards offers that are genuinely good value and operationally ready for volume. Most losses here are designed in at the offer stage, long before marketing gets a chance.</p>
          </div>
          <div className="grp-prob-grid">
            {problems.map((pr) => (
              <article className="grp-prob-card" key={pr.title}>
                <span className="grp-tile grp-tile-orange grp-tile-lg">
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
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Groupon services</h2>
            <p className="lead">Eight services covering the whole Groupon operation. Offer economics and capacity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="grp-services-grid">
            {services.map((sv) => (
              <article className="grp-service-card" key={sv.num}>
                <p className="grp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="grp-closing">Selling elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Caps, redemption pace and delivery reliability are what most often turn a good deal into a bad week.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="grp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Groupon.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Offer-page work is front-loaded, because the discount earns the click and the terms decide whether the buyer stays happy.</p>
          </div>
          <div className="grp-ops-grid">
            {catalogCards.map((c) => (
              <article className="grp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="grp-closing">On the last few deal accounts we reviewed, the terms shoppers complained about were technically present and practically invisible. Moving them up is usually free rating protection.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Groupon search &amp; organic visibility</h2>
            <p className="lead">Groupon discovery mixes deal search, category browsing, location and seasonal events. A big percentage alone addresses one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="grp-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Groupon advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on featured placement, seasonal events and Groupon's own email and app surfaces where eligible. Timing beats spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="grp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation has to prove value in seconds. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="grp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="grp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="grp-bullets-card">
            <div className="grp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="grp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section grp-page grp-navy">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Groupon, credible savings and clear terms do much of the selling.</p>
          </div>
          <div className="grp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="grp-journey-item">
                <h4 className="grp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right grp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="grp-conv-grid">
            {conversionCards.map((c) => (
              <article className="grp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list grp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="grp-closing grp-closing-navy">A brand that discounts everything, always, teaches buyers never to pay full price. Fewer, better-constructed deals are often worth more than a permanent sale.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Redemption pace, refunds and ratings affect both buyer trust and your standing with Groupon.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The deal calendar concentrates around Black Friday, Christmas gifting, January value-seeking and seasonal experiences. Planning stock and capacity around them decides the year.</p>
          </div>
          <div className="grp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="grp-timeline-item">
                <h4 className="grp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right grp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="grp-ops-grid">
            {campaignCards.map((c) => (
              <article className="grp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="grp-closing">Peak deals are won on stock, caps and capacity preparation, not on the deepest cut. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Groupon growth process</h2>
            <p className="lead">Six steps. Economics sit at the front, because a deal that loses money per unit only loses more when it works.</p>
          </div>
          <div className="grp-steps-grid">
            {steps.map((st) => (
              <article className="grp-step-card" key={st.num}>
                <p className="grp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="grp-closing">Promoting a loss-making offer harder is the most expensive mistake on this platform. The maths comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Groupon services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most merchants need two of these, not eight.</p>
          </div>
          <div className="grp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`grp-compare-row${i % 2 === 1 ? " grp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Groupon</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="grp-why-grid">
            {whyUs.map((w) => (
              <article className="grp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Groupon results &amp; case studies</h2>
            <p className="lead">Three worked examples showing how we approach Groupon offers and what we measure. They are illustrations of method, not claimed client results — full write-ups of client work sit on the case studies page.</p>
          </div>
          <div className="grp-case-grid">
            {cases.map((c) => (
              <article className="grp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="grp-case-sub">{c.sub}</p>
                <Image className="grp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="grp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="grp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="grp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="grp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="grp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="grp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="grp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row grp-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section grp-page">
        <div className="container">
          <div className="grp-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Groupon FAQs</h2>
            <p className="lead">Eight questions that come up in most Groupon conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section grp-page final-cta-blue grp-cta">
        <div className="container">
          <h2>Find out whether Groupon can make you money</h2>
          <p className="lead">Book a Groupon audit. We will review offer economics, range fit, capacity, terms, imagery and channel conflicts, and tell you plainly whether a deal works for your margin — whether or not you hire us.</p>
          <div className="btn-row grp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Groupon audit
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

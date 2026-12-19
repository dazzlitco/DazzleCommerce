import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wish Seller Management Agency | Invite-Only Marketplace Growth",
  description: "Wish seller management with eyes open: invite-only onboarding, feed-led discovery, low-price catalogue economics, shipping performance, and plain guidance on Qoo10 ownership and payout risk.",
  alternates: { canonical: "https://dazzlecommerce.com/wish-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wish-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wish Seller Management Agency | Invite-Only Marketplace Growth",
    description: "Wish seller management with eyes open: invite-only onboarding, feed-led discovery, low-price catalogue economics, shipping performance, and plain guidance on Qoo10 ownership and payout risk.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wish Seller Management Agency | Invite-Only Marketplace Growth",
    description: "Wish seller management with eyes open: invite-only onboarding, feed-led discovery, low-price catalogue economics, shipping performance, and plain guidance on Qoo10 ownership and payout risk.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Wish?",
    "a": "No. Wish seller onboarding is invite-only: you apply or are invited, and Wish decides. We can prepare a credible application and catalogue, but acceptance, categories and timing sit entirely with Wish and are never guaranteed by anyone honest."
  },
  {
    "q": "Who owns Wish now, and why does it matter?",
    "a": "ContextLogic sold Wish to Singapore-based Qoo10 in 2024. Later that year, Qoo10's wider group faced widely reported seller payout delays and financial pressure in several markets. That history is exactly why we recommend capped inventory exposure, frequent payout checks and never letting Wish become your only channel."
  },
  {
    "q": "Is our money safe selling on Wish?",
    "a": "No agency can promise that, and you should walk away from one that does. We reduce the risk instead: limit stock and receivables exposure, reconcile every payout cycle, pause quickly if payments slip, and keep the same catalogue earning on other channels meanwhile."
  },
  {
    "q": "What sells on Wish?",
    "a": "Low-priced, visually obvious products: accessories, home gadgets, beauty tools, fashion accessories, novelty and value electronics. Premium brands and products that need explanation generally struggle against a feed trained on price."
  },
  {
    "q": "How do Wish fees work?",
    "a": "Plan around category-dependent commission on the order, plus your shipping, refund and penalty exposure under Wish's merchant policies. Rates and policies change, so we model net margin per product on the current terms in your account before any range is committed."
  },
  {
    "q": "Why does shipping performance matter so much?",
    "a": "Wish built its name on cheap goods and slow delivery, and has spent years tightening delivery expectations. Valid tracking, honest delivery windows and low refund rates protect your standing and visibility far more than any keyword trick."
  },
  {
    "q": "Who owns the Wish merchant account?",
    "a": "You do, always. The account, catalogue and trading history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Should Wish be our main channel?",
    "a": "In our view, no — for almost anyone. Treat it as an additional, capped value channel beside Amazon, eBay, TikTok Shop or your own store. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Seller onboarding"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "Feed-led",
    "label": "Mobile discovery"
  },
  {
    "icon": "fa-solid fa-tags",
    "value": "Low price",
    "label": "Value audience"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Capped",
    "label": "Exposure by design"
  }
];

const heroChecks = [
  "Honest model first: Wish is invite-only and owned by Qoo10, whose group has faced reported payout delays — we cap exposure and monitor payouts before we chase volume",
  "Catalogue built for a scrolling mobile feed, where the first image and the landed price decide everything in about a second",
  "Economics modelled after commission, shipping, refunds and chargebacks on low basket values, so volume never hides a loss"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No invite, no plan",
    "body": "Building a catalogue for a platform that has not accepted you yet."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Payout exposure ignored",
    "body": "Stock and receivables piling up with nobody reconciling payment cycles."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Premium products, bargain feed",
    "body": "Ranges that need explanation dying beside low-price impulse items."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "First image does nothing",
    "body": "Packshots that vanish in a fast-scrolling mobile grid."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Landed price uncompetitive",
    "body": "Shipping added late, making a cheap product look expensive."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow, untracked shipping",
    "body": "Delivery windows missed and refunds following automatically."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Policy penalties",
    "body": "Late dispatch, invalid tracking or misleading listings fined into the margin."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Refund rates unpriced",
    "body": "Low baskets where one refund wipes out several good orders."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Copycat listings",
    "body": "Titles and images identical to a hundred rival sellers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Variant confusion",
    "body": "Sizes and colours shoppers cannot tell apart on a phone."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No kill criteria",
    "body": "Losing products kept live because volume feels like progress."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Single-channel dependence",
    "body": "A business resting on one invite-only, risk-carrying platform."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Wish Account Management",
    "body": "Application support, range selection and the weekly trading rhythm once invited.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Feed-first titles, images, variants and delivery information done properly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Wish SEO & Feed Discovery",
    "body": "Keyword and category work for search plus the scrolling home feed.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Paid Visibility",
    "body": "Campaigns and sponsored placement where eligible, costed per unit.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Trend Campaigns",
    "body": "Gifting, back to school and trend windows planned around shipping times."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Scroll-stopping first images and honest scale and size visuals.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Landed-price, bundle and variant work for low baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Risk, Analytics & Expansion",
    "body": "Payout reconciliation, exposure caps and a route onto safer channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Feed and competitor analysis in your price band",
      "Keyword research from low-price search behaviour",
      "Category, policy and restricted-product mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Short titles with product, use and quantity clear",
      "Honest size, material and compatibility detail",
      "Delivery windows stated realistically, not hopefully",
      "No claims the product cannot survive in reviews"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants a phone shopper can tell apart",
      "Bundles that lift basket value above shipping pain",
      "Core value lines versus trend experiments",
      "Exposure caps set per product, not just per account"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Refund and rating tracking by listing",
      "Kill criteria applied without sentiment",
      "First-image testing on proven sellers",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Merchant account and policy compliance management",
    "Payout reconciliation every cycle, exceptions flagged same day",
    "Inventory exposure caps reviewed weekly"
  ],
  [
    "Dispatch and valid-tracking discipline",
    "Refund and chargeback cause tracking",
    "Customer questions answered inside Wish standards"
  ],
  [
    "Promotion and campaign maintenance",
    "Reporting on net margin and cash actually received",
    "A standing pause plan if payouts slip"
  ]
];

const organicLists: string[][] = [
  [
    "Titles matched to how value shoppers search",
    "Category placement and attribute completeness",
    "First-image quality as the main feed factor"
  ],
  [
    "Landed price position against identical products",
    "Ratings and refund rate as visibility inputs",
    "Delivery speed as a ranking and trust signal"
  ],
  [
    "Trend and seasonal terms refreshed early",
    "Variant clarity that prevents bad reviews",
    "Competitor tracking in your price band"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored and campaign visibility where eligible",
    "Spend only behind proven, profitable listings",
    "Gifting and seasonal event timing"
  ],
  [
    "Discount depth modelled against refunds",
    "Bundles promoted instead of single low-value items",
    "Test budgets capped like inventory exposure"
  ],
  [
    "Channel budget split favouring safer platforms",
    "Creative built for the mobile grid",
    "Paid measured on cash received, not orders placed"
  ]
];

const healthLists: string[][] = [
  [
    "Payout status — the first check, every cycle",
    "Ratings, refunds and penalty monitoring",
    "Listing status and policy flags"
  ],
  [
    "Dispatch, tracking validity and delivery times",
    "Stock and receivables exposure against caps",
    "Price position against copycat listings"
  ],
  [
    "Restricted-product and IP compliance",
    "Ownership and policy news watched, not ignored",
    "Exception reporting with a pause recommendation when needed"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Fashion accessories and clothing merchandised for a mobile feed",
    "title": "Fashion accessories"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "Jewellery pieces presented close up for a value listing",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products grouped for a bundle offer",
    "title": "Beauty tools & bundles"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A consumer electronics product shown with its key specifications",
    "title": "Value electronics"
  },
  {
    "img": "/images/uk-ind-sports.webp",
    "alt": "People using fitness equipment in a training session",
    "title": "Fitness gadgets"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Home products styled in a living space",
    "title": "Home gadgets"
  },
  {
    "img": "/images/aut-catalog.webp",
    "alt": "Automotive accessories laid out for a catalogue",
    "title": "Auto accessories"
  },
  {
    "img": "/images/iex-logistics.webp",
    "alt": "Parcels moving through an international logistics operation",
    "title": "Shipping performance"
  }
];

const creativeLists: string[][] = [
  [
    "First images that stop a scrolling thumb",
    "Scale graphics, because tiny products cause refunds",
    "What's-in-the-box and quantity visuals",
    "Colour-accurate variant imagery"
  ],
  [
    "Bundle flat-lays that justify the basket",
    "Honest before-and-after, never faked",
    "Seasonal and gifting creative",
    "Short demonstration clips for gadget lines"
  ]
];

const journeyLabels = [
  "Feed scroll",
  "Price check",
  "Delivery check",
  "Repeat bargain"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Landed price, shipping included, competitive",
      "Bundles above the shipping pain line",
      "Exposure capped per product"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First image earns the tap",
      "Size and quantity unmistakable",
      "Delivery windows honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings protected by accurate listings",
      "Refunds handled before they escalate",
      "No misleading claims, ever"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Value lines shoppers reorder",
      "Trend lines timed, then retired",
      "The same catalogue earning elsewhere"
    ]
  }
];

const campaignTimeline = [
  "Invite",
  "Test range",
  "Prove payouts",
  "Scale carefully",
  "Peak",
  "Review exposure"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Value Calendar",
    "items": [
      "Gifting, back to school, Halloween and seasonal trends",
      "Shipping cut-offs counted backwards, honestly",
      "Trend windows entered early and exited on time"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discounts modelled after commission and refunds",
      "Bundles instead of deeper single-item cuts",
      "Caps on stock and spend alike"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility behind proven listings only",
      "First-image refresh ahead of events",
      "New lines tested small inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak Truth",
    "items": [
      "Cash received versus orders placed",
      "Refund and penalty cost per campaign",
      "Exposure reset before the next push"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Invite readiness, range fit, margins, shipping and payout exposure. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Feed, competitor and keyword research, plus a per-unit model with refunds in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A capped twelve-month plan: test, prove payouts, then scale only what pays."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, images and shipping before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns timed to gifting and trends, spend behind proven lines."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Payouts, refunds and ratings monitored weekly, with safer channels built in parallel."
  }
];

const fitRows = [
  {
    "goal": "Get invited and launch",
    "fit": "Application readiness — range case, catalogue and compliance file."
  },
  {
    "goal": "Test value products cheaply",
    "fit": "Capped test ranges with kill criteria agreed up front."
  },
  {
    "goal": "Move excess low-cost stock",
    "fit": "Bundles and feed-first listings at a known net recovery."
  },
  {
    "goal": "Fix refund rates",
    "fit": "Size, quantity and delivery honesty across the catalogue."
  },
  {
    "goal": "Protect cash flow",
    "fit": "Payout reconciliation, exposure caps and a pause plan."
  },
  {
    "goal": "Win gifting season",
    "fit": "Early ranges and honest shipping cut-offs."
  },
  {
    "goal": "Reduce penalties",
    "fit": "Dispatch, tracking and policy discipline."
  },
  {
    "goal": "De-risk the business",
    "fit": "The same catalogue built onto Amazon, eBay and your store."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Feed-First Focus",
    "body": "Wish shoppers scroll; we build listings that earn the tap honestly."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Risk",
    "body": "Invite-only access and Qoo10 payout history stated plainly, not buried."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Size, quantity and delivery detail treated as refund prevention."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Watch Payouts",
    "body": "Every cycle reconciled, with a pause plan if money slips."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Gifting and trends planned around real shipping times."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Refund rate and cash received drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin and cash in the bank — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Wish as one capped channel, never the whole business."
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
    "name": "Accessories Seller",
    "sub": "Worked example — capped test range",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Fashion accessories presented for an online storefront",
    "gallery": "Feed-first listing rebuild",
    "challenge": "Hundreds of near-identical listings, weak first images and no idea which lines made money.",
    "services": "Range selection, creative and kill criteria.",
    "strategy": "A small capped test range, scroll-stopping images, bundles, and weekly payout checks.",
    "result": "The measure of success: a short list of proven lines and cash received on time, not listing count.",
    "metrics": [
      {
        "value": "Track",
        "label": "Cash received"
      },
      {
        "value": "Track",
        "label": "Refund rate"
      },
      {
        "value": "Track",
        "label": "Net per unit"
      }
    ]
  },
  {
    "name": "Gifting Range",
    "sub": "Worked example — seasonal value offers",
    "img": "/images/jwl-gifting.webp",
    "alt": "Jewellery presented as a gift",
    "gallery": "Gifting bundle creative",
    "challenge": "Seasonal products listed too late for realistic delivery, then refunded in January.",
    "services": "Campaign timing and shipping honesty.",
    "strategy": "Early gifting bundles, honest cut-offs and caps matched to dispatch capacity.",
    "result": "The measure of success: gifting orders delivered before the day, refunds kept ordinary.",
    "metrics": [
      {
        "value": "Track",
        "label": "On-time delivery"
      },
      {
        "value": "Track",
        "label": "Refunds"
      },
      {
        "value": "Track",
        "label": "Basket value"
      }
    ]
  },
  {
    "name": "Home Gadgets",
    "sub": "Worked example — de-risking a channel",
    "img": "/images/iex-hero.webp",
    "alt": "International shipping and warehouse operation",
    "gallery": "Multi-channel catalogue plan",
    "challenge": "A seller dependent on one invite-only platform for most of its revenue.",
    "services": "Risk audit and channel expansion.",
    "strategy": "Exposure caps on Wish while the same catalogue is built onto eBay and a web store.",
    "result": "The measure of success: Wish as a useful extra channel, not a single point of failure.",
    "metrics": [
      {
        "value": "Track",
        "label": "Exposure"
      },
      {
        "value": "Track",
        "label": "Channel mix"
      },
      {
        "value": "Track",
        "label": "Payout timing"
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
    <div className="wis-card-head">
      <span className="wis-tile wis-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wis-list-card">
      <div className="wis-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WishSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wis-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wish Seller Management</Pill>
              <h1>Wish Seller Management, With the Risks Stated Plainly</h1>
              <p className="lead">Wish is a mobile, feed-led, low-price marketplace — and no longer an open door. Seller onboarding is invite-only, the platform was sold by ContextLogic to Qoo10 in 2024, and Qoo10's wider group faced widely reported seller payout delays that same year. None of that makes Wish unusable, but it changes how a sensible seller uses it: limited exposure, fast-moving low-cost lines, tight shipping performance, and payouts watched like a hawk. That is the service we offer here.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wis-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wish audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wis-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/marketplace-management-marketing-hero.webp" alt="A marketplace operations team reviewing listings and orders on screen" width={1920} height={1280} priority />
              </div>
              <div className="wis-hero-stats">
                {heroStats.map((s) => (
                  <div className="wis-hero-stat" key={s.label}>
                    <span className="wis-hero-stat-icon">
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
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Wish seller challenges we solve</h2>
            <p className="lead">Wish rewards cheap, obvious products shipped reliably — and punishes sellers who ignore policies, refunds or payout exposure. Most problems here are economic before they are creative.</p>
          </div>
          <div className="wis-prob-grid">
            {problems.map((pr) => (
              <article className="wis-prob-card" key={pr.title}>
                <span className="wis-tile wis-tile-orange wis-tile-lg">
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
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Wish services</h2>
            <p className="lead">Eight services covering the whole Wish operation. Invite status, unit economics and payout risk gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wis-services-grid">
            {services.map((sv) => (
              <article className="wis-service-card" key={sv.num}>
                <p className="wis-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wis-closing">Selling elsewhere too? You should be. See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch discipline and payout reconciliation are the two things that most often decide whether Wish is worth it.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wis-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with risk controls added for Wish.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is feed-first: the first image, the landed price and honest sizing do nearly all of the selling and refund prevention.</p>
          </div>
          <div className="wis-ops-grid">
            {catalogCards.map((c) => (
              <article className="wis-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wis-closing">On the last few value catalogues we reviewed, most refunds traced back to size and quantity shoppers could not judge from the first image. Fixing that is usually free margin.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Wish search &amp; organic visibility</h2>
            <p className="lead">Wish discovery mixes the home feed, search, categories and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wis-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Wish advertising &amp; paid growth</h2>
            <p className="lead">Paid levers centre on campaign and sponsored visibility where eligible. Spending behind unproven listings is how low margins disappear.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wis-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a scrolling grid. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wis-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wis-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wis-bullets-card">
            <div className="wis-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wis-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wis-page wis-navy">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wish, landed price and delivery honesty do much of the selling.</p>
          </div>
          <div className="wis-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wis-journey-item">
                <h4 className="wis-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wis-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wis-conv-grid">
            {conversionCards.map((c) => (
              <article className="wis-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wis-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wis-closing wis-closing-navy">Volume on a low-price feed feels like progress even when each order loses a little. We would rather sell less and bank more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer, starting with money: payouts, penalties, refunds and exposure against caps.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The value calendar concentrates around gifting, back to school and trend windows — all of them governed by realistic shipping times.</p>
          </div>
          <div className="wis-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wis-timeline-item">
                <h4 className="wis-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wis-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wis-ops-grid">
            {campaignCards.map((c) => (
              <article className="wis-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wis-closing">Peak is won on early ranges and honest cut-offs, not last-minute discounts that arrive after the occasion.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Wish growth process</h2>
            <p className="lead">Six steps. Invite readiness and risk sit at the front, because scaling before payouts are proven is the expensive mistake.</p>
          </div>
          <div className="wis-steps-grid">
            {steps.map((st) => (
              <article className="wis-step-card" key={st.num}>
                <p className="wis-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wis-closing">Scaling stock before payout cycles are proven is the mistake this process exists to prevent.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Wish services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="wis-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wis-compare-row${i % 2 === 1 ? " wis-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Wish</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wis-why-grid">
            {whyUs.map((w) => (
              <article className="wis-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Wish results &amp; case studies</h2>
            <p className="lead">Three worked examples showing how we approach Wish and what we measure. They are illustrations of method, not claimed client results — full write-ups of client work sit on the case studies page.</p>
          </div>
          <div className="wis-case-grid">
            {cases.map((c) => (
              <article className="wis-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wis-case-sub">{c.sub}</p>
                <Image className="wis-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wis-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wis-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wis-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wis-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wis-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wis-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wis-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wis-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section wis-page">
        <div className="container">
          <div className="wis-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Wish FAQs</h2>
            <p className="lead">Eight questions that come up in most Wish conversations, including the uncomfortable ones. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wis-page final-cta-blue wis-cta">
        <div className="container">
          <h2>Find out whether Wish is worth the risk for you</h2>
          <p className="lead">Book a Wish audit. We will review invite readiness, range fit, unit economics, shipping, refunds and payout exposure, and tell you plainly whether to proceed — whether or not you hire us.</p>
          <div className="btn-row wis-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Wish audit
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

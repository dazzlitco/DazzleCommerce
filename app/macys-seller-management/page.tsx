import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Macy's Marketplace Seller Management Agency | US Department Store Growth",
  description: "Macy's Marketplace seller management for US fashion, beauty and home brands: curated onboarding readiness, department-store catalogue content, fulfilment and returns standards, promotions and retail media.",
  alternates: { canonical: "https://dazzlecommerce.com/macys-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/macys-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Macy's Marketplace Seller Management Agency | US Department Store Growth",
    description: "Macy's Marketplace seller management for US fashion, beauty and home brands: curated onboarding readiness, department-store catalogue content, fulfilment and returns standards, promotions and retail media.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Macy's Marketplace Seller Management Agency | US Department Store Growth",
    description: "Macy's Marketplace seller management for US fashion, beauty and home brands: curated onboarding readiness, department-store catalogue content, fulfilment and returns standards, promotions and retail media.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};


const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Macy's Marketplace?",
    "a": "No. It is a curated program for selected brands and sellers whose range fits the Macy's fashion, beauty and home architecture. We build the brand-fit case, catalogue and operations file so you present credibly if invited or reviewed, but acceptance is never guaranteed."
  },
  {
    "q": "What do we need to sell on Macy's Marketplace in the US?",
    "a": "Plan for a US business entity, US tax and banking setup, product compliance and labelling for your category, and fulfilment and returns handling that meet Macy's delivery and service standards. We map the requirements for your range first."
  },
  {
    "q": "How do Macy's Marketplace fees work?",
    "a": "Expect category-dependent referral or commission fees, plus your own fulfilment, returns and any advertising or promotional costs under the terms offered to you. There is no single published tariff, so we model net margin per SKU on the actual terms before committing range."
  },
  {
    "q": "What categories fit Macy's best?",
    "a": "Apparel and shoes, beauty and fragrance, jewellery and watches, handbags and accessories, home and bedding, kitchen and dining, and seasonal gifting with strong brand presentation. Ranges with no department-store relevance rarely fit, and we will say so early."
  },
  {
    "q": "Who handles fulfilment and returns?",
    "a": "Marketplace orders are fulfilled to the delivery promise on the listing, from your warehouse or a third-party provider, and returns must meet Macy's standards for speed and condition. Fashion returns need size-and-fit work up front, not just a returns label."
  },
  {
    "q": "Why are our products visible but not converting?",
    "a": "Usually fit and presentation gaps: missing size guidance, fabric or shade detail, imagery that never shows the product worn or in a room, or delivery terms that lose against first-party lines. Department-store shoppers compare presentation as much as price."
  },
  {
    "q": "Who owns the Macy's Marketplace account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Macy's alongside Nordstrom, Amazon and Walmart?",
    "a": "Yes. One catalogue and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels complement rather than undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "Invite-only",
    "label": "Curated onboarding"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Department store",
    "label": "US shopper trust"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Seasonal",
    "label": "Holiday & event peaks"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Full-price sell-through"
  }
];

const heroChecks = [
  "Honest model first: Macy's Marketplace is curated and invite-led — acceptance, category access and timing sit with Macy's, and we never guarantee an invitation",
  "Listings built for department-store comparison — size, fit, fabric, shade and care detail clear before the shopper commits",
  "Pricing modelled after referral fees, fulfilment, returns and promotional funding, so a holiday event is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No invitation strategy",
    "body": "Waiting for an invite with no brand-fit case, range story or operations file ready to show."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing labelling, safety or ingredient documentation stalling seller review."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Brand jargon instead of the style, size and occasion terms US shoppers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Flat packshots beside styled department-store content, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Ship times that do not match the promise on the listing, especially before holidays."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Holiday peak missed",
    "body": "Black Friday and the gift season arriving with no stock, content or promo plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size-and-fit fashion returns unplanned in pricing and content."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing, shade and delivery questions answered late, costing ratings and repeat sales."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sizes and shades out of stock in peak while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "End-of-season lines never marked down or re-presented as collections refresh."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Completing pieces unattached",
    "body": "Accessories, care products and gift wrap never merchandised with the main item."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Macy's Account Management",
    "body": "Invitation readiness, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, sizing, fabric, shade and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Macy's SEO & Discovery",
    "body": "Keyword research for how US shoppers search styles, occasions and brands.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Holiday, Black Friday and seasonal events planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled imagery, size graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, accessory attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across US retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from US shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, attribute and labelling requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, style, size and occasion clear",
      "Full fabric, fit, shade, dimensions and care detail",
      "Size guidance, ingredients and what-is-in-the-box information",
      "Copy written for shoppers comparing across US department stores"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, shade",
      "Category placement matched to Macy's range architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, size and price band",
      "Returns-reason analysis feeding size and content fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — invitation file, range and brand presentation",
    "Catalogue maintenance, sizing and seasonal refreshes included",
    "Pricing and competitor monitoring across US department-store retail"
  ],
  [
    "Customer service coordination within retail response standards",
    "Operational monitoring — dispatch, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from US shopper search behaviour",
    "Title optimization with style and occasion terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable US department-store ranges",
    "Seasonal content refreshed ahead of holiday events",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle and gift-set pricing that lifts basket value"
  ],
  [
    "Campaign timing built around holiday, Black Friday and seasonal events",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Macy's and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch and delivery performance tracking"
  ],
  [
    "Returns tracking with size-and-fit cause analysis",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across US department-store competitors"
  ],
  [
    "Labelling, ingredient and product-data maintenance",
    "Sale-event and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel presentation"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty ranges"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of patterned garments beside sketches on a studio wall",
    "title": "Fashion collections"
  },
  {
    "img": "/images/usa-ind-jewelry.webp",
    "alt": "Gold bracelets and rings displayed on stands in a jewellery boutique",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty routines"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Mobile shopping"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel beauty bottles and jars on wooden shelves",
    "title": "Fragrance & skincare"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Fine jewellery"
  }
];

const creativeLists: string[][] = [
  [
    "Styled hero imagery, not just packshots",
    "Size, fit and shade graphics that prevent returns",
    "Fabric, ingredient and care visuals",
    "Lifestyle and occasion context for seasonal lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Holiday and gift-season campaign creative",
    "Brand presentation maintained to department-store standard",
    "Short styling clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Fit & shade check",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable US department-store ranges",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fabric and shade clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Delivery promises kept before holidays",
      "Returns process explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal collections shoppers return for",
      "Beauty and care replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Retail Calendar",
    "items": [
      "Black Friday, holiday gifting and seasonal events planned ahead",
      "Ranges built around occasion and gift demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across US channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-collection support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next season plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Invitation readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor range analysis, plus a margin model with fees, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the US retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and sizing detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get invited and launch",
    "fit": "Invitation readiness — brand-fit case, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — sizing, fabric, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Macy's SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win holiday season",
    "fit": "Stock, content and deal planning for Black Friday and gifting peaks."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, delivery discipline and returns handled well."
  },
  {
    "goal": "Clear end-of-season lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Macy's, Nordstrom, Amazon and Walmart on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "title": "Department Store Focus",
    "body": "Macy's shoppers compare presentation, fit and trust, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Invitations",
    "body": "Acceptance sits with Macy's; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Fit & Shade Discipline",
    "body": "Sizing and product data treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates gift buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Holiday Calendar Discipline",
    "body": "Black Friday and gifting peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Macy's alongside Nordstrom, Amazon and Walmart, with catalogue and pricing kept in harmony."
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
    "name": "Atelier North",
    "sub": "Macy's Marketplace — apparel",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Atelier sizing rebuild",
    "challenge": "Strong collection, thin content: no size guidance or fabric detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and seasonal planning.",
    "strategy": "Rebuild listings with full sizing and styled imagery, then plan holiday stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core lines.",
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
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Sabaa Beauty",
    "sub": "Macy's Marketplace — skincare",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "gallery": "Sabaa seasonal range edit",
    "challenge": "Slow shades tying up cash and gift moments missed because sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Shade-level markdown cadence, gift sets planned ahead, and bundle offers on aged stock.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Casa Home",
    "sub": "Macy's Marketplace — home & bedding",
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "gallery": "Casa event creative",
    "challenge": "Sales only on sale events, with completing pieces unattached and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Accessory attachment, peak availability planning, and promotion timing matched to the retail calendar.",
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
        "label": "Peak availability"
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
    <div className="mac-card-head">
      <span className="mac-tile mac-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mac-list-card">
      <div className="mac-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MacysSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mac-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Macy's Marketplace Seller Management</Pill>
              <h1>Macy's Marketplace Seller Management for Fashion & Home Brands</h1>
              <p className="lead">Macy's Marketplace extends the Macy's assortment online for US shoppers buying apparel, shoes, beauty, jewellery, home and seasonal gifts under a department-store name they already trust. It is curated and invite-led rather than open sign-up: brand and category fit, a US selling entity and service standards decide who trades. We prepare brands for that review and run the catalogue to department-store standard.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mac-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Macy's audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mac-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mac-hero-stats">
                {heroStats.map((s) => (
                  <div className="mac-hero-stat" key={s.label}>
                    <span className="mac-hero-stat-icon">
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
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Macy's Marketplace seller challenges we solve</h2>
            <p className="lead">Macy's rewards brands that fit its department-store architecture and can match its presentation and service standards. Most stalled sellers have an invitation, fit or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="mac-prob-grid">
            {problems.map((pr) => (
              <article className="mac-prob-card" key={pr.title}>
                <span className="mac-tile mac-tile-orange mac-tile-lg">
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
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Macy's Marketplace services</h2>
            <p className="lead">Eight services covering the whole US department-store operation. On Macy's Marketplace, acceptance, presentation depth and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mac-services-grid">
            {services.map((sv) => (
              <article className="mac-service-card" key={sv.num}>
                <p className="mac-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mac-closing">Selling in the US elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and delivery and returns reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mac-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Macy's Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and presentation-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="mac-ops-grid">
            {catalogCards.map((c) => (
              <article className="mac-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mac-closing">On the last few fashion brands we took on, most listings had no size guidance or fabric information. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Macy's Marketplace search &amp; organic visibility</h2>
            <p className="lead">Macy's discovery mixes site search, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mac-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Macy's Marketplace advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Macy's centre on sale events, holiday promotions and sponsored visibility where eligible. Timing them to the US retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mac-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in department-store comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mac-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mac-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mac-bullets-card">
            <div className="mac-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mac-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mac-page mac-navy">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Macy's, fit clarity, price and presentation do much of the selling.</p>
          </div>
          <div className="mac-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mac-journey-item">
                <h4 className="mac-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mac-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mac-conv-grid">
            {conversionCards.map((c) => (
              <article className="mac-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mac-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mac-closing mac-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar concentrates around Black Friday, holiday gifting and seasonal events. Planning range, stock and delivery capacity around them decides a large share of the year.</p>
          </div>
          <div className="mac-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mac-timeline-item">
                <h4 className="mac-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mac-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mac-ops-grid">
            {campaignCards.map((c) => (
              <article className="mac-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mac-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Macy's Marketplace growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="mac-steps-grid">
            {steps.map((st) => (
              <article className="mac-step-card" key={st.num}>
                <p className="mac-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mac-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Macy's Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mac-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mac-compare-row${i % 2 === 1 ? " mac-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Macy's Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mac-why-grid">
            {whyUs.map((w) => (
              <article className="mac-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Macy's Marketplace results &amp; case studies</h2>
            <p className="lead">Three fashion, beauty and home brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mac-case-grid">
            {cases.map((c) => (
              <article className="mac-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mac-case-sub">{c.sub}</p>
                <Image className="mac-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mac-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mac-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mac-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mac-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mac-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mac-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mac-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mac-case-btns">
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
      <section className="section mac-page">
        <div className="container">
          <div className="mac-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Macy's Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Macy's Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mac-page final-cta-blue mac-cta">
        <div className="container">
          <h2>Find out what your brand could do on Macy's Marketplace</h2>
          <p className="lead">Book a Macy's audit. We will review invitation readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mac-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Macy's audit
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

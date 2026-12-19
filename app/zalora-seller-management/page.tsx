import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zalora Seller Management Agency | Curated Fashion in Southeast Asia",
  description: "Zalora seller management for approved fashion and beauty brands: curated application support, localised catalogues, sizing and returns, campaigns and fulfilment across Southeast Asia.",
  alternates: { canonical: "https://dazzlecommerce.com/zalora-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zalora-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zalora Seller Management Agency | Curated Fashion in Southeast Asia",
    description: "Zalora seller management for approved fashion and beauty brands: curated application support, localised catalogues, sizing and returns, campaigns and fulfilment across Southeast Asia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zalora Seller Management Agency | Curated Fashion in Southeast Asia",
    description: "Zalora seller management for approved fashion and beauty brands: curated application support, localised catalogues, sizing and returns, campaigns and fulfilment across Southeast Asia.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Zalora?",
    "a": "No. Zalora is a curated fashion and lifestyle retailer: brands apply or are invited, and range, brand fit, pricing and presentation are reviewed before anything is listed. We prepare a credible application and catalogue, but acceptance, markets and any start date sit entirely with Zalora and are never guaranteed."
  },
  {
    "q": "Which markets does Zalora cover?",
    "a": "Zalora trades across Southeast Asia and beyond, with markets that have included Singapore, Malaysia, Indonesia, the Philippines, Hong Kong and Taiwan. Coverage and seller eligibility change, so we confirm the current market list and where your brand can realistically trade before building a plan."
  },
  {
    "q": "Who fulfils Zalora orders?",
    "a": "It depends on the arrangement and market — platform-supported fulfilment and seller fulfilment models have both been used, with returns handling central either way. We model the operational and margin consequences of the model you are offered rather than assuming one."
  },
  {
    "q": "How do Zalora fees work?",
    "a": "Plan around category-dependent commission under the terms Zalora offers you, plus fulfilment, delivery, campaign and returns costs. Rates are not one flat published tariff for every brand, so we model net margin per style on your actual terms before a range is committed."
  },
  {
    "q": "Why are returns such a big deal here?",
    "a": "Fashion bought online is returned for fit more than for quality, and size expectations differ across the region. Measured size charts, model sizing, fabric detail and honest imagery prevent more returns than any policy wording, and the remaining rate belongs in your pricing."
  },
  {
    "q": "Do we need local entities, labelling or registrations?",
    "a": "Possibly, depending on market and category — cosmetics registration, textile labelling, import and tax arrangements all vary. We map the requirements for your category and markets early, because discovering them after stock ships is the expensive version."
  },
  {
    "q": "Who owns the Zalora account and catalogue?",
    "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Zalora alongside Lazada and Shopee?",
    "a": "Yes. One catalogue and stock pool can serve several regional channels, with range and pricing planned so a curated fashion presence is not undercut by a discount listing elsewhere. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Approved brands only"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "SEA",
    "label": "Regional fashion audience"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Sizing",
    "label": "Returns decided here"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Returns",
    "label": "Planned, not feared"
  }
];

const heroChecks = [
  "Honest model first: Zalora is a curated fashion retailer, not an open marketplace — brand fit, range and presentation decide acceptance, and Zalora makes that call",
  "Catalogues localised market by market, with sizing, fabric and fit detail that prevents the returns fashion is famous for",
  "Margin modelled after category commission, fulfilment, promotions and returns, so a busy sale event is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Approaching a curated fashion retailer with a generic catalogue and no brand, range or market case."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Sizing that creates returns",
    "body": "Home-market size charts pasted in, while fit expectations differ across Southeast Asia."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "One catalogue for every market",
    "body": "The same copy, prices and seasons pushed to Singapore, Malaysia, Indonesia and the Philippines alike."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the fashion bar",
    "body": "Flat supplier packshots beside styled editorial photography, losing every grid comparison."
  },
  {
    "icon": "fa-solid fa-cloud-sun",
    "title": "Wrong-season ranges",
    "body": "Heavy autumn stock sent to tropical markets because the range plan followed a northern calendar."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on sale events because full-price listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Regional peaks missed",
    "body": "11.11, 12.12, Ramadan and Lunar New Year arriving with no stock or campaign plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fashion return rates unplanned in pricing, sizing content and stock decisions."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Size-curve gaps",
    "body": "Core sizes sold out in peak while fringe sizes tie up cash for a season."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance surprises",
    "body": "Labelling, cosmetics registration or import requirements discovered after stock has shipped."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down or re-presented, cash stuck after the season ends."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Outfits unmerchandised",
    "body": "Shoes, bags and accessories never presented with the clothing they complete."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zalora Account Management",
    "body": "Application case, range planning and the weekly trading rhythm once your brand is approved and live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, size charts, fabric detail and imagery completed to fashion-retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zalora SEO & Discovery",
    "body": "Keyword research for how shoppers in each market search for brands, styles and occasions.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Retail Media",
    "body": "Sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional Peak Management",
    "body": "11.11, 12.12, Ramadan, Lunar New Year and paydays planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled on-model and flat-lay imagery that survives comparison with editorial brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Sizing clarity, outfit merchandising and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by market, size and season, plus a route across regional channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research per market, not one English list",
      "Competitor brand, price and size-curve analysis",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, style, fit and key fabric clear",
      "Measured size charts in local conventions, model sizing stated",
      "Fabric, care, lining and transparency detail shoppers ask about",
      "Occasion and climate copy written for tropical markets"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, fit",
      "Category placement matched to Zalora fashion architecture",
      "Imagery standards for editorial comparison",
      "Core lines separated from seasonal and promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by market, size and price band",
      "Returns-reason analysis feeding sizing and content fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand presentation, range and market plan",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing monitoring across regional fashion retail"
  ],
  [
    "Customer service coordination within platform standards",
    "Operational monitoring — dispatch, delivery, cancellations and ratings",
    "Returns handling and root-cause tracking by style and size"
  ],
  [
    "Campaign and sale-event maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research per market and language",
    "Title optimization with brand, style and occasion terms",
    "Attribute completeness, which feeds fashion filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable regional brands",
    "Seasonal content refreshed ahead of regional peaks",
    "Competitor tracking across Southeast Asian fashion channels"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle and outfit pricing that attaches accessories"
  ],
  [
    "Campaign timing built around 11.11, 12.12, Ramadan and paydays",
    "Editorial-grade creative for every event",
    "New-collection support separated from clearance"
  ],
  [
    "Discount depth modelled against commission, fulfilment and returns",
    "Budget split by market, not spread evenly by habit",
    "Promotions measured on net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant styles",
    "Dispatch, delivery and cancellation tracking"
  ],
  [
    "Returns tracking with cause analysis by style and size",
    "Size-curve and sell-through monitoring",
    "Pricing monitoring across regional competitors"
  ],
  [
    "Labelling and product compliance maintenance",
    "Regional campaign calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a cream shirt, wallet, glasses, watch and suede clog",
    "title": "Styled flat-lay imagery"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded teal sweatshirt, cap, sunglasses and navy sneakers on coral",
    "title": "Colour-led range edits"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Black t-shirt, grey slip-on shoes, wallet, sunglasses and watch on dark slate",
    "title": "Menswear presentation"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare tubes, pumps and dropper bottles on shelves",
    "title": "Beauty range imagery"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold rings and bracelets displayed on stands in a jewellery boutique",
    "title": "Accessories & jewellery"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked inside an open cardboard box",
    "title": "Returns-ready packaging"
  },
  {
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model seated in a photo studio beside lighting equipment",
    "title": "On-model studio shoots"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A hand holding a phone showing a grid of clothing products in a mall",
    "title": "Mobile-first merchandising"
  }
];

const creativeLists: string[][] = [
  [
    "On-model hero imagery, not just packshots",
    "Size and fit graphics that prevent returns",
    "Fabric and detail close-ups",
    "Lifestyle context for tropical, everyday wear"
  ],
  [
    "Colour-accurate imagery across every variant",
    "11.11, Ramadan and Lunar New Year campaign creative",
    "Brand presentation held to curated-retail standard",
    "Short fit and movement clips for key styles"
  ]
];

const journeyLabels = [
  "Browse & discover",
  "Size check",
  "Sale or payday",
  "Repeat collection"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable regional brands, delivery included",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives editorial grid comparison",
      "Measured sizing and fabric clarity",
      "Core sizes kept available in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity and brand presentation kept impeccable",
      "Ratings and responsive customer care",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New collections shoppers return for",
      "Beauty and basics replenishment",
      "Payday and sale-event habits built deliberately"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "11.11 / 12.12",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional Fashion Calendar",
    "items": [
      "11.11, 12.12, Ramadan, Lunar New Year and paydays planned ahead",
      "Ranges built for tropical climates and local occasions",
      "Stock and fulfilment capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by style and size, not blanket cuts",
      "Price monitoring across regional channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New collections introduced inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, fulfilment and returns",
      "Sell-through quality by market and size",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Application readiness, brand fit, catalogue, sizing, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Per-market keyword and competitor research, plus a margin model with commission, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the regional fashion calendar, with named owners and targets."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, sizing and imagery before pushing campaigns."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and visibility timed to regional peaks and paydays."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, returns and size curves monitored weekly, then scaling into more markets or categories."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — brand case, range and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — sizing, attributes, imagery and variants."
  },
  {
    "goal": "Reduce fashion returns",
    "fit": "Measured size charts, fit detail and returns-reason fixes."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus campaigns, in that order."
  },
  {
    "goal": "Win 11.11 and 12.12",
    "fit": "Stock, content and offer planning well ahead of peak."
  },
  {
    "goal": "Enter a new SEA market",
    "fit": "Localised range, pricing, language and compliance per market."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence and re-presentation for aged styles."
  },
  {
    "goal": "Expand regionally",
    "fit": "Multi-channel strategy across Zalora, Lazada and Shopee on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion First",
    "body": "Sizing, fabric, fit and seasonality treated as the core work, not catalogue admin."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Zalora; we prepare your brand properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Market by Market",
    "body": "Singapore is not Indonesia and Malaysia is not the Philippines — range, price and copy are localised."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "We Plan Returns",
    "body": "Return rates modelled into pricing and sizing content from day one."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Regional Calendar Discipline",
    "body": "11.11, 12.12, Ramadan and Lunar New Year planned well ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by size, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Zalora alongside Lazada, Shopee and your own store, with pricing kept in harmony."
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
    "name": "Maren Studio",
    "sub": "Zalora — womenswear",
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned dresses and shirts in a bright fashion studio",
    "gallery": "Maren seasonal range edit",
    "challenge": "Strong label, home-market sizing and packshots that lost beside editorial brands, with returns concentrated in two fits.",
    "services": "Catalogue, sizing and campaign planning.",
    "strategy": "Rebuild listings with measured local size charts and styled imagery, then plan 11.11 stock a quarter out.",
    "result": "Conversion and peak sell-through up, with returns down on core fits.",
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
    "name": "Lumière Skin",
    "sub": "Zalora — beauty",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tube, jade roller, orange jar and perfume bottle on striped cloth",
    "gallery": "Lumière beauty presentation",
    "challenge": "Slow variants tying up cash and gifting moments missed because seasonal sets were never ready or registered in time.",
    "services": "Range operations, compliance planning and analytics.",
    "strategy": "Variant-level markdown cadence, gifting ranges planned ahead, and registration timelines built into the calendar.",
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
    "name": "Kite & Co.",
    "sub": "Zalora — accessories",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling creator seated at home in front of a camera on a tripod",
    "gallery": "Kite campaign content",
    "challenge": "Sales only on sale events, with accessories never merchandised as outfits and core colours unavailable in peak.",
    "services": "Merchandising, availability and campaigns.",
    "strategy": "Outfit presentation, peak availability planning, and campaign timing matched to paydays and regional peaks.",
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
    <div className="zlo-card-head">
      <span className="zlo-tile zlo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zlo-list-card">
      <div className="zlo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZaloraSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zlo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">Zalora Seller Management</Pill>
              <h1>Zalora Seller Management for Fashion Brands in Southeast Asia</h1>
              <p className="lead">Zalora is Southeast Asia's curated fashion and lifestyle retailer, putting approved clothing, footwear, accessories and beauty brands in front of shoppers who came specifically for style. That curation is the opportunity and the bar: brand fit, tropical-appropriate ranges, sizing accuracy and editorial presentation decide who is accepted and who sells. We prepare brands for that bar and run the catalogue market by market, not as one averaged region.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zlo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zalora audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zlo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful clothing in a fashion store with a steel staircase and sketched figures on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zlo-hero-stats">
                {heroStats.map((s) => (
                  <div className="zlo-hero-stat" key={s.label}>
                    <span className="zlo-hero-stat-icon">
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
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zalora seller challenges we solve</h2>
            <p className="lead">Zalora rewards brands that look at home beside international labels and size honestly for local shoppers. Most stalled brands have an application, sizing or seasonality problem long before price is the issue.</p>
          </div>
          <div className="zlo-prob-grid">
            {problems.map((pr) => (
              <article className="zlo-prob-card" key={pr.title}>
                <span className="zlo-tile zlo-tile-orange zlo-tile-lg">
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
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zalora services</h2>
            <p className="lead">Eight services covering the whole regional fashion operation. Approval, catalogue depth and returns capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zlo-services-grid">
            {services.map((sv) => (
              <article className="zlo-service-card" key={sv.num}>
                <p className="zlo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zlo-closing">Selling elsewhere in Southeast Asia too? See <Link href="/platforms/">all platforms we support</Link> for the wider regional picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Core-size availability in peak and returns handling are the two things that most often hold a fashion brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zlo-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zalora.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated approval and comparison with editorial brands both judge the listing before the shopper does.</p>
          </div>
          <div className="zlo-ops-grid">
            {catalogCards.map((c) => (
              <article className="zlo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zlo-closing">On the last few fashion brands we took on, most listings carried a home-market size chart nobody had measured. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zalora search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes site search, category and brand browsing, sale events and seasonal edits. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zlo-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zalora advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to 11.11, paydays and Ramadan matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zlo-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your label sits beside international brands. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zlo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zlo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zlo-bullets-card">
            <div className="zlo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zlo-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zlo-page zlo-navy">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Zalora, sizing confidence, imagery and price do much of the selling.</p>
          </div>
          <div className="zlo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zlo-journey-item">
                <h4 className="zlo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zlo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zlo-conv-grid">
            {conversionCards.map((c) => (
              <article className="zlo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zlo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zlo-closing zlo-closing-navy">A brand that only trades on sale events quietly trains shoppers to wait. Building full-price visibility between peaks is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zlo-page">
        <div className="container">
          <div className="zlo-head">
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
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The regional calendar concentrates around 11.11, 12.12, Ramadan, Lunar New Year and paydays. Planning range, stock and fulfilment around them decides a large share of the year.</p>
          </div>
          <div className="zlo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zlo-timeline-item">
                <h4 className="zlo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zlo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zlo-ops-grid">
            {campaignCards.map((c) => (
              <article className="zlo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zlo-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zalora growth process</h2>
            <p className="lead">Six steps. Approval, brand fit and catalogue quality sit at the front, because nothing else can start until Zalora accepts the brand and styles are shoppable.</p>
          </div>
          <div className="zlo-steps-grid">
            {steps.map((st) => (
              <article className="zlo-step-card" key={st.num}>
                <p className="zlo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zlo-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zalora services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="zlo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zlo-compare-row${i % 2 === 1 ? " zlo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zalora</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zlo-why-grid">
            {whyUs.map((w) => (
              <article className="zlo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zalora results &amp; case studies</h2>
            <p className="lead">Three fashion and beauty brands in Southeast Asia with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zlo-case-grid">
            {cases.map((c) => (
              <article className="zlo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zlo-case-sub">{c.sub}</p>
                <Image className="zlo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zlo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zlo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zlo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zlo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zlo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zlo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zlo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zlo-case-btns">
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
      <section className="section zlo-page">
        <div className="container">
          <div className="zlo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zalora FAQs</h2>
            <p className="lead">Eight questions that come up in most Zalora conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zlo-page final-cta-blue zlo-cta">
        <div className="container">
          <h2>Find out what your brand could do on Zalora</h2>
          <p className="lead">Book a Zalora audit. We will review application readiness, brand fit, catalogue quality, sizing, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zlo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zalora audit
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

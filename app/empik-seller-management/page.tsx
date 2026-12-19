import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Empik Seller Management Agency | Poland Marketplace Growth",
  description: "Empik seller management for brands selling in Poland: Polish catalogue content, marketplace onboarding, EU VAT and EPR compliance, promotions, delivery and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/empik-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/empik-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Empik Seller Management Agency | Poland Marketplace Growth",
    description: "Empik seller management for brands selling in Poland: Polish catalogue content, marketplace onboarding, EU VAT and EPR compliance, promotions, delivery and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Empik Seller Management Agency | Poland Marketplace Growth",
    description: "Empik seller management for brands selling in Poland: Polish catalogue content, marketplace onboarding, EU VAT and EPR compliance, promotions, delivery and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Empik?",
    "a": "Empik runs a marketplace alongside its own retail range, and seller onboarding, category access and range fit sit with Empik. We prepare the range case, Polish catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date."
  },
  {
    "q": "How do Empik fees work?",
    "a": "Expect category-dependent marketplace commission and possible service or delivery-related costs under the terms offered to you; rates vary by category rather than following one flat tariff. We model net margin per product on the actual terms before any range is committed."
  },
  {
    "q": "What do we need for Poland specifically?",
    "a": "Plan for Polish-language listings and customer care, an EU or Polish VAT setup as applicable to your model, and producer-responsibility obligations — packaging EPR, and WEEE/battery registration where your products require it. Cosmetics and toys carry their own EU safety and labelling rules. We map them for your range before applying."
  },
  {
    "q": "What categories fit Empik best?",
    "a": "Books and media, beauty and personal care, toys and games, home and lifestyle, stationery, electronics accessories and giftable ranges. Industrial or purely commodity lines rarely fit the Empik shopper; we will say so before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually Polish content clarity: translated titles, missing format, shade, size or ingredient detail, weak imagery, or delivery terms that lose against established Polish sellers. Empik shoppers buy gifts for other people, so uncertainty kills conversion fast."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "That depends on the fulfilment model agreed, but Polish shoppers expect fast, trackable delivery and a painless returns route. We coordinate operations so the promise on the listing is the service delivered, including peak-season cut-off honesty."
  },
  {
    "q": "Who owns the Empik account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Empik alongside Allegro and Amazon.pl?",
    "a": "Yes. One catalogue and stock pool can serve several Polish channels, with pricing and promotions planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Poland",
    "label": "Marketplace focus"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Polish",
    "label": "Listings & care"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Omnichannel",
    "label": "Stores + online"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Gift-led",
    "label": "Seasonal demand"
  }
];

const heroChecks = [
  "Honest model first: Empik is a Polish omnichannel retailer and marketplace, so range fit with its books, media, beauty, toys, home and lifestyle mix decides how far a brand gets",
  "Catalogue written in Polish for shoppers comparing editions, formats, ingredients, sizes and gift suitability — not machine-translated titles",
  "Pricing modelled after marketplace fees, delivery, returns and Polish/EU compliance costs, so gift-season volume is also profitable volume"
];

type ProblemCard = { icon: string; title: string; body: string };
const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No category-fit strategy",
    "body": "Approaching Empik with a generic range that ignores its books, beauty, toys and gift-led mix."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Compliance gaps",
    "body": "Missing Polish labelling, packaging EPR or product-safety documentation stalling seller setup."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated, not written, listings",
    "body": "Machine-translated titles Polish shoppers would never type into search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below retail bar",
    "body": "Thin image sets beside curated gift presentation, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only at Christmas because everyday listings never earned visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises broken",
    "body": "Dispatch and delivery times that do not match what the listing promised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Gift season missed",
    "body": "Christmas, Children’s Day and back-to-school arriving with no stock or gift-ready content."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Shade, size and format returns unplanned in pricing."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Product and delivery questions answered late or in English only."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Giftable hero products out of stock in December while slow variants tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal lines never marked down or re-presented, cash stuck in old stock."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bundles unbuilt",
    "body": "Gift sets, refills and accessories never merchandised with the main product."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Empik Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Polish titles, formats, ingredients, sizes and imagery completed to retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Empik SEO & Discovery",
    "body": "Keyword research for how Polish shoppers search products, editions and gifts.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Seasonal campaigns and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Gift Season Management",
    "body": "Christmas, Children’s Day, back-to-school and Mother’s Day planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Gift-grade imagery, shade and size graphics and content that survives comparison.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Content clarity, bundle attachment and availability that complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by product and season, plus a route across Polish retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Polish shopper search behaviour",
      "Competitor range and price analysis in your category",
      "Category, labelling and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Polish titles with brand, product and key format or size clear",
      "Full ingredients, dimensions, compatibility and age guidance where relevant",
      "Delivery, returns and gift-wrap information stated plainly",
      "Copy written for shoppers buying for themselves and for others"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — shade, size, format, edition",
      "Category placement matched to Empik’s range architecture",
      "Imagery and content standards for gift comparison",
      "Seasonal architecture, core lines versus gift heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by product, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, range and brand presentation",
    "Catalogue maintenance, Polish content and seasonal refreshes included",
    "Pricing and competitor monitoring across Polish retail"
  ],
  [
    "Customer service coordination in Polish within retail response standards",
    "Operational monitoring — dispatch, delivery, returns and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Polish shopper search behaviour",
    "Title optimization with product and gift terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Polish ranges",
    "Seasonal and gift-guide content refreshed ahead of peak",
    "Competitor tracking across Polish marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches gift sets, refills and accessories"
  ],
  [
    "Campaign timing built around Christmas and Polish gift occasions",
    "Retail-grade creative and Polish copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns and delivery costs",
    "Channel-level budget split across Empik and other Polish channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, delivery and returns performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by product and season",
    "Pricing monitoring across Polish competitors"
  ],
  [
    "Labelling, EPR and product-data maintenance",
    "Polish peak and gift-occasion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand holding a stylus over an open illustrated book beside a drawing tablet",
    "title": "Books & illustrated editions"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare tubes, bottles and jars arranged on white shelves",
    "title": "Beauty range presentation"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails with patterned dresses inside a fashion store",
    "title": "Fashion & accessories"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home & lifestyle imagery"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and speakers arranged on wooden shelving",
    "title": "Electronics & audio"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and resistance bands laid out on a wooden surface",
    "title": "Sport & wellbeing"
  },
  {
    "img": "/images/ebay-tile-lifestyle.webp",
    "alt": "White pump bottles and stacked books beside a vase of blossom",
    "title": "Lifestyle product styling"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open compact powder with a mirror",
    "title": "Beauty detail imagery"
  }
];

const creativeLists: string[][] = [
  [
    "Gift-grade hero imagery, not just packshots",
    "Shade, size and format graphics that prevent returns",
    "What’s-in-the-box and gift-set visuals",
    "Lifestyle context for home and beauty lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Christmas and gift-occasion campaign creative",
    "Brand presentation maintained to retail standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search",
  "Gift check",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };
const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Polish ranges",
      "Range architecture, core lines beside gift heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Format, shade and size clarity in Polish",
      "Stock availability kept honest in December"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Polish customer care",
      "Delivery and returns promises kept",
      "Product safety and labelling explained before purchase"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges shoppers return for",
      "Refill, accessory and next-volume replenishment",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Gift peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Polish Retail Calendar",
    "items": [
      "Christmas, Children’s Day, back-to-school and Mother’s Day planned ahead",
      "Ranges built around seasonal and gift demand",
      "Stock and delivery capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by product, not blanket cuts",
      "Price monitoring across Polish channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, delivery and returns",
      "Sell-through quality from gift-season buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };
const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Category fit, Polish catalogue quality, pricing, imagery, delivery, returns and compliance. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Polish keyword research, competitor range analysis, plus a margin model with fees, delivery and EPR costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Polish gift calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and Polish content detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to gift occasions, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent Polish channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — category-fit case, Polish catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — Polish content, attributes, imagery and variants."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Empik SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win gift season",
    "fit": "Stock, content and campaign planning for Christmas and gift occasions."
  },
  {
    "goal": "Protect ratings",
    "fit": "Polish customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged lines."
  },
  {
    "goal": "Expand across Poland",
    "fit": "Multi-channel strategy across Empik, Allegro and Amazon.pl on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Polish Marketplace Focus",
    "body": "Empik shoppers compare on format, gift suitability and trust, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Fit",
    "body": "Acceptance and category access sit with Empik; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Polish Content Discipline",
    "body": "Listings written in Polish as conversion work, not translated as admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates gift buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gift Calendar Discipline",
    "body": "Christmas and Polish gift occasions planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, delivery and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Empik alongside Allegro and Amazon.pl, with catalogue and pricing kept in harmony."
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
    "name": "Lumière Skin",
    "sub": "Empik — beauty & personal care",
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products, a jade roller and perfume arranged flat on striped linen",
    "gallery": "Lumière Polish content rebuild",
    "challenge": "Strong product, translated content: no Polish ingredient or skin-type detail and imagery that lost every comparison.",
    "services": "Catalogue, imagery and gift-season planning.",
    "strategy": "Rebuild listings in Polish with full ingredient and usage detail and gift-grade imagery, then plan Christmas stock a quarter out.",
    "result": "Conversion and gift-season sell-through up, with returns down on core lines.",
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
    "name": "Nordica Living",
    "sub": "Empik — fashion accessories & lifestyle",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Clothing rails with colourful garments inside a bright store",
    "gallery": "Nordica seasonal range edit",
    "challenge": "Slow variants tying up cash and gift moments missed because seasonal drops were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.",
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
    "name": "Atelier Papier",
    "sub": "Empik — beauty gifts & stationery",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Skincare bottles and jars arranged on white bathroom shelves",
    "gallery": "Atelier gift-set creative",
    "challenge": "Sales only in December, with gift sets unbuilt and hero lines unavailable in peak.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Gift-set attachment, peak availability planning, and campaign timing matched to the Polish calendar.",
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
    <div className="emp-card-head">
      <span className="emp-tile emp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="emp-list-card">
      <div className="emp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function EmpikSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero emp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Empik Seller Management</Pill>
              <h1>Empik Seller Management for Brands Selling in Poland</h1>
              <p className="lead">Empik is one of Poland’s best-known retail names — rooted in books and media, now an omnichannel marketplace spanning beauty, toys, home, electronics, fashion accessories and gifts. That heritage shapes how shoppers browse: they trust curation, compare formats and editions, and buy heavily around gift occasions. We build Polish listings that fit that behaviour and run the operation behind them.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row emp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Empik audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="emp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-marketplace-listing-images.webp"
                  alt="A woman drawing on a tablet at a desk lined with bookshelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="emp-hero-stats">
                {heroStats.map((s) => (
                  <div className="emp-hero-stat" key={s.label}>
                    <span className="emp-hero-stat-icon">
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
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Empik seller challenges we solve</h2>
            <p className="lead">Most stalled sellers have a Polish-content, category-fit or compliance problem long before price is the issue. A range that reads like a translated feed rarely earns the trust Empik shoppers expect.</p>
          </div>
          <div className="emp-prob-grid">
            {problems.map((pr) => (
              <article className="emp-prob-card" key={pr.title}>
                <span className="emp-tile emp-tile-orange emp-tile-lg">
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
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Empik services</h2>
            <p className="lead">Eight services covering the whole Polish operation. On Empik, category fit, Polish catalogue quality and gift-season readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="emp-services-grid">
            {services.map((sv) => (
              <article className="emp-service-card" key={sv.num}>
                <p className="emp-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="emp-closing">Selling in Poland elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider Polish picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock accuracy, dispatch speed and Polish customer care are the things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="emp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Empik.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is front-loaded, because Empik shoppers compare editions, formats, shades, sizes and ingredients in detail before they buy.</p>
          </div>
          <div className="emp-ops-grid">
            {catalogCards.map((c) => (
              <article className="emp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="emp-closing">On the last few ranges we reviewed for Poland, most listings had no Polish ingredient, sizing or format detail. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Empik search &amp; organic visibility</h2>
            <p className="lead">Empik discovery mixes site search, category browsing, curated collections and seasonal gift guides. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="emp-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Empik advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Empik centre on seasonal campaigns, gift occasions and sponsored visibility where eligible. Timing them to the Polish retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="emp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a gift-led catalogue. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="emp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="emp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="emp-bullets-card">
            <div className="emp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="emp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section emp-page emp-navy">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Empik, Polish content clarity, gift suitability and delivery confidence do much of the selling.</p>
          </div>
          <div className="emp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="emp-journey-item">
                <h4 className="emp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right emp-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="emp-conv-grid">
            {conversionCards.map((c) => (
              <article className="emp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list emp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="emp-closing emp-closing-navy">A brand that only trades at Christmas quietly trains shoppers to wait. Building everyday visibility around birthdays, name days and school terms is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Polish retail calendar concentrates around Christmas, Children’s Day, back-to-school, Valentine’s Day and Mother’s Day. Planning range, stock and gift presentation around them decides a large share of the year.</p>
          </div>
          <div className="emp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="emp-timeline-item">
                <h4 className="emp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right emp-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="emp-ops-grid">
            {campaignCards.map((c) => (
              <article className="emp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="emp-closing">Peak moments are won on catalogue, stock and gift presentation, not last-minute price cuts. Treating December as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Empik growth process</h2>
            <p className="lead">Six steps. Category fit, Polish catalogue quality and compliance sit at the front, because nothing else can start until products are shoppable and correctly documented.</p>
          </div>
          <div className="emp-steps-grid">
            {steps.map((st) => (
              <article className="emp-step-card" key={st.num}>
                <p className="emp-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="emp-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Empik services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="emp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`emp-compare-row${i % 2 === 1 ? " emp-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Empik</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="emp-why-grid">
            {whyUs.map((w) => (
              <article className="emp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Empik results &amp; case studies</h2>
            <p className="lead">Three brands selling in Poland with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="emp-case-grid">
            {cases.map((c) => (
              <article className="emp-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="emp-case-sub">{c.sub}</p>
                <Image className="emp-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="emp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="emp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="emp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="emp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="emp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="emp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="emp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row emp-case-btns">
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
      <section className="section emp-page">
        <div className="container">
          <div className="emp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Empik FAQs</h2>
            <p className="lead">Eight questions that come up in most Empik conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section emp-page final-cta-blue emp-cta">
        <div className="container">
          <h2>Find out what your brand could do on Empik</h2>
          <p className="lead">Book an Empik audit. We will review category fit, Polish catalogue quality, pricing, imagery, delivery, returns and compliance, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row emp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Empik audit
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

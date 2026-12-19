import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zigzag Seller Management Agency | Korean Women's Fashion Growth",
  description: "Zigzag (Kakao Style) seller management in Korea: Korean-language fashion listings, curation and ranking, seasonal drops, promotions, fulfilment and honest local-entity guidance.",
  alternates: { canonical: "https://dazzlecommerce.com/zigzag-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zigzag-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zigzag Seller Management Agency | Korean Women's Fashion Growth",
    description: "Zigzag (Kakao Style) seller management in Korea: Korean-language fashion listings, curation and ranking, seasonal drops, promotions, fulfilment and honest local-entity guidance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zigzag Seller Management Agency | Korean Women's Fashion Growth",
    description: "Zigzag (Kakao Style) seller management in Korea: Korean-language fashion listings, curation and ranking, seasonal drops, promotions, fulfilment and honest local-entity guidance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign brand sell on Zigzag directly?",
    "a": "Usually not without a Korean footing. Expect Korean business registration, a local bank and settlement arrangement, Korean-language customer service and domestic delivery and returns. Most overseas brands work through a Korean entity, distributor or operating partner; we will map the honest route before you spend on content."
  },
  {
    "q": "What is Zigzag, exactly?",
    "a": "Zigzag is Kakao Style's fashion platform in South Korea, best known for bringing many women's online shopping malls together with brands, beauty and lifestyle categories in one app. Discovery is heavily personalised and curated, so taste, imagery and freshness matter as much as search keywords."
  },
  {
    "q": "Is Zigzag right for every fashion label?",
    "a": "No. It suits women's fashion, accessories, beauty and lifestyle ranges with Korean sizing, styling and price points Korean shoppers expect. Menswear-led, very formal or purely wholesale ranges often fit Musinsa, Coupang or Naver better, and we will say so."
  },
  {
    "q": "How do Zigzag fees work?",
    "a": "Plan in general terms around category- and programme-dependent commission, optional advertising and promotion costs, plus your own delivery, returns and markdown. Terms change and vary by seller type, so we model net margin per style on your actual terms rather than quoting a single rate."
  },
  {
    "q": "Who handles delivery and returns?",
    "a": "The seller, or your Korean partner, within the delivery promises and programmes you sign up to. Korean shoppers expect fast domestic delivery and easy returns, so local stock and a workable returns address are practical necessities, not extras."
  },
  {
    "q": "Do listings need to be in Korean?",
    "a": "Yes, properly. Titles, fit notes, fabric and care detail, size charts in centimetres and customer replies all need natural Korean, including the styling vocabulary shoppers search with. Machine-translated listings quietly lose ranking and trust."
  },
  {
    "q": "Who owns the Zigzag store and customer history?",
    "a": "Your business, or the Korean entity that holds the seller account — which is exactly why partner contracts need care. We operate with the access you grant, and documentation stays with you."
  },
  {
    "q": "Can you run Zigzag alongside Ably, Musinsa and Naver?",
    "a": "Yes. One Korean catalogue and stock pool can serve several channels, with drops, exclusives and pricing planned so channels do not undercut each other. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion-first",
    "label": "Kakao Style curation"
  },
  {
    "icon": "fa-solid fa-mobile-screen",
    "value": "App-led",
    "label": "Personalised feed"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Korean",
    "label": "Language & sizing"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Seasonal",
    "label": "Fast drop cycles"
  }
];

const heroChecks = [
  "Honest model first: Zigzag is a Korean, Korean-language fashion platform — a Korean business registration, local settlement and domestic delivery are normally needed, so foreign brands usually need a local entity or partner",
  "Listings built for a personalised feed and curation, with styling imagery, fit detail and Korean search terms shoppers really use",
  "Margin modelled after platform commission and promotional costs, delivery, returns and markdown, so a sold-out drop is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No Korean entity route",
    "body": "Trying to open a store from overseas with no business registration, settlement or returns address."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Curation never earned",
    "body": "A generic catalogue uploaded once, never refreshed for the feed, seasons or taste clusters."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated titles",
    "body": "Literal translations instead of the Korean styling and fit terms shoppers actually search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery off the local bar",
    "body": "Western e-commerce packshots beside styled Korean lookbooks, losing every scroll."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Sizing confusion",
    "body": "No centimetre size chart, model measurements or fit notes, so returns do the fitting."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion dependence",
    "body": "Sales only on coupon and sale events because full-price drops never earned exposure."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season arrived late",
    "body": "Spring, summer, Chuseok and winter outerwear drops landing after Korean demand peaked."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fit-driven returns unplanned in pricing, inspection and restock process."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Korean customer care",
    "body": "Delivery and size questions answered late, in the wrong tone, damaging reviews."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Hero styles sold out",
    "body": "Best sellers out of stock mid-drop while slow colourways tie up cash."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down or re-styled, cash stuck after the season."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sets never merchandised",
    "body": "Co-ord sets, accessories and beauty add-ons never shown with the main look."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zigzag Account Management",
    "body": "Store setup through your Korean entity or partner, drop calendar and the weekly trading rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Korean titles, attributes, size charts and styling imagery completed to platform standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zigzag SEO & Discovery",
    "body": "Korean keyword and taste-cluster research for feed, search and curation exposure.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Advertising",
    "body": "Coupons, sale events and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Drop Management",
    "body": "Spring, summer, Chuseok, Black Friday-style events and winter planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Styled lookbook imagery and fit content that survives a fast Korean feed scroll.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit clarity, set merchandising and availability that complete outfits, not single items.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by style and season, plus a route across Korean fashion channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Korean keyword and styling-term research",
      "Competitor mall, brand and price analysis in your taste cluster",
      "Category, attribute and labelling requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Natural Korean titles with style, fit and fabric clear",
      "Centimetre size charts, model measurements and care detail",
      "Delivery times, charges and returns explained up front",
      "Copy written for Korean fashion shoppers, not translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Colour and size variants grouped the way shoppers filter",
      "Category placement matched to Zigzag fashion architecture",
      "Lookbook and detail imagery standards for feed comparison",
      "Drop architecture, core lines versus seasonal heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by style, colour and price band",
      "Returns-reason analysis feeding fit and listing fixes",
      "End-of-season markdown and re-styling cycle",
      "Continuous refresh on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — entity file, brand presentation and drop calendar",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Korean fashion apps"
  ],
  [
    "Korean customer service coordination within response standards",
    "Operational monitoring — dispatch, delivery, reviews and ranking",
    "Returns handling and root-cause tracking by style"
  ],
  [
    "Coupon and sale-event maintenance",
    "Reporting on sell-through, returns and net margin",
    "Weekly optimization prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Korean keyword research from real styling vocabulary",
    "Title optimization with style and fit terms up front",
    "Attribute completeness, which feeds filtering and curation"
  ],
  [
    "Category placement and variant structure done properly",
    "Styled imagery as a click-through factor in the feed",
    "Reviews, freshness and sell-through as visibility inputs"
  ],
  [
    "Price position against comparable Korean malls and brands",
    "Seasonal content refreshed ahead of each drop",
    "Competitor tracking across Zigzag, Ably and Naver"
  ]
];

const paidLists: string[][] = [
  [
    "Coupon and sale-offer construction by margin and stock",
    "Sponsored placements where eligible, tested by category",
    "Set and bundle pricing that attaches accessories"
  ],
  [
    "Campaign timing built around Korean fashion seasons",
    "Lookbook-grade creative for every event",
    "New-drop support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against commission and returns",
    "Budget split across Zigzag and other Korean channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, ratings and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant items",
    "Dispatch, delivery and returns performance tracking"
  ],
  [
    "Returns tracking with fit-cause analysis by style",
    "Stock and sell-through monitoring by drop and season",
    "Pricing monitoring across Korean fashion competitors"
  ],
  [
    "Labelling, fibre-content and data maintenance",
    "Korean seasonal and holiday calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Patterned dresses and coats on rails in a fashion studio",
    "title": "Dresses & occasion looks"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful printed garments hanging in a warm boutique",
    "title": "Print & colour stories"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of assorted clothing beneath fashion sketches",
    "title": "Everyday styling range"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Red and orange dresses on rails against a floral wall",
    "title": "Seasonal colour drops"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Pastel and bright coats arranged on clothing rails",
    "title": "Outerwear presentation"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt with wallet, glasses, watch and shoe flat lay",
    "title": "Accessories & sets"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming fashion content with a camera on a tripod",
    "title": "Creator & lookbook content"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion purchase on a phone",
    "title": "Mobile-first conversion"
  }
];

const creativeLists: string[][] = [
  [
    "Styled hero imagery, not just packshots",
    "Fit, length and size-chart graphics that prevent returns",
    "Fabric, lining and detail close-ups",
    "Full-look styling with sets and accessories"
  ],
  [
    "Colour-accurate imagery across every colourway",
    "Seasonal and sale-event campaign creative",
    "Brand presentation kept consistent in the feed",
    "Short try-on and movement clips for hero styles"
  ]
];

const journeyLabels = [
  "Feed scroll",
  "Curation tap",
  "Fit check",
  "Repeat drop"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Korean malls, delivery included",
      "Drop architecture, core lines beside seasonal heroes",
      "Coupon depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives a fast feed scroll",
      "Size, fit and fabric clarity in Korean",
      "Stock availability kept honest mid-drop"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and responsive Korean customer care",
      "Delivery and returns explained before purchase",
      "Authentic styling, no over-filtered surprises"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New drops shoppers return for",
      "Sets, accessories and beauty replenishment",
      "A store identity followers recognise"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Entity & compliance",
  "Catalogue ready",
  "Season drop",
  "Peak sale",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Fashion Calendar",
    "items": [
      "Spring, summer, Chuseok, winter outerwear and year-end sales planned ahead",
      "Ranges built around Korean weather and holiday demand",
      "Stock and courier capacity planned against drop demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Coupon construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across Korean channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Feed and curation visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New-drop support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next drop plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Entity route, category fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Korean keyword research, competitor mall analysis, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Korean fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and fit information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Drops, curation and sale events timed to season, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, delivery and returns monitored weekly, then scaling — more categories, or adjacent Korean channels."
  }
];

const fitRows = [
  {
    "goal": "Enter Korea on Zigzag",
    "fit": "Entity or partner route, category-fit case and Korean catalogue file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, sizing and fit clarity."
  },
  {
    "goal": "Improve feed discovery",
    "fit": "Zigzag SEO plus curation-ready attributes and freshness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Drop planning plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and coupon planning for major sale windows."
  },
  {
    "goal": "Protect reviews",
    "fit": "Responsive Korean care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-styling and set offers for aged styles."
  },
  {
    "goal": "Expand across Korea",
    "fit": "Multi-channel strategy across Zigzag, Ably and Naver on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion-Feed Focus",
    "body": "Zigzag shoppers scroll for taste, not part numbers; we build drops and listings for that behaviour."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Local Setup",
    "body": "Korean registration, settlement and returns come first, and we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Real Korean Content",
    "body": "Styling vocabulary, sizing and customer care in natural Korean, never machine translation."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reviews",
    "body": "Dispatch, fit accuracy and returns monitored weekly, because reviews drive the feed."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Korean Calendar Discipline",
    "body": "Seasons, Chuseok and sale windows planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Zigzag alongside Ably, Musinsa and Naver, with catalogue and pricing kept in harmony."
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
    "name": "Seoul Atelier Label",
    "sub": "Zigzag — women's fashion",
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Bright dresses and tops on rails in a colourful boutique",
    "gallery": "Atelier drop rebuild",
    "challenge": "Strong dresses, translated listings: no centimetre charts, flat packshots and drops landing late.",
    "services": "Catalogue, imagery and drop planning.",
    "strategy": "Rebuild in Korean with lookbook imagery and fit detail, then plan drops a season out.",
    "result": "Conversion and peak sell-through up, with fit returns down on core styles.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Fit returns"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Han River Beauty",
    "sub": "Zigzag — beauty & lifestyle",
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white skincare bottles and tubes on white shelves",
    "gallery": "Beauty seasonal edit",
    "challenge": "Slow shades tying up cash and gifting moments missed because sets were never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown, gifting sets planned ahead, and bundle offers on aged stock.",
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
    "name": "Mapo Accessories",
    "sub": "Zigzag — bags & accessories",
    "img": "/images/jwl-hero.webp",
    "alt": "Gold jewellery and accessories displayed on stands in a boutique",
    "gallery": "Accessories set creative",
    "challenge": "Sales only on coupon events, with accessories unattached to the looks they completed.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Set merchandising, peak availability planning, and promotion timing matched to Korean seasons.",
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
    <div className="zgz-card-head">
      <span className="zgz-tile zgz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zgz-list-card">
      <div className="zgz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZigzagSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zgz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zigzag Seller Management</Pill>
              <h1>Zigzag Seller Management for Fashion Brands in Korea</h1>
              <p className="lead">Zigzag, run by Kakao Style, is where many Korean women discover fashion: independent shopping malls, brands, beauty and lifestyle lines gathered into one personalised, app-first feed rather than a general marketplace search box. That makes it a curation and taste game, not a catalogue dump. We help fashion sellers present drops in Korean, earn ranking and curation exposure, and trade the short seasonal cycles Korean fashion actually runs on.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zgz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zigzag audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zgz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful women's clothing in a bright two-level fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zgz-hero-stats">
                {heroStats.map((s) => (
                  <div className="zgz-hero-stat" key={s.label}>
                    <span className="zgz-hero-stat-icon">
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
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zigzag seller challenges we solve</h2>
            <p className="lead">Zigzag rewards fresh, well-styled ranges that Korean shoppers can size, trust and receive quickly. Most stalled sellers have an entity, language or drop-timing problem long before price is the issue.</p>
          </div>
          <div className="zgz-prob-grid">
            {problems.map((pr) => (
              <article className="zgz-prob-card" key={pr.title}>
                <span className="zgz-tile zgz-tile-orange zgz-tile-lg">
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
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zigzag services</h2>
            <p className="lead">Eight services covering the whole Korean fashion operation. On Zigzag, local setup, Korean content and curation readiness gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zgz-services-grid">
            {services.map((sv) => (
              <article className="zgz-service-card" key={sv.num}>
                <p className="zgz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zgz-closing">Selling elsewhere in Korea too? See <Link href="/platforms/">all platforms we support</Link> for the wider Korean and global picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability mid-drop and fast domestic delivery are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zgz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zigzag.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually visual, because the feed and curation judge the look, fit detail and freshness before the shopper reads a word.</p>
          </div>
          <div className="zgz-ops-grid">
            {catalogCards.map((c) => (
              <article className="zgz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zgz-closing">On the last few fashion labels we took on, most listings had no centimetre size chart or model measurements. Fixing that is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zigzag search &amp; organic visibility</h2>
            <p className="lead">Zigzag discovery mixes a personalised feed, curation, search and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zgz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zigzag advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Zigzag centre on coupons, sale events and sponsored visibility where eligible. Timing them to Korean fashion seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zgz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in a personalised fashion feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zgz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zgz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zgz-bullets-card">
            <div className="zgz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zgz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zgz-page zgz-navy">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Zigzag, styling, fit clarity and reviews do much of the selling.</p>
          </div>
          <div className="zgz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zgz-journey-item">
                <h4 className="zgz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zgz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zgz-conv-grid">
            {conversionCards.map((c) => (
              <article className="zgz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zgz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zgz-closing zgz-closing-navy">A label that only trades on coupons quietly trains shoppers to wait. Building full-price drop demand is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, delivery performance and fit returns affect buyer trust and feed standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Korean fashion concentrates around spring, summer, Chuseok, winter outerwear and year-end sales. Planning drops, stock and courier capacity around them decides a large share of the year.</p>
          </div>
          <div className="zgz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zgz-timeline-item">
                <h4 className="zgz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zgz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zgz-ops-grid">
            {campaignCards.map((c) => (
              <article className="zgz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zgz-closing">Peak moments are won on drop and stock preparation, not last-minute price cuts. Treating a sale window as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zigzag growth process</h2>
            <p className="lead">Six steps. Local setup, category fit and Korean catalogue quality sit at the front, because nothing else can start until the store can legally trade and products are shoppable.</p>
          </div>
          <div className="zgz-steps-grid">
            {steps.map((st) => (
              <article className="zgz-step-card" key={st.num}>
                <p className="zgz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zgz-closing">Promoting a translated catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zigzag services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="zgz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zgz-compare-row${i % 2 === 1 ? " zgz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zigzag</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zgz-why-grid">
            {whyUs.map((w) => (
              <article className="zgz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zigzag results &amp; case studies</h2>
            <p className="lead">Three fashion and lifestyle sellers in Korea with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zgz-case-grid">
            {cases.map((c) => (
              <article className="zgz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zgz-case-sub">{c.sub}</p>
                <Image className="zgz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zgz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zgz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zgz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zgz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zgz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zgz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zgz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zgz-case-btns">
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
      <section className="section zgz-page">
        <div className="container">
          <div className="zgz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zigzag FAQs</h2>
            <p className="lead">Eight questions that come up in most Zigzag conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zgz-page final-cta-blue zgz-cta">
        <div className="container">
          <h2>Find out what your label could do on Zigzag</h2>
          <p className="lead">Book a Zigzag audit. We will review your Korean entity route, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zgz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zigzag audit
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

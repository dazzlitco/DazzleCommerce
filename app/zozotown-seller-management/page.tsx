import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ZOZOTOWN Seller Management Agency | Japan Fashion Marketplace Growth",
  description: "ZOZOTOWN seller management for fashion brands selling in Japan: brand-shop onboarding readiness, Japanese catalogue content, sizing and fit detail, seasonal sale planning, promotions and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/zozotown-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zozotown-seller-management/",
    siteName: "Dazzle Commerce",
    title: "ZOZOTOWN Seller Management Agency | Japan Fashion Marketplace Growth",
    description: "ZOZOTOWN seller management for fashion brands selling in Japan: brand-shop onboarding readiness, Japanese catalogue content, sizing and fit detail, seasonal sale planning, promotions and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZOZOTOWN Seller Management Agency | Japan Fashion Marketplace Growth",
    description: "ZOZOTOWN seller management for fashion brands selling in Japan: brand-shop onboarding readiness, Japanese catalogue content, sizing and fit detail, seasonal sale planning, promotions and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any fashion brand open a ZOZOTOWN shop?",
    "a": "No. ZOZOTOWN is a curated brand mall: brand fit, authorised distribution in Japan, Japanese presentation and local fulfilment and returns capability are assessed by ZOZO. We prepare the brand case, catalogue and compliance file so you present credibly, but acceptance and timing sit with the platform."
  },
  {
    "q": "How do ZOZOTOWN fees and terms work?",
    "a": "Terms vary by brand and arrangement, with fulfilment, delivery, campaign and returns costs alongside any commission or margin structure agreed. We model net margin per style on the actual terms offered before any collection is committed, rather than quoting generic rates."
  },
  {
    "q": "Do listings need to be in Japanese?",
    "a": "Yes. Shoppers browse, search and ask fit questions in Japanese, and native product names, measurements and fabric detail are ranking, conversion and returns factors — not a courtesy translation."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually fit and presentation: missing garment measurements, unstyled imagery, no coordinate content, or price and size availability that lose against established Japanese brand shops."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed with ZOZO, but dispatch speed, careful packing and Japanese customer care are judged either way. We coordinate all three, with fit-related returns tracked back into listing fixes."
  },
  {
    "q": "What compliance do we need ready?",
    "a": "Expect Japanese labelling, fibre-content and care information, brand authorisation and accurate product data to be evidenced during onboarding. We map them for your range before applying rather than discovering gaps mid-process."
  },
  {
    "q": "Who owns the ZOZOTOWN shop and catalogue?",
    "a": "You do, always. The brand shop, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run ZOZOTOWN alongside Rakuten and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several Japanese channels, with pricing and sale timing planned so channels do not undercut each other. See our Rakuten and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Brand-led",
    "label": "Curated fashion mall"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "日本語",
    "label": "Native catalogue & care"
  },
  {
    "icon": "fa-solid fa-ruler",
    "value": "Fit-first",
    "label": "Sizing that prevents returns"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Ratings & repeat buyers"
  }
];

const heroChecks = [
  "Honest model first: brand-shop acceptance, category fit and distribution rights sit with ZOZO — we build the case, and the platform decides who trades",
  "Japanese listings written for how shoppers browse coordinates and compare fit, with measurements, fabric and styling detail stated plainly",
  "Pricing modelled after fees, fulfilment, returns and sale-season markdowns, so January and July sales are also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No brand-shop strategy",
    "body": "Approaching ZOZOTOWN with a generic deck and no brand-fit or distribution case, then hearing nothing back."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not in real Japanese",
    "body": "Machine-translated product names and descriptions beside native brand shops that read naturally."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Sizing left vague",
    "body": "No garment measurements or model fit detail, so shoppers guess — and returns follow."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Internal style codes instead of the item, fabric and silhouette terms Japanese shoppers use."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sale dependence",
    "body": "Sales only in January and July sale seasons because full-price presentation never earned visibility."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below fashion bar",
    "body": "Flat packshots beside styled coordinate photography, quietly losing every comparison."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season drops mistimed",
    "body": "Spring and autumn collections arriving after Japanese shoppers have already bought the season."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Size and fit returns unplanned in pricing, turning sale seasons into losses."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Japanese customer care",
    "body": "Fit and fabric questions answered late, denting ratings with detail-conscious shoppers."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Hero sizes sold out in season while slow colours tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Coordinates unbuilt",
    "body": "Items listed in isolation, never styled into the outfits shoppers actually browse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Slow styles never marked down or re-presented, cash stuck in last season's stock."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "ZOZOTOWN Account Management",
    "body": "Brand-shop onboarding case, collection planning and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, specifications and imagery completed properly, in the local language, before anything is promoted."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "ZOZOTOWN SEO & Discovery",
    "body": "Keyword research for how Japanese shoppers search — item, fabric, silhouette and brand terms.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Sale-season offers, coupons and sponsored visibility where eligible, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "January and July sales, Golden Week, and spring and autumn drops planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Localised imagery and content that holds its own beside established local brands.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Price clarity, delivery promises and trust detail that turn product views into completed baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route into adjacent channels in the same market.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how shoppers actually search in Japanese",
      "Competitor range and price analysis in your category",
      "Category, labelling, fibre-content and product-compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and key specification clear",
      "Full specifications, compatibility and what-is-included detail",
      "Warranty, care and safety information stated plainly",
      "Copy written natively in Japanese, not machine-translated"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Category placement matched to brand-shop and coordinate browsing",
      "Imagery and content standards matched to local comparison",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Slow line markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — onboarding file, collection and brand presentation",
    "Catalogue maintenance in Japanese, measurements and seasonal refreshes included",
    "Pricing and competitor monitoring across Japanese fashion retail"
  ],
  [
    "Customer service coordination in Japanese, within platform response standards",
    "Operational monitoring — dispatch, delivery performance and ratings",
    "Returns handling and fit-related root-cause tracking by style"
  ],
  [
    "Sale, coupon and promotion maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Japanese shopper search behaviour",
    "Title optimization with item, fabric and silhouette terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Styled imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable Japanese brands",
    "Seasonal content refreshed ahead of spring, autumn and sale seasons",
    "Competitor tracking across Japanese fashion platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Sale offer construction by margin and stock position",
    "Coupon and bundle mechanics that build coordinates",
    "Sponsored placements where eligible, tested by category"
  ],
  [
    "Campaign timing built around January and July sales and Golden Week",
    "Japanese creative and styling copy for every event",
    "New-collection support separated from sale activity"
  ],
  [
    "Markdown depth modelled against returns rate",
    "Budget split across ZOZOTOWN and other Japanese channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with fit-related cause analysis by style",
    "Stock and sell-through monitoring by size, colour and season",
    "Pricing monitoring across Japanese fashion competitors"
  ],
  [
    "Labelling, fibre-content and product-data maintenance",
    "Sale-season and collection calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Shoes, sunglasses, a wallet and folded clothing arranged flat",
    "title": "Coordinate flat-lay imagery"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Folded knitwear, a cap and shoes on a pink background",
    "title": "Seasonal colour stories"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "A clothing rail of patterned garments in a boutique",
    "title": "Collection rail presentation"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Ring stands arranged on a wooden display table",
    "title": "Accessories & jewellery"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in an open cardboard box",
    "title": "Packing & returns readiness"
  },
  {
    "img": "/images/shopee-tile-variation.webp",
    "alt": "A circular colour wheel showing many colour swatches",
    "title": "Colour variation clarity"
  },
  {
    "img": "/images/lazada-tile-variation.webp",
    "alt": "A fan of colour swatches in rainbow order",
    "title": "Fabric & colour detail"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A woman filming herself with a camera on a tripod at home",
    "title": "Styling & video content"
  }
];

const creativeLists: string[][] = [
  [
    "Styled coordinate photography, not just packshots",
    "Size, fit and model-measurement graphics in Japanese",
    "Fabric, care and detail close-ups that prevent returns",
    "Lifestyle context for each collection story"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Sale-season and new-collection campaign creative",
    "Brand presentation maintained to Japanese retail standard",
    "Short styling clips for hero pieces"
  ]
];

const journeyLabels = [
  "Browse coordinates",
  "Product & fit check",
  "Size availability",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Japanese brands",
      "Collection architecture, core pieces beside seasonal heroes",
      "Markdown depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Styled imagery that survives grid comparison",
      "Measurement, fabric and fit clarity",
      "Hero sizes kept available in season"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive Japanese care",
      "Delivery promises kept, returns explained",
      "Authenticity and distribution stated plainly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Coordinate building across collections",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Collection & compliance",
  "Catalogue ready",
  "Season launch",
  "Sale season",
  "Post-sale"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Fashion Calendar",
    "items": [
      "January and July sales, Golden Week and collection drops planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against sale-season demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Markdown and coupon construction with modelled net margin",
      "Markdown cadence by style, not blanket cuts",
      "Price monitoring across channels during sales"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for sale and drop windows",
      "Imagery and title refresh ahead of season",
      "New-collection support inside campaign traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Sale",
    "items": [
      "Net margin after fees, fulfilment and returns",
      "Sell-through quality from sale-season buyers",
      "Learnings fed into the next collection plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, brand fit, catalogue quality, sizing, pricing, imagery, fulfilment and returns. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword research, competitor brand analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Japanese fashion calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and specification detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale seasons and visibility timed to January and July, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the same market."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Brand-shop onboarding readiness — brand-fit case, distribution rights, catalogue and compliance file."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — specifications, imagery, titles and variants in the local language."
  },
  {
    "goal": "Improve site discovery",
    "fit": "ZOZOTOWN SEO in Japanese plus category placement, coordinate content and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, styling content and markdown planning for January and July sales."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care in the local language, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand in the market",
    "fit": "Multi-channel strategy across ZOZOTOWN, Rakuten and other Japanese channels on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Japan Fashion Focus",
    "body": "ZOZOTOWN shoppers browse coordinates and compare fit, fabric and brand presentation — we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Brand-shop acceptance and distribution rights sit with ZOZO; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native-Language Content",
    "body": "Listings and customer care written for local shoppers, not translated as an afterthought."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Calendar Discipline",
    "body": "January and July sales and collection drops planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after platform fees, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "ZOZOTOWN alongside Rakuten and other Japanese channels, with catalogue and pricing kept in harmony."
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
    "name": "Aurelia Studio Japan",
    "sub": "ZOZOTOWN — womenswear",
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "A model in a white suit against a grey background",
    "gallery": "Aurelia coordinate photography",
    "challenge": "Strong collection, thin Japanese content: no measurements and packshots beside styled brand shops.",
    "services": "Catalogue, imagery and sale-season planning.",
    "strategy": "Rebuild listings in native Japanese with size tables and coordinate photography, then plan January stock ahead.",
    "result": "Conversion and sale-season sell-through up, with fit returns down.",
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
    "name": "Northline Apparel",
    "sub": "ZOZOTOWN — casualwear",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model seated in a photography studio with lighting equipment",
    "gallery": "Northline seasonal range edit",
    "challenge": "Slow colours tying up cash and spring drops missing the season because content was never ready.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, collection drops planned a season ahead, and coordinate bundles on aged stock.",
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
    "name": "Lumen Accessories",
    "sub": "ZOZOTOWN — bags & accessories",
    "img": "/images/marketplace-management-marketing-aurelia-studio.webp",
    "alt": "A portrait of a woman with wavy blonde hair",
    "gallery": "Lumen gifting campaign creative",
    "challenge": "Sales only in sale seasons, with accessories unattached to outfits and hero pieces unavailable in peak weeks.",
    "services": "Merchandising, availability and promotions.",
    "strategy": "Coordinate attachment, sale-season availability planning, and promotion timing matched to the Japanese calendar.",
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
    <div className="zoz-card-head">
      <span className="zoz-tile zoz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zoz-list-card">
      <div className="zoz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZozotownSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zoz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">ZOZOTOWN Seller Management</Pill>
              <h1>ZOZOTOWN Seller Management for Fashion Brands in Japan</h1>
              <p className="lead">ZOZOTOWN is Japan's defining online fashion destination — a curated mall of brand shops where shoppers browse by brand, coordinate and season as much as by search. Entry is selective: brand fit, authorised distribution, Japanese presentation and sizing accuracy decide who trades and who sells, and returns punish vague fit information quickly. We prepare brands for that bar and run the shop like a Japanese fashion concession, sale seasons included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zoz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ZOZOTOWN audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zoz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="A clothing store interior with rails of colourful garments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zoz-hero-stats">
                {heroStats.map((s) => (
                  <div className="zoz-hero-stat" key={s.label}>
                    <span className="zoz-hero-stat-icon">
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
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>ZOZOTOWN seller challenges we solve</h2>
            <p className="lead">ZOZOTOWN rewards brands that fit its fashion architecture and can present collections in Japanese at department-store standard. Most stalled brands have an acceptance, sizing or seasonal problem long before price is the issue.</p>
          </div>
          <div className="zoz-prob-grid">
            {problems.map((pr) => (
              <article className="zoz-prob-card" key={pr.title}>
                <span className="zoz-tile zoz-tile-orange zoz-tile-lg">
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
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our ZOZOTOWN services</h2>
            <p className="lead">Eight services covering the whole Japanese operation. On ZOZOTOWN, brand acceptance, Japanese presentation and fit accuracy gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zoz-services-grid">
            {services.map((sv) => (
              <article className="zoz-service-card" key={sv.num}>
                <p className="zoz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zoz-closing">Selling fashion across Japan and Asia too? See <Link href="/rakuten-seller-management/">Rakuten</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size availability in season and Japanese customer care are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zoz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to ZOZOTOWN.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because brand acceptance and fit-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="zoz-ops-grid">
            {catalogCards.map((c) => (
              <article className="zoz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zoz-closing">On the last few brands we took on, most listings had no garment measurements. Adding a proper size table is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>ZOZOTOWN search &amp; organic visibility</h2>
            <p className="lead">ZOZOTOWN discovery mixes Japanese site search, brand-shop browsing, coordinate content and sale-season pages. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zoz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>ZOZOTOWN advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on ZOZOTOWN centre on sale seasons, coupons, points and sponsored visibility where eligible. Timing them to the Japanese fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zoz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Japanese fashion comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zoz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zoz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zoz-bullets-card">
            <div className="zoz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zoz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zoz-page zoz-navy">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on ZOZOTOWN, fit clarity, styling and brand presentation do much of the selling.</p>
          </div>
          <div className="zoz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zoz-journey-item">
                <h4 className="zoz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zoz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zoz-conv-grid">
            {conversionCards.map((c) => (
              <article className="zoz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zoz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zoz-closing zoz-closing-navy">A brand that only trades in sale seasons quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper markdowns.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and fit-related returns affect buyer trust and brand standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Japanese fashion calendar concentrates around January and July sales, Golden Week, spring and autumn collection drops and Christmas gifting. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="zoz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zoz-timeline-item">
                <h4 className="zoz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zoz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zoz-ops-grid">
            {campaignCards.map((c) => (
              <article className="zoz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zoz-closing">Sale seasons are won on catalogue and stock preparation, not last-minute markdowns. Treating January as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our ZOZOTOWN growth process</h2>
            <p className="lead">Six steps. Brand acceptance, Japanese catalogue quality and fit accuracy sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="zoz-steps-grid">
            {steps.map((st) => (
              <article className="zoz-step-card" key={st.num}>
                <p className="zoz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zoz-closing">Promoting a thin Japanese catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>ZOZOTOWN services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="zoz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zoz-compare-row${i % 2 === 1 ? " zoz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for ZOZOTOWN</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zoz-why-grid">
            {whyUs.map((w) => (
              <article className="zoz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>ZOZOTOWN results &amp; case studies</h2>
            <p className="lead">Three fashion brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zoz-case-grid">
            {cases.map((c) => (
              <article className="zoz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zoz-case-sub">{c.sub}</p>
                <Image className="zoz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zoz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zoz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zoz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zoz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zoz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zoz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zoz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zoz-case-btns">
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
      <section className="section zoz-page">
        <div className="container">
          <div className="zoz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>ZOZOTOWN FAQs</h2>
            <p className="lead">Eight questions that come up in most ZOZOTOWN conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zoz-page final-cta-blue zoz-cta">
        <div className="container">
          <h2>Find out what your brand could do on ZOZOTOWN</h2>
          <p className="lead">Book a ZOZOTOWN audit. We will review brand-shop readiness, distribution fit, Japanese catalogue quality, sizing, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zoz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a ZOZOTOWN audit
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

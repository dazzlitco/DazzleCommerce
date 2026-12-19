import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Nordstrom Marketplace Seller Management Agency | Curated US Fashion Growth",
  description: "Nordstrom Marketplace seller management for fashion, shoe and beauty brands: curated application support, catalog and fit content, Nordy Club audience trading, US fulfilment, promotions and returns.",
  alternates: { canonical: "https://dazzlecommerce.com/nordstrom-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/nordstrom-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Nordstrom Marketplace Seller Management Agency | Curated US Fashion Growth",
    description: "Nordstrom Marketplace seller management for fashion, shoe and beauty brands: curated application support, catalog and fit content, Nordy Club audience trading, US fulfilment, promotions and returns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nordstrom Marketplace Seller Management Agency | Curated US Fashion Growth",
    description: "Nordstrom Marketplace seller management for fashion, shoe and beauty brands: curated application support, catalog and fit content, Nordy Club audience trading, US fulfilment, promotions and returns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Nordstrom Marketplace?",
    "a": "No. Nordstrom Marketplace is curated: brands apply or are invited, Nordstrom reviews brand and category fit, assortment and service capability, and only approved sellers trade on nordstrom.com. A strong brand in a category Nordstrom already covers well can still be turned away. We can prepare a credible application, assortment and catalog, but acceptance, category approval and any launch date sit entirely with Nordstrom and are never guaranteed."
  },
  {
    "q": "What is Nordstrom Marketplace, exactly?",
    "a": "It is the third-party seller program inside nordstrom.com, extending the retailer's edited assortment in fashion, shoes, beauty, accessories, kids and home with approved brands Nordstrom does not buy wholesale. Your products sit in the same search and category pages as its own range, held to a similar presentation standard."
  },
  {
    "q": "Who fulfils Nordstrom Marketplace orders?",
    "a": "You do, in the usual marketplace model: marketplace orders ship from the seller rather than a Nordstrom store or distribution center, and delivery timing and returns need to be clear on the listing. Shoppers still judge the experience against Nordstrom service, so fast US dispatch, tracking and painless returns are core expectations."
  },
  {
    "q": "What do we need as a US seller?",
    "a": "Expect to evidence a US business, tax and banking arrangements, brand authorization for everything you list, authentic product, compliant labeling, US delivery coverage and customer service that can meet department-store standards. Requirements are set by Nordstrom and can change, so we check your position against the current criteria before you apply."
  },
  {
    "q": "How do Nordstrom Marketplace fees work?",
    "a": "Plan around category-dependent commission under the terms Nordstrom offers you, plus your own shipping, packaging and fashion returns costs. Rates are not one flat published tariff for everyone, and returns can matter as much as commission in apparel. We model net margin per product on your actual offered terms before any assortment is committed, rather than quoting a generic rate card."
  },
  {
    "q": "Will we be included in the Anniversary Sale?",
    "a": "Do not assume it. Nordstrom's flagship events are built around its own buying, and marketplace seller eligibility for any event, edit or promotion is Nordstrom's decision and can vary by category and season. We plan the year so the business works without event inclusion, then treat inclusion as upside."
  },
  {
    "q": "Who owns the Nordstrom Marketplace account and catalog?",
    "a": "You do, always. The seller account, catalog, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Nordstrom alongside Macy's, Amazon and your own store?",
    "a": "Yes. One catalog and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels do not undercut each other or break Nordstrom requirements. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Approved brands only"
  },
  {
    "icon": "fa-solid fa-id-card",
    "value": "Nordy Club",
    "label": "Loyalty audience"
  },
  {
    "icon": "fa-solid fa-gem",
    "value": "Fashion",
    "label": "Shoes, beauty, home"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "US fulfilment"
  }
];

const heroChecks = [
  "Honest model first: Nordstrom Marketplace is curated and application-based — brand and category fit, service standards and US readiness decide acceptance, and Nordstrom makes that call",
  "Catalog written for shoppers who compare fit, fabric and styling, not just price, with size guidance that prevents the return before it happens",
  "Pricing modelled after category commission, seller shipping and fashion returns, so a strong holiday season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Applying with a wholesale line sheet and no case for why the brand belongs in Nordstrom's edit."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Brand-fit gaps",
    "body": "Assortment, price architecture or authorization evidence that does not match a curated department store."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot search",
    "body": "Style names without the occasion, silhouette and size terms shoppers actually type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the retail bar",
    "body": "Marketplace packshots beside Nordstrom's own on-model photography, losing every comparison."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fit guidance missing",
    "body": "Generic size charts, no fit notes, and bracketing and returns as the predictable result."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown dependence",
    "body": "Sales only when discounted because full-price listings never earned confidence."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Fall fashion and holiday gifting arriving with broken size runs and no content plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns eating margin",
    "body": "Fit returns unplanned in pricing, inspection and resale process."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Sizing and delivery questions answered late, against a service reputation Nordstrom protects."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Broken size curves",
    "body": "Core sizes out of stock in peak while fringe sizes tie up the warehouse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal stock never marked down or re-presented, cash stuck after the season ends."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Outfits unattached",
    "body": "Coordinated pieces, accessories and beauty replenishment never merchandised together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Nordstrom Marketplace Account Management",
    "href": "/ecommerce-management/",
    "body": "Application case, assortment planning and the weekly trading rhythm once Nordstrom approves you and the storefront is live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, size, fit, fabric, colorway and care detail, imagery and delivery information completed to Nordstrom retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Nordstrom SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how US fashion shoppers search by occasion, silhouette, size and brand inside a department-store site."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "href": "/ecommerce-ppc/",
    "body": "Promotional events and sponsored visibility where eligible, always modelled against net margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "the Anniversary Sale window, back to school, fall fashion and holiday gifting planned with stock, content and shipping capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "On-model and flat-lay imagery that survives comparison with Nordstrom's own buying."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery clarity, coordinated sets, accessories and beauty replenishment and honest availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across Macy's, Amazon and your own store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how US fashion shoppers search by occasion, silhouette, size and brand inside a department-store site",
      "Competitor assortment and price analysis across Macy's, Bloomingdale's and brand direct sites",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding detail clear",
      "Full size, fit, fabric, colorway and care detail on every listing",
      "Seller delivery, charges and returns explained up front",
      "Fit notes written from real returns data, not the size chart alone"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, width, colorway and length",
      "Category placement matched to Nordstrom merchandising architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes, especially fit and size returns",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — application file, assortment and brand presentation",
    "Catalog maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Macy's, Bloomingdale's and brand direct sites"
  ],
  [
    "Customer service coordination within Nordstrom response standards",
    "Operational monitoring — dispatch, tracking, delivery and ratings",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and event maintenance where eligible",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how US fashion shoppers search by occasion, silhouette, size and brand inside a department-store site",
    "Title optimization with product and deciding terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against Macy's, Bloomingdale's and brand direct sites, delivery included",
    "Seasonal content refreshed ahead of fall fashion and the holidays",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches coordinated sets, accessories and beauty replenishment"
  ],
  [
    "Campaign timing built around the Anniversary Sale window, back to school, fall fashion and holiday gifting",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, delivery and returns",
    "Channel-level budget split across Nordstrom and other US channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis, with fit and size returns watched closely",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Macy's, Bloomingdale's and brand direct sites"
  ],
  [
    "Product compliance and data maintenance — brand authorization, authenticity, fiber and care labeling",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Apparel flat lays"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Seasonal fashion edit"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets and rings displayed on stands in a jewellery boutique",
    "title": "Jewelry and accessories"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty presentation"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside folded apparel on a plain background",
    "title": "Shoes and sneakers"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A gift box lined with white tissue paper",
    "title": "Holiday gifting"
  },
  {
    "img": "/images/fsh-insight-retention.webp",
    "alt": "A shopper browsing clothing listings on a smartphone",
    "title": "Mobile-first listings"
  },
  {
    "img": "/images/usa-journey-deliver.webp",
    "alt": "A courier delivering an online order at a residential front door",
    "title": "Seller delivery clarity"
  }
];

const creativeLists: string[][] = [
  [
    "On-model imagery across the sizes you actually sell",
    "Fabric, drape and detail close-ups",
    "True-to-color colorway photography",
    "Styled sets that show the whole outfit"
  ],
  [
    "Shoe fit, heel height and sole detail shots",
    "Beauty shade and texture swatches",
    "Holiday gifting and seasonal campaign creative",
    "Short fit and movement clips for apparel lines"
  ]
];

const journeyLabels = [
  "Occasion search",
  "Fit check",
  "Delivery",
  "Repeat styling"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against Macy's, Bloomingdale's and brand direct sites, delivery included",
      "Assortment architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Size, fit, fabric, colorway and care detail clarity",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and responsive customer care",
      "Seller delivery explained before purchase",
      "Returns process made simple and visible"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal ranges style-led shoppers return for",
      "Coordinated sets, accessories and beauty replenishment and replenishment",
      "Nordy Club-context buying that becomes a habit"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range and compliance",
  "Catalog ready",
  "Season launch",
  "Holiday peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Fashion Calendar",
    "items": [
      "the Anniversary Sale window, back to school, fall fashion and holiday gifting planned well ahead",
      "Assortments built around occasions — wedding guest, workwear refresh, holiday gifting — not warehouse convenience",
      "Stock and carrier capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin, where events are open to sellers",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across US channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows where eligible",
      "Imagery and title refresh ahead of peak",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after commission, delivery and returns",
      "Sell-through quality from event buyers",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns. If Nordstrom is the wrong channel for the assortment, we say so. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor assortment analysis across Macy's, Bloomingdale's and brand direct sites, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Anniversary Sale window, back to school, fall fashion and holiday gifting, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalog, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Events and visibility timed to peak, scaled into demand where seller eligibility allows."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories with Nordstrom approval, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category-fit case, catalog and US compliance file. Nordstrom decides; we make the case hard to ignore."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalog management — size, fit, fabric, colorway and care detail, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Nordstrom SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalog optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for fall fashion and the holidays."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Cut fit returns",
    "fit": "Size guidance, fit notes from returns data and honest imagery on the lines generating the most returns."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Nordstrom, Macy's, Amazon and your own store on one catalog plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Department-Store Standard",
    "body": "Nordstrom shoppers arrive trusting the edit and the service promise; we build listings that deserve that trust — accurate fit, honest imagery, no marketplace clutter."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Nordstrom, and some categories are simply closed or full. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalog Discipline",
    "body": "Size, fit, fabric, colorway and care detail and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because Nordstrom holds marketplace sellers to its own service reputation."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Calendar Discipline",
    "body": "the Anniversary Sale window, back to school, fall fashion and holiday gifting planned well ahead rather than reactively."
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
    "body": "Nordstrom alongside Macy's, Amazon and your own store, with catalog and pricing kept in harmony."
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
    "name": "Marlowe Studio",
    "sub": "Nordstrom Marketplace — contemporary apparel",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone",
    "gallery": "Marlowe fit-content rebuild",
    "challenge": "Strong silhouettes, thin listings: generic size charts, no fit notes and imagery that lost beside Nordstrom's own lines.",
    "services": "Catalog, imagery and returns analysis.",
    "strategy": "Rebuild listings with fit guidance from returns data, on-model imagery across sizes, and size curves planned a season out.",
    "result": "Conversion and full-price sell-through up, with fit returns down on core styles.",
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
    "name": "Lumiere Skin",
    "sub": "Nordstrom Marketplace — beauty",
    "img": "/images/bty-hero.webp",
    "alt": "Blue and white beauty tubes, pumps and dropper bottles on shelves",
    "gallery": "Lumiere routine merchandising",
    "challenge": "Hero serum sold, the routine around it did not, and gifting sets were never ready for the holidays.",
    "services": "Assortment operations, campaigns and analytics.",
    "strategy": "Routine bundles, shade and texture content, and gifting ranges planned ahead of peak.",
    "result": "Larger baskets and more repeat replenishment on the same range.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      }
    ]
  },
  {
    "name": "Aurelia Jewelry",
    "sub": "Nordstrom Marketplace — accessories",
    "img": "/images/jwl-insight-retention.webp",
    "alt": "A necklace displayed on a white mannequin",
    "gallery": "Aurelia gifting creative",
    "challenge": "Beautiful product, scale-free photography: shoppers could not judge size, metal or gifting suitability.",
    "services": "Creative, catalog and promotions.",
    "strategy": "On-body scale shots, materials and care detail, and occasion-led titles for wedding and holiday search.",
    "result": "Steadier full-price sales and fewer not-as-expected returns.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Gift conversion"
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
    <div className="nor-card-head">
      <span className="nor-tile nor-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nor-list-card">
      <div className="nor-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NordstromSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nor-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Nordstrom Marketplace Seller Management</Pill>
              <h1>Nordstrom Marketplace Seller Management for Fashion and Beauty Brands</h1>
              <p className="lead">Nordstrom built its name on service and a tightly edited assortment, and its online marketplace extends that edit rather than abandoning it. Approved third-party brands sell fashion, shoes, beauty, accessories and home lines on nordstrom.com beside the retailer's own buying — which means the bar is brand fit, presentation and service, not who lists the most SKUs. We prepare brands for that scrutiny and then trade the catalog like a department-store concession, with fit content and returns treated as profit levers.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nor-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Nordstrom audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nor-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful clothing in a fashion studio with garment sketches on the wall"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nor-hero-stats">
                {heroStats.map((s) => (
                  <div className="nor-hero-stat" key={s.label}>
                    <span className="nor-hero-stat-icon">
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
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Nordstrom Marketplace seller challenges we solve</h2>
            <p className="lead">Nordstrom shoppers expect department-store service from every seller on the site. Most stalled brands have an application, fit-content or returns problem long before traffic is the issue.</p>
          </div>
          <div className="nor-prob-grid">
            {problems.map((pr) => (
              <article className="nor-prob-card" key={pr.title}>
                <span className="nor-tile nor-tile-orange nor-tile-lg">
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
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Nordstrom Marketplace services</h2>
            <p className="lead">Eight services covering the whole US marketplace operation. On Nordstrom, approval, category fit and catalog depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nor-services-grid">
            {services.map((sv) => (
              <article className="nor-service-card" key={sv.num}>
                <p className="nor-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nor-closing">Selling elsewhere in the US too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Size-curve availability and dispatch reliability are the two things that most often hold an apparel seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nor-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Nordstrom Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because curated approval and comparison with Nordstrom's own assortment both judge the listing before the shopper does.</p>
          </div>
          <div className="nor-ops-grid">
            {catalogCards.map((c) => (
              <article className="nor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nor-closing">On the last few apparel brands we audited, most returns traced back to one missing line of fit guidance. Adding it is usually free margin and fewer disappointed shoppers.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Nordstrom search &amp; organic visibility</h2>
            <p className="lead">Nordstrom discovery mixes site search, category browsing, loyalty and seasonal campaigns. Keywords alone address one of four — how US fashion shoppers search by occasion, silhouette, size and brand inside a department-store site is the behavior we build for.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nor-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Nordstrom advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Nordstrom Marketplace center on seasonal events, curated edits and sponsored visibility where eligible — sellers should never assume the retailer's own sale events are automatically open to them. Timing to the fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nor-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside Nordstrom's own range. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="nor-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nor-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nor-bullets-card">
            <div className="nor-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nor-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nor-page nor-navy">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream. On Nordstrom, fit confidence, imagery and service trust do much of the selling — price is rarely the first question.</p>
          </div>
          <div className="nor-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nor-journey-item">
                <h4 className="nor-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nor-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nor-conv-grid">
            {conversionCards.map((c) => (
              <article className="nor-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nor-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nor-closing nor-closing-navy">A fashion brand that only trades on markdown trains shoppers to wait for the sale. Building full-price confidence with fit content is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  nor-page">
        <div className="container">
          <div className="nor-head">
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
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar here concentrates around the Anniversary Sale window, back to school, fall fashion and holiday gifting. Planning assortment, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="nor-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nor-timeline-item">
                <h4 className="nor-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nor-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nor-ops-grid">
            {campaignCards.map((c) => (
              <article className="nor-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nor-closing">Seasonal fashion is won on catalog and size-curve preparation, not last-minute price cuts. Arriving at the holidays with broken size runs is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Nordstrom Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, category fit and catalog quality sit at the front, because nothing else can start until Nordstrom accepts the brand and products are shoppable.</p>
          </div>
          <div className="nor-steps-grid">
            {steps.map((st) => (
              <article className="nor-step-card" key={st.num}>
                <p className="nor-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nor-closing">Promoting a thin catalog harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Nordstrom Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="nor-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nor-compare-row${i % 2 === 1 ? " nor-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Nordstrom Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nor-why-grid">
            {whyUs.map((w) => (
              <article className="nor-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Nordstrom Marketplace results &amp; case studies</h2>
            <p className="lead">Three fashion, beauty and accessories brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="nor-case-grid">
            {cases.map((c) => (
              <article className="nor-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nor-case-sub">{c.sub}</p>
                <Image className="nor-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nor-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nor-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nor-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nor-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nor-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nor-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nor-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nor-case-btns">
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
      <section className="section nor-page">
        <div className="container">
          <div className="nor-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Nordstrom Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Nordstrom Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nor-page final-cta-blue nor-cta">
        <div className="container">
          <h2>Find out what your brand could do on Nordstrom Marketplace</h2>
          <p className="lead">Book a Nordstrom audit. We will review application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nor-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Nordstrom audit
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

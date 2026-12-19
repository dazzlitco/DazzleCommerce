import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Michaels Marketplace and MakerPlace Seller Management | Crafts Growth",
  description: "Michaels Marketplace and MakerPlace seller management for craft and maker brands: application support, project-led catalog content, seasonal crafting peaks, US fulfilment, promotions and compliance.",
  alternates: { canonical: "https://dazzlecommerce.com/michaels-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/michaels-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Michaels Marketplace and MakerPlace Seller Management | Crafts Growth",
    description: "Michaels Marketplace and MakerPlace seller management for craft and maker brands: application support, project-led catalog content, seasonal crafting peaks, US fulfilment, promotions and compliance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Michaels Marketplace and MakerPlace Seller Management | Crafts Growth",
    description: "Michaels Marketplace and MakerPlace seller management for craft and maker brands: application support, project-led catalog content, seasonal crafting peaks, US fulfilment, promotions and compliance.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on Michaels Marketplace?",
    "a": "No. Selling through Michaels is application-based: marketplace brands and MakerPlace makers apply, Michaels reviews category fit, product originality and safety, and service capability, and only approved sellers trade on michaels.com. Mass-produced goods dressed as handmade are exactly what the review is there to catch. We can prepare a credible application, assortment and catalog, but acceptance, category approval and any launch date sit entirely with Michaels and are never guaranteed."
  },
  {
    "q": "What is Michaels Marketplace, exactly?",
    "a": "Michaels extends michaels.com beyond its store assortment through third-party marketplace selling and MakerPlace, its community marketplace for handmade goods, supplies and classes. Which route fits depends on whether you are a supplies brand, a handmade maker or both, and we settle that before any application."
  },
  {
    "q": "Who fulfils Michaels Marketplace orders?",
    "a": "You do, in the usual marketplace model: orders ship from the seller or maker rather than a Michaels store, store pickup should not be assumed, and made-to-order timing, delivery and returns need to be explicit — project deadlines make vague shipping a ratings risk."
  },
  {
    "q": "What do we need as a US seller?",
    "a": "Expect to evidence a US business or maker identity, tax and banking arrangements, product safety and labeling for your materials, originality for handmade lines, US delivery coverage and responsive customer service. Requirements are set by Michaels and can change, so we check your position before you apply."
  },
  {
    "q": "How do Michaels Marketplace fees work?",
    "a": "Plan around commission and any transaction charges under the terms Michaels offers for your route and category, plus your own shipping, packaging and returns costs. Rates are not one flat published tariff for everyone, and bulky or fragile shipping decides many craft lines. We model net margin per product on your actual offered terms before any assortment is committed, rather than quoting a generic rate card."
  },
  {
    "q": "Marketplace or MakerPlace — which should we choose?",
    "a": "Supplies and branded ranges generally belong in the marketplace conversation; genuinely handmade goods and classes belong in MakerPlace, with its originality expectations. Some brands legitimately do both with different assortments. We recommend the route Michaels is most likely to approve, not the one with the better story."
  },
  {
    "q": "Who owns the Michaels Marketplace account and catalog?",
    "a": "You do, always. The seller account, catalog, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Michaels alongside Etsy, Amazon Handmade and your own store?",
    "a": "Yes. One catalog and stock pool can serve several US channels, with assortment, pricing and promotions planned so channels do not undercut each other or break Michaels requirements. See our platforms page for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-scissors",
    "value": "Curated",
    "label": "Approved makers, brands"
  },
  {
    "icon": "fa-solid fa-palette",
    "value": "Crafts",
    "label": "Yarn, paper, paint"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Seasonal",
    "label": "Project calendar"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Seller-led",
    "label": "US fulfilment"
  }
];

const heroChecks = [
  "Honest model first: Michaels marketplace and MakerPlace selling is application-based — craft category fit, originality and service decide acceptance, and Michaels makes that call",
  "Catalog written project-first, with the specifications makers filter by and the quantities a real project needs",
  "Pricing modelled after category commission, seller shipping and fragile or bulky returns, across a year of very sharp seasonal peaks"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No application strategy",
    "body": "Applying to the wrong route, or with no case for what the range adds to Michaels' craft assortment."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Originality and safety gaps",
    "body": "Handmade claims, materials or labeling evidence that will not survive review."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles makers cannot search",
    "body": "Brand names without the project, material, size and technique terms makers type."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Specifications missing",
    "body": "No dimensions, weight, count or compatibility — the exact details craft shoppers filter by."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Color that misleads",
    "body": "Uncalibrated imagery and dye-lot surprises, returned at your cost."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Coupon dependence",
    "body": "Sales only on promotions because project content never earned full-price confidence."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Season missed",
    "body": "Halloween and holiday ranges listed after makers already bought their materials."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Fragile returns",
    "body": "Glass, ceramics and frames packed for a shelf, not a carrier network."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow customer care",
    "body": "Deadline and compatibility questions answered after the project date."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Availability gaps",
    "body": "Core colors out of stock mid-season while fringe shades tie up cash."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Seasonal kits never marked down or re-kitted, cash stuck until next year."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Project unattached",
    "body": "Tools, refills and finishing supplies never merchandised with the main material."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Michaels Marketplace Account Management",
    "href": "/ecommerce-management/",
    "body": "Application case, assortment planning and the weekly trading rhythm once Michaels approves you and the storefront is live."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, dimensions, materials, weight, count and compatibility, imagery and delivery information completed to Michaels retail standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Michaels SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how US makers search by project, material, size and technique inside a craft retailer."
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
    "body": "back to school, Halloween, holiday crafting and spring weddings planned with stock, content and shipping capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Finished-project, process and true-color material imagery makers can trust."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Delivery clarity, tools, refills and project bundles and honest availability that complete baskets."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by line and season, plus a route across Etsy, Amazon Handmade and your own store."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from how US makers search by project, material, size and technique inside a craft retailer",
      "Competitor assortment and price analysis across Hobby Lobby, Etsy and Amazon",
      "Category, attribute and compliance requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, product and the deciding detail clear",
      "Full dimensions, materials, weight, count and compatibility on every listing",
      "Seller delivery, charges and returns explained up front",
      "Project quantities and compatibility stated, so makers buy enough the first time"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variants grouped the way shoppers filter — color, size, count and finish",
      "Category placement matched to Michaels merchandising architecture",
      "Imagery and content standards for retail comparison",
      "Seasonal architecture, core lines versus promotional heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes, especially wrong-size and color-mismatch returns",
      "End-of-season markdown and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — application file, assortment and brand presentation",
    "Catalog maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across Hobby Lobby, Etsy and Amazon"
  ],
  [
    "Customer service coordination within Michaels response standards",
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
    "Keyword research from how US makers search by project, material, size and technique inside a craft retailer",
    "Title optimization with product and deciding terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against Hobby Lobby, Etsy and Amazon, delivery included",
    "Seasonal content refreshed ahead of Halloween and holiday crafting",
    "Competitor tracking across US marketplaces and retailers"
  ]
];

const paidLists: string[][] = [
  [
    "Event offer construction by margin and stock position",
    "Sponsored placements where eligible, tested by category",
    "Bundle pricing that attaches tools, refills and project bundles"
  ],
  [
    "Campaign timing built around back to school, Halloween, holiday crafting and spring weddings",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against commission, delivery and returns",
    "Channel-level budget split across Michaels and other US channels",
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
    "Returns tracking with cause analysis, with wrong-size and color-mismatch returns watched closely",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across Hobby Lobby, Etsy and Amazon"
  ],
  [
    "Product compliance and data maintenance — product safety, labeling and handmade originality rules",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-hero.webp",
    "alt": "Hands shaping the rim of a ceramic bowl",
    "title": "Finished-project imagery"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handmade pot taking shape on the wheel",
    "title": "Maker process"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Hand-forming pottery in a workshop",
    "title": "Material close-ups"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "A maker throwing a clay vase",
    "title": "Technique content"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A tape measure on a white background",
    "title": "Scale and dimensions"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Holding a printed colour reference sheet",
    "title": "True-color variants"
  },
  {
    "img": "/images/etsy-tile-banner.webp",
    "alt": "A craftsperson finishing a handmade bowl",
    "title": "Handmade presentation"
  },
  {
    "img": "/images/jwl-merchandising.webp",
    "alt": "A jeweller working on a piece at a workbench",
    "title": "Tools and components"
  }
];

const creativeLists: string[][] = [
  [
    "Finished-project hero imagery",
    "True-color material and texture close-ups",
    "Scale and count graphics",
    "Step-by-step process shots"
  ],
  [
    "Compatibility and tool-pairing visuals",
    "Halloween and holiday project creative",
    "Kit contents laid out in full",
    "Short technique and make-along clips"
  ]
];

const journeyLabels = [
  "Project idea",
  "Specification check",
  "Delivery in time",
  "Next project"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against Hobby Lobby, Etsy and Amazon, delivery included",
      "Assortment architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Dimensions, materials, weight, count and compatibility clarity",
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
      "Seasonal ranges makers return for",
      "Tools, refills and project bundles and replenishment",
      "Michaels Rewards-context buying that becomes a habit"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range and compliance",
  "Catalog ready",
  "Season launch",
  "Holiday crafting",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Crafting Calendar",
    "items": [
      "back to school, Halloween, holiday crafting and spring weddings planned well ahead",
      "Assortments built around projects and deadlines — classrooms, costumes, weddings, handmade gifts — with kits ready before the season",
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
    "body": "Application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns. If Michaels is the wrong channel for the assortment, we say so. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "US keyword research, competitor assortment analysis across Hobby Lobby, Etsy and Amazon, plus a margin model with commission, delivery and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around back to school, Halloween, holiday crafting and spring weddings, with named owners and target metrics."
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
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories with Michaels approval, or adjacent US channels."
  }
];

const fitRows = [
  {
    "goal": "Get approved and launch",
    "fit": "Application readiness — category-fit case, catalog and US compliance file. Michaels decides; we make the case hard to ignore."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalog management — dimensions, materials, weight, count and compatibility, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Michaels SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalog optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Halloween and holiday crafting."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Sell the whole project",
    "fit": "Kits, quantity guidance and tool attachment so one listing finishes the project."
  },
  {
    "goal": "Expand across the US",
    "fit": "Multi-channel strategy across Michaels, Etsy, Amazon Handmade and your own store on one catalog plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-scissors",
    "title": "Project-First Focus",
    "body": "Michaels shoppers arrive with a project and a deadline; we build listings that answer will this work, how much do I need, and will it arrive in time."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance sits with Michaels, and some categories are simply closed or full. We prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalog Discipline",
    "body": "Dimensions, materials, weight, count and compatibility and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because Michaels holds marketplace sellers to its own service reputation."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "US Calendar Discipline",
    "body": "back to school, Halloween, holiday crafting and spring weddings planned well ahead rather than reactively."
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
    "body": "Michaels alongside Etsy, Amazon Handmade and your own store, with catalog and pricing kept in harmony."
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
    "name": "Aurelia Clay",
    "sub": "Michaels Marketplace — ceramics supplies",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Shaping clay on a potter's wheel",
    "gallery": "Aurelia specification rebuild",
    "challenge": "Good clay and glazes listed without firing range, weight or compatibility, so makers bought elsewhere.",
    "services": "Catalog, specifications and creative.",
    "strategy": "Full technical listings, project quantities and true-color fired results on every glaze.",
    "result": "Higher conversion and larger material baskets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Spec returns"
      }
    ]
  },
  {
    "name": "Harvest Paper Co",
    "sub": "Michaels Marketplace — paper and kits",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "A monochrome product box on fabric",
    "gallery": "Harvest seasonal kits",
    "challenge": "Beautiful paper sold by the sheet, with wedding and holiday kits never assembled in time.",
    "services": "Kits, campaigns and analytics.",
    "strategy": "Project kits planned two seasons out, quantity guidance and classroom bundles.",
    "result": "A real seasonal peak and less aged stock after it.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak sell-through"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "More",
        "label": "Repeat makers"
      }
    ]
  },
  {
    "name": "Benchmade Jewelry Supply",
    "sub": "Michaels MakerPlace and Marketplace — components",
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A jeweller heating metal with a torch at a workbench",
    "gallery": "Benchmade tool attachment",
    "challenge": "Components sold alone, tools and findings bought from competitors in the same project.",
    "services": "Merchandising, content and promotions.",
    "strategy": "Compatibility tables, starter benches and technique clips tied to every component family.",
    "result": "Larger project baskets and steadier everyday sales.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Project basket"
      },
      {
        "value": "Steadier",
        "label": "Everyday sales"
      },
      {
        "value": "Higher",
        "label": "Ratings"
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
    <div className="mch-card-head">
      <span className="mch-tile mch-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mch-list-card">
      <div className="mch-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MichaelsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mch-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Michaels Marketplace Seller Management</Pill>
              <h1>Michaels Marketplace Seller Management for Craft and Maker Brands</h1>
              <p className="lead">Michaels shoppers do not buy products so much as projects: the wedding, the classroom, the Halloween porch, the handmade gift. Its online marketplace, alongside the MakerPlace community for handmade goods and classes, opens michaels.com to approved third-party and maker sellers beyond the store assortment. The door is application-based and the audience is specialist — they know yarn weights, paper sizes and paint finishes, and they can tell when a listing does not. We prepare craft brands for that review and trade the catalog around the project calendar.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mch-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Michaels audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mch-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="A maker arranging handmade goods and craft materials on a work table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mch-hero-stats">
                {heroStats.map((s) => (
                  <div className="mch-hero-stat" key={s.label}>
                    <span className="mch-hero-stat-icon">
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
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Michaels Marketplace seller challenges we solve</h2>
            <p className="lead">Michaels rewards sellers who help a project get finished. Most stalled craft brands have a specification, quantity or seasonal-timing problem long before price is the issue.</p>
          </div>
          <div className="mch-prob-grid">
            {problems.map((pr) => (
              <article className="mch-prob-card" key={pr.title}>
                <span className="mch-tile mch-tile-orange mch-tile-lg">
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
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Michaels Marketplace services</h2>
            <p className="lead">Eight services covering the whole US marketplace operation. On Michaels, approval, category fit and catalog depth gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mch-services-grid">
            {services.map((sv) => (
              <article className="mch-service-card" key={sv.num}>
                <p className="mch-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mch-closing">Selling elsewhere in the US too? See <Link href="/platforms/">all platforms we support</Link> for the wider US picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Seasonal availability, color-lot consistency and dispatch before project deadlines are what most often hold a craft seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mch-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Michaels Marketplace.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because curated approval and comparison with Michaels' own assortment both judge the listing before the shopper does.</p>
          </div>
          <div className="mch-ops-grid">
            {catalogCards.map((c) => (
              <article className="mch-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mch-closing">On the last few craft brands we audited, most listings never said how much material a typical project needs. That one line lifts baskets and cuts disappointed reviews.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Michaels search &amp; organic visibility</h2>
            <p className="lead">Michaels discovery mixes site search, category browsing, loyalty and seasonal campaigns. Keywords alone address one of four — how US makers search by project, material, size and technique inside a craft retailer is the behavior we build for.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mch-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Michaels advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Michaels Marketplace center on seasonal events, project inspiration and sponsored visibility where eligible — coupon and event treatment of marketplace items is set by Michaels and should never be assumed. Timing to the project calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mch-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside Michaels' own range. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mch-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mch-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mch-bullets-card">
            <div className="mch-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mch-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mch-page mch-navy">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream. On Michaels, specification confidence, color accuracy and delivery before the project deadline do much of the selling.</p>
          </div>
          <div className="mch-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mch-journey-item">
                <h4 className="mch-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mch-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mch-conv-grid">
            {conversionCards.map((c) => (
              <article className="mch-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mch-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mch-closing mch-closing-navy">A craft listing that sells one unit when the project needs four has failed twice. Quantity guidance is worth more than a deeper coupon.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mch-page">
        <div className="container">
          <div className="mch-head">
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
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The US retail calendar here concentrates around back to school, Halloween, holiday crafting and spring weddings. Planning assortment, stock and carrier capacity around them decides a large share of the year.</p>
          </div>
          <div className="mch-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mch-timeline-item">
                <h4 className="mch-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mch-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mch-ops-grid">
            {campaignCards.map((c) => (
              <article className="mch-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mch-closing">Halloween crafting is bought in September. Sellers who prepare in October are decorating their own warehouse.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Michaels Marketplace growth process</h2>
            <p className="lead">Six steps. Approval, category fit and catalog quality sit at the front, because nothing else can start until Michaels accepts the brand and products are shoppable.</p>
          </div>
          <div className="mch-steps-grid">
            {steps.map((st) => (
              <article className="mch-step-card" key={st.num}>
                <p className="mch-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mch-closing">Promoting a thin catalog harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Michaels Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mch-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mch-compare-row${i % 2 === 1 ? " mch-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Michaels Marketplace</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mch-why-grid">
            {whyUs.map((w) => (
              <article className="mch-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Michaels Marketplace results &amp; case studies</h2>
            <p className="lead">Three craft supply, handmade and kit brands in the US with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mch-case-grid">
            {cases.map((c) => (
              <article className="mch-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mch-case-sub">{c.sub}</p>
                <Image className="mch-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mch-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mch-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mch-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mch-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mch-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mch-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mch-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mch-case-btns">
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
      <section className="section mch-page">
        <div className="container">
          <div className="mch-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Michaels Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Michaels Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mch-page final-cta-blue mch-cta">
        <div className="container">
          <h2>Find out what your brand could do on Michaels Marketplace</h2>
          <p className="lead">Book a Michaels audit. We will review application readiness, category fit, catalog quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mch-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Michaels audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Best Buy Canada Marketplace Seller Management Agency",
  description: "Best Buy Canada Marketplace seller management: curated approved sellers, CAD pricing, GST/HST and PST, English and French labelling, electronics compliance and Canadian logistics.",
  alternates: { canonical: "https://dazzlecommerce.com/best-buy-canada-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/best-buy-canada-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Best Buy Canada Marketplace Seller Management Agency",
    description: "Best Buy Canada Marketplace seller management: curated approved sellers, CAD pricing, GST/HST and PST, English and French labelling, electronics compliance and Canadian logistics.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Buy Canada Marketplace Seller Management Agency",
    description: "Best Buy Canada Marketplace seller management: curated approved sellers, CAD pricing, GST/HST and PST, English and French labelling, electronics compliance and Canadian logistics.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is this the same as selling on Best Buy in the US?",
    "a": "No. Best Buy Canada Marketplace is a separate curated channel with its own approval, CAD pricing, Canadian tax and labelling rules and customers who expect service in Canada."
  },
  {
    "q": "Who can sell here?",
    "a": "Approved sellers with an assortment Best Buy Canada wants, brand authorisation where required and the ability to fulfil, support and accept returns to Canadian standards."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category commission under your seller agreement, plus any promotional or retail-media costs you opt into. We model your actual terms with duty, freight and returns included."
  },
  {
    "q": "Do listings and packaging need French?",
    "a": "Plan for bilingual labelling federally and French-language requirements in Quebec, and French content where customers expect it. Exact duties depend on product and province; we flag them early."
  },
  {
    "q": "What about GST/HST and PST?",
    "a": "Registration and collection depend on your structure, where stock sits and where customers are, with PST or QST in several provinces. Canadian tax advice is part of the audit, not a footnote."
  },
  {
    "q": "Can we ship from the United States?",
    "a": "Sometimes sellers do, but lead times, duties, returns and warranty service usually argue for Canadian stock. We will show you the landed-cost and service maths both ways."
  },
  {
    "q": "What compliance catches electronics sellers out?",
    "a": "Electrical safety certification, ISED radio rules, bilingual labelling, energy rules for some lines and warranties valid in Canada."
  },
  {
    "q": "When does the Canadian calendar peak?",
    "a": "Back-to-school, Black Friday, the holidays and Boxing Day above all, with television season and spring upgrades behind them. Stock and campaign plans are set well ahead."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-list-check",
    "value": "Approved",
    "label": "Curated sellers"
  },
  {
    "icon": "fa-solid fa-dollar-sign",
    "value": "CAD",
    "label": "Canadian pricing and tax"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "EN / FR",
    "label": "Bilingual labelling"
  },
  {
    "icon": "fa-solid fa-plug",
    "value": "Certified",
    "label": "Canadian safety rules"
  }
];

const heroChecks = [
  "Curated and approved sellers: assortment, brand authorisation and service standards are Best Buy Canada's call, separate from any US relationship",
  "CAD pricing with GST/HST and PST or QST handled properly, and English and French labelling planned before stock is packed",
  "Electronics compliance and Canadian logistics: safety certification, voltage and plugs, warranties honoured in Canada and delivery that respects the geography"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-flag",
    "title": "The US catalogue copied north",
    "body": "USD logic, US warranties and US copy presented as a Canadian range."
  },
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Assuming approval",
    "body": "A launch plan built before Best Buy Canada has approved seller or assortment."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "French remembered at the border",
    "body": "Packaging, manuals and listings with no French, Quebec included."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "GST/HST treated as one tax",
    "body": "PST, QST and registration questions left for the accountant to find."
  },
  {
    "icon": "fa-solid fa-plug",
    "title": "Uncertified electronics",
    "body": "Safety and radio certification checked after the stock lands."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Warranties honoured somewhere else",
    "body": "Canadian customers told to ship a fault to another country."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "CAD prices converted, not set",
    "body": "Exchange-rate arithmetic instead of Canadian competitive pricing."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Toronto lead times promised to Yukon",
    "body": "One delivery promise for the second-largest country on earth."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Boxing Day planned like a Tuesday",
    "body": "Canada's biggest retail moment staffed and stocked by hope."
  },
  {
    "icon": "fa-solid fa-microchip",
    "title": "Specifications without compatibility",
    "body": "Model numbers listed, fit and compatibility left to returns."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns crossing borders slowly",
    "body": "Refunds waiting on customs while ratings do the talking."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Duty and freight outside the margin",
    "body": "Commission modelled, landed cost imagined."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Best Buy Canada Marketplace Account & Approval Management",
    "body": "Approval first: Best Buy Canada seller approval, a business able to sell and support customers in Canada, brand authorisation, Canadian tax registration as required and service levels the retailer will stand behind, then the daily rhythm of a curated retail account.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalogue Management",
    "body": "English and French titles, specifications, sizes, materials and terms for consumer electronics, computing, audio, smart home, appliances, gaming, accessories and adjacent home and lifestyle lines."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Best Buy Canada Marketplace Search & Discovery",
    "body": "Research built on Canadian English and French product terms, model numbers, compatibility and specification filters, and the filters retail shoppers actually use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media & Paid Visibility",
    "body": "Sponsored placement and retail-media or campaign slots where Best Buy Canada offers them — bought only where margin and stock justify it.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaigns & Seasonal Trading",
    "body": "Stock and pricing timed to back-to-school, Black Friday, Boxing Day and Boxing Week, the holidays, Super Bowl television season and spring home upgrades, not to a warehouse clear-out alone."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Product Photography & Content",
    "body": "The real product, scale, detail and in-use frames to the retailer's standard — not supplier leftovers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Pricing & Conversion",
    "body": "Local price architecture, complete detail and service promises that turn comparison into orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Margin after commission, freight and returns, sell-through by category, and an honest route to other channels where they fit better.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "English and French keyword and category research by brand, model, size and occasion",
      "Price comparison across Toronto, Montreal, Vancouver, Calgary, Ottawa and the rest of a very large country",
      "Rules mapping: approval, bilingual English and French labelling, Quebec French-language requirements, CSA or equivalent electrical safety certification, ISED radio rules and warranties valid in Canada"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles in English and French with brand, model or range and key specification up front",
      "Sizes, dimensions, materials and compatibility stated plainly",
      "Warranty, installation or care terms where they apply",
      "Delivery, collection and returns terms before checkout, not after"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "A curated range the retailer wants, not every SKU you own",
      "Variants and categories matched to how shoppers filter",
      "Seasonal, core and clearance lines separated deliberately",
      "Out-of-stock and discontinued lines cleaned up promptly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, conversion, returns and margin tracked per line",
      "Price and promotion changes timed, not panicked",
      "Repeated questions fed back into the listing",
      "Rejections, complaints and return causes reviewed weekly"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — approval file and retailer standards in Canada",
    "Listing, price, stock and promotion hygiene",
    "Pricing in Canadian dollars (CAD) against local comparables"
  ],
  [
    "English and French customer questions answered plainly and fast",
    "Fulfilment: seller fulfilment to Canadian standards, cross-country lead times, remote-region honesty and returns handled inside Canada where possible",
    "Returns and warranty cases handled to retail standard"
  ],
  [
    "Campaign and retail-media spend controlled by category",
    "Reporting on margin, sell-through and service levels",
    "Exceptions — rejections, late orders, complaints — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "English and French search terms, brands, models and occasion words",
    "Key specification in the title, not buried",
    "Category and filter completeness"
  ],
  [
    "First photograph that earns the click honestly",
    "Price positioned against the retailer's own range too",
    "Stock, ratings and service levels kept healthy"
  ],
  [
    "Competitor ranges tracked category by category",
    "Seasonal words added before demand peaks",
    "No keyword stuffing, duplicate listings or borrowed brands"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored placement reserved for lines whose margin can carry it",
    "Campaign slots booked before peaks, not during them",
    "Retail media tested by category, not bought by habit"
  ],
  [
    "Campaigns around back-to-school, Black Friday, Boxing Day and Boxing Week, the holidays, Super Bowl television season and spring home upgrades",
    "Audience and category chosen before budget",
    "Creative refreshed when a range or season changes"
  ],
  [
    "Fees in the model: category commissions and any promotional, retail-media or service charges in your seller agreement",
    "Budget split between this retailer and your other channels",
    "Measured on margin and sell-through, never clicks alone"
  ]
];

const healthLists: string[][] = [
  [
    "Rejected, suppressed or out-of-stock listings monitored",
    "Late dispatch and delivery complaints logged",
    "Ratings, questions and return rates tracked"
  ],
  [
    "Returns and warranty cases by cause, with listing fixes",
    "Stock accuracy before every campaign",
    "Brand authorisation and compliance checks before listing"
  ],
  [
    "Compliance: GST/HST plus PST or QST as applicable, customs and duties where stock is imported, and Canadian consumer protection rules province by province",
    "Product rules: bilingual English and French labelling, Quebec French-language requirements, CSA or equivalent electrical safety certification, ISED radio rules and warranties valid in Canada",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Audio"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Computing and specs"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "A case filled with cables and electronic accessories",
    "title": "Accessories"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Speakers and sound"
  },
  {
    "img": "/images/can-ind-electronics.webp",
    "alt": "Headphones and speakers displayed on wooden shelves in an audio store",
    "title": "In-store standard"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "The Canadian shopper"
  },
  {
    "img": "/images/can-hero.webp",
    "alt": "A seller taping a shipping label onto a cardboard box among parcels",
    "title": "Canadian fulfilment"
  },
  {
    "img": "/images/can-skyline.webp",
    "alt": "CN Tower and the Toronto skyline at sunset",
    "title": "Toronto and beyond"
  }
];

const creativeLists: string[][] = [
  [
    "The actual product from every side, to retailer standard",
    "Scale, dimensions and detail shown, not claimed",
    "Materials, finishes and colours kept honest",
    "Everything included in the box in one frame"
  ],
  [
    "In-use and lifestyle frames that do not overpromise",
    "English and French graphics and measurement callouts",
    "Short demonstration clips where the category rewards them",
    "No supplier stock passed off as a different model"
  ]
];

const journeyLabels = [
  "EN / FR search",
  "Marketplace listing",
  "CAD checkout",
  "Delivery and warranty"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price in Canadian dollars (CAD) against local retail, fees included",
      "Bundles and ranges where single lines cannot carry freight",
      "Promotions planned with headroom, not begged from margin"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Retail-standard photographs with detail visible",
      "Dimensions, specifications and compatibility up front",
      "Stock and delivery promises kept current"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Brand authorisation and honest warranties",
      "Compliance and labelling settled before launch",
      "Returns terms stated plainly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Fast answers in English and French",
      "Orders dispatched to the promise made",
      "Complaints fixed at the listing, not just refunded"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Approval & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Canada Calendar",
    "items": [
      "Back-to-school, Black Friday, Boxing Day and Boxing Week, the holidays, Super Bowl television season and spring home upgrades",
      "Stock in country and priced before demand arrives",
      "Warehouse and carrier capacity planned for peak"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Local price architecture with promotion headroom",
      "Discount cadence by category and season",
      "Campaigns only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Retail Traffic",
    "items": [
      "Visibility across Toronto, Montreal, Vancouver, Calgary, Ottawa and the rest of a very large country",
      "Seasonal content and photographs refreshed",
      "Retail media tied to stock, never to hope"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Margin after commission, freight, discount and returns",
      "Sell-through by category and region",
      "Learnings fed into the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Approval fit, entity, tax, compliance, fees and logistics in Canada. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local prices and sell-through, plus a margin model with commission, freight, promotions, returns and duties where they apply."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month retail calendar, with channel choice — this retailer, open marketplaces or your store — decided per line."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "English and French listings, photography and service routines fixed before any retail media is bought."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal campaigns and selective visibility, inside the retailer's rules."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service levels, returns and sell-through monitored weekly, then more categories only where the model works."
  }
];

const fitRows = [
  {
    "goal": "Find out if you may sell here",
    "fit": "Approval review first: Best Buy Canada seller approval, a business able to sell and support customers in Canada, brand authorisation, Canadian tax registration as required and service levels the retailer will stand behind. Best Buy Canada Marketplace is curated and separate from Best Buy in the United States — US approval, US stock and US warranties do not transfer, and acceptance is Best Buy Canada's decision."
  },
  {
    "goal": "Launch a curated range",
    "fit": "The lines the retailer wants, presented to its standard, stocked locally."
  },
  {
    "goal": "Stop preventable returns",
    "fit": "Sizes, dimensions, specifications and terms in the listing, in English and French."
  },
  {
    "goal": "Price like local retail",
    "fit": "Evidence from Toronto, Montreal, Vancouver, Calgary, Ottawa and the rest of a very large country, in Canadian dollars (CAD)."
  },
  {
    "goal": "Win a season",
    "fit": "Stock ready for back-to-school, Black Friday, Boxing Day and Boxing Week, the holidays, Super Bowl television season and spring home upgrades."
  },
  {
    "goal": "Protect service levels",
    "fit": "Dispatch, delivery and returns run to the retailer's standard, weekly."
  },
  {
    "goal": "Stay compliant",
    "fit": "Bilingual English and French labelling, Quebec French-language requirements, CSA or equivalent electrical safety certification, ISED radio rules and warranties valid in Canada, plus GST/HST plus PST or QST as applicable, customs and duties where stock is imported, and Canadian consumer protection rules province by province."
  },
  {
    "goal": "Choose the right channel",
    "fit": "Curated retail for trust and basket, open marketplaces and your store where they genuinely fit better."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Retail-First Thinking",
    "body": "We run Best Buy Canada Marketplace as curated retail, not as an open marketplace with better lighting."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "Best Buy Canada Marketplace is curated and separate from Best Buy in the United States — US approval, US stock and US warranties do not transfer, and acceptance is Best Buy Canada's decision — we say so first."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Specifications, sizes and terms treated as the product, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Rejections, late orders, returns and complaints monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Local seasons planned while stock can still be moved."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Conversion, returns and margin drive decisions, not views."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Margin after commission, freight and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Curated retailers, open marketplaces and your own store, each used for what it is good at."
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
    "name": "Audio brand",
    "sub": "Best Buy Canada — headphones and audio",
    "img": "/images/can-case-vac.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Certified, bilingual, approved",
    "challenge": "A US range ready to copy north with US packaging and warranty terms.",
    "services": "Approval preparation, certification and bilingual labelling gate, CAD pricing.",
    "strategy": "Canadian stock, French and English content and warranties honoured in Canada.",
    "result": "A clean launch instead of a border argument.",
    "metrics": [
      {
        "value": "Clean",
        "label": "Launch"
      },
      {
        "value": "Bilingual",
        "label": "Range"
      },
      {
        "value": "Fewer",
        "label": "Returns"
      }
    ]
  },
  {
    "name": "Small-appliance seller",
    "sub": "Best Buy Canada — home",
    "img": "/images/usa-case-kitchenary.webp",
    "alt": "A red enamel pot on a hob in a bright kitchen",
    "gallery": "Boxing Day ready",
    "challenge": "Good appliances that missed peak because stock and campaigns were planned late.",
    "services": "Canadian calendar, landed-cost model and regional lead times.",
    "strategy": "Peak stock in Canada early, promotions funded from planned headroom.",
    "result": "A peak that sold through without service failures.",
    "metrics": [
      {
        "value": "Ready",
        "label": "Boxing Day"
      },
      {
        "value": "Clearer",
        "label": "Lead times"
      },
      {
        "value": "Protected",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Accessories range",
    "sub": "Best Buy Canada — computing accessories",
    "img": "/images/can-lang-french.webp",
    "alt": "Wet cobbled street of stone buildings and shopfronts in a French town",
    "gallery": "Compatibility in two languages",
    "challenge": "Accessories returned because fit and compatibility were vague, in English only.",
    "services": "Specification and compatibility rebuild in English and French.",
    "strategy": "Model-level clarity, honest remote-region delivery and Canadian returns.",
    "result": "Fewer returns and steadier ratings.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Clearer",
        "label": "Specs"
      },
      {
        "value": "Steadier",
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
    <div className="bbc-card-head">
      <span className="bbc-tile bbc-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bbc-list-card">
      <div className="bbc-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BestBuyCanadaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bbc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Best Buy Canada Seller Management</Pill>
              <h1>Best Buy Canada Marketplace Management for Approved Sellers</h1>
              <p className="lead">Best Buy Canada Marketplace is not the US business with a maple leaf on it. It is a separate, curated Canadian channel, with approved sellers listing beside Best Buy Canada's own electronics range, in Canadian dollars, under Canadian tax, labelling and product-safety rules — including French where the law and the customer expect it. Sellers who copy a US catalogue north discover the differences through rejections, returns and Quebec. We manage Best Buy Canada as its own country, starting with whether you can be approved and can serve Canada properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bbc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Best Buy Canada audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bbc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/usa-ind-electronics.webp"
                  alt="Shelves of headphones and cameras in a dark electronics retail display"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bbc-hero-stats">
                {heroStats.map((s) => (
                  <div className="bbc-hero-stat" key={s.label}>
                    <span className="bbc-hero-stat-icon">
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
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Best Buy Canada seller challenges we solve</h2>
            <p className="lead">Most stalled sellers here have a fit, compliance or logistics problem dressed up as a marketing one. A retail shopper comparing you with the retailer's own range will forgive a plain listing; they will not forgive a broken promise.</p>
          </div>
          <div className="bbc-prob-grid">
            {problems.map((pr) => (
              <article className="bbc-prob-card" key={pr.title}>
                <span className="bbc-tile bbc-tile-orange bbc-tile-lg">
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
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Best Buy Canada services</h2>
            <p className="lead">Eight services in the order this channel judges you: approval and compliance, a curated catalogue, then discovery, selective retail media and service.</p>
          </div>
          <div className="bbc-services-grid">
            {services.map((sv) => (
              <article className="bbc-service-card" key={sv.num}>
                <p className="bbc-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bbc-closing">Selling through other marketplaces, delivery apps and your own store too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Canada retail account management</h2>
            <p className="lead">Daily operations for a curated marketplace — stock, prices, dispatch, returns and English and French service to the retailer's standard.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bbc-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an approval and compliance gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings, catalogue and compliance optimization</h2>
            <p className="lead">Specifications, sizes, dimensions, warranties and terms are the listing. In curated retail, missing detail is not a conversion leak; it is the return, scheduled.</p>
          </div>
          <div className="bbc-ops-grid">
            {catalogCards.map((c) => (
              <article className="bbc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bbc-closing">On many catalogues we review, the real delivery and warranty terms live only in the seller's head. Putting them in the English and French listing is safer and better converting.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Best Buy Canada Marketplace search and retail visibility</h2>
            <p className="lead">Discovery is English and French search, categories, filters and the retailer's own merchandising. Words must match how shoppers in Canada actually look.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bbc-closing">Retailer search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Best Buy Canada Marketplace retail media and paid visibility</h2>
            <p className="lead">Paid visibility here means sponsored placement and campaign slots, not a media plan. Stock, price and the first photograph usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bbc-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, restraint is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product photography and creative</h2>
            <p className="lead">Photographs must meet a retail standard and show the actual product. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="bbc-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bbc-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bbc-bullets-card">
            <div className="bbc-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bbc-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bbc-page bbc-navy">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from comparison to order</h2>
            <p className="lead">You sit beside the retailer's own range, so conversion is earned: the right lines, a local price, complete detail and a delivery promise that holds.</p>
          </div>
          <div className="bbc-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bbc-journey-item">
                <h4 className="bbc-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bbc-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bbc-conv-grid">
            {conversionCards.map((c) => (
              <article className="bbc-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bbc-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bbc-closing bbc-closing-navy">A fairly priced line in stock locally is worth more than a proud price and a late container. Detail and service quietly out-earn retail media.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Performance
            </Pill>
            <h2>Operations, service and seller performance</h2>
            <p className="lead">The monitoring layer. Rejections, late orders, returns and complaints affect standing far more than view counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasons, campaigns and retail peaks</h2>
            <p className="lead">The calendar runs on back-to-school, Black Friday, Boxing Day and Boxing Week, the holidays, Super Bowl television season and spring home upgrades — planned with stock in country and capacity ready.</p>
          </div>
          <div className="bbc-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bbc-timeline-item">
                <h4 className="bbc-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bbc-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bbc-ops-grid">
            {campaignCards.map((c) => (
              <article className="bbc-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bbc-closing">Retail peaks are won on stock and slots decided weeks earlier, not on discounts invented during the rush in Canada.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Best Buy Canada growth process</h2>
            <p className="lead">Six steps, with approval and compliance deliberately first. Photographing a range the retailer has not accepted is money spent in the wrong order.</p>
          </div>
          <div className="bbc-steps-grid">
            {steps.map((st) => (
              <article className="bbc-step-card" key={st.num}>
                <p className="bbc-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bbc-closing">Promoting an unapproved or non-compliant listing only gets it rejected faster. Approval and evidence come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Best Buy Canada services by business goal</h2>
            <p className="lead">Start from the outcome: a lawful approval, a curated launch, or fewer returns that should never have happened.</p>
          </div>
          <div className="bbc-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bbc-compare-row${i % 2 === 1 ? " bbc-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Best Buy Canada</h2>
            <p className="lead">Eight reasons you can check. Ask us what we would refuse to list on Best Buy Canada Marketplace, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="bbc-why-grid">
            {whyUs.map((w) => (
              <article className="bbc-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Best Buy Canada results and case studies</h2>
            <p className="lead">Three illustrative engagement patterns for consumer electronics, computing, audio, smart home, appliances, gaming, accessories and adjacent home and lifestyle lines in Canada — directional outcomes only, never guaranteed sales, prices or approval. Full write-ups on the case studies page.</p>
          </div>
          <div className="bbc-case-grid">
            {cases.map((c) => (
              <article className="bbc-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bbc-case-sub">{c.sub}</p>
                <Image className="bbc-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bbc-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bbc-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bbc-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bbc-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bbc-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bbc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bbc-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bbc-case-btns">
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
      <section className="section bbc-page">
        <div className="container">
          <div className="bbc-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Best Buy Canada FAQs</h2>
            <p className="lead">Eight questions that come up in most Best Buy Canada conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bbc-page final-cta-blue bbc-cta">
        <div className="container">
          <h2>Sell in Canada like it is its own country</h2>
          <p className="lead">Book a Best Buy Canada audit. We will review seller-approval fit, CAD and landed-cost pricing, GST/HST and PST or QST, English and French labelling, electronics certification, warranty service and Canadian logistics, and tell you what to fix before you apply — whether or not you hire us.</p>
          <div className="btn-row bbc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Best Buy Canada audit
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

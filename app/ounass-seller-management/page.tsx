import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ounass Seller Management Agency | Gulf Luxury E-Commerce Growth",
  description: "Ounass seller management for luxury and premium brands in the Gulf: curated onboarding readiness, English and Arabic product content, presentation, service and seasonal campaigns.",
  alternates: { canonical: "https://dazzlecommerce.com/ounass-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ounass-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Ounass Seller Management Agency | Gulf Luxury E-Commerce Growth",
    description: "Ounass seller management for luxury and premium brands in the Gulf: curated onboarding readiness, English and Arabic product content, presentation, service and seasonal campaigns.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ounass Seller Management Agency | Gulf Luxury E-Commerce Growth",
    description: "Ounass seller management for luxury and premium brands in the Gulf: curated onboarding readiness, English and Arabic product content, presentation, service and seasonal campaigns.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any premium brand join Ounass?",
    "a": "No. Ounass curates its designer and brand mix, and acceptance, category access and terms sit with them. We build the brand case and presentation standard; we cannot guarantee a place."
  },
  {
    "q": "How do Ounass fees and terms work?",
    "a": "There is no single rate card to quote honestly: commission, fulfilment and campaign costs vary by brand, category and agreement. We model net margin per product on the actual terms offered before any range is committed, rather than quoting generic percentages."
  },
  {
    "q": "What categories fit Ounass best?",
    "a": "Lines that match how Gulf luxury shoppers already use the platform — designer fashion, shoes, bags, beauty, jewellery, watches and luxury homeware among them — with a clear price and presentation story. If your range does not fit, we will tell you before you spend on onboarding."
  },
  {
    "q": "Why are our products visible but not selling?",
    "a": "Usually presentation and comparison: thin detail, weak imagery, or price and availability that lose against established sellers. Gulf luxury shoppers compare quickly, and listings that withhold detail get skipped."
  },
  {
    "q": "Who handles fulfilment, returns and customer care?",
    "a": "That depends on the model agreed, but standards are set by express city delivery where offered, luxury packaging and concierge-grade returns. We coordinate dispatch, delivery performance, returns and customer care monitoring so promises made on the listing are kept."
  },
  {
    "q": "How are promotions handled without cheapening the brand?",
    "a": "Through private-sale timing, edits and gifting mechanics rather than blanket discounting, modelled against margin and brand equity."
  },
  {
    "q": "Who owns the Ounass account and catalogue?",
    "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "What service standard is expected?",
    "a": "Boutique grade: express delivery where offered, luxury packaging, and fast, gracious exchanges. We monitor it weekly because trust gates repeat luxury buying."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated",
    "label": "Luxury onboarding"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "EN + Arabic",
    "label": "Boutique content"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Express",
    "label": "City delivery"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Client trust"
  }
];

const heroChecks = [
  "Honest model first: Ounass curates its brand mix — we build the brand and range case, and Ounass decides who joins the boutique",
  "Presentation held to luxury standard: imagery, sizing, fabric and authenticity detail in English and Arabic",
  "Pricing and promotion planned to protect brand equity, with margin modelled after commission, delivery and returns"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No brand case",
    "body": "Approaching Ounass without the positioning, range and service story luxury curation expects."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Imagery below boutique bar",
    "body": "Flat packshots beside editorial presentation from global houses."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Sizing guesswork",
    "body": "Missing size, fit and fabric detail driving exchanges and returns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Arabic content absent",
    "body": "English-only product pages for shoppers who browse and gift in Arabic."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Authenticity unstated",
    "body": "No clear authorisation or authenticity signal on high-value pieces."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Discount-led trading",
    "body": "Promotion habits that cheapen a brand Gulf clients buy for status."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Ramadan missed",
    "body": "Eid and wedding-season demand arriving with no edit, stock or gifting plan."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns friction",
    "body": "Slow, unclear exchanges in a category where service is the product."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Incomplete looks",
    "body": "Hero pieces sold alone, with no styling, beauty or accessory attachment."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock depth wrong",
    "body": "Hero sizes gone in peak while slow sizes tie up capital."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No clienteling",
    "body": "Repeat high-value clients treated like anonymous transactions."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Packaging afterthought",
    "body": "Unboxing that undersells a luxury purchase and its gifting moment."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Ounass Account Management",
    "body": "Onboarding case, range planning and the weekly trading rhythm once you are live in the Gulf.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes and imagery completed to platform standard, in English and Arabic."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Ounass SEO & Discovery",
    "body": "Keyword and discovery research for how Gulf luxury shoppers actually search and browse.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Private-sale and seasonal mechanics handled without cheapening the brand, modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Ramadan and eid, wedding season, summer travel, white friday and gifting moments planned with stock, content and service ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that holds its own beside established brands and retail presentation.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Presentation clarity and complete looks, beauty add-ons and gifting services attached to the hero piece to complete baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across adjacent channels in the Gulf.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Gulf luxury shoppers search behaviour",
      "Competitor range and price analysis across designer fashion, shoes, bags, beauty, jewellery, watches and luxury homeware",
      "Category, compliance and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around designer, collection, size, colour and occasion terms in English and Arabic",
      "Full detail written in English and Arabic, not translated copy",
      "Warranty, care and safety information stated plainly",
      "Copy written for shoppers comparing across the Gulf"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter and compare",
      "Category placement matched to platform architecture",
      "Imagery and content standards for side-by-side comparison",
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
    "Account management — onboarding file, range and brand presentation for the Gulf",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across the Gulf"
  ],
  [
    "Customer service coordination within platform response standards",
    "Operational monitoring — express city delivery where offered, luxury packaging and concierge-grade returns",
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
    "Keyword research from Gulf luxury shoppers search behaviour",
    "Title optimization around designer, collection, size, colour and occasion terms in English and Arabic",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Discovery planning across curated edits, designer pages, search, campaigns and clienteling",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable ranges in the Gulf",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Private-sale and seasonal mechanics handled without cheapening the brand constructed by margin and stock position",
    "Sponsored or featured visibility where eligible, tested by category",
    "Offers that attach complete looks, beauty add-ons and gifting services attached to the hero piece"
  ],
  [
    "Campaign timing built around Ramadan and Eid, wedding season, summer travel, White Friday and gifting moments",
    "Retail-grade creative and copy for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Discount depth modelled against returns rate",
    "Budget split across Ounass and adjacent channels in the Gulf",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Delivery and service performance tracking: express city delivery where offered, luxury packaging and concierge-grade returns"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across competitors in the Gulf"
  ],
  [
    "Compliance maintenance: authenticity and brand authorisation, Gulf labelling and customs requirements, and luxury service standards",
    "Campaign and peak calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Designer clothing on rails in a luxury boutique",
    "title": "Designer fashion edit"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Luxury fashion merchandised on display",
    "title": "Boutique merchandising"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Premium beauty products arranged elegantly",
    "title": "Luxury beauty presentation"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products displayed on boutique shelving",
    "title": "Beauty counter edit"
  },
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Fashion presented for Gulf shoppers",
    "title": "Gulf fashion range"
  },
  {
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Premium beauty products for the Gulf market",
    "title": "Beauty & fragrance"
  },
  {
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Fine jewellery presented on display",
    "title": "Jewellery & watches"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "A shopper considering a designer purchase",
    "title": "Considered luxury buying"
  }
];

const creativeLists: string[][] = [
  [
    "Retail-grade hero imagery, not just packshots",
    "Detail and scale graphics that prevent returns",
    "What's-included and compatibility visuals",
    "Lifestyle context for designer fashion, shoes, bags, beauty, jewellery, watches and luxury homeware"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Peak-season campaign and event creative",
    "Brand presentation in English and Arabic to platform standard",
    "Short product clips for feature-led lines"
  ]
];

const journeyLabels = [
  "Search & discovery",
  "Product page",
  "Availability & delivery",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ranges in the Gulf",
      "Range architecture, core lines beside promotional heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Detail clarity in English and Arabic",
      "Stock availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity guaranteed, impeccable presentation and effortless returns",
      "Delivery promises kept",
      "Returns explained before purchase: size exchanges, occasion returns and high-value item handling"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Seasonal drops shoppers return for",
      "Replenishment and complete looks, beauty add-ons and gifting services attached to the hero piece",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The gulf Retail Calendar",
    "items": [
      "Ramadan and eid, wedding season, summer travel, white friday and gifting moments planned ahead",
      "Ranges built around seasonal demand",
      "Stock and fulfilment planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Deal construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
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
      "Net margin after fees, fulfilment and returns",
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
    "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for the Gulf. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor range analysis, plus a margin model with fees and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Ramadan and Eid, wedding season, summer travel, White Friday and gifting moments, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and detail before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to Ramadan and Eid, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels in the Gulf."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and launch",
    "fit": "Onboarding readiness — range-fit case, catalogue and compliance file for the Gulf."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — detail, imagery, titles and variants."
  },
  {
    "goal": "Improve platform discovery",
    "fit": "Ounass SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase full-price sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and deal planning for Ramadan and Eid."
  },
  {
    "goal": "Protect ratings",
    "fit": "Customer care, dispatch discipline and delivery promises kept."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across the Gulf",
    "fit": "Multi-channel strategy across Ounass, Namshi and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "The gulf Focus",
    "body": "Gulf luxury shoppers compare on detail, price and availability, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Brand acceptance, category access and commercial terms sit with ounass; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Content",
    "body": "Catalogue and service in English and Arabic, written natively rather than translated."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Calendar Discipline",
    "body": "Ramadan and eid, wedding season, summer travel, white friday and gifting moments planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Ounass alongside Namshi and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Maison Lumière",
    "sub": "Ounass — designer fashion",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Elegant designer garments in an atelier setting",
    "gallery": "Editorial catalogue rebuild",
    "challenge": "Beautiful product, flat presentation: packshots and thin sizing detail beside editorial boutiques.",
    "services": "Catalogue, imagery and seasonal edits.",
    "strategy": "Editorial imagery standard, fit and fabric detail in English and Arabic, Ramadan edit planned ahead.",
    "result": "Conversion and full-price sell-through up, size exchanges down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Exchanges"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Sabaa Beauty House",
    "sub": "Ounass — beauty & fragrance",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Luxury beauty products in warm light",
    "gallery": "Gifting season plan",
    "challenge": "Gifting moments missed because sets, wrapping and stock were planned too late.",
    "services": "Merchandising, campaigns and analytics.",
    "strategy": "Gifting architecture for Eid and year-end, with beauty add-ons attached to hero fragrances.",
    "result": "Larger baskets and stronger gifting-season sell-through.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Season sales"
      },
      {
        "value": "More",
        "label": "Repeat clients"
      }
    ]
  },
  {
    "name": "Palm Home Atelier",
    "sub": "Ounass — luxury homeware",
    "img": "/images/portfolio-luxury-comforts.webp",
    "alt": "Luxury home textiles and decor in a refined interior",
    "gallery": "Complete-look merchandising",
    "challenge": "Hero pieces sold alone while matching textiles and decor sat undiscovered.",
    "services": "Range operations, styling content and promotions.",
    "strategy": "Complete-look edits, room-set imagery and private-sale timing that protects brand equity.",
    "result": "Attach rate and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Attach rate"
      },
      {
        "value": "Higher",
        "label": "Margin/order"
      },
      {
        "value": "Lower",
        "label": "Stock age"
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
    <div className="oun-card-head">
      <span className="oun-tile oun-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="oun-list-card">
      <div className="oun-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OunassSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero oun-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ounass Seller Management</Pill>
              <h1>Ounass Seller Management for Luxury Brands in the Gulf</h1>
              <p className="lead">Ounass is the Gulf's luxury e-commerce destination, built by the Al Tayer Group for shoppers who expect designer fashion, beauty and homeware with boutique-level service — fast delivery in cities like Dubai and Riyadh, beautiful packaging, painless returns. Third-party and brand routes onto it are curated, and presentation is judged against the world's best houses. We prepare premium brands for that standard and run the boutique like one.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row oun-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ounass audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="oun-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Designer fashion presented in an elegant boutique setting"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="oun-hero-stats">
                {heroStats.map((s) => (
                  <div className="oun-hero-stat" key={s.label}>
                    <span className="oun-hero-stat-icon">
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
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ounass seller challenges we solve</h2>
            <p className="lead">Ounass rewards brands that fit how Gulf luxury shoppers already shop and can service them at platform speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="oun-prob-grid">
            {problems.map((pr) => (
              <article className="oun-prob-card" key={pr.title}>
                <span className="oun-tile oun-tile-orange oun-tile-lg">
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
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ounass services</h2>
            <p className="lead">Eight services covering the whole operation in the Gulf. On Ounass, acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="oun-services-grid">
            {services.map((sv) => (
              <article className="oun-service-card" key={sv.num}>
                <p className="oun-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="oun-closing">Selling in the Gulf elsewhere too? See <Link href="/namshi-seller-management/">Namshi</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="oun-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Ounass.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and comparison-led shopping both judge the listing before the shopper does — in English and Arabic.</p>
          </div>
          <div className="oun-ops-grid">
            {catalogCards.map((c) => (
              <article className="oun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oun-closing">On the last few brands we took on, most listings were missing the detail shoppers compare on. Completing it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Ounass search &amp; organic visibility</h2>
            <p className="lead">Ounass discovery mixes curated edits, designer pages, search, campaigns and clienteling. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="oun-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Ounass advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Ounass centre on private-sale and seasonal mechanics handled without cheapening the brand. Timing them to the local calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="oun-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in the Gulf comparison shopping. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="oun-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="oun-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="oun-bullets-card">
            <div className="oun-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="oun-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section oun-page oun-navy">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Ounass, detail clarity, price and availability do much of the selling.</p>
          </div>
          <div className="oun-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="oun-journey-item">
                <h4 className="oun-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oun-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oun-conv-grid">
            {conversionCards.map((c) => (
              <article className="oun-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list oun-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="oun-closing oun-closing-navy">A brand that only trades on promotions quietly trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  oun-page">
        <div className="container">
          <div className="oun-head">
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
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The calendar in the Gulf concentrates around Ramadan and Eid, wedding season, summer travel, White Friday and gifting moments. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="oun-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="oun-timeline-item">
                <h4 className="oun-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right oun-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="oun-ops-grid">
            {campaignCards.map((c) => (
              <article className="oun-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="oun-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Ramadan and Eid as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ounass growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="oun-steps-grid">
            {steps.map((st) => (
              <article className="oun-step-card" key={st.num}>
                <p className="oun-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="oun-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Ounass services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="oun-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`oun-compare-row${i % 2 === 1 ? " oun-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Ounass</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="oun-why-grid">
            {whyUs.map((w) => (
              <article className="oun-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ounass results &amp; case studies</h2>
            <p className="lead">Three brands in the Gulf with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="oun-case-grid">
            {cases.map((c) => (
              <article className="oun-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="oun-case-sub">{c.sub}</p>
                <Image className="oun-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="oun-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="oun-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="oun-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="oun-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="oun-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="oun-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="oun-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row oun-case-btns">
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
      <section className="section oun-page">
        <div className="container">
          <div className="oun-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ounass FAQs</h2>
            <p className="lead">Eight questions that come up in most Ounass conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section oun-page final-cta-blue oun-cta">
        <div className="container">
          <h2>Find out what your brand could do on Ounass</h2>
          <p className="lead">Book an Ounass audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns for the Gulf, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row oun-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an Ounass audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "iHerb Seller Management Agency | Wellness Retail Growth",
  description: "iHerb seller management for supplement, beauty and wellness brands: curated retail onboarding readiness, catalogue and content compliance, global shipping, reviews and repeat-purchase growth.",
  alternates: { canonical: "https://dazzlecommerce.com/iherb-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/iherb-seller-management/",
    siteName: "Dazzle Commerce",
    title: "iHerb Seller Management Agency | Wellness Retail Growth",
    description: "iHerb seller management for supplement, beauty and wellness brands: curated retail onboarding readiness, catalogue and content compliance, global shipping, reviews and repeat-purchase growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "iHerb Seller Management Agency | Wellness Retail Growth",
    description: "iHerb seller management for supplement, beauty and wellness brands: curated retail onboarding readiness, catalogue and content compliance, global shipping, reviews and repeat-purchase growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand sell on iHerb?",
    "a": "No. iHerb operates as a curated retailer of supplements, beauty and wellness products rather than an open seller marketplace, so brands are typically onboarded through a commercial relationship and ranging decision. We prepare the brand, catalogue and compliance case, but iHerb decides acceptance, assortment and timing."
  },
  {
    "q": "How does the commercial model work?",
    "a": "Because iHerb retails products itself, the economics are generally wholesale and margin based rather than marketplace commission, with promotional funding and terms negotiated per brand. We model landed margin — product cost, freight, duties and promotion included — before ranging is agreed."
  },
  {
    "q": "Who ships orders to customers?",
    "a": "iHerb fulfils customer orders from its own distribution network and ships internationally to many markets. Your operational job is supply reliability: accurate inventory, compliant labelling and stock arriving in the right specification and shelf life."
  },
  {
    "q": "What compliance issues catch brands out?",
    "a": "Ingredient restrictions that vary by country, label and supplement-facts requirements, health claims that are not permitted in a destination market, and expiry or storage requirements. A product that is legal at home may not be shippable everywhere iHerb sells."
  },
  {
    "q": "Why is our product listed but not selling?",
    "a": "Usually thin content: missing supplement facts, no directions or warnings, few reviews, weak imagery, or a price that looks poor against comparable formulas. Wellness buyers research before they repeat-buy."
  },
  {
    "q": "How important are reviews on iHerb?",
    "a": "Very. Ratings and written reviews are central to how wellness shoppers choose between similar formulas, and they compound into repeat purchase. We build legitimate review volume through product experience and compliant follow-up, never incentivised fakery."
  },
  {
    "q": "Who owns the brand presence and customer relationship?",
    "a": "Your brand, trademarks and product content remain yours; iHerb owns its retail relationship with its shoppers. We document content, compliance decisions and market learnings so they stay with your business."
  },
  {
    "q": "Can you run iHerb alongside Amazon and your own store?",
    "a": "Yes. Pricing, pack sizes and promotions need channel harmony so retail, marketplace and direct offers do not undercut each other, and claims stay consistent everywhere. See our Amazon and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-leaf",
    "value": "+36%",
    "label": "Product page views"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.8",
    "label": "Avg. product rating"
  },
  {
    "icon": "fa-solid fa-repeat",
    "value": "+29%",
    "label": "Repeat purchase rate"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "40+",
    "label": "Markets planned"
  }
];

const heroChecks = [
  "Honest model first: iHerb is a curated wellness retailer, not an open marketplace — brands are selected and onboarded, and iHerb decides ranging, pricing presentation and availability",
  "Catalogue built for compliance and trust: supplement facts, ingredients, directions and claims reviewed market by market before anything ships",
  "Global demand planned honestly, with shipping, duties and restricted-ingredient rules modelled per destination"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-leaf",
    "title": "Onboarding case too thin",
    "body": "Approaching a curated retailer with a price list instead of a brand, compliance and demand story."
  },
  {
    "icon": "fa-solid fa-flask",
    "title": "Supplement facts incomplete",
    "body": "Missing serving, ingredient or allergen detail that wellness buyers check before ordering."
  },
  {
    "icon": "fa-solid fa-triangle-exclamation",
    "title": "Claims that travel badly",
    "body": "Health claims written for one market, non-compliant in the next."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Restricted ingredients ignored",
    "body": "Formulas ranged globally before destination rules were checked, shipments refused."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Too few reviews",
    "body": "Good product, no social proof, while established competitors carry thousands of ratings."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Pack shots that undersell",
    "body": "Single flat image, no label panels, size reference or usage context."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price position unclear",
    "body": "Priced against the wrong comparables, so value per serving looks poor."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Supply and expiry surprises",
    "body": "Short shelf life or inconsistent stock interrupting availability."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot find",
    "body": "Missing ingredient, form, count and benefit keywords shoppers search."
  },
  {
    "icon": "fa-solid fa-repeat",
    "title": "No repeat-purchase plan",
    "body": "First orders won, replenishment left to chance in a category built on routine."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions unanswered",
    "body": "Dosage and suitability questions hanging under the product page."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No market-level view",
    "body": "Global sales reported as one number, hiding which countries actually work."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "iHerb Brand Management",
    "body": "Onboarding readiness, ranging strategy, supply planning and the weekly operating rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Content Management",
    "body": "Product pages, supplement facts, directions, warnings and attributes completed compliantly."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "iHerb SEO & Discovery",
    "body": "Keyword research for how wellness shoppers search ingredient, form and benefit.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Promotional funding and placements where available, modelled against landed margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Campaign Management",
    "body": "Wellness seasons, new-year routines and gifting peaks planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Pack photography, label panels, ingredient storytelling and brand creative that earn trust.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Repeat Optimization",
    "body": "Content, reviews and pack architecture that turn first orders into routines.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Global Strategy",
    "body": "Sales, reviews and margin by market, plus multi-channel wellness planning.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search behaviour",
      "Comparable formula and price-per-serving analysis",
      "Market-by-market compliance mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Content",
    "items": [
      "Titles with ingredient, form and count clear",
      "Supplement facts, directions and warnings complete",
      "Claims reviewed for each destination market",
      "Copy written for shoppers who read labels"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Structure",
    "items": [
      "Hero products and bundles up front",
      "Categories and attributes completed for filters",
      "Pack-shot and label-panel standards",
      "Variants structured by size and flavour"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Conversion tracking by product and market",
      "Review themes fed back into content",
      "Price-per-serving position reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand management — ranging, content and supply coordination",
    "Catalogue maintenance and compliance updates",
    "Pricing and comparable-formula monitoring"
  ],
  [
    "Review and question management with compliant responses",
    "Operational monitoring — availability, expiry and quality issues",
    "Inventory and freight coordination for replenishment"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sales, reviews and margin by market",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with ingredient and form up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Review volume and rating quality as ranking inputs",
    "Content depth across the full range",
    "Brand page completeness and consistency"
  ],
  [
    "Price-per-serving position against comparables",
    "Pack-shot quality as a click-through factor",
    "Competitor brand tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Promotional funding structure by product and market",
    "Placement and campaign support where available",
    "Discount depth modelled against landed margin"
  ],
  [
    "Seasonal timing around wellness demand curves",
    "New-product launch support separated from evergreen activity",
    "Creative refresh for campaign placements"
  ],
  [
    "Bundle and multi-buy offers tested by market",
    "Budget split across iHerb, Amazon and direct",
    "Promotion measured on repeat rate, not first orders alone"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and product question monitoring",
    "Catalogue status — suppressed, miscategorised or non-compliant items",
    "Availability and out-of-stock performance"
  ],
  [
    "Quality complaint and return-theme tracking",
    "Expiry, storage and shelf-life monitoring",
    "Pricing monitoring across comparable formulas"
  ],
  [
    "Claims, labelling and destination compliance maintenance",
    "Seasonal and regulatory calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/cs-nutriblend-hero.webp",
    "alt": "A jar of supplement capsules against a pink backdrop",
    "title": "Supplement hero shots"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty range shelving"
  },
  {
    "img": "/images/usa-ind-health.webp",
    "alt": "Amber and white supplement bottles on a wooden table",
    "title": "Bottle line-up"
  },
  {
    "img": "/images/cs-sabaa-hero.webp",
    "alt": "Skincare tubes and jars arranged on a soft surface",
    "title": "Skincare flat lay"
  },
  {
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Blue and white personal-care products on white shelves",
    "title": "Personal-care range"
  },
  {
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A black supplement jar with a plain white label",
    "title": "Single-pack presentation"
  },
  {
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Serum bottles and a cream jar styled with leaves",
    "title": "Ingredient storytelling"
  },
  {
    "img": "/images/lazada-case-nutriblend.webp",
    "alt": "A glass jar of capsules with a blank white label",
    "title": "Capsule close-up"
  }
];

const creativeLists: string[][] = [
  [
    "Pack shots that read clearly at thumbnail size",
    "Full label panels shoppers can actually read",
    "Size, count and serving reference imagery",
    "Ingredient and sourcing storytelling"
  ],
  [
    "Consistent lighting and colour across the range",
    "Seasonal routine and campaign creative",
    "Brand page presentation maintained",
    "Usage and routine context where compliant"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product research",
  "First order",
  "Repeat routine"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price per serving against comparables",
      "Hero products anchoring the range",
      "Bundle and multi-buy value framing"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Complete supplement facts and directions",
      "Label panels and pack clarity",
      "Benefit copy inside compliant claims"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings and answered questions",
      "Honest warnings and allergen detail",
      "Consistent quality and availability"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Replenishment timing matched to usage",
      "Routine bundles that build habits",
      "New-product introductions to loyal buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Compliance ready",
  "Stock positioned",
  "Content live",
  "Season / peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Wellness Calendar",
    "items": [
      "New-year, seasonal immunity and beauty peaks planned ahead",
      "Routine-based campaigns built around demand curves",
      "Stock and freight planning against peak volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Bundle and multi-buy construction with modelled margin",
      "Promotional timing for peak windows",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Content and review intensity scaled for peak windows",
      "Pack-shot and title refresh",
      "New-product support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Margin after promotion and freight",
      "Repeat rate from peak-acquired buyers",
      "Learnings fed into the next seasonal cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, catalogue quality, compliance, pricing, reviews and supply. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, comparable analysis, plus a landed-margin model with freight and promotion in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the wellness calendar and priority markets, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix content, compliance and imagery before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and bundles timed to wellness seasons, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, availability and margin monitored weekly, then scaling — more products, more markets, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ranged on iHerb",
    "fit": "Onboarding readiness — brand story, compliance file and demand evidence."
  },
  {
    "goal": "Fix products that do not convert",
    "fit": "Content management — supplement facts, imagery, reviews and price position."
  },
  {
    "goal": "Improve discovery",
    "fit": "iHerb SEO plus attributes, ratings and brand-page completeness."
  },
  {
    "goal": "Increase repeat purchase",
    "fit": "Routine bundles, replenishment timing and review quality, in that order."
  },
  {
    "goal": "Expand into new markets",
    "fit": "Destination compliance, labelling and landed-margin planning per country."
  },
  {
    "goal": "Protect ratings",
    "fit": "Quality monitoring, honest content and question management."
  },
  {
    "goal": "Make promotions profitable",
    "fit": "Offer modelling against landed margin, tested by market."
  },
  {
    "goal": "Grow across wellness channels",
    "fit": "Multi-channel strategy across iHerb, Amazon and direct on one pricing plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-leaf",
    "title": "Wellness-Retail Focus",
    "body": "iHerb shoppers read labels and reviews before they buy, and we build pages that reward that."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Ranging sits with iHerb; we prepare the case properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-flask",
    "title": "Compliance as the Engine",
    "body": "Claims and labelling treated as growth work, not legal garnish."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews, questions and quality themes monitored weekly, because trust gates repeat purchase."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Wellness peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Conversion, repeat rate and market margin drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Landed margin after freight and promotion — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "iHerb alongside Amazon and direct, with pricing and claims kept in harmony."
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
    "name": "NutriBlend Labs",
    "sub": "iHerb — supplements",
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "gallery": "NutriBlend pack photography",
    "challenge": "Strong formulas, thin pages: missing supplement facts, one flat pack shot and almost no reviews against established competitors.",
    "services": "Content management, compliance and review growth.",
    "strategy": "Rebuild product pages with full facts and label panels, compliant benefit copy and a legitimate review programme.",
    "result": "Conversion and repeat rate up across hero formulas.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Page views"
      },
      {
        "value": "4.8",
        "label": "Avg. rating"
      },
      {
        "value": "+29%",
        "label": "Repeat rate"
      }
    ]
  },
  {
    "name": "Sabaa Beauty",
    "sub": "iHerb — skincare",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "gallery": "Sabaa seasonal creative",
    "challenge": "Seasonal demand missed because campaign stock and content were never ready, and claims needed rework for key markets.",
    "services": "Campaigns, compliance and analytics.",
    "strategy": "Market-by-market claims review, seasonal content planned a quarter out, and bundles built around routines.",
    "result": "Peak-season sales captured without compliance incidents.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Peak sales"
      },
      {
        "value": "-24%",
        "label": "Content issues"
      },
      {
        "value": "+26%",
        "label": "Bundle share"
      }
    ]
  },
  {
    "name": "Verdano Wellness",
    "sub": "iHerb — pantry & wellness foods",
    "img": "/images/case-studies-verdano-foods.webp",
    "alt": "Jars and packaged goods arranged on wooden retail shelves",
    "gallery": "Verdano range edit",
    "challenge": "Global ranging assumed every market worked the same; restricted ingredients and duties quietly erased margin in several countries.",
    "services": "Global strategy, pricing and operations.",
    "strategy": "Destination compliance mapping, market-level margin model and range pruning where the maths never worked.",
    "result": "Fewer markets, healthier margin, availability held through peaks.",
    "metrics": [
      {
        "value": "+22%",
        "label": "Margin/market"
      },
      {
        "value": "40+",
        "label": "Markets planned"
      },
      {
        "value": "-35%",
        "label": "Refused shipments"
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
    <div className="ihr-card-head">
      <span className="ihr-tile ihr-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ihr-list-card">
      <div className="ihr-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function IHerbSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ihr-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">iHerb Seller Management</Pill>
              <h1>iHerb Seller Management for Wellness Retail</h1>
              <p className="lead">iHerb is a curated global wellness retailer, not an open marketplace: supplement, beauty and natural-product brands are selected, ranged and retailed to shoppers who research labels and reviews before they repeat-buy. Visibility comes from content depth, ratings and trust as much as from search. We run wellness retail like a business, with that trust engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ihr-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a iHerb audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ihr-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/hlt-hero.webp"
                  alt="Supplement and vitamin bottles arranged on a shelf"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ihr-hero-stats">
                {heroStats.map((s) => (
                  <div className="ihr-hero-stat" key={s.label}>
                    <span className="ihr-hero-stat-icon">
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
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>iHerb seller challenges we solve</h2>
            <p className="lead">iHerb rewards complete, compliant product content backed by genuine reviews and reliable supply. Most stalled brands have a content or compliance problem long before demand is the issue.</p>
          </div>
          <div className="ihr-prob-grid">
            {problems.map((pr) => (
              <article className="ihr-prob-card" key={pr.title}>
                <span className="ihr-tile ihr-tile-orange ihr-tile-lg">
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
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our iHerb services</h2>
            <p className="lead">Eight services covering the whole wellness-retail operation. On iHerb, onboarding readiness and compliant content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ihr-services-grid">
            {services.map((sv) => (
              <article className="ihr-service-card" key={sv.num}>
                <p className="ihr-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ihr-closing">Selling wellness elsewhere too? See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Content accuracy and supply reliability are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ihr-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to iHerb.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a wellness product sells on its facts panel, claims discipline and reviews.</p>
          </div>
          <div className="ihr-ops-grid">
            {catalogCards.map((c) => (
              <article className="ihr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ihr-closing">On the last few brands we took on, most pages had no readable label panel. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>iHerb search &amp; organic visibility</h2>
            <p className="lead">iHerb discovery mixes search, category browse, ratings and brand pages. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ihr-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>iHerb advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers on iHerb are mostly funded offers, bundles and placements rather than classic ads. Timing them to wellness seasons matters more than depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ihr-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The product page is the storefront on iHerb. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ihr-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ihr-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ihr-bullets-card">
            <div className="ihr-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ihr-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ihr-page ihr-navy">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on iHerb, label clarity and trust do much of the selling.</p>
          </div>
          <div className="ihr-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ihr-journey-item">
                <h4 className="ihr-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ihr-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ihr-conv-grid">
            {conversionCards.map((c) => (
              <article className="ihr-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ihr-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ihr-closing ihr-closing-navy">A brand that goes out of stock quietly caps its own repeat rate no matter how good the formula is. Fixing supply is often worth more than new products.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, availability and compliance status affect shopper trust and ranging directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The wellness calendar concentrates around new-year routines, seasonal immunity, beauty events and gifting peaks. Planning stock and content around them decides a large share of the year.</p>
          </div>
          <div className="ihr-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ihr-timeline-item">
                <h4 className="ihr-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ihr-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ihr-ops-grid">
            {campaignCards.map((c) => (
              <article className="ihr-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ihr-closing">Peak moments are won on content and stock preparation, not last-minute discounts. Treating January as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our iHerb growth process</h2>
            <p className="lead">Six steps. Compliance and catalogue sit at the front, because nothing else can start until products are shippable and pages are believable.</p>
          </div>
          <div className="ihr-steps-grid">
            {steps.map((st) => (
              <article className="ihr-step-card" key={st.num}>
                <p className="ihr-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ihr-closing">Promoting a thin product page harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>iHerb services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ihr-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ihr-compare-row${i % 2 === 1 ? " ihr-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for iHerb</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ihr-why-grid">
            {whyUs.map((w) => (
              <article className="ihr-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>iHerb results &amp; case studies</h2>
            <p className="lead">Three wellness brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ihr-case-grid">
            {cases.map((c) => (
              <article className="ihr-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ihr-case-sub">{c.sub}</p>
                <Image className="ihr-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ihr-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ihr-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ihr-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ihr-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ihr-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ihr-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ihr-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ihr-case-btns">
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
      <section className="section ihr-page">
        <div className="container">
          <div className="ihr-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>iHerb FAQs</h2>
            <p className="lead">Eight questions that come up in most iHerb conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ihr-page final-cta-blue ihr-cta">
        <div className="container">
          <h2>Find out what your iHerb range is actually capable of</h2>
          <p className="lead">Book an iHerb audit. We will review onboarding readiness, catalogue and compliance quality, pricing, reviews, supply and market margin, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ihr-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a iHerb audit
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

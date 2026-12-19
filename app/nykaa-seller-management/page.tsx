import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Nykaa Seller Management Agency | Beauty Brand Growth in India",
  description: "Nykaa seller management for beauty and personal-care brands in India: curated onboarding readiness, catalogue and shade content, search visibility, campaigns, sampling and repeat-purchase operations.",
  alternates: { canonical: "https://dazzlecommerce.com/nykaa-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/nykaa-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Nykaa Seller Management Agency | Beauty Brand Growth in India",
    description: "Nykaa seller management for beauty and personal-care brands in India: curated onboarding readiness, catalogue and shade content, search visibility, campaigns, sampling and repeat-purchase operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nykaa Seller Management Agency | Beauty Brand Growth in India",
    description: "Nykaa seller management for beauty and personal-care brands in India: curated onboarding readiness, catalogue and shade content, search visibility, campaigns, sampling and repeat-purchase operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can any brand simply open a Nykaa seller account?",
    "a": "Not in the way an open marketplace works. Nykaa is a curated beauty retailer, so brands are typically onboarded through a commercial relationship and category review rather than instant self-serve signup. We prepare the assortment, pricing, compliance documents and content pack first, and we are honest if a brand is not yet a fit."
  },
  {
    "q": "How do Nykaa fees and margins work?",
    "a": "Expect a negotiated commercial margin or commission structure that varies by category and brand, plus possible campaign, sampling and fulfilment costs depending on the model agreed. There is no single public rate card we would quote as fact, so we model net realisation per SKU from your actual terms before committing spend."
  },
  {
    "q": "What does Nykaa need before listing a beauty product?",
    "a": "Complete product data, shade and variant information, ingredient and usage content, compliant claims, pack photography, pricing and stock commitments, and the regulatory paperwork relevant to cosmetics sold in India. Gaps in any of these slow onboarding and suppress conversion later."
  },
  {
    "q": "Why are our Nykaa listings not converting?",
    "a": "Usually shade clarity, weak hero imagery, thin ingredient or how-to-use content, few reviews, or price sitting awkwardly against the same product elsewhere. Beauty shoppers compare routines and shades carefully, so content depth matters more than a discount."
  },
  {
    "q": "Do campaigns and sampling matter on Nykaa?",
    "a": "Yes. Sale events, category campaigns, samples and gift-with-purchase mechanics are central to beauty discovery in India, but they only pay when margin, stock and expiry dates are planned. We build the promotional calendar around contribution, not headline GMV."
  },
  {
    "q": "Who handles fulfilment, expiry and returns?",
    "a": "That depends on the model agreed with Nykaa, which can involve brand warehouses or platform fulfilment arrangements. Either way, batch and expiry discipline, damage rates and return reasons need weekly monitoring because beauty stock ages."
  },
  {
    "q": "Who owns the Nykaa brand presence?",
    "a": "You do. The brand relationship, product content, pricing history and customer insight belong to your business. We operate as your partner with the access you grant, and everything we build stays documented and yours."
  },
  {
    "q": "Can you manage Nykaa alongside Amazon and Myntra?",
    "a": "Yes. Most Indian beauty brands need price and assortment harmony across Nykaa, Amazon, Myntra and their own store so channels do not undercut each other. We plan launches, exclusives and promotions across channels on one calendar."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "value": "+36%",
    "label": "Listing conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.6",
    "label": "Avg. product rating"
  },
  {
    "icon": "fa-solid fa-repeat",
    "value": "2.4x",
    "label": "Repeat purchase"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<48h",
    "label": "Dispatch readiness"
  }
];

const heroChecks = [
  "Honest model first: Nykaa is curated beauty retail in India, so onboarding is a category and commercial review — not an instant self-serve seller signup",
  "Catalogue built for beauty decisions: shades, ingredients, skin or hair type, routine fit and compliant claims completed before launch",
  "Margin modelled per SKU after negotiated terms, campaign funding, sampling and returns, so promotions never quietly erase profit"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Onboarding not ready",
    "body": "Assortment, documents and pricing sent piecemeal, so category review stalls before a single listing goes live."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "Shades unclear online",
    "body": "Shade names without swatches or undertone guidance, and shoppers abandoning rather than risking the wrong colour."
  },
  {
    "icon": "fa-solid fa-flask",
    "title": "Ingredients buried",
    "body": "Hero ingredients and usage directions missing, while competing brands answer the routine question in seconds."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Pack shots only",
    "body": "Flat pack photography with no texture, swatch, before-and-after or in-hand scale imagery."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Claims that risk rejection",
    "body": "Unsubstantiated benefit claims that slow approvals or have to be rewritten after launch."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Price out of line",
    "body": "The same SKU cheaper on another channel, training Nykaa shoppers to buy elsewhere."
  },
  {
    "icon": "fa-solid fa-star-half-stroke",
    "title": "Too few reviews",
    "body": "New listings with no ratings, sampling or review generation, so trust never builds."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Expiry surprises",
    "body": "Short-dated or slow batches discovered late, turning saleable stock into write-offs."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Sale events missed",
    "body": "Category campaigns and festive peaks skipped because stock and creatives were not ready in time."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles shoppers cannot find",
    "body": "Brand-led titles with no product type, concern or ingredient terms Indian shoppers actually search."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No repeat-purchase view",
    "body": "First orders chased while replenishment timing and routine cross-sell go unmanaged."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed between other channels",
    "body": "Nykaa squeezed around Amazon and D2C work, so content, stock and campaigns drift."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Nykaa Brand Management",
    "href": "/ecommerce-management/",
    "body": "Onboarding readiness, category communication, assortment planning and the weekly operating rhythm."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Shade Management",
    "body": "Product data, variants, shades, ingredients and attributes completed for every SKU."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Nykaa SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how Indian shoppers search concerns, ingredients and routines."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Campaigns & Sampling Management",
    "href": "/ecommerce-ppc/",
    "body": "Sale events, category campaigns, samples and gift-with-purchase planned against margin."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Launch & Event Management",
    "body": "New launches, festive peaks and category moments planned with stock and content ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Beauty Creative & Content",
    "href": "/ecommerce-creative-content/",
    "body": "Swatches, textures, routine imagery and video that answer shade and usage questions."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Repeat Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Reviews, bundles, routine building and replenishment that turn trials into habits."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Beauty Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by shade and category, price architecture and multi-channel planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from shopper search behaviour",
      "Competitor assortment and price analysis by category",
      "Category, claim and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product type, concern and key ingredient clear",
      "Ingredients, directions and warnings in full",
      "Shade, undertone and finish described precisely",
      "Copy written for shoppers comparing routines"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variant and shade architecture set up cleanly",
      "Skin type, hair type and concern attributes completed",
      "Hero-image standards across the range",
      "Launch readiness and sampling plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by shade and SKU",
      "Slow-shade repricing and bundle cycle",
      "Review themes reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Brand management — onboarding, assortment and category liaison",
    "Pricing and promotion monitoring across Indian channels",
    "Stock, batch and expiry monitoring"
  ],
  [
    "Campaign and sampling calendar management",
    "Operational monitoring — dispatch, damages and returns",
    "Inventory coordination including festive cover"
  ],
  [
    "Review and rating maintenance",
    "Performance reporting on sales, margin and repeat rate",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with concern and ingredient up front",
    "Attribute completeness, which feeds filtering"
  ],
  [
    "Category placement and browse visibility",
    "Review volume and rating as standing trust inputs",
    "Brand page and routine-collection presentation"
  ],
  [
    "Price position against comparable brands",
    "Hero-image quality as a click-through factor",
    "Competitor tracking by category and concern"
  ]
];

const paidLists: string[][] = [
  [
    "Campaign funding structured by margin and stock age",
    "Sampling and gift-with-purchase design that earns reviews",
    "Sponsored visibility where offered, tested by category"
  ],
  [
    "Promotion timing built around sale events and paydays",
    "Offer and bundle analysis reviewed weekly",
    "Launch support separated from evergreen range activity"
  ],
  [
    "Discount depth modelled against negotiated terms",
    "Channel budget split across Nykaa, Amazon and Myntra",
    "Promotion measured on contribution, not headline GMV"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and question monitoring",
    "Listing status — suppressed, rejected or non-compliant items",
    "Dispatch and delivery performance"
  ],
  [
    "Return and damage tracking with cause analysis",
    "Batch, expiry and stock-age monitoring",
    "Pricing monitoring across Indian channels"
  ],
  [
    "Claims and regulatory compliance maintenance",
    "Campaign and category calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/cs-sabaa-hero.webp",
    "alt": "Beauty tubes and jars arranged on a soft surface with a hand holding one jar",
    "title": "Range & pack shot"
  },
  {
    "img": "/images/ecommerce-seo-verdant-skincare.webp",
    "alt": "Serum dropper bottles and a cream jar among green leaves",
    "title": "Ingredient story"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fan of colour swatches",
    "title": "Shade swatches"
  },
  {
    "img": "/images/ebay-tile-main.webp",
    "alt": "Amber dropper bottle beside a smear of golden oil",
    "title": "Texture shot"
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Pastel beauty bottles and jars on wooden shelves",
    "title": "Shelf presentation"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Routine lineup"
  },
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "Photography studio with softbox lights, a chair and potted plants",
    "title": "Studio shoot"
  },
  {
    "img": "/images/1688-tile-packaging.webp",
    "alt": "Tall warehouse racking stacked with wrapped cartons",
    "title": "Stock & expiry control"
  }
];

const creativeLists: string[][] = [
  [
    "Hero images that read clearly at thumbnail size",
    "Swatch and texture photography for every shade",
    "Ingredient and routine graphics shoppers can scan",
    "In-hand and scale imagery for pack sizes"
  ],
  [
    "Consistent lighting so shades stay true",
    "Campaign and festive creative refreshes",
    "Brand page presentation maintained",
    "Short video and tutorial support where formats allow"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product page",
  "Shade / routine",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable brands",
      "Titles aligned to concern-led search",
      "Routine and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Shade and swatch clarity",
      "Ingredient and usage completeness",
      "Offer and sampling framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, reviews and answered questions",
      "Compliant, substantiated claims",
      "Fresh stock and honest expiry handling"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Replenishment timing by product life",
      "Routine cross-sell that makes sense",
      "Launch access for proven buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Assortment ready",
  "Listings live",
  "Sampling push",
  "Sale event",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Beauty Calendar",
    "items": [
      "Sale events and festive peaks planned ahead",
      "Category campaigns built around launches",
      "Stock and expiry planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Discount and bundle construction with modelled margin",
      "Sampling and gift-with-purchase design",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Brand page and collection refresh",
      "Creative scaled for event windows",
      "Launch support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution after terms and campaign funding",
      "Review and repeat quality from event buyers",
      "Learnings fed into the next campaign cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Onboarding readiness, catalogue quality, search visibility, pricing, reviews, stock and expiry. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor assortment analysis, plus a margin model with your actual commercial terms in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around launches, sale events and festive peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix shades, ingredients, claims and imagery before pushing traffic or sampling."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns, sampling and bundles timed to events and replenishment cycles, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, expiry and sell-through monitored weekly, then scaling — more categories, exclusives, or adjacent Indian channels."
  }
];

const fitRows = [
  {
    "goal": "Get onboarded properly",
    "fit": "Onboarding readiness — assortment, documents, pricing and content pack."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — shades, ingredients, claims and imagery."
  },
  {
    "goal": "Improve category visibility",
    "fit": "Nykaa SEO plus brand page and collection strategy."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus campaigns plus sampling, in that order."
  },
  {
    "goal": "Grow repeat purchase",
    "fit": "Routine building, bundles and replenishment timing."
  },
  {
    "goal": "Protect ratings",
    "fit": "Review generation, fresh-stock discipline and return management."
  },
  {
    "goal": "Clear slow or short-dated stock",
    "fit": "Bundles, sampling and campaign placement for aged batches."
  },
  {
    "goal": "Expand across Indian beauty",
    "fit": "Multi-channel strategy across Nykaa, Amazon and Myntra on one price plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Beauty-Native Focus",
    "body": "Nykaa shoppers compare shades, ingredients and routines, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Nykaa onboarding is a review, not a signup form; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "Shade Discipline",
    "body": "Swatches, undertones and true-colour imagery treated as conversion work, not decoration."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Reviews, questions and return reasons monitored weekly, because trust gates beauty conversion."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign Calendar Discipline",
    "body": "Sale events and festive peaks planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through by shade, repeat rate and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Contribution after terms, sampling and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Nykaa alongside Amazon, Myntra and D2C, with pricing kept in harmony."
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
    "name": "Sabaa Beauty",
    "sub": "Nykaa — skincare",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Serum bottles and a cream jar styled with leaves on linen",
    "gallery": "Sabaa routine creative",
    "challenge": "Strong product, thin listings: ingredients buried, no routine guidance, and reviews stuck in single digits.",
    "services": "Catalogue, creative and sampling.",
    "strategy": "Rebuild listings around concerns and routines, add texture imagery, and seed reviews through sampling.",
    "result": "Conversion and repeat purchase up across the core range, with ratings held above 4.6.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Conversion"
      },
      {
        "value": "+28%",
        "label": "Repeat rate"
      },
      {
        "value": "4.6",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Verdant Skin Co.",
    "sub": "Nykaa — personal care",
    "img": "/images/aus-ind-beauty.webp",
    "alt": "Blue and white beauty bottles lined up on white shelves",
    "gallery": "Verdant shelf presentation",
    "challenge": "Slow shades and short-dated batches tying up cash while sale events were planned too late.",
    "services": "Inventory operations, campaigns and analytics.",
    "strategy": "Age-based bundle and sampling plan, campaign calendar set a quarter out, and shade-level sell-through reviews.",
    "result": "Aged stock cleared faster and margin per order improved on the same range.",
    "metrics": [
      {
        "value": "-29%",
        "label": "Stock age"
      },
      {
        "value": "+17%",
        "label": "Margin/order"
      },
      {
        "value": "2.4x",
        "label": "Repeat purchase"
      }
    ]
  },
  {
    "name": "Aurelia Colour",
    "sub": "Nykaa — makeup",
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Rows of blue and white cosmetic bottles on bright shelves",
    "gallery": "Aurelia shade launch creative",
    "challenge": "New shades launched with pack shots only, so shoppers could not judge colour and returns followed.",
    "services": "Creative, catalogue and promotions.",
    "strategy": "Swatch photography for every shade, undertone guidance in copy, and launch sampling tied to reviews.",
    "result": "New shades selling through in weeks rather than months, with fewer shade-mismatch returns.",
    "metrics": [
      {
        "value": "+41%",
        "label": "Launch sales"
      },
      {
        "value": "-22%",
        "label": "Shade returns"
      },
      {
        "value": "+26%",
        "label": "Repeat buyers"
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
    <div className="nyk-card-head">
      <span className="nyk-tile nyk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nyk-list-card">
      <div className="nyk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NykaaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nyk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Nykaa Seller Management</Pill>
              <h1>Nykaa Seller Management for Beauty Brands</h1>
              <p className="lead">Nykaa is India’s curated beauty destination, not an open marketplace anyone can join overnight: brands earn their place through category review, then win on shade clarity, ingredient content, reviews and campaign execution. We run that whole motion deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nyk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Nykaa audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nyk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-beauty.webp"
                  alt="Beauty products arranged on wooden shelves in a bright store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nyk-hero-stats">
                {heroStats.map((s) => (
                  <div className="nyk-hero-stat" key={s.label}>
                    <span className="nyk-hero-stat-icon">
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
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Nykaa seller challenges we solve</h2>
            <p className="lead">Nykaa rewards brands whose shades, ingredients and claims are effortless to shop. Most stalled ranges are hard to compare long before price is the problem.</p>
          </div>
          <div className="nyk-prob-grid">
            {problems.map((pr) => (
              <article className="nyk-prob-card" key={pr.title}>
                <span className="nyk-tile nyk-tile-orange nyk-tile-lg">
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
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Nykaa services</h2>
            <p className="lead">Eight services covering the whole brand presence. On Nykaa, catalogue quality and trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nyk-services-grid">
            {services.map((sv) => (
              <article className="nyk-service-card" key={sv.num}>
                <p className="nyk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nyk-closing">Selling beauty elsewhere in India too? See <Link href="/myntra-seller-management/">Myntra</Link>, <Link href="/flipkart-seller-management/">Flipkart</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Stock freshness and campaign readiness are the two things that most often hold a beauty brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nyk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Nykaa.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a beauty product sells on its shade, ingredients and claim clarity.</p>
          </div>
          <div className="nyk-ops-grid">
            {catalogCards.map((c) => (
              <article className="nyk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nyk-closing">On the last few beauty ranges we took on, most listings had no shade or routine guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Nykaa search &amp; organic visibility</h2>
            <p className="lead">Nykaa discovery mixes search, category browsing, brand pages and reviews. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nyk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Nykaa advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Nykaa are mostly campaigns, sampling and sale events rather than classic ads. Timing them to launches and replenishment matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nyk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Imagery is the beauty counter on Nykaa. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="nyk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nyk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nyk-bullets-card">
            <div className="nyk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nyk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nyk-page nyk-navy">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Nykaa, shade confidence and reviews do much of the selling.</p>
          </div>
          <div className="nyk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nyk-journey-item">
                <h4 className="nyk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nyk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nyk-conv-grid">
            {conversionCards.map((c) => (
              <article className="nyk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nyk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nyk-closing nyk-closing-navy">A range with no reviews quietly caps its own conversion no matter how good the product is. Fixing trust is often worth more than new launches.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, expiry dates and return reasons affect shopper trust and category standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The beauty calendar concentrates around sale events, festive gifting and seasonal skin and hair concerns. Planning launches and sampling around them decides a large share of the year.</p>
          </div>
          <div className="nyk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nyk-timeline-item">
                <h4 className="nyk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nyk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nyk-ops-grid">
            {campaignCards.map((c) => (
              <article className="nyk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nyk-closing">Peak moments are won on stock, shade and creative preparation, not last-minute price cuts. Treating sale events as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Nykaa growth process</h2>
            <p className="lead">Six steps. Onboarding readiness and catalogue quality sit at the front, because nothing else can start until listings are shoppable and trusted.</p>
          </div>
          <div className="nyk-steps-grid">
            {steps.map((st) => (
              <article className="nyk-step-card" key={st.num}>
                <p className="nyk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nyk-closing">Sampling weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Nykaa services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="nyk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nyk-compare-row${i % 2 === 1 ? " nyk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Nykaa</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nyk-why-grid">
            {whyUs.map((w) => (
              <article className="nyk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Nykaa results &amp; case studies</h2>
            <p className="lead">Three beauty brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="nyk-case-grid">
            {cases.map((c) => (
              <article className="nyk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nyk-case-sub">{c.sub}</p>
                <Image className="nyk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nyk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nyk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nyk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nyk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nyk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nyk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nyk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nyk-case-btns">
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
      <section className="section nyk-page">
        <div className="container">
          <div className="nyk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Nykaa FAQs</h2>
            <p className="lead">Eight questions that come up in most Nykaa conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nyk-page final-cta-blue nyk-cta">
        <div className="container">
          <h2>Find out what your brand could do on Nykaa</h2>
          <p className="lead">Book a Nykaa audit. We will review onboarding readiness, catalogue quality, search visibility, pricing, campaigns, stock freshness and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nyk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Nykaa audit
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

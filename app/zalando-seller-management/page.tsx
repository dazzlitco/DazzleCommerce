import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zalando Seller Management Agency | Pan-European Fashion",
  description:
    "Zalando Partner Programme management for fashion brands across Europe: assortment and article data, ZFS fulfilment, size and returns management, localised content and sponsored product advertising.",
  alternates: { canonical: "https://dazzlecommerce.com/zalando-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zalando-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zalando Seller Management Agency | Pan-European Fashion",
    description:
      "Zalando Partner Programme management for fashion brands across Europe: assortment and article data, ZFS fulfilment, size and returns management, localised content and sponsored product advertising.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zalando Seller Management Agency | Pan-European Fashion",
    description:
      "Zalando Partner Programme management for fashion brands across Europe: assortment and article data, ZFS fulfilment, size and returns management, localised content and sponsored product advertising.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How does the Zalando Partner Programme work?",
    a: "You sell your own assortment on Zalando under your brand, with Zalando providing the platform, traffic and customer relationship. Partners typically handle article data, pricing and either their own fulfilment or Zalando Fulfilment Solutions. We manage the operating detail so your team can focus on product.",
  },
  {
    q: "Should we use Zalando Fulfilment Solutions?",
    a: "It depends on your margins, your warehouse setup and how many markets you serve. ZFS usually strengthens the delivery promise and simplifies returns across borders; it does not always win on contribution once fees and return handling are counted. We model it per article group rather than assume it.",
  },
  {
    q: "Can returns really be reduced in fashion?",
    a: "The avoidable share can, meaningfully. High return rates are typically expectation gaps \u2014 generic size tables, flattering imagery, unclear fit or fabric. Fixing those, style by style from return-reason data, is usually worth more to margin than an equivalent gain in traffic.",
  },
  {
    q: "Which markets should we launch in first?",
    a: "The ones where demand, price architecture and fulfilment economics line up \u2014 not simply the biggest. We sequence markets on contribution and operational readiness, then expand on a catalog plan that localises content and pricing rather than copying them.",
  },
  {
    q: "What do Zalando fees look like?",
    a: "Commission varies by category, and fulfilment, advertising and returns each add their own costs. Rather than quote a headline rate, we build the full contribution picture for your assortment \u2014 commission, fulfilment, advertising and returns included \u2014 before recommending price or market changes.",
  },
  {
    q: "How far ahead does a season need planning?",
    a: "A season, at least. Assortment, article data, imagery, stock and advertising budget all need to be ready before the launch window, because late articles miss the demand curve and end up discounted.",
  },
  {
    q: "Can you manage Zalando alongside Amazon in Europe?",
    a: (
      <>
        Yes, and many fashion brands run both. The catalog, pricing and seasonal calendars benefit from being planned together, with the platform differences respected. See <Link href="/amazon-agency/">Amazon</Link> or{" "}
        <Link href="/platforms/">all platforms we support</Link>.
      </>
    ),
  },
  {
    q: "Who owns the partner account?",
    a: "You do, always. We work under our own user permissions inside your account. If the relationship ends, we remove our access and everything \u2014 article data, creative, campaigns, documentation \u2014 stays with you.",
  },
];

const heroStats = [
  {
    "icon": "fa-solid fa-globe",
    "value": "Pan-EU",
    "label": "Market reach"
  },
  {
    "icon": "fa-solid fa-warehouse",
    "value": "ZFS",
    "label": "Fulfilment"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Fashion",
    "label": "Category focus"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Fewer",
    "label": "Avoidable returns"
  }
];

const heroChecks = [
  "Article data, size information and imagery built to Zalando standards, not adapted from a webshop feed",
  "ZFS versus partner fulfilment modelled on delivery promise, returns handling and margin",
  "Size-related returns diagnosed from data and fixed in content, not absorbed as a fashion cost"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-ruler",
    "title": "Size information that misleads",
    "body": "Generic size tables copied across styles, so shoppers order two sizes and return at least one as a matter of routine."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as weather",
    "body": "A high return rate accepted as fashion economics, with return reasons never fed back into sizing or content."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Incomplete article data",
    "body": "Missing attributes, materials and care details, so articles never surface in the filtered browsing fashion shoppers rely on."
  },
  {
    "icon": "fa-solid fa-image",
    "title": "Imagery below platform standard",
    "body": "Webshop photography reused without the angles, detail shots and on-model imagery Zalando shoppers expect."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment stretched across markets",
    "body": "Shipping from one warehouse into many countries, with delivery promises and returns handling that vary by market."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Every market run the same way",
    "body": "One assortment, one price architecture and one content set pointed at markets with different tastes and seasons."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content localised by machine",
    "body": "Article descriptions translated automatically, reading as translated in every market and converting like it."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Assortment without a plan",
    "body": "The whole range uploaded at once, with no view of which articles earn their place in each market and season."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sponsored products without margin logic",
    "body": "Advertising spend spread evenly across articles regardless of margin, return rate or seasonal relevance."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing blind to total cost",
    "body": "Commission, fulfilment and returns sitting outside the pricing decision, so bestsellers can quietly lose money."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal drops mistimed",
    "body": "New-season articles live late, and end-of-season stock still full price while the platform moves on."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Managed as a side channel",
    "body": "One person handling Zalando alongside the webshop, so data errors and size issues get noticed a season late."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zalando Account Management",
    "href": "/ecommerce-management/",
    "body": "Partner Programme operations, assortment settings, fulfilment configuration and the weekly rhythm that keeps the store healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Listing Management",
    "body": "Product data, attributes, variants and catalog hygiene, kept complete as the range changes."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zalando SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword and attribute research for how shoppers on this platform actually search and filter."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Zalando Sponsored Products",
    "href": "/ecommerce-ppc/",
    "body": "Sponsored product campaigns structured by margin, return rate and season, not spread evenly across the range."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Campaign & Promotion Management",
    "body": "Seasonal launches, sale periods and promotional planning across European markets."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Article imagery to Zalando standards, localised copy and campaign creative."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Size guidance, article presentation, delivery promise and return-rate reduction."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Performance analysis, contribution modelling and expansion planning across markets and categories."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and trend research per market and language",
      "Competitor assortment and price-position analysis",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Article Content",
    "items": [
      "Titles and descriptions localised natively per market",
      "Materials, care and fit information completed in full",
      "Size guidance specific to the style, not copied across the range",
      "Attributes completed to category requirement"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog",
    "items": [
      "Article creation and data-feed management",
      "Category placement and product taxonomy",
      "Size and colour variants structured correctly",
      "Image compliance with platform standards"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Data-quality and completeness tracking",
      "Search visibility by keyword, market and article",
      "Conversion and return rate by article and size",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Partner account management — users, settings and notifications",
    "Assortment and article lifecycle management per market",
    "Stock availability monitoring across sizes and markets"
  ],
  [
    "Article data maintenance and error resolution",
    "Operational monitoring — offline, incomplete and rejected articles",
    "Inbound planning for Zalando Fulfilment Solutions where used"
  ],
  [
    "Fulfilment management across ZFS and partner shipping",
    "Performance reporting on sales, ad spend, delivery and returns",
    "Ongoing optimization queued weekly and prioritised by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from fashion search behaviour in each market's language",
    "Title and description optimization within platform conventions",
    "Trend and occasion terms shoppers actually browse by"
  ],
  [
    "Attribute completeness, which feeds relevance and filtered browsing",
    "Category and taxonomy placement",
    "Content quality — imagery, materials, fit and size information"
  ],
  [
    "Price position, size availability and delivery-promise effects",
    "Competitor visibility tracking by keyword, market and category",
    "Ongoing optimization cycles rather than a one-off article rewrite"
  ]
];

const paidLists: string[][] = [
  [
    "Sponsored product campaign structure by article, margin and intent",
    "Keyword and product targeting localised per market",
    "Bid management by placement and competitive position"
  ],
  [
    "Budget pacing built around season launches and sale periods",
    "Search-term analysis and negative keyword discipline, reviewed weekly",
    "Campaign-window budget scaling rather than flat annual spend"
  ],
  [
    "Promotion and sale interaction with advertising modelled together",
    "Budget split across markets based on demand and contribution",
    "Advertising performance measured after returns, not before them"
  ]
];

const healthLists: string[][] = [
  [
    "Partner performance metric monitoring against platform thresholds",
    "Article status — offline, incomplete and rejected items",
    "Dispatch and delivery performance, ZFS and partner shipping"
  ],
  [
    "Return rate tracking by article, size and market, with cause analysis",
    "Stock and size availability monitoring, including seasonal cover",
    "Pricing and promotion monitoring across markets"
  ],
  [
    "Brand, authenticity and category compliance maintenance",
    "VAT and invoicing awareness for cross-border European sales",
    "Operational reporting with an exception list rather than a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/shopee-tile-main.webp",
    "alt": "Product photography prepared for a main article image",
    "title": "Main article image"
  },
  {
    "img": "/images/lazada-tile-lifestyle.webp",
    "alt": "Lifestyle photography showing clothing worn in context",
    "title": "On-model photography"
  },
  {
    "img": "/images/aliexpress-tile-lifestyle.webp",
    "alt": "Styled product photography for a marketplace listing",
    "title": "Styled lifestyle shots"
  },
  {
    "img": "/images/aliexpress-tile-sizing.webp",
    "alt": "Size guide graphic prepared for a fashion listing",
    "title": "Size & fit guidance"
  },
  {
    "img": "/images/lazada-tile-variation.webp",
    "alt": "Colour variation image showing available options",
    "title": "Colour variants"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "Fabric and detail graphic prepared for an article page",
    "title": "Fabric & detail shots"
  },
  {
    "img": "/images/shopee-tile-campaign.webp",
    "alt": "Seasonal campaign creative for a fashion promotion",
    "title": "Seasonal campaign creative"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "Video production set up for product filming",
    "title": "Article video"
  }
];

const creativeLists: string[][] = [
  [
    "Article imagery meeting Zalando angle, background and quality standards",
    "On-model and detail photography that shows fit and fabric honestly",
    "Size and fit guidance specific to each style",
    "Localised graphics and copy rather than translated layouts"
  ],
  [
    "Colour-true imagery that reduces expectation-gap returns",
    "Seasonal campaign creative produced ahead of launch and sale windows",
    "Brand presentation maintained across markets and seasons",
    "Short article video where the category supports it"
  ]
];

const journeyLabels = [
  "Browse & filter",
  "Article page",
  "Size chosen",
  "Parcel kept"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price architecture against comparable brands",
      "Titles and attributes aligned to fashion search intent",
      "Assortment depth and size availability by market"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Image sequence and thumbnail legibility",
      "Fit, fabric and care clarity",
      "Delivery promise presentation per market"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Brand presentation and article reviews",
      "Returns process stated clearly and handled well",
      "Sustainability and materials information where relevant"
    ]
  },
  {
    "title": "Keeping the Sale",
    "items": [
      "Size guidance that prevents bracket ordering",
      "Return-reason analysis fed back into content",
      "Packaging and delivery experience quality"
    ]
  }
];

const campaignTimeline = [
  "Plan season",
  "Assortment set",
  "Content ready",
  "Launch push",
  "Sale window",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar",
    "items": [
      "Spring/summer and autumn/winter launch planning per market",
      "Sale period and promotional window preparation",
      "Stock planning against forecast seasonal demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale and promotion participation with modelled pricing",
      "Markdown timing that protects margin and clears stock",
      "Price architecture monitored across markets"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sponsored product budget scaling for launches and sales",
      "Campaign and category placement where available",
      "Localised creative refresh per market"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Contribution analysis after discount, commission, fulfilment and returns",
      "Stock reconciliation and carry-over planning",
      "Learnings fed into the next season's assortment"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account health, article data quality, sizing and return patterns, search visibility, advertising and fulfilment economics. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Market and keyword research, competitor and price-position analysis, plus a contribution model with commission, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A season-by-season plan by market, with named owners, target metrics and a fulfilment decision per article group."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Complete the article data, fix size guidance and rebuild imagery before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Sponsored products structured by margin and return rate, scaled into launches and sale windows, pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Returns, delivery and contribution monitored weekly, then scaling — more markets, wider assortment, or ZFS where it earns its place."
  }
];

const fitRows = [
  {
    "goal": "Launch on Zalando",
    "fit": "Partner Programme setup, assortment and article data build, fulfilment configuration and a launch plan."
  },
  {
    "goal": "Reduce size-related returns",
    "fit": "Size guidance rebuild, return-reason analysis and content fixes article by article."
  },
  {
    "goal": "Improve product visibility",
    "fit": "Zalando SEO — localised keyword research, attribute completion and imagery quality work."
  },
  {
    "goal": "Increase sales",
    "fit": "Article optimization plus sponsored products plus seasonal campaign participation, in that order."
  },
  {
    "goal": "Win the season launch",
    "fit": "Seasonal planning — assortment, stock, content and advertising ready before the drop."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Market-by-market rollout on one catalog plan, with content and pricing localised rather than copied."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Sponsored products restructure — targeting, bids and margin-aware budget pacing."
  },
  {
    "goal": "Fix fulfilment economics",
    "fit": "ZFS versus partner shipping modelled per article group, including returns handling."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Fashion-First Expertise",
    "items": []
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Sizing Treated as Economics",
    "items": []
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Pan-European by Design",
    "items": []
  },
  {
    "icon": "fa-solid fa-warehouse",
    "title": "Fulfilment Modelled, Not Assumed",
    "items": []
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Discipline",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Marketplace Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Zalando is a fashion platform, not a general marketplace, and we work to how it actually merchandises and sells apparel.",
  "Size guidance and return reasons are diagnosed and fixed, because returns decide whether the channel is profitable.",
  "Markets planned individually — assortment, content, pricing and season timing — on one operating model.",
  "ZFS versus partner shipping decided per article group on promise, returns and margin, not on habit.",
  "Launches and sale periods planned a season ahead rather than reactively.",
  "Search terms, size-level returns and article conversion drive decisions rather than fashion folklore.",
  "Contribution after commission, fulfilment, advertising and returns — less flattering, more useful.",
  "Zalando alongside Amazon, your own store and other European marketplaces, on one catalog strategy."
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
    "name": "Womenswear label",
    "sub": "Zalando DE & NL — womenswear",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Womenswear styled for marketplace campaign photography",
    "gallery": "Womenswear article imagery",
    "challenge": "Strong sell-through undermined by size-related returns, with generic size tables copied across every style.",
    "services": "Article content, size guidance and returns analysis.",
    "strategy": "Rebuild size guidance style by style from return-reason data, add fit notes and on-model detail, then monitor returns by size weekly.",
    "result": "Fewer avoidable returns on the core styles, cleaner size availability, and content the brand now reuses across channels.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Clearer",
        "label": "Fit guidance"
      },
      {
        "value": "Cleaner",
        "label": "Size availability"
      }
    ]
  },
  {
    "name": "Footwear brand",
    "sub": "Zalando pan-EU — footwear",
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Footwear products prepared for marketplace listing photography",
    "gallery": "Footwear assortment build",
    "challenge": "One assortment and one content set pointed at every market, with delivery promises varying wildly by country.",
    "services": "Market expansion, fulfilment strategy and operations.",
    "strategy": "Sequence markets by demand and contribution, localise content properly, and move fast-moving lines into ZFS where the delivery and returns maths supported it.",
    "result": "A steadier delivery promise across markets, assortment matched to local demand, and expansion decisions based on contribution rather than map coverage.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Delivery promise"
      },
      {
        "value": "Localised",
        "label": "Assortment"
      },
      {
        "value": "Modelled",
        "label": "Market expansion"
      }
    ]
  },
  {
    "name": "Accessories brand",
    "sub": "Zalando DE — accessories",
    "img": "/images/lazada-case-kitchenary.webp",
    "alt": "Accessories styled for marketplace product photography",
    "gallery": "Accessories campaign creative",
    "challenge": "Sponsored spend spread evenly across the whole range, including articles with weak imagery and thin margin.",
    "services": "Sponsored advertising, creative and analytics.",
    "strategy": "Fix imagery and article data first, then concentrate budget on margin-strong articles around seasonal moments.",
    "result": "Advertising focused where it can actually convert, stronger article pages, and reporting tied to contribution after returns.",
    "metrics": [
      {
        "value": "Focused",
        "label": "Ad spend"
      },
      {
        "value": "Stronger",
        "label": "Article pages"
      },
      {
        "value": "Clearer",
        "label": "Contribution"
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
    <div className="zal-card-head">
      <span className="zal-tile zal-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zal-list-card">
      <div className="zal-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZalandoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zal-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zalando Seller Management</Pill>
              <h1>Zalando Seller Management for Fashion Brands Across Europe</h1>
              <p className="lead">Partner Programme operations, assortment and article data, Zalando Fulfilment Solutions, size and returns management, localised content and sponsored advertising — managed as one European channel.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zal-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
                  Zalando audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zal-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-fashion.webp"
                  alt="Clothing rails of colourful dresses and shirts in a fashion studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zal-hero-stats">
                {heroStats.map((s) => (
                  <div className="zal-hero-stat" key={s.label}>
                    <span className="zal-hero-stat-icon">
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
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zalando seller challenges we solve</h2>
            <p className="lead">Zalando rewards complete article data, accurate sizing, strong imagery and reliable fulfilment across many markets at once. Most struggling partners are losing on one of those before advertising is even relevant.</p>
          </div>
          <div className="zal-prob-grid">
            {problems.map((pr) => (
              <article className="zal-prob-card" key={pr.title}>
                <span className="zal-tile zal-tile-orange zal-tile-lg">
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
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zalando services</h2>
            <p className="lead">Eight services covering the whole partner account. On Zalando, article data quality, sizing accuracy and fulfilment gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zal-services-grid">
            {services.map((s) => (
              <article className="zal-service-card" key={s.num}>
                <p className="zal-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zal-closing">
            Selling on Amazon in Europe too? Many fashion brands do. See <Link href="/amazon-agency/">Amazon</Link> or 
            <Link href="/platforms/">all platforms we support</Link>.
          </p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. On Zalando, article data, stock availability across markets and fulfilment performance are what most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zal-closing">
            Same operating model as our 
            <Link href="/ecommerce-management/">eCommerce management</Link> 
            service, applied to your Zalando partner account.
          </p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Article data does the selling on Zalando: it drives search, filtering, the article page and the size decision shoppers make before ordering.</p>
          </div>
          <div className="zal-ops-grid">
            {catalogCards.map((card) => (
              <article className="zal-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="zal-closing">On most Zalando accounts we audit, a meaningful share of the assortment is effectively invisible in filtered browsing because attributes are incomplete. Completing them is usually the cheapest traffic available.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zalando search & organic visibility</h2>
            <p className="lead">Zalando search and browsing weigh relevance, article data completeness, imagery, price, availability and delivery promise. Keywords alone address one of six.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zal-closing">
            Marketplace search and web search are different disciplines. Our web
            methodology is on the 
            <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
          </p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zalando advertising & paid growth</h2>
            <p className="lead">Sponsored budget should follow season, margin and return rate — not sit flat across the whole assortment all year. Advertising an article with broken sizing buys returns, not growth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zal-closing">
            Our wider paid media methodology sits on the 
            <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.
          </p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Built for fashion shoppers comparing fit, fabric and styling across many brands at once. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zal-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zal-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zal-bullets-card">
            <div className="zal-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zal-closing">
            Full creative process and portfolio on our 
            <Link href="/ecommerce-creative-content/">creative &amp; content</Link> 
            page.
          </p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zal-page zal-navy">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and in fashion the sale is not complete until the size is kept.</p>
          </div>
          <div className="zal-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zal-journey-item">
                <h4 className="zal-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right zal-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zal-conv-grid">
            {conversionCards.map((card) => (
              <article className="zal-conv-card" key={card.title}>
                <h3>{card.title}</h3>
                <ul className="check-list zal-check-navy">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zal-closing zal-closing-navy">In fashion a high return rate is usually a sizing and expectation problem in the article data rather than a customer problem. It is fixable, and it is worth real money.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. On Zalando, delivery performance, availability and returns handling affect visibility and partner standing across every market you sell in.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, seasons & European fashion peaks</h2>
            <p className="lead">Fashion runs on seasons, and Zalando runs on many markets at once. Spring and autumn launches, sale periods and local moments each need stock, content and budget ready before they start.</p>
          </div>
          <div className="zal-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zal-timeline-item">
                <h4 className="zal-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right zal-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zal-ops-grid">
            {campaignCards.map((card) => (
              <article className="zal-ops-card" key={card.title}>
                <CardHead icon={card.icon} title={card.title} />
                <CheckList items={card.items} />
              </article>
            ))}
          </div>
          <p className="zal-closing">A season is won before it starts: assortment, sizing data, imagery and stock decided early. Uploading late and discounting early is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zalando growth process</h2>
            <p className="lead">Six steps. Article data and sizing sit at the front, because on Zalando nothing else performs until shoppers can find the article and choose the right size.</p>
          </div>
          <div className="zal-steps-grid">
            {steps.map((s) => (
              <article className="zal-step-card" key={s.num}>
                <p className="zal-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="zal-closing">Advertising articles with incomplete data and generic size tables is the most common wasted spend on this platform. The data comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zalando services by business goal</h2>
            <p className="lead">
              Start from the outcome you need this quarter. Most stores need
              two of these, not eight.
            </p>
          </div>
          <div className="zal-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`zal-compare-row${i % 2 === 1 ? " zal-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zalando</h2>
            <p className="lead">
              Eight reasons you can check rather than take on trust. Ask us for
              evidence on any of them.
            </p>
          </div>
          <div className="zal-why-grid">
            {whyUs.map((w, i) => (
              <article className="zal-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zalando results & case studies</h2>
            <p className="lead">Three partner accounts with the baseline, the work and the outcome, described without invented precision. Full write-ups on the case studies page.</p>
          </div>
          <div className="zal-case-grid">
            {cases.map((cs) => (
              <article className="zal-case-card" key={cs.name}>
                <h3>
                  {cs.href ? <Link href={cs.href}>{cs.name}</Link> : cs.name}
                </h3>
                <p className="zal-case-sub">{cs.sub}</p>
                <Image
                  className="zal-case-img"
                  src={cs.img}
                  alt={cs.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="zal-case-gallery">{cs.gallery}</h4>
                <div>
                  <p className="zal-case-label">CHALLENGE</p>
                  <p>{cs.challenge}</p>
                </div>
                <div>
                  <p className="zal-case-label">SERVICES</p>
                  <p>{cs.services}</p>
                </div>
                <div>
                  <p className="zal-case-label">STRATEGY</p>
                  <p>{cs.strategy}</p>
                </div>
                <div>
                  <p className="zal-case-label">RESULT</p>
                  <p>{cs.result}</p>
                </div>
                <div className="zal-case-metrics">
                  {cs.metrics.map((m) => (
                    <div className="zal-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zal-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio 
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section zal-page">
        <div className="container">
          <div className="zal-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zalando FAQs</h2>
            <p className="lead">
              Eight questions that come up in most Zalando conversations. More on 
              <Link href="/faqs/">our full FAQ page</Link>.
            </p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zal-page final-cta-blue zal-cta">
        <div className="container">
          <h2>Find out what your Zalando store is actually capable of</h2>
          <p className="lead">Book a Zalando audit. We will review account health, article data, sizing and returns, fulfilment, advertising and seasonal planning, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zal-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a 
              Zalando audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages 
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

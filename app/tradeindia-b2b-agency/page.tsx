import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TradeIndia B2B Agency | Lead Generation & Seller Growth",
  description: "TradeIndia B2B agency for manufacturers and exporters: membership and catalogue strategy, product listings, enquiry quality, lead response and buyer visibility.",
  alternates: { canonical: "https://dazzlecommerce.com/tradeindia-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tradeindia-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "TradeIndia B2B Agency | Lead Generation & Seller Growth",
    description: "TradeIndia B2B agency for manufacturers and exporters: membership and catalogue strategy, product listings, enquiry quality, lead response and buyer visibility.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TradeIndia B2B Agency | Lead Generation & Seller Growth",
    description: "TradeIndia B2B agency for manufacturers and exporters: membership and catalogue strategy, product listings, enquiry quality, lead response and buyer visibility.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "What exactly is TradeIndia?",
    "a": "TradeIndia is one of India's long-running B2B portals, connecting manufacturers, exporters, suppliers and traders with domestic and international buyers. There is no consumer checkout: buyers send enquiries, you quote, and the deal happens between businesses. Success is measured in qualified enquiries and orders, not add-to-cart rates."
  },
  {
    "q": "How do TradeIndia memberships and fees work?",
    "a": "TradeIndia generally works on membership tiers — from basic listings to premium plans with greater catalogue capacity, visibility and lead access — rather than sales commission. Tier names, inclusions and pricing change, so we match the tier to your category's buyer volume and model cost per qualified enquiry before recommending an upgrade."
  },
  {
    "q": "Why are our enquiries low quality?",
    "a": "Usually catalogue and targeting: vague product titles, missing specifications, no price guidance and categories chosen too broadly attract browsers, students and competitors. Precise listings with specifications, MOQs and applications filter buyers before they enquire — fewer, better enquiries is the goal."
  },
  {
    "q": "How is TradeIndia different from IndiaMART and Alibaba?",
    "a": "IndiaMART is the larger domestic lead marketplace, Alibaba is export-led with transaction tools, and TradeIndia sits as an established B2B directory with strong exporter and SME presence. Many manufacturers run two of the three; the catalogue and response discipline transfers, but membership economics differ by category."
  },
  {
    "q": "What categories work on TradeIndia?",
    "a": "Industrial machinery, chemicals, textiles, garments, handicrafts, food products, building materials and similar B2B categories with specification-led buying. Products bought on price alone with no specification story tend to generate enquiries that go nowhere."
  },
  {
    "q": "Who handles enquiries and quotations?",
    "a": "Your team does, with our system behind it. We set up enquiry routing, response templates, quote tracking and follow-up cadence, because speed and consistency of reply decide who wins B2B orders. We can also manage first response where agreed."
  },
  {
    "q": "Who owns the TradeIndia account and leads?",
    "a": "You do, always. The membership, catalogue, enquiries and buyer relationships sit with your business. We operate with the access you grant, and lead records and documentation stay with you if the relationship ends."
  },
  {
    "q": "Can you run TradeIndia alongside IndiaMART and Alibaba?",
    "a": "Yes. One master catalogue, channel-specific listing depth and a single enquiry pipeline keep response fast across all three. See our IndiaMART and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-envelope-open-text",
    "value": "+52%",
    "label": "Qualified enquiries"
  },
  {
    "icon": "fa-solid fa-clock",
    "value": "<1h",
    "label": "Avg. lead response"
  },
  {
    "icon": "fa-solid fa-magnifying-glass-chart",
    "value": "+39%",
    "label": "Catalogue visibility"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "2.4x",
    "label": "Quote requests"
  }
];

const heroChecks = [
  "Honest model first: TradeIndia is a B2B lead-generation directory, not a checkout marketplace — we build for enquiry quality and response speed, not cart conversion",
  "Membership tier, catalogue depth and trust signals matched to your category, so spend goes where buyers actually look",
  "Every enquiry tracked from first message to quote, so you can see which listings produce business and which produce noise"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Wrong membership tier",
    "body": "Paying for premium visibility in a category with thin buyer volume — or starving a strong category on a basic plan."
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Vague product listings",
    "body": "Titles with no specification, grade or application, so serious buyers scroll past and browsers enquire."
  },
  {
    "icon": "fa-solid fa-filter",
    "title": "Enquiries unfiltered",
    "body": "No MOQ, price guidance or application detail, so every enquiry needs three emails to qualify."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Slow lead response",
    "body": "Enquiries answered next day while a competitor quoted within the hour and took the order."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak product photography",
    "body": "Blurry factory-floor photos that make a capable manufacturer look like a trader."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Trust signals missing",
    "body": "Certifications, export history and company profile left blank where buyers check credibility."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Invisible in category search",
    "body": "Keywords buyers use — by specification, material and use — absent from titles and descriptions."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue too thin",
    "body": "Ten listings where competitors show two hundred, so most buyer searches never reach you."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Quotes never followed up",
    "body": "Quotations sent and forgotten, with no cadence for the buyers who needed a nudge."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No cost-per-lead view",
    "body": "Membership renewed on hope because nobody tracked which listings produced orders."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Export buyers ignored",
    "body": "International enquiries answered with domestic pricing and no shipping or terms clarity."
  },
  {
    "icon": "fa-solid fa-user-slash",
    "title": "Profile looks dormant",
    "body": "Stale listings and old photos signalling a business that may no longer trade."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "TradeIndia Account Management",
    "body": "Membership, catalogue and enquiry operations run as a weekly system, not a listing you check monthly.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Listing Management",
    "body": "Product listings with specifications, MOQs, applications and keywords buyers actually search."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "TradeIndia SEO & Visibility",
    "body": "Keyword research for how buyers search by product, specification and industry on TradeIndia.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Membership & Promotion Strategy",
    "body": "Tier selection, featured placement and lead packages where worthwhile, modelled on cost per qualified enquiry.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Trade Event & Season Management",
    "body": "Exhibition seasons and export buying cycles planned with catalogue and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Product, factory and process photography that makes capability visible to distant buyers.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry Conversion Optimization",
    "body": "Listing, trust and response work that turns enquiries into quotations and orders.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & B2B Strategy",
    "body": "Enquiry quality, quote rate and channel reporting across your B2B platforms.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Buyer keyword research by product and specification",
      "Competitor catalogue and membership analysis",
      "Category and subcategory mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, specification and application clear",
      "MOQ, capacity and lead-time detail in full",
      "Materials, grades and standards stated precisely",
      "Copy written for procurement readers, not browsers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Product groups organised by buyer intent",
      "Variants and grades listed as searchable items",
      "Photography and specification-sheet standards",
      "Company profile and factory pages maintained"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry tracking by listing and category",
      "Low-quality enquiry source removal",
      "Quote-rate review by product group",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — membership, catalogue and profile",
    "Enquiry routing, response templates and follow-up cadence",
    "Listing status and buyer-message monitoring"
  ],
  [
    "Catalogue expansion and specification updates",
    "Trust-signal maintenance — certifications and company profile",
    "Competitor listing and price-guidance monitoring"
  ],
  [
    "Lead quality review and category refinement",
    "Performance reporting on enquiries, quotes and orders",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Buyer keyword research by specification and use",
    "Title optimization with product and grade up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "Catalogue depth as a visibility input",
    "Profile completeness and trust signals",
    "Response speed as a buyer-confidence factor"
  ],
  [
    "Price guidance against comparable suppliers",
    "Photography quality as a click-through factor",
    "Competitor catalogue tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Membership tier matched to category buyer volume",
    "Featured and premium placement where it earns its cost",
    "Lead packages assessed on enquiry quality, not volume"
  ],
  [
    "Exhibition and export-season timing",
    "Enquiry-source analysis reviewed weekly",
    "New-product launch support separated from evergreen catalogue"
  ],
  [
    "Upgrade decisions modelled on cost per qualified enquiry",
    "Budget split across TradeIndia, IndiaMART and Alibaba",
    "Promotion measured against quotes and orders, not impressions"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry volume, quality and response-time monitoring",
    "Listing status — rejected, expired or incomplete items",
    "Profile and certification currency"
  ],
  [
    "Quote and follow-up pipeline tracking",
    "Catalogue age and stale-listing monitoring",
    "Pricing guidance across comparable suppliers"
  ],
  [
    "Policy and category compliance maintenance",
    "Trade-event and buying-season awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/alibaba-tile-factory.webp",
    "alt": "A manufacturing facility with production equipment",
    "title": "Factory capability"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Products being packed for shipment in a warehouse",
    "title": "Packaging & dispatch"
  },
  {
    "img": "/images/alibaba-tile-cert.webp",
    "alt": "Certification documents presented for a supplier",
    "title": "Certifications & trust"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "A product photographed against a clean background",
    "title": "Main product imagery"
  },
  {
    "img": "/images/alibaba-tile-spec.webp",
    "alt": "A specification sheet shown beside a product",
    "title": "Specification sheets"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Quality inspection of manufactured goods",
    "title": "Quality control"
  },
  {
    "img": "/images/alibaba-tile-video.webp",
    "alt": "A camera set up to film a factory tour",
    "title": "Factory video"
  },
  {
    "img": "/images/mic-tile-custom.webp",
    "alt": "Customised products arranged for a buyer order",
    "title": "Custom & OEM options"
  }
];

const creativeLists: string[][] = [
  [
    "Product photography that shows grade and finish honestly",
    "Factory and process imagery proving capability",
    "Specification and dimension graphics buyers can forward internally",
    "Certification and export-history presentation"
  ],
  [
    "Consistent lighting and backgrounds across the catalogue",
    "Exhibition and seasonal campaign creative",
    "Company profile and banner presentation maintained",
    "Short factory and product clips for listings"
  ]
];

const journeyLabels = [
  "Category search",
  "Listing page",
  "Enquiry",
  "Quote & order"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Specification clarity against comparable suppliers",
      "MOQ and capacity stated before enquiry",
      "Price guidance that filters without scaring"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Listings that answer procurement questions",
      "Photography proving quality and scale",
      "Certifications surfaced where buyers check"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Complete, current company profile",
      "Fast, precise enquiry responses",
      "Export and client history where disclosable"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Follow-up cadence on open quotes",
      "Repeat-buyer catalogue updates",
      "New-product announcements to past enquirers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Catalogue build",
  "Trust signals",
  "Enquiry flow",
  "Buying peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Trade Calendar",
    "items": [
      "Exhibition seasons and export buying cycles planned ahead",
      "Catalogue refreshes timed to buyer research periods",
      "Capacity and sampling planned against peak enquiries"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Membership and placement decisions with modelled returns",
      "Featured-category participation where worthwhile",
      "Competitor monitoring during buying peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility intensity scaled for season windows",
      "Listing and banner refresh",
      "New-product support inside season traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Cost per qualified enquiry by category",
      "Quote-to-order quality from season buyers",
      "Learnings fed into the next membership cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Membership fit, catalogue quality, enquiry quality, response speed and trust signals. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, competitor catalogue analysis, plus a cost-per-enquiry model for tier decisions."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around trade seasons and buying cycles, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix listings, specifications and profile before buying more visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Membership, placement and catalogue depth scaled into buying peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiry quality and quote rate monitored weekly, then scaling — more categories or adjacent B2B channels."
  }
];

const fitRows = [
  {
    "goal": "Start generating B2B enquiries",
    "fit": "Membership and catalogue setup — tier choice, listings and enquiry system."
  },
  {
    "goal": "Improve enquiry quality",
    "fit": "Listing specification, MOQ clarity and category refinement."
  },
  {
    "goal": "Increase catalogue visibility",
    "fit": "TradeIndia SEO plus catalogue depth and trust signals."
  },
  {
    "goal": "Win more quotations",
    "fit": "Response speed, quote templates and follow-up cadence."
  },
  {
    "goal": "Reach export buyers",
    "fit": "Export-ready listings, terms clarity and international enquiry handling."
  },
  {
    "goal": "Justify membership spend",
    "fit": "Cost-per-qualified-enquiry tracking by category."
  },
  {
    "goal": "Refresh a dormant profile",
    "fit": "Catalogue rebuild, photography and profile completion."
  },
  {
    "goal": "Expand across B2B channels",
    "fit": "Multi-channel strategy across TradeIndia, IndiaMART and Alibaba on one catalogue."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-industry",
    "title": "B2B-Native Focus",
    "body": "Buyers here send enquiries and compare specifications; we build for that decision."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "TradeIndia is lead generation, not checkout — we say so before you budget for sales."
  },
  {
    "icon": "fa-solid fa-filter",
    "title": "Quality Over Enquiry Volume",
    "body": "Fewer, better enquiries treated as the win, not a vanity count."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Response Speed Discipline",
    "body": "Enquiries routed and answered fast, because first credible quote usually wins."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Trade Season Planning",
    "body": "Exhibition and export cycles planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiry quality, quote rate and cost per lead drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per qualified enquiry and quote outcomes — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "TradeIndia alongside IndiaMART and Alibaba, with one enquiry pipeline."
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
    "name": "Hanley Industrial",
    "sub": "TradeIndia — industrial components",
    "img": "/images/alibaba-case-hanley.webp",
    "alt": "Industrial components arranged in a manufacturing setting",
    "gallery": "Hanley catalogue rebuild",
    "challenge": "Capable manufacturer, thin catalogue: vague listings attracting unqualified enquiries.",
    "services": "Catalogue rebuild, SEO and enquiry system.",
    "strategy": "Specification-led listings, MOQ clarity and a one-hour response standard.",
    "result": "Qualified enquiries and quote requests up, with time wasted on browsers down.",
    "metrics": [
      {
        "value": "+52%",
        "label": "Qualified enquiries"
      },
      {
        "value": "2.4x",
        "label": "Quote requests"
      },
      {
        "value": "<1h",
        "label": "Lead response"
      }
    ]
  },
  {
    "name": "Nordray Textiles",
    "sub": "TradeIndia — textiles & garments",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Textile products displayed in a showroom",
    "gallery": "Nordray export catalogue",
    "challenge": "Export buyers enquiring, then going quiet over unclear terms and lead times.",
    "services": "Export listings, trust signals and follow-up.",
    "strategy": "Export-ready specifications, capacity and terms clarity, and a quote follow-up cadence.",
    "result": "International quote rate up and repeat export orders following.",
    "metrics": [
      {
        "value": "+44%",
        "label": "Export enquiries"
      },
      {
        "value": "+31%",
        "label": "Quote rate"
      },
      {
        "value": "+26%",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Kitchenary Exports",
    "sub": "TradeIndia — kitchenware",
    "img": "/images/ind-case-kitchenary.webp",
    "alt": "Kitchenware products arranged for a catalogue photograph",
    "gallery": "Kitchenary seasonal catalogue",
    "challenge": "Membership renewed yearly with no idea which listings produced business.",
    "services": "Analytics, catalogue and membership strategy.",
    "strategy": "Enquiry tracking by listing, catalogue depth in winning categories, tier matched to volume.",
    "result": "Cost per qualified enquiry down while order value from the channel rose.",
    "metrics": [
      {
        "value": "-34%",
        "label": "Cost/qualified lead"
      },
      {
        "value": "+39%",
        "label": "Catalogue visibility"
      },
      {
        "value": "+28%",
        "label": "Order value"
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
    <div className="tdi-card-head">
      <span className="tdi-tile tdi-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tdi-list-card">
      <div className="tdi-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TradeIndiaB2BAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tdi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TradeIndia B2B Agency</Pill>
              <h1>TradeIndia B2B Agency for Manufacturers &amp; Exporters</h1>
              <p className="lead">TradeIndia is a B2B lead-generation portal, not a checkout marketplace: manufacturers, exporters and suppliers publish catalogues, and domestic and international buyers send enquiries. Membership tier, catalogue depth and response speed decide who gets quoted. We run TradeIndia like a sales pipeline, with that enquiry engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tdi-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TradeIndia audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tdi-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/b2b-hero.webp"
                  alt="Business professionals reviewing trade and supply plans together"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tdi-hero-stats">
                {heroStats.map((s) => (
                  <div className="tdi-hero-stat" key={s.label}>
                    <span className="tdi-hero-stat-icon">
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
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TradeIndia seller challenges we solve</h2>
            <p className="lead">TradeIndia rewards specification-led listings, visible credibility and fast replies. Most stalled members have a catalogue or response problem long before membership tier is the issue.</p>
          </div>
          <div className="tdi-prob-grid">
            {problems.map((pr) => (
              <article className="tdi-prob-card" key={pr.title}>
                <span className="tdi-tile tdi-tile-orange tdi-tile-lg">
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
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our TradeIndia services</h2>
            <p className="lead">Eight services covering the whole B2B operation. On TradeIndia, catalogue quality and enquiry handling gate everything else, so that is where the work starts.</p>
          </div>
          <div className="tdi-services-grid">
            {services.map((sv) => (
              <article className="tdi-service-card" key={sv.num}>
                <p className="tdi-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tdi-closing">Selling B2B elsewhere too? See <Link href="/indiamart-b2b-agency/">IndiaMART</Link>, <Link href="/alibaba-b2b-agency/">Alibaba</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Account &amp; enquiry management</h2>
            <p className="lead">The daily operational work. Enquiry response speed and catalogue currency are the two things that most often hold a member back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tdi-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to TradeIndia.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product catalogue &amp; listing optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because a B2B listing sells on its specification, MOQ and credibility signals.</p>
          </div>
          <div className="tdi-ops-grid">
            {catalogCards.map((c) => (
              <article className="tdi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdi-closing">On the last few members we took on, most listings had no specifications at all. Precise listings are usually free enquiry quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>TradeIndia search &amp; organic visibility</h2>
            <p className="lead">TradeIndia discovery mixes category search, catalogue depth, membership placement and trust signals. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tdi-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Membership, placement &amp; paid visibility</h2>
            <p className="lead">Paid growth on TradeIndia is membership tier, featured placement and lead packages. Matching them to category buyer volume matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tdi-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; B2B creative</h2>
            <p className="lead">Photography is your factory visit on TradeIndia. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="tdi-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tdi-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tdi-bullets-card">
            <div className="tdi-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tdi-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tdi-page tdi-navy">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Enquiry conversion &amp; pipeline optimization</h2>
            <p className="lead">There is no checkout to optimize, so the work is everything from listing to quote — and on TradeIndia, specification clarity and response speed do much of the selling.</p>
          </div>
          <div className="tdi-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tdi-journey-item">
                <h4 className="tdi-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdi-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdi-conv-grid">
            {conversionCards.map((c) => (
              <article className="tdi-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tdi-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tdi-closing tdi-closing-navy">A supplier who answers enquiries tomorrow quietly caps their own order book no matter how good the factory is. Fixing response is often worth more than a membership upgrade.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account operations &amp; lead performance</h2>
            <p className="lead">The monitoring layer. Enquiry quality, response time and catalogue currency affect buyer confidence directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Trade seasons, exhibitions &amp; buying peaks</h2>
            <p className="lead">B2B demand concentrates around exhibition seasons, export buying cycles and budget periods. Planning catalogue and capacity around them decides a large share of the year.</p>
          </div>
          <div className="tdi-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tdi-timeline-item">
                <h4 className="tdi-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tdi-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tdi-ops-grid">
            {campaignCards.map((c) => (
              <article className="tdi-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tdi-closing">Peak moments are won on catalogue and sampling preparation, not last-minute membership upgrades. Treating exhibition season as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our TradeIndia growth process</h2>
            <p className="lead">Six steps. Catalogue and enquiry system sit at the front, because nothing else can start until buyers can find you and get a fast, credible reply.</p>
          </div>
          <div className="tdi-steps-grid">
            {steps.map((st) => (
              <article className="tdi-step-card" key={st.num}>
                <p className="tdi-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tdi-closing">Buying a bigger membership for a thin catalogue is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>TradeIndia services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most members need two of these, not eight.</p>
          </div>
          <div className="tdi-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tdi-compare-row${i % 2 === 1 ? " tdi-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for TradeIndia</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="tdi-why-grid">
            {whyUs.map((w) => (
              <article className="tdi-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TradeIndia results &amp; case studies</h2>
            <p className="lead">Three B2B suppliers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="tdi-case-grid">
            {cases.map((c) => (
              <article className="tdi-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tdi-case-sub">{c.sub}</p>
                <Image className="tdi-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tdi-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tdi-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tdi-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tdi-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tdi-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tdi-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tdi-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tdi-case-btns">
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
      <section className="section tdi-page">
        <div className="container">
          <div className="tdi-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TradeIndia FAQs</h2>
            <p className="lead">Eight questions that come up in most TradeIndia conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tdi-page final-cta-blue tdi-cta">
        <div className="container">
          <h2>Find out what your TradeIndia membership is actually capable of</h2>
          <p className="lead">Book a TradeIndia audit. We will review membership fit, catalogue quality, enquiry quality, response speed and trust signals, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tdi-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TradeIndia audit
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

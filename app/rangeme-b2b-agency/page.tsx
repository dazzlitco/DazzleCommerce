import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "RangeMe Agency | Get CPG Brands in Front of Retail Buyers",
  description: "RangeMe agency for CPG brands: buyer-ready product pages, UPC and case data, verified profile, sample follow-up and retail review cycles in the US and AU.",
  alternates: { canonical: "https://dazzlecommerce.com/rangeme-b2b-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/rangeme-b2b-agency/",
    siteName: "Dazzle Commerce",
    title: "RangeMe Agency | Get CPG Brands in Front of Retail Buyers",
    description: "RangeMe agency for CPG brands: buyer-ready product pages, UPC and case data, verified profile, sample follow-up and retail review cycles in the US and AU.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RangeMe Agency | Get CPG Brands in Front of Retail Buyers",
    description: "RangeMe agency for CPG brands: buyer-ready product pages, UPC and case data, verified profile, sample follow-up and retail review cycles in the US and AU.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on RangeMe?",
    "a": "You create a brand profile, verify your business and claims, publish SKUs with UPC, case and pricing data, and work buyer views and sample requests. RangeMe is discovery rather than a checkout, so the sale still happens through category reviews and retailer onboarding."
  },
  {
    "q": "Who is eligible for RangeMe?",
    "a": "Consumer packaged goods brands with retail-ready product: barcodes, case packs, wholesale pricing, adequate shelf life and supply that can serve a retailer. Early brands can join, but buyers screen hard, so we assess readiness before you spend on visibility."
  },
  {
    "q": "What are RangeMe seller fees in general?",
    "a": "RangeMe generally works on subscription plans rather than commission on orders, with optional visibility depending on plan. Budget beyond the subscription for samples, freight, packaging and broker time. We model your actual plan instead of quoting invented rates."
  },
  {
    "q": "Can you guarantee a retail listing through RangeMe?",
    "a": "No, and be wary of anyone who does. Retail buyers control shelf space and review calendars. We control readiness, data, samples and follow-up, and report buyer stages honestly."
  },
  {
    "q": "What do verified badges on RangeMe actually do?",
    "a": "In general they signal that business details or claims have been checked against documents, which helps a buyer trust an unknown brand. They do not replace margin, shelf life or supply — badges open the page, numbers keep it open."
  },
  {
    "q": "Why are buyers viewing our RangeMe page but not sampling?",
    "a": "Usually missing case economics, weak margin, unverified claims or packaging that does not look shelf-ready. We audit the page the way a category manager screens it and fix the blockers in order."
  },
  {
    "q": "Should we target the US and Australia on RangeMe at once?",
    "a": "Only if pricing, compliance, labels and supply genuinely work in both. Review calendars and buyer expectations differ, so most emerging brands do better winning readiness in one market first."
  },
  {
    "q": "Who owns our RangeMe brand account?",
    "a": "Your company does, including the profile, product data and buyer history. We work under granted access and document the sample and follow-up system for your team."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "CPG",
    "label": "Food, beauty & household"
  },
  {
    "icon": "fa-solid fa-box-open",
    "value": "US · AU",
    "label": "Retail buyer teams"
  },
  {
    "icon": "fa-solid fa-certificate",
    "value": "Verified",
    "label": "Brand profile & claims"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Samples",
    "label": "Discovery, not checkout"
  }
];

const heroChecks = [
  "RangeMe is buyer discovery, not guaranteed distribution — we will never promise a listing or shelf space",
  "Every SKU presented with UPC, case pack, wholesale price, margin, shelf life and certifications",
  "Sample requests answered and shipped fast, then followed up like a sales pipeline"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Story before numbers",
    "body": "A beautiful brand page with no wholesale price or case pack."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "UPCs missing or improvised",
    "body": "Barcodes absent, so the product cannot enter a retailer’s system."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Margin left to the buyer",
    "body": "Pricing that gives grocery or drug retail no reason to care."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Claims without certificates",
    "body": "Organic, vegan or free-from badges with nothing uploaded behind them."
  },
  {
    "icon": "fa-solid fa-envelope",
    "title": "Packaging not retail-ready",
    "body": "E-commerce mailer packs presented as shelf product."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Samples sent late",
    "body": "Requests answered after the category review has closed."
  },
  {
    "icon": "fa-solid fa-certificate",
    "title": "Wrong categories chosen",
    "body": "Products filed where the relevant buyer never searches."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Distribution exaggerated",
    "body": "Store counts a buyer can disprove in one phone call."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Shelf life unspoken",
    "body": "Short-dated product discovered at the sample stage."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "One country’s data everywhere",
    "body": "US pricing and compliance shown to Australian buyers, or the reverse."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Views never followed up",
    "body": "Buyer interest watched like weather instead of worked."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Dead SKUs still live",
    "body": "Discontinued flavours telling buyers the profile is abandoned."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "RangeMe Brand Account Management",
    "body": "Profile, verification and the weekly buyer-activity rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Page & Case Data Build",
    "body": "UPC, case pack, pricing, margin, shelf life and attributes per SKU."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Category & Retailer Research",
    "body": "Which grocery, drug, mass or convenience buyers fit the brand, by country.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Buyer Outreach & Sample Pipeline",
    "body": "Views and requests worked, samples shipped and tracked to outcome."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Subscription & Visibility Planning",
    "body": "Plan and promotional options judged against readiness, not hope.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Sell Sheets & Pack Photography",
    "body": "Documents a category manager can forward without editing.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Certification & Claims Readiness",
    "body": "Verified badges and claims backed by current documents.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Pipeline Analytics & Retail Expansion",
    "body": "Buyer stages by retailer, plus broker and direct routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Check retail readiness",
    "items": [
      "UPCs, case packs and pallet data",
      "Wholesale price and retailer margin",
      "Shelf life and storage requirements",
      "Certifications and claims evidence"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Write the product page",
    "items": [
      "Category and attributes buyers filter by",
      "Ingredients, nutrition or materials in full",
      "Where the brand already sells, honestly",
      "Copy for a category manager, not a shopper"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Organise the range",
    "items": [
      "Hero SKUs first, tail clearly secondary",
      "Variants by flavour, size and format",
      "US and Australian data kept separate",
      "Seasonal lines flagged with windows"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Keep it current",
    "items": [
      "Price and pack changes updated promptly",
      "Discontinued SKUs removed",
      "New certifications uploaded as earned",
      "Buyer feedback folded into pages"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Buyer views and messages checked daily",
    "Sample requests confirmed same day",
    "Samples packed with sell sheet and pricing"
  ],
  [
    "Shipments tracked to the buyer’s desk",
    "Follow-up scheduled, not remembered",
    "Meeting and review dates on one calendar"
  ],
  [
    "Broker or distributor questions routed fast",
    "Profile changes logged with reasons",
    "Weekly pipeline report by retailer and stage"
  ]
];

const organicLists: string[][] = [
  [
    "Category placement matched to buyer searches",
    "Attributes and dietary or material filters complete",
    "Certifications verified rather than merely claimed"
  ],
  [
    "Case and margin data present for screening",
    "Pack imagery clear at thumbnail size",
    "Distribution and velocity evidence where genuine"
  ],
  [
    "Country-specific data for US and Australian buyers",
    "Seasonal lines live before review windows",
    "Competitor brands tracked in your category"
  ]
];

const paidLists: string[][] = [
  [
    "Subscription level matched to readiness and targets",
    "Sample product and freight budgeted honestly",
    "Retail-ready packaging and barcode costs"
  ],
  [
    "Broker or distributor support where needed",
    "Promotional allowances retailers will expect",
    "Trade-show and meeting costs in the same plan"
  ],
  [
    "Visibility options tested only on complete pages",
    "Cost per buyer conversation, not per view",
    "Quarterly review of retailers that never engage"
  ]
];

const healthLists: string[][] = [
  [
    "Certification and insurance expiry dates",
    "Pricing and pack data accuracy",
    "Sample requests ageing without shipment"
  ],
  [
    "Buyer messages awaiting reply",
    "Discontinued or reformulated SKUs",
    "Claims that documents no longer support"
  ],
  [
    "Review-window dates by retailer and country",
    "Competitor launches in your category",
    "One exception list each week"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/mic-tile-factory.webp",
    "alt": "A modern factory floor with production lines",
    "title": "Shelf-ready packaging"
  },
  {
    "img": "/images/mic-tile-main.webp",
    "alt": "Products arranged for a B2B catalogue photograph",
    "title": "Product range at a glance"
  },
  {
    "img": "/images/mic-tile-cert.webp",
    "alt": "Certification documents and quality seals",
    "title": "Certifications and claims"
  },
  {
    "img": "/images/mic-tile-quality.webp",
    "alt": "Quality inspection of finished products",
    "title": "Quality and production"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "A team reviewing manufacturing capabilities",
    "title": "Brand story in brief"
  },
  {
    "img": "/images/b2b-demand.webp",
    "alt": "Charts showing global product demand",
    "title": "Category demand"
  },
  {
    "img": "/images/mic-tile-packaging.webp",
    "alt": "Export packaging prepared for shipment",
    "title": "Cases and pallet data"
  },
  {
    "img": "/images/mic-tile-video.webp",
    "alt": "Filming a factory tour video",
    "title": "A short brand film"
  }
];

const creativeLists: string[][] = [
  [
    "Pack shots that read at thumbnail size",
    "Shelf and in-use photography",
    "Sell sheet with case economics on one page",
    "Certification documents legible and current"
  ],
  [
    "Velocity or distribution evidence where genuine",
    "Sample box presentation buyers remember",
    "Short founder or product video",
    "Versioned assets by country and pack change"
  ]
];

const journeyLabels = [
  "Buyer discovers brand",
  "Case data checked",
  "Sample tasted or tested",
  "Category review"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Ready",
    "items": [
      "UPC, case and margin complete",
      "Claims verified with documents",
      "Packaging that belongs on a shelf"
    ]
  },
  {
    "title": "Noticed",
    "items": [
      "Right category and attributes",
      "Hero SKUs leading the page",
      "Honest distribution story"
    ]
  },
  {
    "title": "Sampled",
    "items": [
      "Requests shipped within days",
      "Sell sheet inside the box",
      "Follow-up while interest is warm"
    ]
  },
  {
    "title": "Reviewed",
    "items": [
      "Numbers that survive a spreadsheet",
      "Supply and shelf life answered",
      "Promotional plan ready to discuss"
    ]
  }
];

const campaignTimeline = [
  "Readiness",
  "Profile",
  "Samples",
  "Buyer meetings",
  "Review window",
  "Next cycle"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Review calendars",
    "items": [
      "Category windows by retailer and country",
      "Pages complete a season early",
      "Samples timed to decision dates"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Seasonal lines",
    "items": [
      "Holiday and seasonal SKUs flagged early",
      "Limited lines separated from core range",
      "Supply confirmed before pitching"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Buyer meetings",
    "items": [
      "Target retailers prioritised by fit",
      "Sell sheets tailored by channel",
      "Objections logged and answered"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the cycle",
    "items": [
      "Buyer stages and reasons recorded",
      "Pricing or pack fixes prioritised",
      "Next window planned immediately"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Assess readiness",
    "body": "Product, packaging, case economics, certifications and supply. The verdict is yours to keep."
  },
  {
    "num": "02",
    "title": "Choose targets",
    "body": "Categories, channels and countries where the brand can credibly compete."
  },
  {
    "num": "03",
    "title": "Build the profile",
    "body": "Verified brand page and complete SKU data before any outreach."
  },
  {
    "num": "04",
    "title": "Work discovery",
    "body": "Category presence, buyer views and sample requests handled daily."
  },
  {
    "num": "05",
    "title": "Support the review",
    "body": "Sell sheets, numbers and answers ready for category teams."
  },
  {
    "num": "06",
    "title": "Learn and widen",
    "body": "Fix what buyers rejected, then add retailers or the second country."
  }
];

const fitRows = [
  {
    "goal": "Look credible to buyers",
    "fit": "Verified profile, complete data and claims with documents."
  },
  {
    "goal": "Fix pages nobody samples",
    "fit": "Case economics, UPCs and attributes added to the story."
  },
  {
    "goal": "Enter US grocery or drug",
    "fit": "Channel targets, pricing and packaging checked for that market."
  },
  {
    "goal": "Approach Australian retail",
    "fit": "Local data, compliance and review calendars handled separately."
  },
  {
    "goal": "Stop losing sample requests",
    "fit": "Same-day confirmation, tracked shipping and follow-up."
  },
  {
    "goal": "Prepare for a category review",
    "fit": "Sell sheet, margin and supply answers rehearsed."
  },
  {
    "goal": "Launch a seasonal line",
    "fit": "Windows, stock and buyer timing planned backwards."
  },
  {
    "goal": "Judge the subscription",
    "fit": "Cost per real buyer conversation, reported plainly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-globe",
    "title": "Buyers, not shoppers",
    "body": "We write for category managers and their spreadsheets."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No listing promises",
    "body": "Retailers decide shelves. Anyone guaranteeing one is selling fiction."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Margin on the page",
    "body": "Wholesale economics stated early, because buyers screen on them."
  },
  {
    "icon": "fa-solid fa-envelope-open-text",
    "title": "Claims with paperwork",
    "body": "Verified badges earned with documents, not adjectives."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Samples treated as sales",
    "body": "Shipped fast, tracked, and followed up on schedule."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Two countries, two datasets",
    "body": "US and Australian pricing and compliance never blurred."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Your brand, your account",
    "body": "Profile and buyer history remain in your name."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Readiness before reach",
    "body": "We will tell you to fix packaging before buying visibility."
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
    "name": "Illustrative: Emerging Snack Brand",
    "sub": "RangeMe — US grocery discovery",
    "img": "/images/mic-case-weiland.webp",
    "alt": "Buyer-ready product pages and case data",
    "gallery": "Buyer-ready product pages and case data",
    "challenge": "Strong product and story, no UPCs, case pack or margin anywhere on the page.",
    "services": "Readiness audit and page rebuild.",
    "strategy": "Case economics and certifications completed before outreach.",
    "result": "A page a grocery buyer could actually screen.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Case data"
      },
      {
        "value": "Verified",
        "label": "Claims"
      },
      {
        "value": "Ready",
        "label": "To sample"
      }
    ]
  },
  {
    "name": "Illustrative: Natural Beauty Label",
    "sub": "RangeMe — pharmacy and mass buyers",
    "img": "/images/mic-case-kaisen.webp",
    "alt": "Sample pipeline and sell-sheet programme",
    "gallery": "Sample pipeline and sell-sheet programme",
    "challenge": "Sample requests answered weeks late, boxes sent without pricing.",
    "services": "Inbox discipline and sell sheets.",
    "strategy": "Same-day confirmation, tracked samples, scheduled follow-up.",
    "result": "Buyer interest worked while it was still warm.",
    "metrics": [
      {
        "value": "Same day",
        "label": "Replies"
      },
      {
        "value": "Tracked",
        "label": "Samples"
      },
      {
        "value": "Logged",
        "label": "Follow-up"
      }
    ]
  },
  {
    "name": "Illustrative: Household Brand, Two Markets",
    "sub": "RangeMe — US and Australian retail",
    "img": "/images/mic-case-nordray.webp",
    "alt": "Country-specific data and review calendars",
    "gallery": "Country-specific data and review calendars",
    "challenge": "One dataset shown to both countries, review windows missed in each.",
    "services": "Market separation and calendar planning.",
    "strategy": "Local pricing, compliance and windows managed apart.",
    "result": "Each buyer team seeing numbers meant for them.",
    "metrics": [
      {
        "value": "Separate",
        "label": "Datasets"
      },
      {
        "value": "Planned",
        "label": "Windows"
      },
      {
        "value": "Local",
        "label": "Pricing"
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
    <div className="rng-card-head">
      <span className="rng-tile rng-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rng-list-card">
      <div className="rng-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RangemeB2bAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rng-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">RangeMe Brand Agency</Pill>
              <h1>Put a Buyer-Ready RangeMe Page in Front of Retail Category Teams</h1>
              <p className="lead">RangeMe is where consumer packaged goods brands present products to retail buyers — grocery, pharmacy, mass, club and convenience teams in the United States and Australia who use it to discover what might earn shelf space. It is discovery, not a checkout: a buyer views your page, checks the case economics, requests a sample, and only then does a category review become possible. We build the page and the follow-up that give that sequence a chance.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rng-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a RangeMe readiness review
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See our pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rng-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/mic-tile-factory.webp"
                  alt="A warehouse team preparing export shipments"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="rng-hero-stats">
                {heroStats.map((s) => (
                  <div className="rng-hero-stat" key={s.label}>
                    <span className="rng-hero-stat-icon">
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
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>Why Buyers Scroll Past</Pill>
            <h2>Why retail buyers scroll past most RangeMe brands</h2>
            <p className="lead">A category manager reviews more brands in a week than most founders pitch in a year. Missing case data or an unverified claim is reason enough to keep scrolling.</p>
          </div>
          <div className="rng-prob-grid">
            {problems.map((pr) => (
              <article className="rng-prob-card" key={pr.title}>
                <span className="rng-tile rng-tile-orange rng-tile-lg">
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
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-layer-group" center>Brand Services</Pill>
            <h2>Services for brands chasing grocery, drug and mass shelves</h2>
            <p className="lead">Eight services, from profile verification to sample logistics, sequenced around how buyers actually evaluate an unknown brand.</p>
          </div>
          <div className="rng-services-grid">
            {services.map((sv) => (
              <article className="rng-service-card" key={sv.num}>
                <p className="rng-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rng-closing">Sourcing or manufacturing the product itself is a different problem — see our <Link href="/alibaba-b2b-agency/">Alibaba</Link> work, or browse <Link href="/platforms/">every platform we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-globe" center>Buyer Inbox</Pill>
            <h2>Minding the buyer inbox: views, samples and follow-up</h2>
            <p className="lead">Views and sample requests decay quickly. A sample posted three weeks late arrives after the review it was meant for.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rng-closing">The follow-up discipline mirrors our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to buyers instead of shoppers.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-box-open" center>Product Pages</Pill>
            <h2>Product pages with the UPC, case and margin data buyers need</h2>
            <p className="lead">Buyers do not fall in love with branding first. They check UPC, case pack, wholesale price, margin, shelf life and where else you sell — then they look at the story.</p>
          </div>
          <div className="rng-ops-grid">
            {catalogCards.map((c) => (
              <article className="rng-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rng-closing">Adding wholesale price, case pack and margin to a pretty page is usually the moment buyers start responding.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Category Discovery</Pill>
            <h2>Showing up in category searches and buyer collections</h2>
            <p className="lead">Discovery runs on category, attributes, certifications and buyer collections. Complete, accurate data is what puts a small brand in a big retailer’s search.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rng-closing">Buyer discovery inside RangeMe is not Google. For consumer search, our <Link href="/ecommerce-seo/">eCommerce SEO page</Link> explains the other discipline.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-bullseye" center>Subscription & Costs</Pill>
            <h2>RangeMe seller fees, subscriptions and the cost of retail readiness</h2>
            <p className="lead">RangeMe is generally a subscription platform rather than a commission checkout, and the subscription is the small part: samples, freight, broker time and retail-ready packaging cost more. We budget the whole attempt, in general terms from your plan.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rng-closing">A subscription cannot fix unready packaging. Where paid media supports a retail launch, see our <Link href="/ecommerce-ppc/">PPC and paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-camera" center>Sell Sheets & Proof</Pill>
            <h2>Sell sheets, certifications and proof a buyer can forward</h2>
            <p className="lead">Your champion inside a retailer has to convince colleagues. Sell sheets and certificates are the ammunition you hand them.</p>
          </div>
          <div className="rng-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rng-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rng-bullets-card">
            <div className="rng-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rng-closing">Pack photography and sell sheets follow our <Link href="/ecommerce-creative-content/">creative and content</Link> process.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rng-page rng-navy">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Sample to Shelf</Pill>
            <h2>Sample request to category review to shelf</h2>
            <p className="lead">No agency can award shelf space. What can be controlled is readiness, response speed and whether the numbers survive a buyer’s spreadsheet.</p>
          </div>
          <div className="rng-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rng-journey-item">
                <h4 className="rng-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rng-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rng-conv-grid">
            {conversionCards.map((c) => (
              <article className="rng-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rng-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rng-closing rng-closing-navy">Brands that chase every retailer at once sample themselves into exhaustion. Category fit first, volume later.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-shield-halved" center>Profile Health</Pill>
            <h2>Keeping a verified, current RangeMe profile</h2>
            <p className="lead">Stale pricing, dead SKUs and lapsed certifications tell a buyer the brand is not serious. Profile health is a weekly habit, not a launch task.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-compass" center>Review Cycles</Pill>
            <h2>Category review calendars in the US and Australia</h2>
            <p className="lead">Categories are reviewed on retailer calendars that differ between the US and Australia. Missing a window can mean waiting for the next cycle.</p>
          </div>
          <div className="rng-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rng-timeline-item">
                <h4 className="rng-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rng-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rng-ops-grid">
            {campaignCards.map((c) => (
              <article className="rng-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rng-closing">Review windows reward brands that were ready a season early. The calendar is the strategy.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-diagram-project" center>Joining RangeMe</Pill>
            <h2>How to sell on RangeMe, from profile to buyer meetings</h2>
            <p className="lead">Six stages from eligibility to buyer conversations. RangeMe opens the door to discovery; your data and follow-up decide who walks through.</p>
          </div>
          <div className="rng-steps-grid">
            {steps.map((st) => (
              <article className="rng-step-card" key={st.num}>
                <p className="rng-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rng-closing">Paying for visibility before the case data is complete is the commonest RangeMe waste we see.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-map-location-dot" center>By Brand Goal</Pill>
            <h2>RangeMe help by brand goal</h2>
            <p className="lead">Emerging brands usually need readiness before reach. Find the row that describes your bottleneck.</p>
          </div>
          <div className="rng-compare-head">
            <h4>Brand goal</h4>
            <h4>Where we start</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rng-compare-row${i % 2 === 1 ? " rng-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-award" center>Our Approach</Pill>
            <h2>How we work with emerging CPG brands</h2>
            <p className="lead">Eight working rules, starting with never promising a listing — because retailers, not agencies, decide shelves.</p>
          </div>
          <div className="rng-why-grid">
            {whyUs.map((w) => (
              <article className="rng-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-chart-line" center>Illustrative Brands</Pill>
            <h2>Three illustrative RangeMe brand programmes</h2>
            <p className="lead">Illustrative programmes, labelled as such, without invented distribution claims. Judge the method, not a borrowed logo wall.</p>
          </div>
          <div className="rng-case-grid">
            {cases.map((c) => (
              <article className="rng-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rng-case-sub">{c.sub}</p>
                <Image className="rng-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rng-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rng-case-label">THE BRAND</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rng-case-label">OUR ROLE</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rng-case-label">WHAT WE CHANGED</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rng-case-label">RESULTING POSITION</p>
                  <p>{c.result}</p>
                </div>
                <div className="rng-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rng-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rng-case-btns">
            <Link className="btn" href="/case-studies/">
              Read case studies in full
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              View the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section rng-page">
        <div className="container">
          <div className="rng-head">
            <Pill icon="fa-solid fa-circle-question" center>Brand Questions</Pill>
            <h2>RangeMe brand FAQs</h2>
            <p className="lead">Questions CPG founders ask before joining RangeMe. Wider agency answers are on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rng-page final-cta-blue rng-cta">
        <div className="container">
          <h2>See whether your brand is ready for retail buyers</h2>
          <p className="lead">Send us your sell sheet and price list. We will tell you whether the case economics, certifications and packaging look retail-ready, and which categories and countries to approach first.</p>
          <div className="btn-row rng-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a RangeMe readiness review
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Pricing and packages in detail <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

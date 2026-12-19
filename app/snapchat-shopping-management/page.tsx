import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Snapchat Shopping Management Agency | Shops, Catalogs & Ads",
  description: "Snapchat Shopping management: product catalogs, Public Profile Shops, Dynamic Ads and AR try-on creative that turn a young, engaged audience into buyers.",
  alternates: { canonical: "https://dazzlecommerce.com/snapchat-shopping-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/snapchat-shopping-management/",
    siteName: "Dazzle Commerce",
    title: "Snapchat Shopping Management Agency | Shops, Catalogs & Ads",
    description: "Snapchat Shopping management: product catalogs, Public Profile Shops, Dynamic Ads and AR try-on creative that turn a young, engaged audience into buyers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Snapchat Shopping Management Agency | Shops, Catalogs & Ads",
    description: "Snapchat Shopping management: product catalogs, Public Profile Shops, Dynamic Ads and AR try-on creative that turn a young, engaged audience into buyers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Snapchat Shopping available in our country?",
    "a": "It depends — and this is the first thing to check. Snapchat's commerce features, including Public Profile Shops and any in-app checkout options, have rolled out country by country and also depend on your business, product categories and account standing. Where a Shop is not available, catalogs, Dynamic Ads and product links can still drive shoppers to your website. We plan the funnel around the features actually available to you rather than promising a shop everywhere."
  },
  {
    "q": "What do we need before we can sell on Snapchat?",
    "a": "A Snapchat business account and Public Profile, a product catalog in Ads Manager that meets Snapchat's commerce policies, and a website or checkout route for the purchase. Most delays we see are catalog data problems or policy rejections, which is why the audit starts there."
  },
  {
    "q": "Why are products being rejected from our catalog?",
    "a": "Common causes are missing or invalid fields, prices that do not match the landing page, images that break policy, prohibited or restricted product claims, and landing pages that do not match the item. We work through rejection reasons item by item and fix the feed at source so the same errors do not return on the next sync."
  },
  {
    "q": "How do Snapchat Shopping fees work?",
    "a": "There is no listing fee for uploading a catalog. Advertising is priced by auction. Where any in-app selling features apply, their terms govern those orders; where checkout happens on your website, your normal payment costs apply instead. We model the full route — fees where relevant, ad spend and returns — before recommending where checkout should sit."
  },
  {
    "q": "Is Snapchat's audience right for our products?",
    "a": "Snapchat skews young and camera-first, which suits beauty, fashion, food, entertainment and impulse-friendly products particularly well. It is a weaker fit for considered, high-ticket purchases with long research cycles. We will tell you plainly if your category and price point make another platform the better first move."
  },
  {
    "q": "Do we need AR Lenses or try-on?",
    "a": "Not to start. A clean catalog, native vertical creative and Dynamic Ads do most of the work. AR try-on earns its cost in categories like beauty, eyewear and footwear where seeing the product on yourself removes a real buying objection. We recommend it where it helps the sale, not as a novelty."
  },
  {
    "q": "How does this fit with Instagram and TikTok Shop?",
    "a": "The same product data discipline powers all three, but each platform has its own catalog, policies and creative grammar. We manage them together so prices and stock never disagree, while creative is made natively for each surface rather than copied across."
  },
  {
    "q": "Who owns the Snapchat account and catalog?",
    "a": "You do, always. We work through business permissions on assets you own. If the relationship ends, we remove our access and the catalog, collections, creative and documentation stay with you."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "+36%",
    "label": "Product taps"
  },
  {
    "icon": "fa-solid fa-shop",
    "value": "Shop",
    "label": "Profile storefront"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.1x",
    "label": "Dynamic Ads ROAS"
  },
  {
    "icon": "fa-solid fa-circle-check",
    "value": "Clean",
    "label": "Catalog approvals"
  }
];

const heroChecks = [
  "Catalog feed fixed first — approvals, variants and prices shoppers can trust",
  "Shop and checkout route planned honestly for your country, not assumed",
  "Creative built for the camera and the swipe, not repurposed from other platforms"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-box-open",
    "title": "Catalog full of rejected items",
    "body": "Products disapproved for feed errors or policy issues, so the best sellers are the ones that cannot be advertised or shown."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Shop assumed, not checked",
    "body": "A funnel designed around a Public Profile Shop or in-app checkout in a country where neither is available to you."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Variants flattened or missing",
    "body": "Sizes and colours collapsed into one item, so shoppers land on the wrong variant and abandon."
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "title": "Prices that disagree with the site",
    "body": "Catalog prices drift from the website, which erodes trust and triggers further rejections."
  },
  {
    "icon": "fa-solid fa-shop",
    "title": "A profile with no storefront",
    "body": "A Public Profile with followers and Stories but no Shop, collections or product links where they are supported."
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "title": "Ads that look like ads",
    "body": "Repurposed horizontal creative that the audience swipes past in the first second."
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Creators posting without product links",
    "body": "Partners show your products with no route to buy while interest is highest."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Chat doing the selling manually",
    "body": "Staff answering price and stock questions one by one because product pages do not answer them first."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Dynamic Ads fed by a dirty feed",
    "body": "Catalog campaigns amplifying out-of-stock items and poor images because the feed was never cleaned."
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "AR ignored or gimmicky",
    "body": "Try-on and Lens opportunities either missed entirely or built as novelties with no path to purchase."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Account quality ignored",
    "body": "Policy warnings and catalog diagnostics left unread until ads or the shop are restricted."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of tap-to-sale",
    "body": "Views and swipe-ups reported weekly while product taps, checkout starts and revenue go unmeasured."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Snapchat Shop Management",
    "href": "/ecommerce-management/",
    "body": "Public Profile, Shop setup where available, collections and the weekly rhythm that keeps the storefront healthy."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog & Feed Management",
    "body": "Catalog creation in Ads Manager, feed quality, variant structure and rejection resolution."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-tags",
    "title": "Product Links & Collections",
    "body": "Shoppable Stories, product links and collections curated around buying intent."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Dynamic & Catalog Ads",
    "href": "/ecommerce-ppc/",
    "body": "Dynamic Ads and conversion campaigns structured by margin, stock and intent."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-users",
    "title": "Creator Shopping",
    "body": "Creator partnerships with product links, briefs and partner performance tracking."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Camera-First Creative & AR",
    "href": "/ecommerce-creative-content/",
    "body": "Vertical video, try-on and Lens creative built to be shopped, not just watched."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Product page quality, price presentation and the tap-to-checkout journey."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Catalog, ad and profile performance joined up, with expansion planning across social surfaces."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and category research for product titles",
      "Competitor shop and collection analysis",
      "Commerce policy and country-availability mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Titles written for scanning on a phone",
      "Descriptions that answer sizing and use questions",
      "Attributes completed — colour, size, material, gender",
      "Prices and availability synced with the website"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalog Structure",
    "items": [
      "Variant grouping so sizes sit under one item",
      "Product sets built for collections and Dynamic Ads",
      "Category placement matched to Snapchat taxonomy",
      "Image compliance with commerce guidelines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Rejection and warning resolution at feed source",
      "Approval rate and catalog health tracking",
      "Bestseller coverage checks — nothing unadvertisable",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Public Profile and Shop management where available — settings, collections and notifications",
    "Collection curation and seasonal refreshes",
    "Product-link checks across new Stories and Spotlight content"
  ],
  [
    "Catalog sync monitoring — failed uploads and stale prices",
    "Stock and availability coordination with your store",
    "Creator product-link and partner settings"
  ],
  [
    "Order and checkout-route monitoring where in-app features apply",
    "Performance reporting on taps, shop visits, ads and revenue",
    "Ongoing optimization queued weekly by likely revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Product titles matched to how shoppers browse",
    "Collection names written around buying intent",
    "Story copy that names the product the link points to"
  ],
  [
    "Public Profile presentation — Shop and highlights first",
    "Profile signposting to products and drops",
    "Descriptive copy for accessibility and search"
  ],
  [
    "Spotlight and Story formats that earn product taps",
    "Save-and-share content that resurfaces products later",
    "Competitor visibility tracking by category"
  ]
];

const paidLists: string[][] = [
  [
    "Dynamic Ads by product set and margin",
    "Conversion campaigns sending traffic to product pages",
    "Retargeting built from product viewers and cart abandoners"
  ],
  [
    "Creative testing — vertical video, Story and collection formats",
    "Budget pacing around drops, launches and peak retail dates",
    "Audience and placement analysis reviewed weekly"
  ],
  [
    "Catalog quality gates before spend scales",
    "Offer and discount interaction modelled with ad costs",
    "Advertising measured against contribution after fees and returns"
  ]
];

const healthLists: string[][] = [
  [
    "Account quality and commerce policy status monitoring",
    "Catalog diagnostics — rejections, warnings and stale items",
    "Profile, Shop and asset permission checks"
  ],
  [
    "Price and availability accuracy against the website",
    "Checkout and feature availability by country monitored",
    "Customer message response times and common questions"
  ],
  [
    "Restricted-category and claims compliance maintenance",
    "Creator and partner access reviews",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/tiktok-tile-hook.webp",
    "alt": "Blue smartphone mounted on a tripod beside a laptop",
    "title": "Hook-led product video"
  },
  {
    "img": "/images/tiktok-tile-ugc.webp",
    "alt": "Smartphone on a tripod filming a decorated desk scene",
    "title": "Creator UGC"
  },
  {
    "img": "/images/tiktok-tile-demo.webp",
    "alt": "Small flexible tripod and computer mouse on a desk",
    "title": "Demo & how-to"
  },
  {
    "img": "/images/tiktok-tile-beforeafter.webp",
    "alt": "Artist drawing on a digital tablet in a book-lined studio",
    "title": "Before & after"
  },
  {
    "img": "/images/tiktok-tile-unboxing.webp",
    "alt": "Camera on a gimbal filming a lake at sunset",
    "title": "Unboxing & try-on"
  },
  {
    "img": "/images/tiktok-tile-live.webp",
    "alt": "Broadcast camera recording a live studio session",
    "title": "Live session set"
  },
  {
    "img": "/images/tiktok-tile-card.webp",
    "alt": "Plain white bowl photographed on a white background",
    "title": "Product card imagery"
  },
  {
    "img": "/images/tiktok-tile-offer.webp",
    "alt": "Designer working on promotional graphics on a laptop",
    "title": "Offer & drop graphics"
  }
];

const creativeLists: string[][] = [
  [
    "Vertical creative that earns the first second",
    "Product imagery that survives a small card thumbnail",
    "On-model and in-use shots that set size expectations",
    "Story sequences built around one product"
  ],
  [
    "Creator briefs with product links built into the deliverable",
    "AR try-on and Lens concepts with a path to purchase",
    "Drop and launch creative produced ahead of the date",
    "Collection cover imagery refreshed seasonally"
  ]
];

const journeyLabels = [
  "Discovery",
  "Product tap",
  "Product page",
  "Checkout"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price competitiveness against comparable products",
      "Collections ordered by buying intent, not feed order",
      "Variant and bundle presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Thumbnail legibility at card size",
      "Image sequence and in-use context",
      "Shipping and returns information up front"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews and social proof where available",
      "Consistent pricing between catalog and website",
      "Clear policies in the profile and shop"
    ]
  },
  {
    "title": "Checkout",
    "items": [
      "The right checkout route for your country",
      "Fast, mobile-first product pages when traffic leaves Snapchat",
      "Chat and FAQ answers that unblock hesitant buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Catalog ready",
  "Assets due",
  "Teaser content",
  "Drop / peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Retail Calendar",
    "items": [
      "Black Friday, payday and seasonal planning",
      "Product drops and launch windows",
      "Stock planning against forecast tap traffic"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer presentation in shop and collections",
      "Discount codes and bundle construction",
      "Price-competitiveness monitoring during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Dynamic Ads scaled for peak windows",
      "Creator posts timed to the drop",
      "Story and Spotlight sequences driving to products"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Contribution analysis after fees, ads and returns",
      "Sell-through and leftover stock planning",
      "Learnings fed into the next drop"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account quality, catalog health, Shop availability in your country, creative, ads and the checkout route. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Category and competitor analysis, keyword research for product titles, and a contribution model with fees and ad costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around drops and peak retail dates, with named owners, target metrics and stock planning."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix the feed, rebuild collections and add product links to existing content before spending on traffic."
  },
  {
    "num": "05",
    "title": "Advertise & Grow",
    "body": "Dynamic Ads and creator partnerships scaled into launches and pulled back between them."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Catalog health, tap performance and contribution monitored weekly, then scaling — more products, more creators, more social surfaces."
  }
];

const fitRows = [
  {
    "goal": "Launch Snapchat Shopping",
    "fit": "Availability check, catalog setup, profile Shop configuration where supported and a product-link plan for existing content."
  },
  {
    "goal": "Fix rejected products",
    "fit": "Catalog management — feed errors and policy rejections resolved at source."
  },
  {
    "goal": "Make content shoppable",
    "fit": "Product links across Stories and Spotlight, plus creator partnerships."
  },
  {
    "goal": "Increase sales",
    "fit": "Catalog quality plus collections plus Dynamic Ads, in that order."
  },
  {
    "goal": "Win drops and peak dates",
    "fit": "Campaign management — launch planning, creative, stock and ad scaling."
  },
  {
    "goal": "Protect the account",
    "fit": "Account-quality monitoring and commerce policy compliance."
  },
  {
    "goal": "Improve ad efficiency",
    "fit": "Dynamic Ads restructure — product sets, creative and budget pacing."
  },
  {
    "goal": "Sell across social",
    "fit": "Snapchat alongside Instagram and TikTok Shop, on one catalog strategy."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-store",
    "title": "Social Commerce Specialists",
    "items": []
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalog Quality First",
    "items": []
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Honest Availability Planning",
    "items": []
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Camera-First Creative",
    "items": []
  },
  {
    "icon": "fa-solid fa-users",
    "title": "Creator Content That Sells",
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
    "title": "Multi-Platform Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Snapchat Shopping is a catalog and creative system, not a posting schedule, and we run it that way.",
  "Approvals, variants and price accuracy fixed at feed source, because nothing shows or advertises until the catalog is clean.",
  "Shop and checkout features vary by country, so we design the funnel around what your customers can actually use.",
  "Vertical, native creative built for the swipe — including AR try-on where it genuinely helps the sale.",
  "Creators briefed and equipped with product links, with partner performance tracked to sales.",
  "Product taps, shop visits and product-level conversion drive decisions rather than view-count folklore.",
  "Contribution after ad spend and returns, plus any selling fees where they apply — less flattering, more useful.",
  "Snapchat alongside Instagram Shopping, TikTok Shop and your own store, on one catalog strategy."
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
    "name": "Aurelia Studio",
    "sub": "Snapchat Shopping — apparel",
    "img": "/images/tiktok-case-aurelia.webp",
    "alt": "Photo studio set with chair, backdrop and lighting stands",
    "gallery": "Aurelia shoppable Stories",
    "challenge": "Strong Story reach with almost no product links, so interested viewers had nowhere to tap and chat questions piled up.",
    "services": "Catalog management, product links and creative.",
    "strategy": "Clean the feed, rebuild collections around best sellers, link the back catalogue and brief creators to link every post.",
    "result": "Product taps and shop visits up sharply, with Dynamic Ads now amplifying proven products instead of rejected ones.",
    "metrics": [
      {
        "value": "+36%",
        "label": "Product taps"
      },
      {
        "value": "+24%",
        "label": "Shop visits"
      },
      {
        "value": "Clean",
        "label": "Catalog"
      }
    ]
  },
  {
    "name": "Nutriblend",
    "href": "/nutriblend-supplements-retention-uk/",
    "sub": "Snapchat Shopping — supplements",
    "img": "/images/tiktok-case-nutriblend.webp",
    "alt": "Bottle of capsules with a blank white label",
    "gallery": "Nutriblend product catalog",
    "challenge": "A large share of the range rejected under commerce policies, with claims language in titles triggering repeat disapprovals.",
    "services": "Catalog management, compliance and conversion optimization.",
    "strategy": "Rewrite titles and descriptions within policy, fix feed attributes, and rebuild product sets for compliant advertising.",
    "result": "Approval rate recovered, Dynamic Ads restored across the range, and margin per order improved on the same products.",
    "metrics": [
      {
        "value": "95%",
        "label": "Approval rate"
      },
      {
        "value": "+17%",
        "label": "Margin/order"
      },
      {
        "value": "0",
        "label": "Repeat rejections"
      }
    ]
  },
  {
    "name": "Northgate Grooming",
    "sub": "Snapchat Shopping — grooming",
    "img": "/images/tiktok-case-grooming.webp",
    "alt": "Grooming tins, soap and tools arranged on a wooden surface",
    "gallery": "Creator-linked content",
    "challenge": "Creator posts driving comments but no sales, because partners had no product links and creative was repurposed from other platforms.",
    "services": "Creator shopping, Dynamic Ads and analytics.",
    "strategy": "Set up creator product links, rebuild Dynamic Ads by margin band, and shoot native vertical creative.",
    "result": "Creator content now converts measurably, and catalog ads return strongly on similar spend.",
    "metrics": [
      {
        "value": "3.1x",
        "label": "Dynamic Ads ROAS"
      },
      {
        "value": "+29%",
        "label": "Creator revenue"
      },
      {
        "value": "54%",
        "label": "Spend in peaks"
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
    <div className="snp-card-head">
      <span className="snp-tile snp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="snp-list-card">
      <div className="snp-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SnapchatShoppingManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero snp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-brands fa-snapchat">Snapchat Shopping Management</Pill>
              <h1>Snapchat Shopping Management That Turns Attention Into Sales</h1>
              <p className="lead">Product catalogs in Snapchat Ads Manager, a Shop on your Public Profile where available, Dynamic Ads and camera-first creative — managed as one social commerce channel for an audience that discovers products between friends, not search results.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row snp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Snapchat Shopping audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="snp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="Smartphone mounted on a tripod filming a person for social content"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="snp-hero-stats">
                {heroStats.map((s) => (
                  <div className="snp-hero-stat" key={s.label}>
                    <span className="snp-hero-stat-icon">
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
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Snapchat Shopping challenges we solve</h2>
            <p className="lead">Snapchat rewards a clean catalog, native vertical creative and a shop that is actually available in your market. Most struggling brands are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="snp-prob-grid">
            {problems.map((p) => (
              <article className="snp-prob-card" key={p.title}>
                <span className="snp-tile snp-tile-orange snp-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Snapchat Shopping services</h2>
            <p className="lead">Eight services covering the whole shop. On Snapchat, catalog quality and country availability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="snp-services-grid">
            {services.map((s) => (
              <article className="snp-service-card" key={s.num}>
                <p className="snp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="snp-closing">Running Instagram Shopping too? One clean catalog strategy can power both. See <Link href="/instagram-shopping-management/">Instagram Shopping</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Profile, shop & account management</h2>
            <p className="lead">The weekly operational work. Catalog sync and country availability are the two things that most often hold a Snapchat shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="snp-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Snapchat Shopping.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Catalog, feed & product data optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing can be shown in a Shop or advertised with Dynamic Ads until items are approved and variants are structured properly.</p>
          </div>
          <div className="snp-ops-grid">
            {catalogCards.map((c) => (
              <article className="snp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="snp-closing">On the last few Snapchat accounts we took on, a large share of the range was rejected or unusable for Dynamic Ads. Fixing the feed is usually free visibility.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Snapchat discovery & organic reach</h2>
            <p className="lead">Discovery on Snapchat weighs native creative, consistency, profile presentation and product data. Posting ads and hoping addresses one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="snp-closing">Social discovery and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Dynamic Ads & paid growth</h2>
            <p className="lead">Dynamic Ads are only as good as the feed behind them. Budget should breathe with drops and peak dates rather than run flat all year.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="snp-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Camera-first content & creative</h2>
            <p className="lead">Built for the swipe, not repurposed from a feed. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="snp-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="snp-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="snp-bullets-card">
            <div className="snp-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="snp-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section snp-page snp-navy">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; shopping journey optimization</h2>
            <p className="lead">You do not control the app, so optimization means everything around the tap — and on Snapchat the product page and price trust do much of the selling.</p>
          </div>
          <div className="snp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="snp-journey-item">
                <h4 className="snp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right snp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="snp-conv-grid">
            {conversionCards.map((c) => (
              <article className="snp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list snp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="snp-closing snp-closing-navy">A rejected catalog item or a price mismatch quietly caps conversion no matter how good the creative is. Fixing the feed is often worth more than extra reach.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account quality & commerce compliance</h2>
            <p className="lead">The monitoring layer. Account quality and catalog diagnostics affect Shop visibility and ad delivery directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, promotions & retail peaks</h2>
            <p className="lead">Social commerce runs on moments: product drops, creator posts and the big retail dates. Planning starts weeks before each one, with catalog and stock ready first.</p>
          </div>
          <div className="snp-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="snp-timeline-item">
                <h4 className="snp-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right snp-timeline-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="snp-ops-grid">
            {campaignCards.map((c) => (
              <article className="snp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="snp-closing">Drops on Snapchat are won on catalog readiness and creator timing, not last-minute discounts. Treating them as normal posting days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Snapchat Shopping growth process</h2>
            <p className="lead">Six steps. Catalog quality and country availability sit at the front, because nothing else can start until products are approved and the route to buy is real.</p>
          </div>
          <div className="snp-steps-grid">
            {steps.map((s) => (
              <article className="snp-step-card" key={s.num}>
                <p className="snp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="snp-closing">Advertising a catalog full of rejected items is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Snapchat Shopping services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="snp-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`snp-compare-row${i % 2 === 1 ? " snp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Snapchat Shopping</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="snp-why-grid">
            {whyUs.map((w, i) => (
              <article className="snp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Snapchat Shopping results &amp; case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="snp-case-grid">
            {cases.map((c) => (
              <article className="snp-case-card" key={c.name}>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="snp-case-sub">{c.sub}</p>
                <Image
                  className="snp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="snp-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="snp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="snp-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="snp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="snp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="snp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="snp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row snp-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section snp-page">
        <div className="container">
          <div className="snp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Snapchat Shopping FAQs</h2>
            <p className="lead">Eight questions that come up in most Snapchat Shopping conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section snp-page final-cta-blue snp-cta">
        <div className="container">
          <h2>Find out what your Snapchat shop is actually capable of</h2>
          <p className="lead">Book a Snapchat Shopping audit. We will review account quality, catalog health, Shop availability in your country, creative, creator setup and advertising, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row snp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Snapchat Shopping audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

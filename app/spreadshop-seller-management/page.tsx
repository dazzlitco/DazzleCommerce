import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Spreadshop Seller Management | Print-on-Demand Merch",
  description: "Spreadshop seller management for Spreadshirt print-on-demand merch shops and marketplace designs: IP-safe artwork, thin margins, design discovery, your own traffic and returns under current terms.",
  alternates: { canonical: "https://dazzlecommerce.com/spreadshop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/spreadshop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Spreadshop Seller Management | Print-on-Demand Merch",
    description: "Spreadshop seller management for Spreadshirt print-on-demand merch shops and marketplace designs: IP-safe artwork, thin margins, design discovery, your own traffic and returns under current terms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Spreadshop Seller Management | Print-on-Demand Merch",
    description: "Spreadshop seller management for Spreadshirt print-on-demand merch shops and marketplace designs: IP-safe artwork, thin margins, design discovery, your own traffic and returns under current terms.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Shop or marketplace — which Spreadshop route?",
    "a": "Both exist and they are different businesses. A Spreadshop of your own is a merch storefront you must send traffic to; marketplace designs live or die on Spreadshirt search and discoverability. We decide per design, not by habit."
  },
  {
    "q": "How much do sellers actually make?",
    "a": "Thin per-item earnings under current commission and pricing terms, and anyone quoting a fixed figure without your product, price and region is guessing. Print-on-demand removes inventory risk; it does not remove arithmetic. Volume, niches and your own audience decide whether it is income or pocket money."
  },
  {
    "q": "How strict is intellectual property enforcement?",
    "a": "Strict, and rightly so. Trademarks, logos, team names, celebrity likenesses, song lyrics and copied artwork get designs removed and accounts closed. We screen artwork before upload and keep source files and licences on record."
  },
  {
    "q": "Will Spreadshirt send my shop traffic?",
    "a": "Do not build a plan on it. Your own shop generally needs your own traffic — audience, content, search and community. Marketplace designs can be discovered, but against an enormous catalogue of similar jokes and slogans."
  },
  {
    "q": "What designs tend to work?",
    "a": "Specific niches with identifiable buyers: professions, hobbies, pets, places, family roles and in-jokes a community recognises. Generic motivational text in a default font is competing with everyone who had the same afternoon free."
  },
  {
    "q": "Who handles printing, shipping and returns?",
    "a": "Spreadshirt produces and ships, with returns, reprints and quality issues handled per current terms rather than from your spare room. That is the model's real advantage — and why your control over quality and timing is limited."
  },
  {
    "q": "Can I set my own prices?",
    "a": "Within the structures current terms allow, which differ between shop and marketplace routes. We price for the niche and the product, remembering that a higher margin on zero sales is still zero."
  },
  {
    "q": "Is print-on-demand passive income?",
    "a": "Only in videos selling courses about it. Designs need research, uploads need metadata, shops need traffic and winners need defending from copyists. It is low-inventory work, not no work."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "No stock",
    "label": "Printed to order"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Two routes",
    "label": "Own shop or marketplace"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "IP-strict",
    "label": "Rights checked first"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Thin margins",
    "label": "Volume or audience"
  }
];

const heroChecks = [
  "Intellectual property screening before upload: no trademarks, logos, lyrics or copied artwork, because one strike history can end the account",
  "Shop and marketplace treated as separate businesses — your shop needs your traffic, marketplace designs need search discoverability",
  "Earnings modelled honestly on thin per-item margins under current terms, with no passive-income promises"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Trademarked designs uploaded",
    "body": "Team names, logos and lyrics waiting for a takedown."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "A shop with no traffic",
    "body": "A storefront opened and then visited only by its owner."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Generic slogans",
    "body": "Motivational text competing with a million near-identical designs."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Margins never modelled",
    "body": "Prices set without checking what an item actually earns."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Artwork at the wrong size",
    "body": "Low-resolution files printed large and returned blurry."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Every design on every product",
    "body": "Mugs, hoodies and baby clothes carrying art that fits none."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Titles and tags as an afterthought",
    "body": "Marketplace designs nobody can find in search."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Colour choices untested",
    "body": "Dark artwork offered on dark shirts, invisibly."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonal designs uploaded late",
    "body": "Christmas merch finished in December."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Copyists ignored",
    "body": "Winners cloned while the original seller does nothing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Quality complaints unexamined",
    "body": "Returns accepted without checking print or product cause."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One design, one hope",
    "body": "A catalogue of three uploads treated as a business."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Spreadshop Shop & Marketplace Management",
    "body": "Shop setup, marketplace presence, account health and route choice per design under current terms.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Design Catalogue & IP Management",
    "body": "Artwork screening, file standards, product selection and licence records for every design."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Spreadshirt Search & Design Discovery",
    "body": "Titles, tags, descriptions and niches buyers actually search, without keyword stuffing or trademark bait.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Pricing & Promotion Management",
    "body": "Price and promotion decisions on thin margins, with platform sales and coupons planned for rather than suffered.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Niche Calendar",
    "body": "Holidays, awareness days, hobbies and community moments designed for weeks ahead, not the night before."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Merch Design & Mockup Creative",
    "body": "Print-ready artwork, honest mockups and colourway checks so what buyers see is what arrives.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Shop Conversion & Traffic Readiness",
    "body": "Storefront structure, collections and landing pages that convert the audience you send.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Earnings per design and per hour, and honest routing between Spreadshop, other print-on-demand and your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Niches with buyers, not just ideas",
      "Search language customers use for gifts and hobbies",
      "Commission, pricing and returns terms, current version"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Design Content",
    "items": [
      "Original artwork with rights on file",
      "Print-ready files at correct size and transparency",
      "Titles and tags written for humans and search",
      "No trademark, celebrity or lyric shortcuts"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Designs grouped by niche and season",
      "Products chosen per artwork, not all of them",
      "Colourways checked for contrast",
      "Shop collections a visitor can navigate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Earnings and views by design reviewed",
      "Winners extended, dead designs retired",
      "Copyists reported with evidence",
      "Seasonal winners prepared earlier next year"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Uploads, metadata and product choices kept tidy",
    "IP screening and licence records maintained",
    "Prices and promotions reviewed under current terms"
  ],
  [
    "Production and shipping handled by Spreadshirt",
    "Returns and quality issues followed per terms",
    "Customer questions answered without overpromising"
  ],
  [
    "Earnings reconciled by design and route",
    "Reporting on income per hour of work",
    "Exceptions — takedowns, copyists, quality — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Niche titles buyers actually type",
    "Tags that describe, not stuff",
    "Designs matched to the right products"
  ],
  [
    "Seasonal designs live before the season",
    "Collections that help gift buyers choose",
    "Your own content pointing at your shop"
  ],
  [
    "Competing designs and trends watched",
    "Gift and hobby demand tracked",
    "No trademark bait or copied artwork"
  ]
];

const paidLists: string[][] = [
  [
    "Paid traffic only where margins can carry it",
    "Your audience and community before cold ads",
    "Winners promoted, untested designs not"
  ],
  [
    "Campaigns around holidays and niche moments",
    "Platform promotions planned into pricing",
    "Email and social to people who already care"
  ],
  [
    "Thin per-item earnings in every model",
    "Budget split between shop traffic and design volume",
    "Measured on net earnings, never on clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Takedown and IP notices acted on immediately",
    "Account standing and design approvals monitored",
    "Copyist listings documented and reported"
  ],
  [
    "Returns and reprints reviewed by cause",
    "Print quality checked with real samples",
    "Sizing information kept accurate per product"
  ],
  [
    "Tax and payout reporting under current rules",
    "Commission and term changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "Hand with a stylus drawing on a tablet beside an open illustrated book",
    "title": "Drawing the design"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch chart over a work table",
    "title": "Colour choices"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Woman in a white T-shirt sitting before a camera on a tripod at home",
    "title": "Creator audience"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked in an open cardboard box",
    "title": "Printed apparel"
  },
  {
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "White photo studio with softbox lights, a chair and potted plants",
    "title": "Mockup photography"
  },
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design interface with colour swatches",
    "title": "Shop design"
  },
  {
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing an online store page on a wooden desk",
    "title": "Storefront browsing"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a white delivery van",
    "title": "Shipped by Spreadshirt"
  }
];

const creativeLists: string[][] = [
  [
    "Print-ready artwork at full resolution",
    "Transparent backgrounds where the print needs them",
    "Contrast checked on every garment colour",
    "Text legible at the size it prints"
  ],
  [
    "Mockups that match the real product",
    "Designs placed and scaled per product",
    "Samples ordered before a big push",
    "No artwork borrowed from search results"
  ]
];

const journeyLabels = [
  "Niche search",
  "Design & product",
  "Checkout",
  "Printed & shipped"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A niche with identifiable buyers",
      "Price the gift buyer accepts",
      "Products the design actually suits"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Artwork legible in a thumbnail",
      "Colourways with real contrast",
      "Sizing and product details plain"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Original designs, rights on file",
      "Samples checked before promotion",
      "Returns terms stated honestly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Production times not overpromised",
      "Seasonal cut-offs communicated",
      "Winners kept in stock of attention"
    ]
  }
];

const campaignTimeline = [
  "Niche research",
  "Designs ready",
  "Uploaded early",
  "Season peak",
  "Gift cut-off",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Merch Calendar",
    "items": [
      "Holidays, awareness days, hobbies, family occasions",
      "Designs uploaded weeks before demand",
      "Production and shipping cut-offs respected"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Margins set per product and route",
      "Platform sales anticipated, not feared",
      "Dead designs retired rather than discounted forever"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Design Traffic",
    "items": [
      "Marketplace search for discovery",
      "Your audience for your shop",
      "No trademark trends chased for a week of sales"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net earnings by design and niche",
      "Returns and quality causes reviewed",
      "Winners briefed earlier next year"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Designs, rights, earnings and traffic sources reviewed. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Niche demand and a margin model on current commission and pricing terms."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A design and seasonal calendar, with shop and marketplace given separate jobs."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Artwork standards, metadata and product choices fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal uploads and audience traffic built around proven niches."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Earnings per design monitored weekly, then more niches where the model works."
  }
];

const fitRows = [
  {
    "goal": "Launch merch without inventory",
    "fit": "Print-on-demand set up properly, with margins understood first."
  },
  {
    "goal": "Keep the account safe",
    "fit": "IP screening and licence records before anything is uploaded."
  },
  {
    "goal": "Get designs found",
    "fit": "Niche titles, tags and product matching for marketplace search."
  },
  {
    "goal": "Send traffic to your shop",
    "fit": "Audience, content and collections that convert visitors you earn."
  },
  {
    "goal": "Make thin margins add up",
    "fit": "Volume, pricing and design effort aimed where earnings are."
  },
  {
    "goal": "Win the seasonal peaks",
    "fit": "Holiday designs live weeks early, cut-offs respected."
  },
  {
    "goal": "Stop copyists eating winners",
    "fit": "Evidence kept and infringements reported promptly."
  },
  {
    "goal": "Choose the right print channel",
    "fit": "Spreadshop, other print-on-demand or your own store, per design."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Niche-First Thinking",
    "body": "We run Spreadshop as hundreds of small gift markets, not one big merch store."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Earnings",
    "body": "No passive-income promises; thin margins modelled in plain numbers."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "IP Discipline",
    "body": "Rights checked before upload, because takedowns end accounts."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Approvals, quality and copyists monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasonal designs finished while the season is still ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Earnings per design and per hour drive effort, not upload counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Income after costs and time — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Own shop, marketplace and other print routes, each used for what it is good at."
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
    "name": "Creator merch shop",
    "sub": "Spreadshop — own storefront",
    "img": "/images/fsh-hero.webp",
    "alt": "Clothing rails of colourful garments in a loft-style retail store with a staircase",
    "gallery": "Audience, not hope",
    "challenge": "A shop opened for an audience that was never told.",
    "services": "Collections, launch content and sample-checked products.",
    "strategy": "Designs cut to the in-jokes fans recognised, traffic sent deliberately.",
    "result": "steadier shop sales and fewer quality surprises.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Sales"
      },
      {
        "value": "Fewer",
        "label": "Surprises"
      },
      {
        "value": "Cleaner",
        "label": "Collections"
      }
    ]
  },
  {
    "name": "Niche design seller",
    "sub": "Spreadshop — marketplace designs",
    "img": "/images/tsb-laptop.webp",
    "alt": "Woman working on a laptop in an office lounge",
    "gallery": "Found in search",
    "challenge": "Good artwork buried under vague titles and tags.",
    "services": "Niche research, metadata and product matching.",
    "strategy": "Designs rebuilt around gift searches, seasonal uploads moved earlier.",
    "result": "Better discoverability for the designs that deserved it.",
    "metrics": [
      {
        "value": "Better",
        "label": "Discovery"
      },
      {
        "value": "Earlier",
        "label": "Seasons"
      },
      {
        "value": "Clearer",
        "label": "Niches"
      }
    ]
  },
  {
    "name": "Small brand merch",
    "sub": "Spreadshop — no-inventory range",
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "gallery": "Margins counted",
    "challenge": "Every design on every product at guessed prices.",
    "services": "Margin model, product curation and IP screening.",
    "strategy": "Range cut to what the artwork suited, prices set on real earnings.",
    "result": "Less clutter and honest per-item income.",
    "metrics": [
      {
        "value": "Less",
        "label": "Clutter"
      },
      {
        "value": "Honest",
        "label": "Margins"
      },
      {
        "value": "Safer",
        "label": "Rights"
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
    <div className="sps-card-head">
      <span className="sps-tile sps-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sps-list-card">
      <div className="sps-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SpreadshopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sps-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Spreadshop Seller Management</Pill>
              <h1>Spreadshop Seller Management for Print-on-Demand Merch</h1>
              <p className="lead">Spreadshop, Spreadshirt's seller side, offers two different businesses under one roof: a merch shop of your own that you must send traffic to, and marketplace designs that live on search discoverability against an enormous catalogue. Both remove inventory — printing, shipping and returns are handled per current terms — and both pay thin per-item earnings that only add up with niches, volume or an audience. We manage the design, rights and traffic work that decides which side of that line you land on.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sps-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spreadshop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sps-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ind-ind-fashion.webp"
                  alt="Brightly coloured garments on rails in a clothing store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sps-hero-stats">
                {heroStats.map((s) => (
                  <div className="sps-hero-stat" key={s.label}>
                    <span className="sps-hero-stat-icon">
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
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Spreadshop seller challenges we solve</h2>
            <p className="lead">Most print-on-demand disappointment is arithmetic and intellectual property: margins never modelled, trademarks uploaded, and a shop waiting for traffic nobody sent. The printing is the easy part.</p>
          </div>
          <div className="sps-prob-grid">
            {problems.map((pr) => (
              <article className="sps-prob-card" key={pr.title}>
                <span className="sps-tile sps-tile-orange sps-tile-lg">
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
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Spreadshop services</h2>
            <p className="lead">Eight services in the order this channel judges you: rights and niches, discoverable designs, then traffic, seasons and pricing.</p>
          </div>
          <div className="sps-services-grid">
            {services.map((sv) => (
              <article className="sps-service-card" key={sv.num}>
                <p className="sps-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sps-closing">Comparing print routes? See <Link href="/platforms/">all 484 platforms we support</Link>, including <Link href="/teepublic-seller-management/">TeePublic management</Link> and <Link href="/fourthwall-agency/">Fourthwall</Link> for creators.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Print-on-demand shop management</h2>
            <p className="lead">Daily operations without a warehouse — uploads and metadata kept tidy, rights on file, quality and returns followed per Spreadshirt's terms.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sps-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with an intellectual property gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Design catalogue &amp; niche optimization</h2>
            <p className="lead">The catalogue is the business. Original artwork, the right products, readable colourways and niches with identifiable buyers beat upload volume for its own sake.</p>
          </div>
          <div className="sps-ops-grid">
            {catalogCards.map((c) => (
              <article className="sps-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sps-closing">On many accounts we review, the best design is invisible on half its shirt colours. Checking contrast is unglamorous and profitable.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Spreadshirt search &amp; design discovery</h2>
            <p className="lead">Marketplace buyers search gifts, hobbies, professions and jokes. Titles and tags in their language matter more than cleverness in yours.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sps-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Spreadshop pricing &amp; promotion</h2>
            <p className="lead">Thin margins leave little room for careless discounts or cold advertising. Correct pricing and your own audience usually beat spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sps-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, margin arithmetic is the skill.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Merch design, mockups &amp; creative</h2>
            <p className="lead">Artwork must read in a thumbnail and print cleanly at full size. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="sps-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sps-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sps-bullets-card">
            <div className="sps-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sps-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sps-page sps-navy">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from niche search to printed gift</h2>
            <p className="lead">Conversion is the right joke for the right person, legible at a glance, on a product that suits it, delivered before the occasion.</p>
          </div>
          <div className="sps-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sps-journey-item">
                <h4 className="sps-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sps-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sps-conv-grid">
            {conversionCards.map((c) => (
              <article className="sps-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sps-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sps-closing sps-closing-navy">A specific design for a specific buyer out-earns a clever one for everyone. Niches are the whole game.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, intellectual property &amp; account health</h2>
            <p className="lead">The monitoring layer. Takedowns, copyists and quality complaints affect earnings far more than upload counts.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasonal merch &amp; gift peaks</h2>
            <p className="lead">The calendar runs on holidays, awareness days and family occasions — designed weeks ahead, with production cut-offs respected.</p>
          </div>
          <div className="sps-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sps-timeline-item">
                <h4 className="sps-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sps-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sps-ops-grid">
            {campaignCards.map((c) => (
              <article className="sps-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sps-closing">Christmas merch is won in October. December is for watching shipping cut-offs, not drawing reindeer.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Spreadshop growth process</h2>
            <p className="lead">Six steps, with rights and margins deliberately first. Uploading faster into a broken model only scales the disappointment.</p>
          </div>
          <div className="sps-steps-grid">
            {steps.map((st) => (
              <article className="sps-step-card" key={st.num}>
                <p className="sps-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sps-closing">Print-on-demand removes stock, not work. Research and rights come before volume.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Spreadshop services by business goal</h2>
            <p className="lead">Start from the outcome: creator merch without inventory, marketplace designs that get found, or seasonal income that is planned.</p>
          </div>
          <div className="sps-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sps-compare-row${i % 2 === 1 ? " sps-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Spreadshop</h2>
            <p className="lead">Eight reasons you can check. Ask us which designs we would retire and what an item really earns — that answer tells you more than a portfolio.</p>
          </div>
          <div className="sps-why-grid">
            {whyUs.map((w) => (
              <article className="sps-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Spreadshop results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for creators, niche designers and small brands — directional outcomes only, never guaranteed earnings, discovery or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="sps-case-grid">
            {cases.map((c) => (
              <article className="sps-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sps-case-sub">{c.sub}</p>
                <Image className="sps-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sps-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sps-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sps-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sps-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sps-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sps-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sps-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sps-case-btns">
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
      <section className="section sps-page">
        <div className="container">
          <div className="sps-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Spreadshop FAQs</h2>
            <p className="lead">Eight questions that come up in most Spreadshop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sps-page final-cta-blue sps-cta">
        <div className="container">
          <h2>Sell merch without stock — or illusions</h2>
          <p className="lead">Book a Spreadshop audit. We will review rights, niches, design quality, metadata, pricing and earnings per hour, and tell you which designs belong in your shop, which on the marketplace, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sps-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Spreadshop audit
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

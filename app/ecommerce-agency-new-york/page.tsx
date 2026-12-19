import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/ecommerce-agency-new-york/";

export const metadata: Metadata = {
  title: "eCommerce Agency New York — SEO, PPC & Growth | Dazzle Commerce",
  description: "eCommerce agency for New York brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Eastern hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency New York — SEO, PPC & Growth | Dazzle Commerce",
    description: "eCommerce agency for New York brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Eastern hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency New York — SEO, PPC & Growth | Dazzle Commerce",
    description: "eCommerce agency for New York brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Eastern hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in New York, or do you work with New York brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a Manhattan address for the website. We are a remote-first team; calls, reporting and launch cover are scheduled around Eastern working hours, and the work happens in tools you can see. If an in-person New York studio is a hard requirement, we are not your agency."
  },
  {
    "q": "Why not hire a local agency we can walk into?",
    "a": "Sometimes you should — if weekly in-person creative production is the core of the work, local wins. If the work is search, store, media, marketplaces and retention, it happens in the same platforms from anywhere, and you are not funding anyone's Midtown rent. We would rather compete on the numbers than the address."
  },
  {
    "q": "We have a physical store and wholesale accounts. Does that complicate things?",
    "a": "It is the normal New York picture, and it is exactly where channel rules matter: price parity, who gets stock first, what marketplaces may carry, and how returns move between doors. We agree those rules at the start instead of discovering the conflict during a sale."
  },
  {
    "q": "How do sales tax and multi-state selling fit in?",
    "a": "We are not your tax adviser, but we make sure the store is configured for the obligations yours identifies — nexus states, collection settings, marketplace facilitator rules — and that reporting separates tax collected from revenue earned. Surprises here are expensive and entirely avoidable."
  },
  {
    "q": "Should a premium brand be on Amazon at all?",
    "a": "Sometimes yes, defensively: if resellers already list you, an owned, controlled presence usually beats pretending it is not happening. Sometimes the answer is a firm no. We look at who is selling you today, at what price, before recommending either way."
  },
  {
    "q": "Which platforms do you support?",
    "a": "Shopify and Shopify Plus, WooCommerce, BigCommerce and Adobe Commerce on the store side, and the major US marketplaces on the channel side. Each platform has its own page on this site with the detail of how we run it."
  },
  {
    "q": "Do you price and report in USD?",
    "a": "Yes. US engagements are scoped, invoiced and reported in dollars, with ad budgets, marketplace fees, shipping and returns in the same report, so contribution margin is one honest number."
  },
  {
    "q": "What size of brand do you work with?",
    "a": "Established brands doing meaningful volume that have outgrown a single-channel setup; we are a poor fit pre-launch with no demand signal yet. Work is retainer-based, scoped to the channels in play, with indicative ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve New York brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "eCommerce agency services for New York brands",
      serviceType: "eCommerce SEO, paid media, development and marketplace growth",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "City",
        name: "New York",
        containedInPlace: { "@type": "Country", name: "United States" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "eCommerce Agency New York", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a as string },
      })),
    },
  ],
};

const heroChecks = [
  "Search, store, marketplaces, media and retention under one accountable team",
  "Fashion, beauty, food and premium categories handled without discounting the brand away",
  "Northeast delivery speed used as an advantage, national shipping priced honestly",
  "Calls, reporting and launches scheduled around Eastern working hours"
];
const heroStats = [
  {
    "value": "9",
    "label": "Service lines",
    "icon": "fa-solid fa-store"
  },
  {
    "value": "USD",
    "label": "Pricing and reporting",
    "icon": "fa-solid fa-dollar-sign"
  }
];
const marketTiles = [
  {
    "value": "USD",
    "label": "Dollars, plainly",
    "sub": "Pricing, budgets and reporting in USD"
  },
  {
    "value": "East",
    "label": "Coast density",
    "sub": "A huge buyer base within short ground transit"
  },
  {
    "value": "Retail",
    "label": "On every corner",
    "sub": "Your store competes with the shop downstairs"
  },
  {
    "value": "Peak",
    "label": "Q4 and fashion weeks",
    "sub": "Seasonal moments planned, not improvised"
  }
];
const oppGroups = [
  {
    "title": "What New York gives a brand",
    "items": [
      "Dense, high-intent demand across the metro area and the wider Northeast",
      "Fashion, beauty, publishing and food ecosystems that create brands and credibility",
      "Wholesale, showroom and retail relationships an online store can build on",
      "Short ground transit to a large share of US buyers from Northeast fulfilment"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "Rents and salaries that punish any operation carrying unnecessary overhead",
      "Paid media auctions contested by every national brand in your category",
      "Shoppers who can get it today in person, and judge delivery accordingly",
      "Return-heavy premium categories where revenue flatters the real number"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "eCommerce SEO",
    "href": "/ecommerce-seo/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Collection and product visibility for national high-intent search, plus local and store-locator search where you have physical retail worth sending people to."
  },
  {
    "num": "02",
    "title": "eCommerce PPC",
    "href": "/ecommerce-ppc/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Paid search, shopping and social managed against contribution per order — essential where New York categories bid against the whole country for the same click."
  },
  {
    "num": "03",
    "title": "Store Design & Development",
    "href": "/ecommerce-development/",
    "icon": "fa-solid fa-code",
    "body": "Shopify, WooCommerce, BigCommerce and Adobe Commerce builds that look like a New York brand and load like a performance site, because you need both."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Testing on product pages, size and fit guidance, cart and checkout — where expensive traffic either converts or walks to a competitor's store."
  },
  {
    "num": "05",
    "title": "Marketplace Management",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "Amazon, Walmart and category marketplaces run with price and range discipline, so reach never quietly undercuts the flagship store or your wholesale accounts."
  },
  {
    "num": "06",
    "title": "Email & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Lifecycle flows built around seasons, drops and replenishment, so a costly first order from a paid click gets a second one you did not pay for."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Editorial-grade product content, lookbooks that actually sell, and ad creative tested as rigorously as the media it runs in."
  },
  {
    "num": "08",
    "title": "eCommerce Management",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-store",
    "body": "Catalogue, price architecture, promotional calendar and stock signals owned weekly across the storefront, marketplaces and wholesale-sensitive lines."
  }
];
const channels = [
  {
    "img": "/images/usa-channel-store.webp",
    "alt": "Miniature shopping cart beside a laptop representing a direct-to-consumer online store",
    "title": "Your own storefront",
    "body": "The flagship, whether or not you have a physical one: full price, full story, and the only channel whose customer data you own outright.",
    "links": [
      {
        "label": "Shopify",
        "href": "/shopify-agency/"
      },
      {
        "label": "Shopify Plus",
        "href": "/shopify-plus-agency/"
      },
      {
        "label": "WooCommerce",
        "href": "/woocommerce-agency/"
      },
      {
        "label": "Adobe Commerce",
        "href": "/adobe-commerce-agency/"
      }
    ]
  },
  {
    "img": "/images/usa-channel-market.webp",
    "alt": "Warehouse worker moving pallets of marketplace orders with a pallet jack",
    "title": "Marketplaces, on your terms",
    "body": "Where comparison happens and Amazon sets the delivery bar. Range and price chosen deliberately, especially when department stores also carry you.",
    "links": [
      {
        "label": "Amazon",
        "href": "/amazon-agency/"
      },
      {
        "label": "Walmart Marketplace",
        "href": "/walmart-marketplace-management/"
      },
      {
        "label": "eBay",
        "href": "/ebay-store-management/"
      },
      {
        "label": "TikTok Shop",
        "href": "/tiktok-shop-agency/"
      }
    ]
  },
  {
    "img": "/images/usa-acq-paid.webp",
    "alt": "Advertising performance dashboard on a laptop",
    "title": "Acquisition and retention",
    "body": "Paid and press attention buy volume at a known cost; search and lifecycle email bring that cost down. One target funds all of it.",
    "links": [
      {
        "label": "eCommerce SEO",
        "href": "/ecommerce-seo/"
      },
      {
        "label": "eCommerce PPC",
        "href": "/ecommerce-ppc/"
      },
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      },
      {
        "label": "All services",
        "href": "/services/"
      }
    ]
  }
];
const detailGroups = [
  {
    "img": "/images/usa-region-multilocation.webp",
    "alt": "Glass storefront of a multi-location retail business",
    "eyebrow": "STORE AND SITE",
    "title": "Retail downstairs, eCommerce everywhere",
    "body": "New York brands often run a shop, a showroom or wholesale doors alongside the site, and the channels quietly fight: different prices, stock held back, returns refused. We make them one business with several doors.",
    "bullets": [
      "Price and promotion rules agreed across store, site and wholesale",
      "Click-and-collect, local delivery or ship-from-store where the numbers support it",
      "Returns accepted where the customer actually is",
      "Local search and store pages that send footfall, not confusion"
    ],
    "links": [
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
      },
      {
        "label": "eCommerce SEO",
        "href": "/ecommerce-seo/"
      }
    ]
  },
  {
    "img": "/images/usa-region-fulfilment.webp",
    "alt": "Courier checking packages ready for nationwide shipping in a warehouse",
    "eyebrow": "THE PROMISE",
    "title": "Fast in the Northeast, honest everywhere else",
    "body": "From Northeast fulfilment you can reach a large share of US buyers quickly by ground — and then the map gets big. The promise has to change by zone instead of pretending California is next door.",
    "bullets": [
      "Transit windows quoted by region at product page and checkout",
      "Express and courier options priced to carry their own cost",
      "Free-shipping thresholds set from margin, not competitors' banners",
      "A western node or 3PL assessed when order geography justifies it"
    ],
    "links": [
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      },
      {
        "label": "eCommerce agency USA",
        "href": "/ecommerce-agency-usa/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin after shipping, returns and wholesale commitments, where demand really originates, and which channels are allowed to do what."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Store, listings, ad accounts, lifecycle programme and analytics — including whether GA4 and Search Console are telling you the truth."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan with an owner, a budget and an expected outcome per line, ordered so the fastest margin recovery lands first."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "One team on a single calendar across store, marketplaces, media, creative and lifecycle, timed around seasons and drops."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly reallocation against contribution margin, with cohort reviews instead of celebrating last month's revenue line."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "New regions, channels and categories added once the core is profitable and fulfilment can absorb them without breaking the promise."
  }
];
const whyCards = [
  {
    "icon": "fa-solid fa-circle-check",
    "title": "One accountable team",
    "body": "Search, store, marketplaces, media, creative and lifecycle under one plan, with one owner and one number to answer for.",
    "bullets": [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Brand and margin, both",
    "body": "We will not discount a premium brand into a commodity to make a dashboard look good — and we will not hide behind brand while margin leaks.",
    "bullets": [
      "Full-price sell-through tracked properly",
      "Returns inside every category number",
      "Promotion decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Eastern time",
    "body": "New York overhead is real, and you should not be paying ours. We work remotely, keep Eastern hours for calls and launches, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Drops and sales watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion and accessories",
    "body": "Season and drop trading, fit content that cuts returns, collection architecture for how people search, and marketplaces chosen to protect wholesale relationships.",
    "links": [
      {
        "label": "eCommerce SEO",
        "href": "/ecommerce-seo/"
      },
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      }
    ]
  },
  {
    "img": "/images/usa-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty and personal care",
    "body": "Ingredient and routine content that earns search, replenishment and subscription where the product supports it, and creative that sells on a product page.",
    "links": [
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      },
      {
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
      }
    ]
  },
  {
    "img": "/images/usa-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Food, drink and specialty retail",
    "body": "Subscription and gifting built properly, shipping rules for fragile or perishable ranges stated before checkout, and local demand turned into national orders.",
    "links": [
      {
        "label": "Shopify agency",
        "href": "/shopify-agency/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  }
];

export default function NewYorkAgencyPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero ecnyc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">New York &amp; the Northeast</Pill>
              <h1>eCommerce Agency New York, Without the Manhattan Overhead</h1>
              <p className="lead">We are a remote-first eCommerce agency working with brands in New York and across the Northeast — search, store, marketplaces, paid media and retention run as one programme. This city creates brands and then charges them handsomely to exist; our job is making the online business carry its weight, at full price wherever the brand allows.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ecnyc-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a New York growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecnyc-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-market.webp" alt="United States city skyline along the waterfront" width={1920} height={1280} priority />
              </div>
              <div className="ecnyc-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecnyc-hero-stat" key={s.label}>
                    <span className="ecnyc-hero-stat-icon">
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

      {/* 2. Local market */}
      <section className="section ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-globe" center>The New York Market</Pill>
            <h2>The Best Shop Window in America, Priced Accordingly</h2>
            <p className="lead">New York concentrates fashion, beauty, media, food and money in a few boroughs, with the wider Northeast a short truck ride away. Demand and credibility are close at hand; so are the country's most contested ad auctions and shoppers who can buy almost anything in person today.</p>
          </div>
          <div className="ecnyc-market-split">
            <div className="ecnyc-market-lists">
              {oppGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="check-list check-list-blue">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="ecnyc-market-img">
              <Image src="/images/usa-journey-discover.webp" alt="Shoppers checking their phones after browsing stores on a city street" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecnyc-market-stats">
            {marketTiles.map((s) => (
              <div className="ecnyc-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>eCommerce Services for New York Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the New York view; follow any card for the full method.</p>
          </div>
          <div className="ecnyc-service-grid">
            {services.map((s) => (
              <article className="ecnyc-service-card" key={s.num}>
                <div className="ecnyc-service-top">
                  <span className="ecnyc-service-num">{s.num}</span>
                  <span className="ecnyc-tile ecnyc-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecnyc-closing">Selling nationally rather than from one city? See our <Link href="/ecommerce-agency-usa/">eCommerce agency work across the USA</Link>, <Link href="/ecommerce-agency-los-angeles/">Los Angeles</Link>, <Link href="/ecommerce-agency-chicago/">Chicago</Link> and <Link href="/locations-we-serve/">every location we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Where New York Brands Win Revenue</h2>
            <p className="lead">A New York brand is usually running a flagship store online, marketplaces it half-trusts, and press, social and search demand feeding both — often with physical retail in the mix. We plan them as one system instead of rival budgets.</p>
          </div>
          <div className="ecnyc-channel-grid">
            {channels.map((c) => (
              <article className="ecnyc-channel-card" key={c.title}>
                <Image className="ecnyc-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecnyc-link-rows">
                  {c.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Detail */}
      <section className="section section-soft ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-truck-fast" center>Retail &amp; Delivery</Pill>
            <h2>Several Doors, One Business</h2>
            <p className="lead">Two constraints decide most New York engagements: channels that were never given rules for dealing with each other, and a delivery promise written for the Northeast but read in California. Both are fixable on paper before they cost money.</p>
          </div>
          <div className="ecnyc-deliv-grid">
            {detailGroups.map((g) => (
              <article className="ecnyc-deliv-card" key={g.title}>
                <Image className="ecnyc-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="ecnyc-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="ecnyc-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="ecnyc-closing">We do not run your shop floor or your warehouse. We make sure the website stops arguing with both.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every New York engagement. You always know which one you are in.</p>
          </div>
          <div className="ecnyc-step-grid">
            {steps.map((s) => (
              <article className="ecnyc-step-card" key={s.num}>
                <span className="ecnyc-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecnyc-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ecnyc-page">
        <div className="container">
          <div className="ecnyc-why-split">
            <div className="ecnyc-head ecnyc-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why New York Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="ecnyc-why-img">
              <Image src="/images/usa-insight-strategy.webp" alt="Team reviewing an eCommerce strategy in a conference room" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecnyc-why-grid">
            {whyCards.map((w) => (
              <article className="ecnyc-why-card" key={w.title}>
                <span className="ecnyc-tile ecnyc-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <ul className="check-list check-list-blue">
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ecnyc-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>New York Categories We Are Built For</h2>
            <p className="lead">The city’s brand economy has a shape — fashion, beauty, food and premium specialty retail — and these are the categories where our way of running eCommerce tends to pay fastest.</p>
          </div>
          <div className="ecnyc-channel-grid">
            {fits.map((c) => (
              <article className="ecnyc-channel-card" key={c.title}>
                <Image className="ecnyc-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecnyc-link-rows">
                  {c.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="section section-soft ecnyc-page">
        <div className="container">
          <div className="ecnyc-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions New York Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section ecnyc-page final-cta-blue ecnyc-cta">
        <div className="container">
          <h2>Ready to Grow Your New York Brand Properly?</h2>
          <p className="lead">Tell us what you sell, which channels and doors you run, and where growth feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a New York growth call
            </Link>
            <Link className="btn" href="/pricing/">
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

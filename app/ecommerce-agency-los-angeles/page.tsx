import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/ecommerce-agency-los-angeles/";

export const metadata: Metadata = {
  title: "eCommerce Agency Los Angeles — SEO, PPC, Growth | Dazzle Commerce",
  description: "eCommerce agency for Los Angeles brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Pacific hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Los Angeles — SEO, PPC, Growth | Dazzle Commerce",
    description: "eCommerce agency for Los Angeles brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Pacific hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Los Angeles — SEO, PPC, Growth | Dazzle Commerce",
    description: "eCommerce agency for Los Angeles brands: SEO, paid media, Shopify and marketplace growth, CRO and retention, run remotely around Pacific hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have a Los Angeles office, or do you work with LA brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent an address for the website. We are a remote-first team; calls, reporting and launch cover are scheduled around Pacific working hours, and all the work happens in tools you can see. If an in-person LA studio is a hard requirement, we are not your agency."
  },
  {
    "q": "How do time zones work day to day?",
    "a": "Your working day is the reference point. Standing calls, reporting and anything time-sensitive — a drop, a sale, a marketplace issue — are covered in Pacific hours, with written updates in between so nothing waits on a meeting to move."
  },
  {
    "q": "Do you price and report in USD?",
    "a": "Yes. US engagements are scoped, invoiced and reported in dollars, with ad budgets, marketplace fees, shipping and returns all in the same currency and the same report, so contribution margin is one honest number."
  },
  {
    "q": "We get creator and social traffic but it does not convert. Can you help?",
    "a": "That is one of the most common LA briefs we see. Usually the traffic is fine and the landing experience is not: slow templates, product pages that assume prior knowledge, shipping revealed too late. We fix the pages, prepare for spikes, and build capture and retention so the audience becomes a list you own."
  },
  {
    "q": "Should we lead with our own store or with Amazon and Walmart?",
    "a": "It depends on category and margin. Marketplaces buy reach and speed; your store buys margin and data. We model fees, shipping and returns on both before recommending a lead channel, and most established LA brands end up running both deliberately."
  },
  {
    "q": "Can you help with nationwide shipping from one California warehouse?",
    "a": "We do not run the warehouse, but we do the commercial half: zone-based thresholds, honest transit windows by region, express pricing, and the numbers on when a second node or 3PL starts to pay. The promise on the site then matches what operations can do."
  },
  {
    "q": "Which platforms do you support?",
    "a": "Shopify and Shopify Plus, WooCommerce, BigCommerce and Adobe Commerce on the store side, and the major US marketplaces on the channel side. Each platform has its own page on this site with the detail of how we run it."
  },
  {
    "q": "What size of brand do you work with, and how is it priced?",
    "a": "Established brands doing meaningful volume that have outgrown a single-channel setup; we are a poor fit pre-launch with no demand signal yet. Work is retainer-based, scoped to the channels and service lines in play, with indicative ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve Los Angeles brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "eCommerce agency services for Los Angeles brands",
      serviceType: "eCommerce SEO, paid media, development and marketplace growth",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "City",
        name: "Los Angeles",
        containedInPlace: { "@type": "Country", name: "United States" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "eCommerce Agency Los Angeles", item: PAGE_URL },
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
  "One team across search, store, marketplaces, paid media and retention",
  "Fashion, beauty, wellness and creator-led categories understood properly",
  "West Coast fulfilment and nationwide delivery treated as growth decisions",
  "Calls, reporting and launches scheduled around Pacific working hours"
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
    "value": "West",
    "label": "Coast fulfilment",
    "sub": "Transit windows quoted honestly by zone"
  },
  {
    "value": "Peak",
    "label": "Q4 and beyond",
    "sub": "Black Friday, gifting and category seasons"
  },
  {
    "value": "DTC",
    "label": "Plus marketplaces",
    "sub": "Your store first, channels around it"
  }
];
const oppGroups = [
  {
    "title": "What Los Angeles gives a brand",
    "items": [
      "Deep apparel, beauty, wellness, food and home categories with national pull",
      "Creator, entertainment and retail culture that generates demand other cities pay for",
      "Port and warehouse infrastructure that suits imported and private-label ranges",
      "A large local buyer base before you ever ship a box east"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "Some of the most contested paid social and search auctions in the country",
      "Nationwide delivery from one West Coast warehouse, with East Coast transit to explain",
      "Return-heavy categories where headline revenue flatters the real number",
      "Marketplace and big-box expectations on price, speed and free shipping"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "eCommerce SEO",
    "href": "/ecommerce-seo/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Category, collection and product-page visibility for high-intent national search, plus the technical work that keeps a large catalogue indexable as it grows."
  },
  {
    "num": "02",
    "title": "eCommerce PPC",
    "href": "/ecommerce-ppc/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Paid search, shopping, social and retail media managed against contribution per order — essential in auctions where LA categories bid against the whole country."
  },
  {
    "num": "03",
    "title": "Store Design & Development",
    "href": "/ecommerce-development/",
    "icon": "fa-solid fa-code",
    "body": "Shopify, WooCommerce, BigCommerce and Adobe Commerce builds and rebuilds, integrations, speed and accessibility, with templates designed to be traded, not admired."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Research-led testing on product pages, cart, checkout, shipping choice and returns policy — where creator-driven traffic either converts or evaporates."
  },
  {
    "num": "05",
    "title": "Marketplace Management",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "Listing quality, buy-box health, retail media and account operations across Amazon, Walmart, eBay, Etsy and TikTok Shop, priced so channels never undercut the store."
  },
  {
    "num": "06",
    "title": "Email & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Welcome, recovery, replenishment and winback flows built around how often your category is actually re-bought, so expensive first orders get a second."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Product imagery direction, listing content, video and ad creative that survives the jump from a social feed to a product page without losing the sale."
  },
  {
    "num": "08",
    "title": "eCommerce Management",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-store",
    "body": "Catalogue, price architecture, promotional calendar and stock signals owned every week across the storefront and every marketplace account you hold."
  }
];
const channels = [
  {
    "img": "/images/usa-channel-store.webp",
    "alt": "Miniature shopping cart beside a laptop representing a direct-to-consumer online store",
    "title": "Your own storefront",
    "body": "Where the margin is, and the only channel whose customer data you own. We handle the platform, merchandising, checkout and the build work behind all three.",
    "links": [
      {
        "label": "Shopify",
        "href": "/shopify-agency/"
      },
      {
        "label": "WooCommerce",
        "href": "/woocommerce-agency/"
      },
      {
        "label": "BigCommerce",
        "href": "/bigcommerce-agency/"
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
    "title": "Marketplaces US shoppers use",
    "body": "Where comparison and a growing share of discovery happen, and where Amazon sets the delivery expectation your store is judged against. Run as an owned channel, not a side listing.",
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
      },
      {
        "label": "All marketplaces",
        "href": "/marketplace-management-marketing/"
      }
    ]
  },
  {
    "img": "/images/usa-channel-acq.webp",
    "alt": "Laptop showing an eCommerce analytics dashboard with live performance data",
    "title": "Acquisition and retention",
    "body": "Paid and creator attention buys volume at a known cost; earned search and lifecycle email bring that cost down over time. We fund all of it from one target.",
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
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
      }
    ]
  }
];
const detailGroups = [
  {
    "img": "/images/usa-region-fulfilment.webp",
    "alt": "Courier checking packages ready for nationwide shipping in a warehouse",
    "eyebrow": "THE PROMISE",
    "title": "A West Coast promise you can hold",
    "body": "One warehouse in Southern California can serve the country well, but not with one flat shipping rate and one optimistic transit claim. Zones, cut-offs and thresholds have to reflect where the boxes really go.",
    "bullets": [
      "Zone and weight-based thresholds instead of one national free-shipping line",
      "Transit windows quoted by region, East Coast included, without apology",
      "Express options priced so they carry their own cost",
      "A second node or 3PL assessed on numbers when volume justifies it"
    ],
    "links": [
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
      },
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      }
    ]
  },
  {
    "img": "/images/usa-journey-discover.webp",
    "alt": "Shoppers checking their phones after browsing stores on a city street",
    "eyebrow": "THE SPIKE",
    "title": "Turning attention into orders",
    "body": "A creator post, a placement or a retail launch sends a surge of first-time visitors to pages built for regulars. We prepare the store for the spike, then keep the customers it brings.",
    "bullets": [
      "Landing and product pages ready before the moment, not after it",
      "Stock, waitlist and back-in-stock flows for sell-out ranges",
      "Capture and welcome flows that convert browsers into a list you own",
      "Retargeting and search cover while demand is warm"
    ],
    "links": [
      {
        "label": "eCommerce PPC",
        "href": "/ecommerce-ppc/"
      },
      {
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin after shipping and returns, inventory reality, channel mix and where demand really originates — not a tactic list in search of a problem."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Store, listings, ad accounts, lifecycle programme and analytics, including whether GA4 and Search Console are telling you the truth."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan with an owner, a budget and an expected outcome per line, ordered so the fastest margin recovery lands first."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "One team on a single calendar across store, marketplaces, media, creative and lifecycle — not five channel plans stapled together monthly."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly reallocation against contribution margin, with a monthly review that looks at cohorts rather than last month's revenue line."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "New regions, channels and categories added once the core is profitable and the operation — warehouse included — can absorb them."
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
    "title": "Margin-first reporting",
    "body": "Contribution after shipping, returns and marketplace fees, in USD — not revenue and a ROAS figure that flatters whichever platform reported it.",
    "bullets": [
      "Shipping zones and returns inside the numbers",
      "Cohort value by channel and first product",
      "Budget decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Pacific time",
    "body": "We will not pretend to an office we do not have. We work remotely, keep Pacific working hours for calls and launches, and put the saving into senior time on your account.",
    "bullets": [
      "Calls and reporting in your working day",
      "Drops and launches watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Apparel and accessories",
    "body": "Fit and fabric content that cuts returns, collection architecture for how people search, drop trading that holds up, and marketplaces chosen to protect the brand.",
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
    "body": "Routine and ingredient content that earns search, subscription and replenishment where the product supports it, and creative that works on a product page, not only in a feed.",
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
    "img": "/images/usa-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Wellness, food and home",
    "body": "Compliant, useful product content, bundles and subscriptions priced from margin, and shipping rules for heavy, fragile or perishable ranges stated before checkout.",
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

export default function LosAngelesAgencyPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero ecla-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Los Angeles &amp; Southern California</Pill>
              <h1>eCommerce Agency Los Angeles, Built for Brands That Ship</h1>
              <p className="lead">We are a remote-first eCommerce agency working with brands in Los Angeles and across Southern California — search, store, marketplaces, paid media and retention run as one programme. LA builds brands the rest of the country wants to buy; our job is the less glamorous half, making sure the store, the listings and the delivery promise convert that attention profitably.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ecla-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book an LA growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecla-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-market.webp" alt="United States city skyline along the waterfront" width={1920} height={1280} priority />
              </div>
              <div className="ecla-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecla-hero-stat" key={s.label}>
                    <span className="ecla-hero-stat-icon">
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
      <section className="section ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-globe" center>The Los Angeles Market</Pill>
            <h2>Where Brands Are Made, and Margins Are Tested</h2>
            <p className="lead">Los Angeles sits at the crossing of apparel, beauty, entertainment and one of the country's great import gateways. Attention is comparatively easy to earn here; profitable, repeatable orders are not. The brands that stall usually have the audience already and a store, feed or fulfilment setup that leaks it.</p>
          </div>
          <div className="ecla-market-split">
            <div className="ecla-market-lists">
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
            <div className="ecla-market-img">
              <Image src="/images/usa-exp-inbound.webp" alt="Container ships being unloaded at a major import terminal" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecla-market-stats">
            {marketTiles.map((s) => (
              <div className="ecla-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>eCommerce Services for Los Angeles Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Los Angeles view; follow any card for the full method.</p>
          </div>
          <div className="ecla-service-grid">
            {services.map((s) => (
              <article className="ecla-service-card" key={s.num}>
                <div className="ecla-service-top">
                  <span className="ecla-service-num">{s.num}</span>
                  <span className="ecla-tile ecla-tile-blue">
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
          <p className="ecla-closing">Selling nationally rather than from one city? Our <Link href="/ecommerce-agency-usa/">eCommerce agency work across the USA</Link> covers the countrywide picture, and every market we cover is listed under <Link href="/locations-we-serve/">locations we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Where Los Angeles Brands Win Revenue</h2>
            <p className="lead">An LA brand is usually running three layers at once: a direct store with the story, marketplaces with the reach, and social and search demand feeding both. We plan them as one system instead of three budgets.</p>
          </div>
          <div className="ecla-channel-grid">
            {channels.map((c) => (
              <article className="ecla-channel-card" key={c.title}>
                <Image className="ecla-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecla-link-rows">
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
      <section className="section section-soft ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-truck-fast" center>Delivery &amp; Demand</Pill>
            <h2>Shipping East, Selling Everywhere</h2>
            <p className="lead">Two constraints decide most LA engagements: a delivery promise made from the West Coast to a national audience, and demand that arrives in spikes from social and retail moments. Both are plannable.</p>
          </div>
          <div className="ecla-deliv-grid">
            {detailGroups.map((g) => (
              <article className="ecla-deliv-card" key={g.title}>
                <Image className="ecla-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="ecla-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="ecla-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="ecla-closing">We do not run your warehouse or book your creators. We make sure the store converts what both of them send it.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">
              Six steps, in this order, on every engagement. You always know
              which one you are in.
            </p>
          </div>
          <div className="ecla-step-grid">
            {steps.map((s) => (
              <article className="ecla-step-card" key={s.num}>
                <span className="ecla-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecla-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ecla-page">
        <div className="container">
          <div className="ecla-why-split">
            <div className="ecla-head ecla-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why Los Angeles Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="ecla-why-img">
              <Image src="/images/usa-whyus.webp" alt="eCommerce strategists brainstorming a growth plan around a meeting table" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecla-why-grid">
            {whyCards.map((w) => (
              <article className="ecla-why-card" key={w.title}>
                <span className="ecla-tile ecla-tile-blue">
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
          <p className="ecla-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>Los Angeles Categories We Are Built For</h2>
            <p className="lead">The city's brand economy has a shape, and so does our experience. These are the categories where our way of running eCommerce tends to pay fastest.</p>
          </div>
          <div className="ecla-channel-grid">
            {fits.map((c) => (
              <article className="ecla-channel-card" key={c.title}>
                <Image className="ecla-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecla-link-rows">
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
      <section className="section section-soft ecla-page">
        <div className="container">
          <div className="ecla-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions Los Angeles Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section ecla-page final-cta-blue ecla-cta">
        <div className="container">
          <h2>Ready to Grow Your Los Angeles Brand Properly?</h2>
          <p className="lead">Tell us what you sell, which channels you run and where growth feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book an LA growth call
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

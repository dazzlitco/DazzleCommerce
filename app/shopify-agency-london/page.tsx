import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/shopify-agency-london/";

export const metadata: Metadata = {
  title: "Shopify Agency London — Design, SEO & Growth | Dazzle Commerce",
  description: "Shopify agency for London brands: store design and development, Shopify SEO, CRO, paid media and retention, run remotely around UK working hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Shopify Agency London — Design, SEO & Growth | Dazzle Commerce",
    description: "Shopify agency for London brands: store design and development, Shopify SEO, CRO, paid media and retention, run remotely around UK working hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Agency London — Design, SEO & Growth | Dazzle Commerce",
    description: "Shopify agency for London brands: store design and development, Shopify SEO, CRO, paid media and retention, run remotely around UK working hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have a London office, or do you work with London brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a postcode for the website. We are a remote-first team; calls, reporting and launch cover are scheduled around UK working hours, and the work itself — theme, search, media, retention — is all done in tools you can see. If a physical London studio is a hard requirement, we are not your agency."
  },
  {
    "q": "How is this different from your eCommerce agency London page?",
    "a": "That page covers London brands across every platform and channel. This one is Shopify-only: theme and app architecture, collection SEO, Plus checkout, feeds and the trading detail specific to a Shopify store. If Shopify is your storefront, start here; if you are choosing a platform or running several, start there."
  },
  {
    "q": "Do you work on Shopify Plus as well as standard Shopify?",
    "a": "Yes. Most London brands we meet are on standard plans and do not yet need Plus; we will tell you when checkout extensibility, multiple stores or wholesale tooling genuinely justify the step up, and we build for Plus when they do."
  },
  {
    "q": "Can you quote and report in GBP?",
    "a": "Yes. Engagements for UK brands can be scoped, invoiced and reported in pounds, with VAT treatment agreed up front rather than discovered on the first invoice. Your store reporting stays in GBP too, with delivery and returns cost inside the numbers."
  },
  {
    "q": "Will you rebuild our theme or improve the one we have?",
    "a": "Whichever the audit supports. A rebuild is justified when the theme blocks speed, templates or search architecture; plenty of stores need an app clear-out, new collection and product templates and better merchandising instead. We price both honestly before recommending one."
  },
  {
    "q": "Can you migrate us to Shopify from another platform?",
    "a": "Yes — from WooCommerce, Magento or Adobe Commerce, BigCommerce and older bespoke builds. Redirect mapping, catalogue and customer data, and search equity protection are planned before design starts, because a pretty migration that loses rankings is an expensive one."
  },
  {
    "q": "Do you also run Amazon.co.uk and other marketplaces alongside Shopify?",
    "a": "We do, with Shopify kept as the source of truth for catalogue and stock. Marketplace pricing and range are decided deliberately, so channels add reach without quietly undercutting the store that owns the customer relationship."
  },
  {
    "q": "What size of London brand do you usually work with, and how is it priced?",
    "a": "Established brands with real demand that have outgrown a freelancer-and-apps setup; we are a poor fit pre-launch. Work is retainer-based, scoped to the service lines in play, with indicative ranges on our pricing page and a clear list of what is included."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve London brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Shopify agency services for London brands",
      serviceType: "Shopify design, development and eCommerce growth",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "City",
        name: "London",
        containedInPlace: { "@type": "Country", name: "United Kingdom" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "Shopify Agency London", item: PAGE_URL },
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
  "Shopify and Shopify Plus design, development and ongoing improvement",
  "Collection and product-page SEO for competitive UK search terms",
  "GBP pricing, VAT-inclusive display and UK delivery logic handled properly",
  "Calls, reporting and launches scheduled around UK working hours"
];
const heroStats = [
  {
    "value": "9",
    "label": "Service lines",
    "icon": "fa-solid fa-store"
  },
  {
    "value": "GBP",
    "label": "Pricing and reporting",
    "icon": "fa-solid fa-sterling-sign"
  }
];
const marketTiles = [
  {
    "value": "GBP",
    "label": "Pounds, not conversions",
    "sub": "VAT-inclusive prices UK shoppers expect"
  },
  {
    "value": "Plus",
    "label": "Shopify and Shopify Plus",
    "sub": "Checkout extensibility where it earns its keep"
  },
  {
    "value": "Peak",
    "label": "October to December",
    "sub": "Black Friday readiness planned months ahead"
  },
  {
    "value": "UK",
    "label": "Delivery logic",
    "sub": "Cut-offs, lockers and honest transit windows"
  }
];
const oppGroups = [
  {
    "title": "What London gives a Shopify brand",
    "items": [
      "Dense demand that makes next-day, same-day and collection options realistic",
      "Fashion, beauty, food, home and wellness categories with deep online buying habits",
      "A shopper base comfortable buying direct from brands, not only from marketplaces",
      "A natural launchpad for the rest of the UK, then Europe and beyond"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "Paid clicks priced by the most competitive auctions in the country",
      "Delivery and returns expectations set by Amazon and the largest national retailers",
      "High return rates in apparel and footwear eating into headline revenue",
      "Rising app and theme sprawl that quietly slows the storefront down"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "Shopify Development",
    "href": "/shopify-development-services/",
    "icon": "fa-solid fa-code",
    "body": "Theme builds and rebuilds, custom sections, app integrations, speed work and the unglamorous fixes that stop a growing catalogue breaking its own templates."
  },
  {
    "num": "02",
    "title": "Shopify SEO",
    "href": "/shopify-seo-agency/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Collection architecture, faceted-navigation control, product-page copy and internal linking, so the pages that carry revenue are the pages Google can actually index."
  },
  {
    "num": "03",
    "title": "Store Design & UX",
    "href": "/ecommerce-web-design/",
    "icon": "fa-solid fa-pen-ruler",
    "body": "Homepage, collection and product templates designed around how your category is really shopped, not around a theme demo with your logo dropped in."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Research-led testing on product pages, cart, checkout, delivery choice and returns policy — the screens where London shoppers decide in seconds."
  },
  {
    "num": "05",
    "title": "eCommerce PPC",
    "href": "/ecommerce-ppc/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Paid search, shopping and social managed against contribution per order, with product feeds cleaned up in Shopify before a penny of budget moves."
  },
  {
    "num": "06",
    "title": "Email & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Welcome, browse and cart recovery, replenishment and winback flows timed to how often your category is genuinely re-bought."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Product imagery direction, collection copy, buying guides and ad creative, so what arrives at the door matches what the listing promised."
  },
  {
    "num": "08",
    "title": "Store Management",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-store",
    "body": "Catalogue, price architecture, promotions, app stack and trading calendar owned week to week, instead of revisited only when something breaks."
  }
];
const channels = [
  {
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Storefront product page for a canvas backpack open on a laptop beside a notebook",
    "title": "Your Shopify store",
    "body": "Where the margin and the customer data live. We own the theme, templates, merchandising, search and filtering, and the development backlog behind all of it.",
    "links": [
      {
        "label": "Shopify agency",
        "href": "/shopify-agency/"
      },
      {
        "label": "Shopify development services",
        "href": "/shopify-development-services/"
      },
      {
        "label": "Shopify SEO agency",
        "href": "/shopify-seo-agency/"
      },
      {
        "label": "eCommerce web design",
        "href": "/ecommerce-web-design/"
      }
    ]
  },
  {
    "img": "/images/lon-channel-market.webp",
    "alt": "Storage shelves full of boxes ready for marketplace fulfilment",
    "title": "Marketplaces around it",
    "body": "Amazon.co.uk, eBay, Etsy and TikTok Shop where they fit the category — listings fed from Shopify, priced deliberately, and never allowed to undercut the store by accident.",
    "links": [
      {
        "label": "Amazon",
        "href": "/amazon-agency/"
      },
      {
        "label": "eBay",
        "href": "/ebay-store-management/"
      },
      {
        "label": "Etsy",
        "href": "/etsy-shop-management/"
      },
      {
        "label": "TikTok Shop",
        "href": "/tiktok-shop-agency/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  },
  {
    "img": "/images/lon-channel-acq.webp",
    "alt": "Tablet showing an eCommerce web analytics dashboard",
    "title": "Demand and retention",
    "body": "Earned search to bring acquisition cost down over time, paid media for volume at a known cost, and lifecycle email so the first order is not the only one.",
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
    "img": "/images/shopify-hero.webp",
    "alt": "Person shopping online with a laptop and payment card",
    "eyebrow": "BUILD",
    "title": "A faster, cleaner storefront",
    "body": "We start by removing things. Duplicate apps, abandoned scripts and theme workarounds cost speed on every page, and speed is conversion on mobile connections across the capital.",
    "bullets": [
      "App and script audit, with replacements built into the theme where sensible",
      "Collection, filtering and search that survive a growing catalogue",
      "Core Web Vitals, accessibility and template consistency",
      "Shopify Plus checkout customisation only where it changes an outcome"
    ],
    "links": [
      {
        "label": "Shopify development services",
        "href": "/shopify-development-services/"
      },
      {
        "label": "eCommerce development",
        "href": "/ecommerce-development/"
      }
    ]
  },
  {
    "img": "/images/lon-delivery-promise.webp",
    "alt": "Driver arranging parcels inside a delivery van",
    "eyebrow": "TRADE",
    "title": "UK delivery and returns, on the page",
    "body": "London shoppers compare your promise with next-day as standard. Cut-offs, thresholds, locker and collection options and a returns policy priced deliberately all belong on the product page, not buried in a footer.",
    "bullets": [
      "Dispatch cut-offs and transit windows quoted honestly by region",
      "Free-delivery thresholds set from margin, not copied from a competitor",
      "Returns process and policy that protect repeat purchase",
      "Post-delivery flows that turn a good experience into a second order"
    ],
    "links": [
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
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
    "body": "Your margin after delivery and returns, your catalogue, your app stack and where orders actually come from — before anyone proposes a redesign."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Theme, speed, collection architecture, search visibility, feeds, lifecycle flows and whether GA4 and Search Console are telling you the truth."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan with an owner, a budget and an expected outcome per line, ordered so the fastest margin recovery lands first."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "Development, SEO, creative, media and retention on one calendar, so a launch is never waiting on another agency's ticket queue."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly trading decisions against contribution margin, and a monthly review that looks at cohorts rather than last month's revenue line."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "The rest of the UK, new channels and new categories, added once the London core is profitable and the store can absorb them."
  }
];
const whyCards = [
  {
    "icon": "fa-solid fa-code",
    "title": "Developers and marketers, one team",
    "body": "The people who build the template sit with the people who have to rank and convert it, so nothing ships that growth then has to work around.",
    "bullets": [
      "No handover between a dev shop and a marketing agency",
      "One backlog, one roadmap, one reporting pack",
      "Senior people on the account, not just the pitch"
    ]
  },
  {
    "icon": "fa-solid fa-sterling-sign",
    "title": "Margin-first, in pounds",
    "body": "We report contribution after delivery, returns and app costs, in GBP — not just revenue and a ROAS number that flatters the ad account.",
    "bullets": [
      "Returns cost inside the numbers, not beside them",
      "Cohort value by channel and first product",
      "Budget decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on UK time",
    "body": "We will not pretend to an office we do not have. We work remotely, keep UK working hours for calls and launches, and put the saving into senior time on your store.",
    "bullets": [
      "Calls and reporting in your working day",
      "Launches watched live, not discovered next morning",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion and accessories",
    "body": "Size, colour and fit content that cuts returns, collection pages built for how people actually search, and drop and sale trading that does not melt the theme.",
    "links": [
      {
        "label": "Shopify SEO agency",
        "href": "/shopify-seo-agency/"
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
    "title": "Beauty, wellness and supplements",
    "body": "Subscription and replenishment logic, ingredient and routine content that earns search, and retention flows timed to real consumption rather than a generic thirty days.",
    "links": [
      {
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
      },
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      }
    ]
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "Business owner packing footwear for an online order",
    "title": "Home, food and specialist retail",
    "body": "Bulky, fragile or perishable delivery rules expressed clearly in Shopify, buying guides that do the showroom's job, and marketplaces added only where margin survives.",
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

export default function ShopifyAgencyLondonPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero shlon-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">London &amp; the South East</Pill>
              <h1>Shopify Agency London, Built Around the Store</h1>
              <p className="lead">We are a remote-first Shopify agency working with brands in London and the South East — design and development, search, conversion, paid media and retention run as one programme around a single storefront. This page is the Shopify-specific view: if your store lives on Shopify or Shopify Plus, everything below is about making that store earn more.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shlon-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Shopify growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shlon-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/lon-hero.webp" alt="London skyline across the City financial district" width={1920} height={1280} priority />
              </div>
              <div className="shlon-hero-stats">
                {heroStats.map((s) => (
                  <div className="shlon-hero-stat" key={s.label}>
                    <span className="shlon-hero-stat-icon">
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
      <section className="section shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-globe" center>The London Market</Pill>
            <h2>A Crowded Capital, a Store That Has to Do the Work</h2>
            <p className="lead">London concentrates the UK's densest buyer population, its most contested advertising auctions and a very deep bench of competing brands in almost every category. That combination punishes a slow, generic Shopify theme quickly — and rewards a store whose collections rank, whose product pages answer the delivery question, and whose checkout never surprises anyone.</p>
          </div>
          <div className="shlon-market-split">
            <div className="shlon-market-lists">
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
            <div className="shlon-market-img">
              <Image src="/images/lon-tower-bridge.webp" alt="Tower Bridge over the River Thames in London" width={1920} height={1280} />
            </div>
          </div>
          <div className="shlon-market-stats">
            {marketTiles.map((s) => (
              <div className="shlon-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>Shopify Services for London Brands</h2>
            <p className="lead">Eight service lines, all pointed at one storefront rather than scattered across platforms. Follow any card for the full method behind it.</p>
          </div>
          <div className="shlon-service-grid">
            {services.map((s) => (
              <article className="shlon-service-card" key={s.num}>
                <div className="shlon-service-top">
                  <span className="shlon-service-num">{s.num}</span>
                  <span className="shlon-tile shlon-tile-blue">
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
          <p className="shlon-closing">Running more than Shopify — WooCommerce, Adobe Commerce or a marketplace-led model? Our broader <Link href="/ecommerce-agency-london/">eCommerce agency page for London</Link> covers the multi-platform picture; this page stays deliberately Shopify-only.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>One Storefront, Everywhere It Sells</h2>
            <p className="lead">A London Shopify store rarely sells only through its own checkout. We plan the store, the marketplace layer and the demand that feeds both as one system, with Shopify as the source of truth for catalogue and stock.</p>
          </div>
          <div className="shlon-channel-grid">
            {channels.map((c) => (
              <article className="shlon-channel-card" key={c.title}>
                <Image className="shlon-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="shlon-link-rows">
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
      <section className="section section-soft shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-truck-fast" center>Inside the Store</Pill>
            <h2>The Shopify Work London Brands Usually Need First</h2>
            <p className="lead">Most stores that come to us are not broken; they are carrying two or three years of apps, theme edits and catalogue growth that nobody has audited as a whole. These are the two halves of fixing that.</p>
          </div>
          <div className="shlon-deliv-grid">
            {detailGroups.map((g) => (
              <article className="shlon-deliv-card" key={g.title}>
                <Image className="shlon-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="shlon-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="shlon-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="shlon-closing">We do not run your warehouse or your couriers. We make sure the promise Shopify shows the customer is one your operation can keep.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">
              Six steps, in this order, on every engagement. You always know
              which one you are in.
            </p>
          </div>
          <div className="shlon-step-grid">
            {steps.map((s) => (
              <article className="shlon-step-card" key={s.num}>
                <span className="shlon-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shlon-closing">Expanding beyond the capital? See our <Link href="/ecommerce-agency-uk/">eCommerce agency work across the UK</Link> and every <Link href="/locations-we-serve/">location we serve</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shlon-page">
        <div className="container">
          <div className="shlon-why-split">
            <div className="shlon-head shlon-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why London Shopify Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="shlon-why-img">
              <Image src="/images/lon-whyus.webp" alt="Business team meeting in a modern office" width={1920} height={1280} />
            </div>
          </div>
          <div className="shlon-why-grid">
            {whyCards.map((w) => (
              <article className="shlon-why-card" key={w.title}>
                <span className="shlon-tile shlon-tile-blue">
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
          <p className="shlon-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>London Categories We Are Built For</h2>
            <p className="lead">Shopify suits some catalogues far better than others. These are the London brand shapes where the platform, and our way of running it, tend to pay.</p>
          </div>
          <div className="shlon-channel-grid">
            {fits.map((c) => (
              <article className="shlon-channel-card" key={c.title}>
                <Image className="shlon-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="shlon-link-rows">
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
      <section className="section section-soft shlon-page">
        <div className="container">
          <div className="shlon-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions London Shopify Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section shlon-page final-cta-blue shlon-cta">
        <div className="container">
          <h2>Ready to Make Your London Shopify Store Earn More?</h2>
          <p className="lead">Tell us what you sell, which Shopify plan you are on and where the store feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Shopify growth call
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

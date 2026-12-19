import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/ecommerce-agency-texas/";

export const metadata: Metadata = {
  title: "eCommerce Agency Texas — SEO, PPC & Growth | Dazzle Commerce",
  description: "eCommerce agency for Texas brands in Austin, Dallas and Houston: SEO, paid media, Shopify, marketplaces and retention, run remotely on Central hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Texas — SEO, PPC & Growth | Dazzle Commerce",
    description: "eCommerce agency for Texas brands in Austin, Dallas and Houston: SEO, paid media, Shopify, marketplaces and retention, run remotely on Central hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Texas — SEO, PPC & Growth | Dazzle Commerce",
    description: "eCommerce agency for Texas brands in Austin, Dallas and Houston: SEO, paid media, Shopify, marketplaces and retention, run remotely on Central hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in Texas, or do you work with Texas brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent an Austin address for the website. We are a remote-first team; calls, reporting and launch cover are scheduled around Central working hours, and the work happens in tools you can see. If an in-person Texas studio is a hard requirement, we are not your agency."
  },
  {
    "q": "We are in Houston, not Austin. Does this page still apply?",
    "a": "Yes — deliberately. Texas is several economies: Austin technology and consumer brands, Dallas–Fort Worth retail and distribution, Houston energy, ports and industry, San Antonio and everywhere between. The method is the same; the categories, buyers and freight map are what change, and we plan for yours."
  },
  {
    "q": "Can you handle B2B and consumer selling in one store?",
    "a": "Usually, with rules: trade pricing behind login, quote and reorder flows for accounts, and a public store that never undercuts dealers. Occasionally two stores are cleaner. The platform decision follows your buyers and catalogue, not a preference of ours."
  },
  {
    "q": "How should we price shipping across a state this size?",
    "a": "By zone and weight, with thresholds set from margin rather than a competitor's banner. Texas distances punish flat rates in both directions, and national orders add another map on top. We model order geography before touching the checkout."
  },
  {
    "q": "Summer heat damages our product. Can eCommerce do anything about that?",
    "a": "More than most brands expect: shipping-day rules, packaging and ice options at checkout, honest seasonal messaging, warehouse placement, and pausing the lanes that reliably cook the product. The store cannot change August, but it can stop promising what August will not allow."
  },
  {
    "q": "Which platforms do you support?",
    "a": "Shopify and Shopify Plus, WooCommerce, BigCommerce and Adobe Commerce on the store side, and the major US marketplaces on the channel side. Each platform has its own page on this site with the detail of how we run it."
  },
  {
    "q": "Do you price and report in USD?",
    "a": "Yes. US engagements are scoped, invoiced and reported in dollars, with ad budgets, marketplace fees, freight and returns in the same report, so contribution margin is one honest number."
  },
  {
    "q": "What size of company do you work with?",
    "a": "Established brands, manufacturers and distributors doing meaningful volume that have outgrown a single channel. Work is retainer-based, scoped to the channels in play, with indicative ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve Texas brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "eCommerce agency services for Texas brands",
      serviceType: "eCommerce SEO, paid media, development and marketplace growth",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "State",
        name: "Texas",
        containedInPlace: { "@type": "Country", name: "United States" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "eCommerce Agency Texas", item: PAGE_URL },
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
  "One team for Austin, Dallas, Houston and everywhere your trucks actually go",
  "Consumer, B2B and marketplace channels run without fighting each other",
  "Heat, distance and delivery promises treated as operating facts",
  "Calls, reporting and launches scheduled around Central working hours"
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
    "value": "3",
    "label": "Major metros",
    "sub": "Austin, Dallas–Fort Worth and Houston"
  },
  {
    "value": "Big",
    "label": "Distances, priced",
    "sub": "Zones and thresholds for a very large state"
  },
  {
    "value": "B2B",
    "label": "Plus consumer",
    "sub": "Energy, industrial and DTC in one plan"
  }
];
const oppGroups = [
  {
    "title": "What Texas gives a brand",
    "items": [
      "Several large metros in one state — Austin, Dallas–Fort Worth, Houston, San Antonio",
      "Ports, highways, air cargo and warehouse space built for serious distribution",
      "Energy, industrial, food, retail and technology economies side by side",
      "A home market big enough to prove a brand before it goes national"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "Distances that make one flat shipping rate a slow leak of margin",
      "Summer heat that matters for food, beauty, supplements and anything meltable",
      "National competitors in every ad auction, plus strong regional retail",
      "B2B and consumer buyers expecting very different stores from the same company"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "eCommerce SEO",
    "href": "/ecommerce-seo/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "National category visibility plus the metro-level and specification searches Texas buyers run, from consumer products to industrial parts."
  },
  {
    "num": "02",
    "title": "eCommerce PPC",
    "href": "/ecommerce-ppc/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Paid search, shopping and social against contribution per order, with geography used properly — Texas demand and national demand are different budgets."
  },
  {
    "num": "03",
    "title": "Store Design & Development",
    "href": "/ecommerce-development/",
    "icon": "fa-solid fa-code",
    "body": "Shopify, BigCommerce, WooCommerce and Adobe Commerce builds, including B2B pricing, quote flows, subscriptions and inventory integrations."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Testing on product pages, delivery promises, shipping choice and checkout, where distance and heat make clarity worth real money."
  },
  {
    "num": "05",
    "title": "Marketplace Management",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "Amazon, Walmart and category marketplaces run with price and range discipline, so reach never undercuts the store or your dealers."
  },
  {
    "num": "06",
    "title": "Email & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Replenishment, seasonal and winback flows built around Texas buying patterns — heat, holidays, hunting and football seasons included where relevant."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Product content and imagery that work for a Houston contractor and an Austin consumer without sounding like a costume to either."
  },
  {
    "num": "08",
    "title": "eCommerce Management",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-store",
    "body": "Catalogue, price architecture, promotional calendar and stock signals owned weekly across storefront, marketplaces and trade channels."
  }
];
const channels = [
  {
    "img": "/images/usa-channel-store.webp",
    "alt": "Miniature shopping cart beside a laptop representing a direct-to-consumer online store",
    "title": "Your own storefront",
    "body": "Full margin and full data, whether the buyer is a consumer in Austin or an account in the Permian Basin reordering on a phone.",
    "links": [
      {
        "label": "Shopify",
        "href": "/shopify-agency/"
      },
      {
        "label": "BigCommerce",
        "href": "/bigcommerce-agency/"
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
    "title": "Marketplaces US shoppers use",
    "body": "Where comparison happens and Amazon sets the delivery bar your store is judged against — run as an owned channel, not a side listing.",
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
    "img": "/images/usa-region-paid.webp",
    "alt": "Overhead view of a laptop showing paid media performance charts",
    "title": "Acquisition and retention",
    "body": "Paid and social demand at a known cost; search and lifecycle email bringing that cost down over time, metro by metro and nationally.",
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
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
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
    "img": "/images/usa-region-demand.webp",
    "alt": "Semi truck on an open highway serving regional demand across the United States",
    "eyebrow": "DISTANCE",
    "title": "Texas is not one shipping zone",
    "body": "El Paso is closer to another state capital than to Houston, and your carrier invoice knows it even if your checkout does not. Flat rates and one national promise quietly tax every distant order and overcharge the near ones.",
    "bullets": [
      "Zone and weight-based thresholds instead of one flat line",
      "Transit windows quoted honestly by region, in-state included",
      "Warehouse placement — Dallas, Houston or both — modelled on order geography",
      "Express options priced so they carry their own cost"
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
    "img": "/images/usa-ind-b2b.webp",
    "alt": "A forklift moving pallets through a distribution warehouse",
    "eyebrow": "TWO ECONOMIES",
    "title": "Austin storefront, Houston purchase order",
    "body": "Texas companies routinely sell to consumers and to energy, construction or industrial buyers at once. The store has to serve both without publishing trade prices or forcing accounts through a consumer checkout.",
    "bullets": [
      "Trade pricing and terms behind login, public price defended",
      "Quote, reorder and purchase-order flows accounts will use",
      "Catalogue data clean enough for parts and specification search",
      "Marketplace range chosen so dealers are not undercut"
    ],
    "links": [
      {
        "label": "eCommerce development",
        "href": "/ecommerce-development/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin after freight, heat-related loss and returns, order geography by metro and state, and which buyers each channel is for."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Store, catalogue, listings, ad accounts, lifecycle programme and analytics — including whether Texas and national demand are even separated."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan with an owner, a budget and an expected outcome per line, ordered so the fastest margin recovery lands first."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "One team on a single calendar across store, marketplaces, media, content and lifecycle, timed around Texas seasons."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly reallocation against contribution margin by zone and channel, not a blended number that hides the leaks."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "National expansion, new channels or a second node added once the Texas core is profitable and fulfilment can absorb it."
  }
];
const whyCards = [
  {
    "icon": "fa-solid fa-circle-check",
    "title": "One accountable team",
    "body": "Search, store, marketplaces, media, content and lifecycle under one plan, with one owner and one number to answer for.",
    "bullets": [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Margin-first reporting",
    "body": "Contribution after freight by zone, returns and marketplace fees, in USD — not revenue that looks fine until the carrier bill arrives.",
    "bullets": [
      "Distance inside the numbers",
      "Trade and consumer profit separated",
      "Budget decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Central time",
    "body": "We will not pretend to an Austin or Dallas office we do not have. We work remotely, keep Central hours for calls and launches, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Peak events watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/usa-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Food, beverage and specialty",
    "body": "Heat-aware shipping rules, subscription and gifting built properly, and regional favourites turned into national orders without losing what made them local.",
    "links": [
      {
        "label": "Shopify agency",
        "href": "/shopify-agency/"
      },
      {
        "label": "Email and retention",
        "href": "/email-retention-marketing/"
      }
    ]
  },
  {
    "img": "/images/usa-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine in a workshop",
    "title": "Energy, industrial and parts",
    "body": "Specification and compatibility content, trade accounts and reordering, and catalogues where the right part found fast is the entire sale.",
    "links": [
      {
        "label": "eCommerce SEO",
        "href": "/ecommerce-seo/"
      },
      {
        "label": "eCommerce development",
        "href": "/ecommerce-development/"
      }
    ]
  },
  {
    "img": "/images/usa-ind-sports.webp",
    "alt": "A group training together in a gym",
    "title": "Outdoor, sport and lifestyle",
    "body": "Seasonal Texas demand planned around heat, hunting and football calendars, with marketplaces and dealers kept in balance rather than in conflict.",
    "links": [
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      },
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      }
    ]
  }
];

export default function TexasAgencyPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero ectex-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Austin, Dallas, Houston &amp; Texas</Pill>
              <h1>eCommerce Agency Texas, for a State That Is Several Markets</h1>
              <p className="lead">We are a remote-first eCommerce agency working with brands and companies across Texas — search, store, marketplaces, paid media and retention run as one programme. Austin, Dallas–Fort Worth and Houston are different economies sharing one very large map; our job is an online business that respects the distances, the heat and the buyers in each.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ectex-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Texas growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ectex-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-region-national.webp" alt="Freight truck travelling a United States highway under a dramatic sky" width={1920} height={1280} priority />
              </div>
              <div className="ectex-hero-stats">
                {heroStats.map((s) => (
                  <div className="ectex-hero-stat" key={s.label}>
                    <span className="ectex-hero-stat-icon">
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
      <section className="section ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-globe" center>The Texas Market</Pill>
            <h2>A Home Market the Size of a Country</h2>
            <p className="lead">Texas gives a brand several major metros, ports and distribution infrastructure, and energy, industrial, food, retail and technology economies at once. It also gives it long distances, serious summer heat and national competitors in every auction — scale and difficulty in the same package.</p>
          </div>
          <div className="ectex-market-split">
            <div className="ectex-market-lists">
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
            <div className="ectex-market-img">
              <Image src="/images/usa-exp-outbound.webp" alt="Cargo cranes and stacked containers at a busy export port" width={1920} height={1280} />
            </div>
          </div>
          <div className="ectex-market-stats">
            {marketTiles.map((s) => (
              <div className="ectex-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>eCommerce Services for Texas Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Texas view; follow any card for the full method.</p>
          </div>
          <div className="ectex-service-grid">
            {services.map((s) => (
              <article className="ectex-service-card" key={s.num}>
                <div className="ectex-service-top">
                  <span className="ectex-service-num">{s.num}</span>
                  <span className="ectex-tile ectex-tile-blue">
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
          <p className="ectex-closing">Selling nationally rather than from one state? See our <Link href="/ecommerce-agency-usa/">eCommerce agency work across the USA</Link>, <Link href="/ecommerce-agency-chicago/">Chicago</Link>, <Link href="/ecommerce-agency-los-angeles/">Los Angeles</Link> and <Link href="/locations-we-serve/">every location we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Where Texas Brands Win Revenue</h2>
            <p className="lead">A Texas company is often running a consumer store, trade accounts, dealers and marketplaces simultaneously. We plan them as one system with clear rules instead of channels that discover each other through price complaints.</p>
          </div>
          <div className="ectex-channel-grid">
            {channels.map((c) => (
              <article className="ectex-channel-card" key={c.title}>
                <Image className="ectex-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ectex-link-rows">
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
      <section className="section section-soft ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-truck-fast" center>Distance &amp; Buyers</Pill>
            <h2>One State, Several Operating Problems</h2>
            <p className="lead">Two things decide most Texas engagements: freight priced as if the state were small, and one store asked to serve consumers and industrial accounts with no rules. Both are worth fixing before another dollar of ad spend.</p>
          </div>
          <div className="ectex-deliv-grid">
            {detailGroups.map((g) => (
              <article className="ectex-deliv-card" key={g.title}>
                <Image className="ectex-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="ectex-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="ectex-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="ectex-closing">We do not run your warehouse or your dealer network. We make sure the website stops making promises neither can keep.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every Texas engagement. You always know which one you are in.</p>
          </div>
          <div className="ectex-step-grid">
            {steps.map((s) => (
              <article className="ectex-step-card" key={s.num}>
                <span className="ectex-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ectex-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ectex-page">
        <div className="container">
          <div className="ectex-why-split">
            <div className="ectex-head ectex-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why Texas Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="ectex-why-img">
              <Image src="/images/usa-insight-strategy.webp" alt="Team reviewing an eCommerce strategy in a conference room" width={1920} height={1280} />
            </div>
          </div>
          <div className="ectex-why-grid">
            {whyCards.map((w) => (
              <article className="ectex-why-card" key={w.title}>
                <span className="ectex-tile ectex-tile-blue">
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
          <p className="ectex-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>Texas Categories We Are Built For</h2>
            <p className="lead">The state’s economy runs from Gulf Coast industry to Austin consumer brands, and these are the categories where our way of running eCommerce tends to pay fastest.</p>
          </div>
          <div className="ectex-channel-grid">
            {fits.map((c) => (
              <article className="ectex-channel-card" key={c.title}>
                <Image className="ectex-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ectex-link-rows">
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
      <section className="section section-soft ectex-page">
        <div className="container">
          <div className="ectex-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions Texas Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section ectex-page final-cta-blue ectex-cta">
        <div className="container">
          <h2>Ready to Grow Your Texas Brand Properly?</h2>
          <p className="lead">Tell us what you sell, which metros and channels you run, and where growth feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Texas growth call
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

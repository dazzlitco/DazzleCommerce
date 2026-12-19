import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/ecommerce-agency-chicago/";

export const metadata: Metadata = {
  title: "eCommerce Agency Chicago — SEO, PPC, Growth | Dazzle Commerce",
  description: "eCommerce agency for Chicago brands: SEO, paid media, Shopify, marketplaces, B2B and retention, built on Midwest fulfilment and run remotely.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Chicago — SEO, PPC, Growth | Dazzle Commerce",
    description: "eCommerce agency for Chicago brands: SEO, paid media, Shopify, marketplaces, B2B and retention, built on Midwest fulfilment and run remotely.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Chicago — SEO, PPC, Growth | Dazzle Commerce",
    description: "eCommerce agency for Chicago brands: SEO, paid media, Shopify, marketplaces, B2B and retention, built on Midwest fulfilment and run remotely.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in Chicago, or do you work with Chicago brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a Loop address for the website. We are a remote-first team; calls, reporting and launch cover are scheduled around Central working hours, and the work happens in tools you can see. If an in-person Chicago studio is a hard requirement, we are not your agency."
  },
  {
    "q": "We sell through distributors. Will a direct store upset them?",
    "a": "It can, if it is launched carelessly — public discounting and marketplace chaos are how relationships break. With price discipline, channel-specific range and honest communication, a direct store often becomes the demand engine distributors benefit from. We agree the rules before building anything."
  },
  {
    "q": "Can you handle B2B as well as consumer eCommerce?",
    "a": "Yes, and in Chicago the two frequently arrive together: trade pricing behind login, quote and reorder flows, purchase-order habits, and catalogue data clean enough for both audiences. The platform choice follows those requirements rather than fashion."
  },
  {
    "q": "Is our central warehouse really an advantage online?",
    "a": "Yes, if you merchandise it. Short ground transit to much of the country means faster honest promises and lower shipping cost than a single coastal warehouse — but only if transit windows, cut-offs and thresholds on the site actually say so."
  },
  {
    "q": "How do winter and peak season change the plan?",
    "a": "Peak demand and Midwest weather arrive together, so stock, carrier fallbacks, cut-off messaging and customer-service copy are prepared in autumn. The brands that suffer in December are usually the ones that planned in November."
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
    "a": "Established brands and manufacturers doing meaningful volume that have outgrown a single channel or a catalogue-only website. Work is retainer-based, scoped to the channels in play, with indicative ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve Chicago brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "eCommerce agency services for Chicago brands",
      serviceType: "eCommerce SEO, paid media, development, B2B and marketplace growth",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "City",
        name: "Chicago",
        containedInPlace: { "@type": "Country", name: "United States" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "eCommerce Agency Chicago", item: PAGE_URL },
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
  "Food, CPG, home, industrial and B2B categories understood properly",
  "Central fulfilment treated as the growth advantage it actually is",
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
    "value": "Central",
    "label": "In the middle of the map",
    "sub": "Short ground transit in most directions"
  },
  {
    "value": "B2B",
    "label": "And DTC together",
    "sub": "Trade and consumer without channel fights"
  },
  {
    "value": "Winter",
    "label": "Planned for",
    "sub": "Weather, peak and carrier reality in the plan"
  }
];
const oppGroups = [
  {
    "title": "What Chicago gives a brand",
    "items": [
      "A central position with rail, road, air and warehouse infrastructure few cities match",
      "Deep food, consumer goods, manufacturing and distribution ecosystems",
      "B2B and trade buyers alongside a large consumer metro",
      "Lower operating costs than the coasts for the team and space you do need"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "National competitors bidding in your categories regardless of where you sit",
      "Winter weather that tests delivery promises exactly during peak",
      "Legacy distributor and rep relationships an online store must not casually break",
      "Catalogues built for trade buyers that consumers cannot navigate, and vice versa"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "eCommerce SEO",
    "href": "/ecommerce-seo/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Category and product visibility for national search, including the part-number, specification and application searches B2B buyers actually run."
  },
  {
    "num": "02",
    "title": "eCommerce PPC",
    "href": "/ecommerce-ppc/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Paid search, shopping and social managed against contribution per order, with trade and consumer campaigns separated so neither subsidises the other."
  },
  {
    "num": "03",
    "title": "Store Design & Development",
    "href": "/ecommerce-development/",
    "icon": "fa-solid fa-code",
    "body": "Shopify, BigCommerce, WooCommerce and Adobe Commerce builds, including B2B pricing, quote flows, reordering and ERP or inventory integrations."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Testing on product pages, specification content, shipping choice and checkout — where considered purchases are won on clarity, not urgency."
  },
  {
    "num": "05",
    "title": "Marketplace Management",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "Amazon, Walmart and category marketplaces run with range and price discipline, especially where distributors also list your products."
  },
  {
    "num": "06",
    "title": "Email & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Replenishment, reorder and winback flows built around real buying cycles — monthly for consumables, seasonal for much of the Midwest."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Specification-led product content, application guides and imagery that answer the buyer's actual question before a competitor does."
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
    "body": "Consumer and trade in one well-ruled store, or two deliberate ones — full margin, full data, and pricing that respects every relationship.",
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
    "body": "Where comparison happens and Amazon sets the delivery bar — run as an owned channel, with distributor listings managed rather than ignored.",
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
        "label": "All marketplaces",
        "href": "/marketplace-management-marketing/"
      }
    ]
  },
  {
    "img": "/images/usa-channel-acq.webp",
    "alt": "Laptop showing an eCommerce analytics dashboard with live performance data",
    "title": "Acquisition and retention",
    "body": "Search and paid media for demand you do not yet own; lifecycle email and reordering for the customers and accounts you do.",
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
    "img": "/images/usa-conv-ltv.webp",
    "alt": "Warehouse aisle stacked with boxes and pallets",
    "eyebrow": "THE MAP",
    "title": "Central is a conversion rate",
    "body": "From the Chicago area, ground shipping reaches a large share of US buyers in a few days in most directions — an advantage coastal brands pay 3PLs to imitate. Most Midwest stores never say so on the product page, where it would actually sell.",
    "bullets": [
      "Transit windows by zone shown before checkout, not after",
      "Free-shipping thresholds set from real central-zone costs",
      "Cut-off times and carrier choice treated as marketing facts",
      "Winter contingency copy and carrier fallbacks ready before peak"
    ],
    "links": [
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      },
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
      }
    ]
  },
  {
    "img": "/images/usa-ind-b2b.webp",
    "alt": "A forklift moving pallets through a distribution warehouse",
    "eyebrow": "TRADE AND DTC",
    "title": "Two buyers, one catalogue, clear rules",
    "body": "Chicago companies often sell to distributors, contractors or retailers and now want the consumer too. Done carelessly, the website undercuts the people who built the business; done properly, each channel grows the other.",
    "bullets": [
      "Trade pricing behind login, consumer price defended in public",
      "Range and pack sizes chosen per channel on purpose",
      "Marketplace listings audited against distributor agreements",
      "Reordering and quote flows trade buyers will actually use"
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
    "body": "Margin after freight and returns, channel commitments to distributors and reps, and where demand really originates by buyer type."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Store, catalogue data, listings, ad accounts, lifecycle programme and whether analytics separates trade from consumer at all."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan with an owner, a budget and an expected outcome per line, ordered so the fastest margin recovery lands first."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "One team on a single calendar across store, marketplaces, media, content and lifecycle — not five plans stapled together."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly reallocation against contribution margin, with seasonal and weather reality in the review instead of excuses after it."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "New channels, categories or a coastal node added once the central operation is profitable and can absorb them."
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
    "body": "Contribution after freight, returns and marketplace fees, in USD — not revenue and a ROAS figure that flatters whichever platform reported it.",
    "bullets": [
      "Freight zones inside the numbers",
      "Trade and consumer profit separated",
      "Budget decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Central time",
    "body": "We will not pretend to a Loop office we do not have. We work remotely, keep Central hours for calls and launches, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Peak and weather events watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/usa-ind-food.webp",
    "alt": "Bags of roasted coffee lined up on a shelf",
    "title": "Food, beverage and CPG",
    "body": "Subscription and replenishment where the product supports it, retail and DTC kept in balance, and shipping rules for heavy or perishable ranges stated early.",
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
    "title": "Industrial, parts and B2B",
    "body": "Specification and compatibility content, part-number search, trade pricing and reordering — unglamorous catalogues where clarity is the whole sale.",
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
    "img": "/images/usa-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home, building and outdoor",
    "body": "Seasonal Midwest demand planned around real weather, bulky-goods delivery priced honestly, and marketplaces chosen to protect dealer networks.",
    "links": [
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      },
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      }
    ]
  }
];

export default function ChicagoAgencyPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero ecchi-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Chicago &amp; the Midwest</Pill>
              <h1>eCommerce Agency Chicago, Built on the Middle of the Map</h1>
              <p className="lead">We are a remote-first eCommerce agency working with brands and manufacturers in Chicago and across the Midwest — search, store, marketplaces, paid media and retention run as one programme. This city moves, makes and distributes things for the whole country; our job is making the online business as competent as the operation behind it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ecchi-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Chicago growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ecchi-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/usa-hero.webp" alt="Warehouse team managing inventory in a United States fulfilment centre aisle" width={1920} height={1280} priority />
              </div>
              <div className="ecchi-hero-stats">
                {heroStats.map((s) => (
                  <div className="ecchi-hero-stat" key={s.label}>
                    <span className="ecchi-hero-stat-icon">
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
      <section className="section ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-globe" center>The Chicago Market</Pill>
            <h2>Where America Ships From</h2>
            <p className="lead">Chicago sits where the railroads, highways and warehouses meet, surrounded by food, consumer-goods and manufacturing companies that sell nationally without making a fuss about it. The eCommerce gap here is rarely product or logistics — it is stores, catalogues and channels that never caught up with the business.</p>
          </div>
          <div className="ecchi-market-split">
            <div className="ecchi-market-lists">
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
            <div className="ecchi-market-img">
              <Image src="/images/usa-region-demand.webp" alt="Semi truck on an open highway serving regional demand across the United States" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecchi-market-stats">
            {marketTiles.map((s) => (
              <div className="ecchi-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>eCommerce Services for Chicago Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Chicago view; follow any card for the full method.</p>
          </div>
          <div className="ecchi-service-grid">
            {services.map((s) => (
              <article className="ecchi-service-card" key={s.num}>
                <div className="ecchi-service-top">
                  <span className="ecchi-service-num">{s.num}</span>
                  <span className="ecchi-tile ecchi-tile-blue">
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
          <p className="ecchi-closing">Selling nationally rather than from one city? See our <Link href="/ecommerce-agency-usa/">eCommerce agency work across the USA</Link>, <Link href="/ecommerce-agency-new-york/">New York</Link>, <Link href="/ecommerce-agency-texas/">Texas</Link> and <Link href="/locations-we-serve/">every location we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Where Chicago Brands Win Revenue</h2>
            <p className="lead">A Chicago company is often running trade accounts, a consumer store and marketplaces its distributors also appear on. We plan them as one system with clear rules instead of three sources of internal argument.</p>
          </div>
          <div className="ecchi-channel-grid">
            {channels.map((c) => (
              <article className="ecchi-channel-card" key={c.title}>
                <Image className="ecchi-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecchi-link-rows">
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
      <section className="section section-soft ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-truck-fast" center>Logistics &amp; Channels</Pill>
            <h2>Use the Map, Respect the Distributors</h2>
            <p className="lead">Two things decide most Midwest engagements: a fulfilment advantage nobody bothered to merchandise, and channel relationships nobody wrote rules for. Both are worth more than another ad campaign.</p>
          </div>
          <div className="ecchi-deliv-grid">
            {detailGroups.map((g) => (
              <article className="ecchi-deliv-card" key={g.title}>
                <Image className="ecchi-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="ecchi-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="ecchi-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="ecchi-closing">We do not run your warehouse or your rep network. We make sure the website works for both.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every Chicago engagement. You always know which one you are in.</p>
          </div>
          <div className="ecchi-step-grid">
            {steps.map((s) => (
              <article className="ecchi-step-card" key={s.num}>
                <span className="ecchi-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ecchi-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ecchi-page">
        <div className="container">
          <div className="ecchi-why-split">
            <div className="ecchi-head ecchi-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why Chicago Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="ecchi-why-img">
              <Image src="/images/usa-whyus.webp" alt="eCommerce strategists brainstorming a growth plan around a meeting table" width={1920} height={1280} />
            </div>
          </div>
          <div className="ecchi-why-grid">
            {whyCards.map((w) => (
              <article className="ecchi-why-card" key={w.title}>
                <span className="ecchi-tile ecchi-tile-blue">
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
          <p className="ecchi-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>Chicago Categories We Are Built For</h2>
            <p className="lead">The region’s economy has a shape — food and consumer goods, industrial and parts, home and building — and these are the categories where our way of running eCommerce tends to pay fastest.</p>
          </div>
          <div className="ecchi-channel-grid">
            {fits.map((c) => (
              <article className="ecchi-channel-card" key={c.title}>
                <Image className="ecchi-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="ecchi-link-rows">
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
      <section className="section section-soft ecchi-page">
        <div className="container">
          <div className="ecchi-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions Chicago Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section ecchi-page final-cta-blue ecchi-cta">
        <div className="container">
          <h2>Ready to Grow Your Chicago Brand Properly?</h2>
          <p className="lead">Tell us what you make or sell, which channels and distributors you run, and where growth feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Chicago growth call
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

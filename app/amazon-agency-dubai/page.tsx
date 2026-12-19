import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/amazon-agency-dubai/";

export const metadata: Metadata = {
  title: "Amazon Agency Dubai — Amazon.ae PPC & FBA | Dazzle Commerce",
  description: "Amazon agency for Dubai brands: Amazon.ae and Amazon.sa listings, Sponsored Ads, FBA and account health in Arabic and English, run remotely.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Amazon Agency Dubai — Amazon.ae PPC & FBA | Dazzle Commerce",
    description: "Amazon agency for Dubai brands: Amazon.ae and Amazon.sa listings, Sponsored Ads, FBA and account health in Arabic and English, run remotely.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Agency Dubai — Amazon.ae PPC & FBA | Dazzle Commerce",
    description: "Amazon agency for Dubai brands: Amazon.ae and Amazon.sa listings, Sponsored Ads, FBA and account health in Arabic and English, run remotely.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in Dubai, or do you work with Dubai brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a Business Bay address for the website. We are a remote-first team; calls, reporting and peak cover are scheduled around Gulf working hours, and everything we do sits inside Seller Central and tools you can see. If a physical Dubai office is a hard requirement, we are not your agency."
  },
  {
    "q": "Amazon.ae or noon — which should lead?",
    "a": "It depends on category, and anyone answering without looking is guessing. The two platforms differ in shopper habits, fees, advertising and fulfilment, and many brands should run both with price rules between them. We model contribution per channel before recommending a lead."
  },
  {
    "q": "Do listings really need Arabic, or is English enough in Dubai?",
    "a": "English alone can work in some expatriate-heavy categories, and we will say so when it can. But Arabic search is substantial in the Emirates and dominant in Saudi Arabia, so an English-only account is usually an account with a ceiling built in. We research both and fund what the data supports."
  },
  {
    "q": "What about UAE VAT, Saudi VAT and customs?",
    "a": "We are an agency, not your tax adviser, and we will not pretend otherwise. We raise VAT registration, customs, importer and product-conformity questions at scoping — before stock moves — and work alongside your accountant or specialists so the commercial plan matches the compliance one."
  },
  {
    "q": "FBA, or fulfil from our own Dubai warehouse?",
    "a": "For most lines, FBA delivery speed and Prime visibility win the conversion argument; bulky, slow or very high-value products can suit seller fulfilment. The honest answer is per ASIN, from fees, storage, returns and your warehouse cost — which is how we model it."
  },
  {
    "q": "Can you take us from Amazon.ae into Amazon.sa?",
    "a": "Yes, as a second market entry rather than a settings change: Saudi pricing in riyals, VAT and customs, local stock decisions and Arabic-first listings. Brands that treat Saudi Arabia as an extension of the UAE account usually pay for the lesson in stranded stock."
  },
  {
    "q": "How do Ramadan and the big sale events change the plan?",
    "a": "Browsing moves into the night during Ramadan, gifting and home categories surge before Eid, and the November sale season is fiercely contested. Stock, deals, creative and ad budgets are planned backwards from those dates, not reacted to."
  },
  {
    "q": "What size of seller do you work with?",
    "a": "Brands with real product, stock in or heading to the region, and Brand Registry or the trademark to get it. Pure arbitrage and dropshipping accounts are not a fit, and we will say so on the first call. Engagements are retainer-based, with ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve Dubai Amazon brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Amazon agency services for Dubai brands",
      serviceType: "Amazon.ae and Amazon.sa listing optimisation, PPC, FBA and account management",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "Amazon Agency Dubai", item: PAGE_URL },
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
  "Amazon.ae run as its own marketplace, with Amazon.sa planned as a second operation",
  "Listings and advertising in Arabic and English, researched separately",
  "FBA stock, fees and account health under one accountable owner",
  "Calls, reporting and peak cover scheduled around Gulf working hours"
];
const heroStats = [
  {
    "value": "AED",
    "label": "UAE pricing and reporting",
    "icon": "fa-solid fa-coins"
  },
  {
    "value": "FBA",
    "label": "Regional stock, planned",
    "icon": "fa-solid fa-boxes-stacked"
  }
];
const marketTiles = [
  {
    "value": ".ae",
    "label": "The UAE store",
    "sub": "Its own catalogue, ads, fees and stock"
  },
  {
    "value": ".sa",
    "label": "Saudi, separately",
    "sub": "A second market, not a shipping setting"
  },
  {
    "value": "AR/EN",
    "label": "Two search languages",
    "sub": "Keywords researched, not translated"
  },
  {
    "value": "Peak",
    "label": "Ramadan to White Friday",
    "sub": "The Gulf calendar, planned early"
  }
];
const oppGroups = [
  {
    "title": "What Amazon in the Gulf gives a brand",
    "items": [
      "Prime-shaped delivery expectations in a wealthy, mobile-first market",
      "Dubai's import and warehousing infrastructure at the centre of regional trade",
      "A path from the Emirates into Saudi Arabia, the Gulf's largest buyer base",
      "Brand tools that reward registered brands over anonymous resellers"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "noon competing for the same shopper, often on the same product at a different price",
      "Arabic and English search behaving like two markets inside one store",
      "VAT, customs and product rules that differ between the UAE and Saudi Arabia",
      "Resellers and parallel imports in categories where distribution was never controlled"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "Amazon Listing Optimisation",
    "href": "/amazon-listing-optimization/",
    "icon": "fa-solid fa-list-check",
    "body": "Titles, bullets, images and A+ Content in Arabic and English, written for Gulf shoppers — local sizing, voltage and plugs where they matter, claims you can support."
  },
  {
    "num": "02",
    "title": "Amazon PPC",
    "href": "/amazon-ppc-agency/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Sponsored Products, Brands and Display structured by language, intent and margin, so Arabic search is funded on its own evidence rather than starved by English campaigns."
  },
  {
    "num": "03",
    "title": "Amazon SEO",
    "href": "/amazon-seo-services/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Keyword architecture in both languages across title, bullets and backend terms, built from how shoppers in the Emirates actually type, dialects included."
  },
  {
    "num": "04",
    "title": "FBA & Inventory Planning",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-boxes-stacked",
    "body": "UAE replenishment, storage exposure and peak inbound timing, with Saudi stock planned as its own operation when that market opens."
  },
  {
    "num": "05",
    "title": "Brand Registry & Protection",
    "href": "/amazon-agency/",
    "icon": "fa-solid fa-shield-halved",
    "body": "Brand Registry support, catalogue control and a worked process for wrong details, duplicate listings and resellers who should not be on your page."
  },
  {
    "num": "06",
    "title": "Creative & A+ Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Main images that survive a mobile grid, infographics in both languages, and Brand Store pages that turn an ad click into a range browse."
  },
  {
    "num": "07",
    "title": "noon Beside Amazon",
    "href": "/noon-seller-management/",
    "icon": "fa-solid fa-shop",
    "body": "The Gulf's other giant run deliberately alongside, with price architecture that stops your two marketplace listings bidding against each other."
  },
  {
    "num": "08",
    "title": "Your Own Store, Too",
    "href": "/shopify-agency-dubai/",
    "icon": "fa-solid fa-store",
    "body": "A bilingual Shopify store kept as the margin and data channel, catalogue and stock consistent so marketplace growth does not hollow out the brand."
  }
];
const channels = [
  {
    "img": "/images/dub-channel-market.webp",
    "alt": "Warehouse worker organising marketplace stock on shelves",
    "title": "Amazon.ae, properly run",
    "body": "Catalogue, advertising, FBA and account health managed as one account with one margin number in AED, not four disconnected tasks.",
    "links": [
      {
        "label": "Amazon agency",
        "href": "/amazon-agency/"
      },
      {
        "label": "Amazon PPC",
        "href": "/amazon-ppc-agency/"
      },
      {
        "label": "Listing optimisation",
        "href": "/amazon-listing-optimization/"
      },
      {
        "label": "Amazon SEO",
        "href": "/amazon-seo-services/"
      }
    ]
  },
  {
    "img": "/images/dub-journey-delivery.webp",
    "alt": "Courier in uniform delivering a package to a doorstep",
    "title": "Saudi Arabia and the GCC",
    "body": "Amazon.sa and onward Gulf markets entered deliberately — currency, tax, stock and Arabic-first selling answered before the first shipment.",
    "links": [
      {
        "label": "noon management",
        "href": "/noon-seller-management/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      },
      {
        "label": "Locations we serve",
        "href": "/locations-we-serve/"
      }
    ]
  },
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "Online store owner holding a packaged customer order",
    "title": "The store you own",
    "body": "Amazon and noon rent you demand; your store owns the customer. Range, price and stock decided per channel instead of drifting into a price war.",
    "links": [
      {
        "label": "Shopify agency Dubai",
        "href": "/shopify-agency-dubai/"
      },
      {
        "label": "eCommerce agency Dubai",
        "href": "/ecommerce-agency-dubai/"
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
    "img": "/images/dub-cx-language.webp",
    "alt": "Professional working on a laptop preparing Arabic language content",
    "eyebrow": "TWO LANGUAGES",
    "title": "Arabic search is not translated English",
    "body": "Shoppers search in Arabic, in English, and in a mixture of both — brand names transliterated, product words in dialect, sizes in Latin characters. Accounts that translate their English keywords miss most of it and then conclude Arabic does not convert.",
    "bullets": [
      "Keyword research run separately in each language",
      "Campaigns split by language so budgets follow evidence",
      "Images and A+ Content localised, not subtitled",
      "Reviews and questions monitored in Arabic and English"
    ],
    "links": [
      {
        "label": "Amazon SEO",
        "href": "/amazon-seo-services/"
      },
      {
        "label": "Amazon PPC",
        "href": "/amazon-ppc-agency/"
      }
    ]
  },
  {
    "img": "/images/dub-exp-outbound.webp",
    "alt": "Cranes at a seaport handling export cargo",
    "eyebrow": "UAE TO SAUDI",
    "title": "A border, a currency and a tax regime",
    "body": "Selling from Dubai into Saudi Arabia looks like a short hop on the map and behaves like a new country: riyals, Saudi VAT and customs, product conformity rules in some categories, and shoppers who expect local delivery speeds.",
    "bullets": [
      "UAE and Saudi stock, pricing and fees modelled separately",
      "VAT, customs and conformity questions raised at scoping",
      "Local FBA or 3PL assessed on numbers, not enthusiasm",
      "Arabic-first listings for a market that largely shops in Arabic"
    ],
    "links": [
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
      },
      {
        "label": "Locations we serve",
        "href": "/locations-we-serve/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin per ASIN after referral fees, FBA, storage, returns and ads, in AED, with landed cost through Dubai included properly."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Catalogue in both languages, ad account, inventory health, Brand Registry status, and what resellers and noon are doing to your prices."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "Which ASINs earn investment, which language leads in which category, and whether Saudi Arabia is next quarter or next year."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "Listing rebuilds, campaign restructure by language, FBA rhythm and catalogue clean-up run by one team on one calendar."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly search-term, bid and price work against contribution per ASIN, with Ramadan and peak treated as seasons, not surprises."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Amazon.sa, noon expansion or new categories added once the UAE account is profitable and stock can absorb them."
  }
];
const whyCards = [
  {
    "icon": "fa-solid fa-circle-check",
    "title": "One account, one owner",
    "body": "Listings, ads, stock and account health stop blaming each other when the same team answers for all four and the margin they produce.",
    "bullets": [
      "No PPC-only view of a stock problem",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch"
    ]
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Bilingual by design",
    "body": "Arabic researched and written as its own market, with budgets and reporting split so you can see what each language earns.",
    "bullets": [
      "Dialect and transliteration included",
      "Creative localised, not translated",
      "Reviews watched in both languages"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Gulf time",
    "body": "We will not pretend to a Dubai office we do not have. We work remotely, keep Gulf hours for calls and peak cover, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Ramadan and sale events watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/dub-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics and accessories",
    "body": "Specification and compatibility content in both languages, regional warranty and plug details stated clearly, and ads structured around model searches.",
    "links": [
      {
        "label": "Amazon PPC",
        "href": "/amazon-ppc-agency/"
      },
      {
        "label": "Listing optimisation",
        "href": "/amazon-listing-optimization/"
      }
    ]
  },
  {
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty, fragrance and personal care",
    "body": "Authenticity signals that beat parallel imports, gifting seasons traded properly, and A+ Content that sells routine and story, not just size.",
    "links": [
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      },
      {
        "label": "Amazon agency",
        "href": "/amazon-agency/"
      }
    ]
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home, kitchen and living",
    "body": "Comparison-heavy categories where images and dimensions decide the click, and FBA fees on bulky items need real pricing discipline.",
    "links": [
      {
        "label": "Amazon SEO",
        "href": "/amazon-seo-services/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  }
];

export default function AmazonAgencyDubaiPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero amdxb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Amazon.ae, Amazon.sa &amp; the Gulf</Pill>
              <h1>Amazon Agency Dubai, Bilingual and Margin-First</h1>
              <p className="lead">We are a remote-first Amazon agency working with brands selling on Amazon.ae from Dubai — listings, Sponsored Ads, FBA inventory and account health run as one programme, in Arabic and English. The Gulf is two languages, several countries and one very demanding shopper; treated that way, Amazon here is excellent business.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row amdxb-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Dubai Amazon call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="amdxb-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/dub-exp-inbound.webp" alt="Container ships berthed at a major harbour" width={1920} height={1280} priority />
              </div>
              <div className="amdxb-hero-stats">
                {heroStats.map((s) => (
                  <div className="amdxb-hero-stat" key={s.label}>
                    <span className="amdxb-hero-stat-icon">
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
      <section className="section amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-globe" center>The Gulf Amazon Market</Pill>
            <h2>Prime Expectations, Regional Complications</h2>
            <p className="lead">Amazon.ae grew out of the region’s own eCommerce history and now sets delivery expectations across the Emirates, with Amazon.sa doing the same in Saudi Arabia and noon contesting every category. The opportunity is real; so are the borders, currencies and languages underneath it.</p>
          </div>
          <div className="amdxb-market-split">
            <div className="amdxb-market-lists">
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
            <div className="amdxb-market-img">
              <Image src="/images/dub-commerce-delivery.webp" alt="Delivery driver inside a courier van" width={1920} height={1280} />
            </div>
          </div>
          <div className="amdxb-market-stats">
            {marketTiles.map((s) => (
              <div className="amdxb-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>Amazon Services for Dubai Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Amazon.ae view; follow any card for the full method.</p>
          </div>
          <div className="amdxb-service-grid">
            {services.map((s) => (
              <article className="amdxb-service-card" key={s.num}>
                <div className="amdxb-service-top">
                  <span className="amdxb-service-num">{s.num}</span>
                  <span className="amdxb-tile amdxb-tile-blue">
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
          <p className="amdxb-closing">Running the whole business, not just the marketplace? See our <Link href="/ecommerce-agency-dubai/">eCommerce agency work in Dubai</Link>, <Link href="/shopify-agency-dubai/">Shopify in Dubai</Link> and <Link href="/locations-we-serve/">every location we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Amazon First, But Never Amazon Only</h2>
            <p className="lead">A healthy Gulf brand usually runs Amazon.ae for demand, noon where the category supports it, Saudi Arabia as a planned second market, and its own store for margin and data. We plan them as one system.</p>
          </div>
          <div className="amdxb-channel-grid">
            {channels.map((c) => (
              <article className="amdxb-channel-card" key={c.title}>
                <Image className="amdxb-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="amdxb-link-rows">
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
      <section className="section section-soft amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-truck-fast" center>Language &amp; Borders</Pill>
            <h2>The Two Things Gulf Sellers Get Wrong</h2>
            <p className="lead">Most underperforming regional accounts share two causes: Arabic treated as a translation of English, and Saudi Arabia treated as an extension of the UAE. Both mistakes are understandable, expensive and entirely avoidable.</p>
          </div>
          <div className="amdxb-deliv-grid">
            {detailGroups.map((g) => (
              <article className="amdxb-deliv-card" key={g.title}>
                <Image className="amdxb-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="amdxb-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="amdxb-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="amdxb-closing">We are not your customs broker or tax adviser. We make sure their answers arrive before your stock does.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every Gulf Amazon engagement. You always know which one you are in.</p>
          </div>
          <div className="amdxb-step-grid">
            {steps.map((s) => (
              <article className="amdxb-step-card" key={s.num}>
                <span className="amdxb-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="amdxb-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amdxb-page">
        <div className="container">
          <div className="amdxb-why-split">
            <div className="amdxb-head amdxb-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why Dubai Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="amdxb-why-img">
              <Image src="/images/dub-insight-strategy.webp" alt="Performance charts shown on a tablet beside a laptop" width={1920} height={1280} />
            </div>
          </div>
          <div className="amdxb-why-grid">
            {whyCards.map((w) => (
              <article className="amdxb-why-card" key={w.title}>
                <span className="amdxb-tile amdxb-tile-blue">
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
          <p className="amdxb-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>Gulf Categories We Are Built For</h2>
            <p className="lead">Amazon.ae rewards categories where comparison, authenticity and fast delivery decide the sale. These are the ones where our way of running an account tends to pay fastest.</p>
          </div>
          <div className="amdxb-channel-grid">
            {fits.map((c) => (
              <article className="amdxb-channel-card" key={c.title}>
                <Image className="amdxb-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="amdxb-link-rows">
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
      <section className="section section-soft amdxb-page">
        <div className="container">
          <div className="amdxb-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions Dubai Amazon Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section amdxb-page final-cta-blue amdxb-cta">
        <div className="container">
          <h2>Ready to Run Amazon.ae Properly?</h2>
          <p className="lead">Tell us what you sell, where your stock sits and what the account feels stuck on. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Dubai Amazon call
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/shopify-agency-dubai/";

export const metadata: Metadata = {
  title: "Shopify Agency Dubai — Design, SEO & Growth | Dazzle Commerce",
  description: "Shopify agency for Dubai brands: Arabic and English store design, Shopify SEO, COD and BNPL checkout, CRO and retention, run remotely on Gulf hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Shopify Agency Dubai — Design, SEO & Growth | Dazzle Commerce",
    description: "Shopify agency for Dubai brands: Arabic and English store design, Shopify SEO, COD and BNPL checkout, CRO and retention, run remotely on Gulf hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Agency Dubai — Design, SEO & Growth | Dazzle Commerce",
    description: "Shopify agency for Dubai brands: Arabic and English store design, Shopify SEO, COD and BNPL checkout, CRO and retention, run remotely on Gulf hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in Dubai, or do you work with Dubai brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a Business Bay address for the website. We are a remote-first team; calls, reporting and campaign cover are scheduled around Gulf working hours, and the work happens in Shopify and tools you can see. If a physical Dubai studio is a hard requirement, we are not your agency."
  },
  {
    "q": "Can you build a proper Arabic Shopify store, right-to-left included?",
    "a": "Yes — RTL templates, Arabic navigation, search, product content, checkout and transactional messages, tested on real pages rather than screenshots. We will also tell you honestly when a category can launch in English first and when Arabic is the market, because the answer differs."
  },
  {
    "q": "Should we offer cash on delivery?",
    "a": "In most Gulf categories, removing COD removes customers; leaving it unmanaged removes margin. We usually keep it with confirmation before dispatch, clear fees or thresholds, and rules for repeat refusals, while making cards, wallets and instalments the easier choice at checkout."
  },
  {
    "q": "Shopify, or just sell on noon and Amazon.ae?",
    "a": "Marketplaces buy reach quickly and keep the customer. Your Shopify store is where margin, brand and data live. Most serious Dubai brands end up running both with deliberate range and price rules; we model fees, delivery and returns before recommending the lead channel."
  },
  {
    "q": "Can you help us expand from the UAE into Saudi Arabia?",
    "a": "Yes, as a planned market entry rather than a shipping zone. Saudi Arabia means its own currency, couriers, VAT and customs treatment, Arabic-first selling and often local stock. We sequence store, payments and fulfilment so the expansion does not break the UAE business paying for it."
  },
  {
    "q": "Do you work on Shopify Plus as well as standard Shopify?",
    "a": "Yes. Many Dubai brands do not yet need Plus; we will tell you when multiple stores, checkout control or wholesale tooling genuinely justify it, and build for Plus when they do."
  },
  {
    "q": "How do Ramadan and Eid change the plan?",
    "a": "Completely, and predictably: browsing moves later into the night, gifting and fashion peak before Eid, couriers strain, and summer empties parts of the city. Stock, creative, budgets and delivery cut-offs are planned around that calendar, not a European one."
  },
  {
    "q": "What size of brand do you work with, and how is it priced?",
    "a": "Established brands and funded launches with real product and stock in the region; we are a poor fit for dropshipping with no local fulfilment. Work is retainer-based, scoped to the channels in play, with indicative ranges on our pricing page."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve Dubai brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Shopify agency services for Dubai brands",
      serviceType: "Shopify design, development, SEO, CRO and retention",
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
        { "@type": "ListItem", position: 3, name: "Shopify Agency Dubai", item: PAGE_URL },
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
  "English and Arabic storefronts, with proper right-to-left layout rather than a flipped theme",
  "Cash on delivery, cards, wallets and buy-now-pay-later handled as conversion decisions",
  "Shopify kept as the source of truth beside noon and Amazon.ae",
  "Calls, reporting and campaign cover scheduled around Gulf working hours"
];
const heroStats = [
  {
    "value": "AED",
    "label": "Store pricing and reporting",
    "icon": "fa-solid fa-coins"
  },
  {
    "value": "AR/EN",
    "label": "Arabic and English",
    "icon": "fa-solid fa-language"
  }
];
const marketTiles = [
  {
    "value": "AED",
    "label": "Dirhams, plainly",
    "sub": "Pricing, delivery and margin in AED"
  },
  {
    "value": "RTL",
    "label": "Arabic done properly",
    "sub": "Layout, search and checkout, not just translation"
  },
  {
    "value": "COD",
    "label": "Still a real choice",
    "sub": "Cash on delivery priced and controlled"
  },
  {
    "value": "Gulf",
    "label": "Beyond the Emirates",
    "sub": "Saudi and GCC expansion planned, not assumed"
  }
];
const oppGroups = [
  {
    "title": "What Dubai gives a brand",
    "items": [
      "A wealthy, mobile-first, mall-trained shopper base that buys premium without blinking",
      "A trading and logistics hub built for importing, warehousing and re-export",
      "Expatriate and Emirati audiences in one city, in Arabic and English",
      "A natural base for selling onward into Saudi Arabia and the wider Gulf"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "noon and Amazon.ae set delivery and price expectations your store is judged against",
      "Cash on delivery refusals and returns that turn headline orders into courier bills",
      "Arabic treated as an afterthought, in a market where it is half the conversation",
      "Ramadan, Eid and summer patterns that break a calendar copied from Europe"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "Shopify Design & Development",
    "href": "/shopify-development-services/",
    "icon": "fa-solid fa-code",
    "body": "Themes and rebuilds designed mobile-first for Gulf shoppers, with Arabic right-to-left templates, fast product pages and merchandising your team can actually trade."
  },
  {
    "num": "02",
    "title": "Shopify SEO",
    "href": "/shopify-seo-agency/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Collection architecture and content in English and Arabic, so the store earns the searches noon and Amazon would otherwise take by default."
  },
  {
    "num": "03",
    "title": "Checkout, COD & Payments",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-credit-card",
    "body": "Cards, wallets, Tabby and Tamara-style instalments and cash on delivery configured deliberately — including the confirmation steps that cut COD refusals."
  },
  {
    "num": "04",
    "title": "Conversion Rate Optimization",
    "href": "/conversion-rate-optimization/",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "body": "Testing on product pages, delivery promises, WhatsApp-assisted selling and checkout, where Gulf traffic decides in seconds on a phone."
  },
  {
    "num": "05",
    "title": "Marketplaces Beside Shopify",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "noon and Amazon.ae run from the same catalogue and stock, with range and price rules that stop channels undercutting the store you own."
  },
  {
    "num": "06",
    "title": "Email, SMS & Retention",
    "href": "/email-retention-marketing/",
    "icon": "fa-solid fa-envelope-open-text",
    "body": "Lifecycle flows in both languages, timed around Ramadan, Eid, salary cycles and replenishment rather than a Western retail calendar."
  },
  {
    "num": "07",
    "title": "Creative & Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Product imagery, Arabic copy that reads as written rather than translated, and social creative built for how the Gulf actually discovers products."
  },
  {
    "num": "08",
    "title": "Shopify Plus & Expansion",
    "href": "/shopify-plus-agency/",
    "icon": "fa-solid fa-globe",
    "body": "Markets, currencies and stores for Saudi and GCC expansion, and an honest view of when Plus earns its fee and when it does not."
  }
];
const channels = [
  {
    "img": "/images/dub-channel-store.webp",
    "alt": "Online store owner holding a packaged customer order",
    "title": "Your Shopify store",
    "body": "The margin and data channel, in Arabic and English, with payments and delivery set up for the Emirates first and the Gulf next.",
    "links": [
      {
        "label": "Shopify agency",
        "href": "/shopify-agency/"
      },
      {
        "label": "Shopify development",
        "href": "/shopify-development-services/"
      },
      {
        "label": "Shopify SEO",
        "href": "/shopify-seo-agency/"
      },
      {
        "label": "Shopify Plus",
        "href": "/shopify-plus-agency/"
      }
    ]
  },
  {
    "img": "/images/dub-channel-market.webp",
    "alt": "Warehouse worker organising marketplace stock on shelves",
    "title": "noon and Amazon.ae",
    "body": "Where a large share of Gulf product search starts. Run as owned channels with price discipline, not as a discount outlet for your own range.",
    "links": [
      {
        "label": "noon management",
        "href": "/noon-seller-management/"
      },
      {
        "label": "Amazon agency Dubai",
        "href": "/amazon-agency-dubai/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "Smartphone used for mobile shopping",
    "title": "Social, search and retention",
    "body": "Discovery here is social and mobile; repeat purchase is messaging and email. We fund acquisition and retention from one target, in both languages.",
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
    "img": "/images/dub-cx-language.webp",
    "alt": "Professional working on a laptop preparing Arabic language content",
    "eyebrow": "LANGUAGE",
    "title": "Arabic is a storefront, not a setting",
    "body": "Switching on a translation app gives you mirrored menus and machine Arabic that no one trusts with a card. A real Arabic storefront means right-to-left templates, Arabic search terms, localised sizing and delivery copy, and checkout and emails that stay in the language the customer chose.",
    "bullets": [
      "RTL templates tested on real product and checkout pages",
      "Arabic keyword research, not translated English terms",
      "Transactional email and SMS in the customer's language",
      "Fonts, numerals and dates checked rather than assumed"
    ],
    "links": [
      {
        "label": "Shopify SEO",
        "href": "/shopify-seo-agency/"
      },
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      }
    ]
  },
  {
    "img": "/images/dub-cx-payment.webp",
    "alt": "Delivery courier receiving a cash-on-delivery payment at the door",
    "eyebrow": "PAYMENT AND DELIVERY",
    "title": "COD without the courier bill",
    "body": "Cash on delivery still matters in the Gulf, and so do refusals at the door. The answer is rarely removing COD; it is confirmation, address quality, sensible fees and delivery partners whose coverage matches your promise, emirate by emirate.",
    "bullets": [
      "Order confirmation by message or call before dispatch",
      "COD fees, limits and repeat-refusal rules set from data",
      "Same-day and next-day promises only where couriers hold them",
      "Returns and exchange rules stated in Arabic and English"
    ],
    "links": [
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      },
      {
        "label": "eCommerce agency Dubai",
        "href": "/ecommerce-agency-dubai/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin after delivery, COD refusals, returns and marketplace fees, in AED, and which audience — Arabic, English, or both — really buys."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Theme, apps, speed, checkout, payments, search visibility in both languages, and whether analytics separates the audiences at all."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan: rebuild or improve, which channels carry which range, and what Ramadan and peak need from stock and creative."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "Store, marketplaces, media and lifecycle on one calendar, with Arabic and English work planned together instead of sequentially."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly testing and budget work against contribution per order, COD refusal rate included in the number rather than footnoted."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "Saudi Arabia and the wider GCC added market by market, each with its own currency, couriers, tax and payment questions answered first."
  }
];
const whyCards = [
  {
    "icon": "fa-solid fa-language",
    "title": "Both languages, seriously",
    "body": "Arabic as a first-class storefront with its own search and copy, not a translation layer added the week before launch.",
    "bullets": [
      "RTL tested where money changes hands",
      "Arabic search terms researched properly",
      "One team across both storefronts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Margin-first reporting",
    "body": "Contribution after delivery, COD refusals, returns and marketplace fees, in AED — not gross orders that flatter a leaky operation.",
    "bullets": [
      "Refusal and return cost inside the numbers",
      "Channel profit compared honestly",
      "Budget decisions defended with evidence"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on Gulf time",
    "body": "We will not pretend to a Dubai office we do not have. We work remotely, keep Gulf working hours for calls and campaigns, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Ramadan and peak cover planned in",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "title": "Fashion, abayas and accessories",
    "body": "Modest and mainstream ranges merchandised properly in both languages, size and fabric content that cuts returns, and Eid collections traded on time.",
    "links": [
      {
        "label": "Shopify development",
        "href": "/shopify-development-services/"
      },
      {
        "label": "CRO",
        "href": "/conversion-rate-optimization/"
      }
    ]
  },
  {
    "img": "/images/dub-ind-beauty.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty, fragrance and personal care",
    "body": "Fragrance and skincare sold on story and routine rather than discount, gifting built properly, and replenishment flows that bring the second order.",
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
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "A jewellery display case filled with rings and necklaces",
    "title": "Jewellery, watches and premium home",
    "body": "High-value selling where trust, instalments, insured delivery and WhatsApp-assisted service decide whether the basket completes at all.",
    "links": [
      {
        "label": "Shopify Plus",
        "href": "/shopify-plus-agency/"
      },
      {
        "label": "eCommerce agency Dubai",
        "href": "/ecommerce-agency-dubai/"
      }
    ]
  }
];

export default function ShopifyAgencyDubaiPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero shdxb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Dubai &amp; the Gulf</Pill>
              <h1>Shopify Agency Dubai, in Arabic and English</h1>
              <p className="lead">We are a remote-first Shopify agency working with brands in Dubai and across the Emirates — store design and development, search, paid media, marketplaces and retention run as one programme. Gulf shoppers are mobile, premium and spoiled by noon and Amazon delivery; a store here has to be bilingual, fast and honest about payment and delivery to earn the order.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shdxb-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Dubai Shopify call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shdxb-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/dub-skyline.webp" alt="Dubai skyline with high-rise towers beside the water" width={1920} height={1280} priority />
              </div>
              <div className="shdxb-hero-stats">
                {heroStats.map((s) => (
                  <div className="shdxb-hero-stat" key={s.label}>
                    <span className="shdxb-hero-stat-icon">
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
      <section className="section shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-globe" center>The Dubai Market</Pill>
            <h2>Mall Standards, Phone-Sized</h2>
            <p className="lead">Dubai trained its shoppers in some of the world's great malls and then handed them phones. They expect premium presentation, same-week delivery at worst, payment choice including cash, and service in their own language — and they compare your store with noon before they compare it with another brand.</p>
          </div>
          <div className="shdxb-market-split">
            <div className="shdxb-market-lists">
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
            <div className="shdxb-market-img">
              <Image src="/images/dub-commerce-mall.webp" alt="Interior of a large shopping mall in Dubai" width={1920} height={1280} />
            </div>
          </div>
          <div className="shdxb-market-stats">
            {marketTiles.map((s) => (
              <div className="shdxb-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>Shopify Services for Dubai Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Dubai Shopify view; follow any card for the full method.</p>
          </div>
          <div className="shdxb-service-grid">
            {services.map((s) => (
              <article className="shdxb-service-card" key={s.num}>
                <div className="shdxb-service-top">
                  <span className="shdxb-service-num">{s.num}</span>
                  <span className="shdxb-tile shdxb-tile-blue">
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
          <p className="shdxb-closing">Want the wider picture beyond Shopify? See our <Link href="/ecommerce-agency-dubai/">eCommerce agency work in Dubai</Link>, <Link href="/amazon-agency-dubai/">Amazon in the Gulf</Link> and <Link href="/locations-we-serve/">every location we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Where Dubai Brands Win Revenue</h2>
            <p className="lead">A Dubai brand usually runs three layers: its own Shopify store, noon and Amazon.ae for reach, and social discovery feeding both. We plan them as one system with one catalogue and one stock truth.</p>
          </div>
          <div className="shdxb-channel-grid">
            {channels.map((c) => (
              <article className="shdxb-channel-card" key={c.title}>
                <Image className="shdxb-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="shdxb-link-rows">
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
      <section className="section section-soft shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-truck-fast" center>Language &amp; Payment</Pill>
            <h2>The Two Details That Decide Gulf Conversion</h2>
            <p className="lead">Most underperforming Dubai stores share two causes: Arabic added as a translation layer, and cash on delivery left unmanaged until the courier invoices arrive. Both are design and operations decisions, and both are fixable.</p>
          </div>
          <div className="shdxb-deliv-grid">
            {detailGroups.map((g) => (
              <article className="shdxb-deliv-card" key={g.title}>
                <Image className="shdxb-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="shdxb-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="shdxb-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="shdxb-closing">We do not run your warehouse or your couriers. We make sure the store promises only what they can hold.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every Dubai Shopify engagement. You always know which one you are in.</p>
          </div>
          <div className="shdxb-step-grid">
            {steps.map((s) => (
              <article className="shdxb-step-card" key={s.num}>
                <span className="shdxb-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="shdxb-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft shdxb-page">
        <div className="container">
          <div className="shdxb-why-split">
            <div className="shdxb-head shdxb-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why Dubai Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="shdxb-why-img">
              <Image src="/images/dub-whyus.webp" alt="Colleagues reviewing an eCommerce plan together" width={1920} height={1280} />
            </div>
          </div>
          <div className="shdxb-why-grid">
            {whyCards.map((w) => (
              <article className="shdxb-why-card" key={w.title}>
                <span className="shdxb-tile shdxb-tile-blue">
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
          <p className="shdxb-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>Dubai Categories We Are Built For</h2>
            <p className="lead">The Emirates’ brand economy leans premium — fashion, beauty, fragrance, jewellery and home — and these are the categories where a bilingual Shopify store tends to pay fastest.</p>
          </div>
          <div className="shdxb-channel-grid">
            {fits.map((c) => (
              <article className="shdxb-channel-card" key={c.title}>
                <Image className="shdxb-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="shdxb-link-rows">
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
      <section className="section section-soft shdxb-page">
        <div className="container">
          <div className="shdxb-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions Dubai Shopify Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section shdxb-page final-cta-blue shdxb-cta">
        <div className="container">
          <h2>Ready to Build a Dubai Store That Converts?</h2>
          <p className="lead">Tell us what you sell, which languages and channels you run, and where growth feels stuck. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Dubai Shopify call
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

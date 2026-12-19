import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/amazon-agency-uk/";

export const metadata: Metadata = {
  title: "Amazon Agency UK — Amazon.co.uk PPC & FBA | Dazzle Commerce",
  description: "Amazon agency for UK brands: Amazon.co.uk listings, Sponsored Ads, FBA, Brand Registry and account health, run remotely around UK working hours.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Amazon Agency UK — Amazon.co.uk PPC & FBA | Dazzle Commerce",
    description: "Amazon agency for UK brands: Amazon.co.uk listings, Sponsored Ads, FBA, Brand Registry and account health, run remotely around UK working hours.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Agency UK — Amazon.co.uk PPC & FBA | Dazzle Commerce",
    description: "Amazon agency for UK brands: Amazon.co.uk listings, Sponsored Ads, FBA, Brand Registry and account health, run remotely around UK working hours.",
  },
};

const faqs: Faq[] = [
  {
    "q": "Do you have an office in the UK, or do you work with UK brands remotely?",
    "a": "Remotely, and we would rather say so plainly than rent a postcode for the website. We are a remote-first team; calls, reporting and peak cover are scheduled around UK working hours, and everything we do sits inside Seller Central and tools you can see. If a physical British office is a hard requirement, we are not your agency."
  },
  {
    "q": "We already sell on Amazon in the US or EU. Can you just copy the account over?",
    "a": "The catalogue can be the starting point, but a copy is where UK launches go wrong. Amazon.co.uk has its own search language, fees, competitors and stock; British spelling, sizing, plugs, labelling and claims all need checking, and pricing has to be rebuilt from landed cost in GBP rather than converted. We use what transfers and rebuild what does not."
  },
  {
    "q": "What about UK VAT, EORI and customs?",
    "a": "We are an agency, not your tax adviser, and we will not pretend otherwise. What we do is raise VAT registration, EORI numbers, importer-of-record and labelling questions at scoping — before stock ships — and work alongside your accountant or a specialist so the commercial plan and the compliance plan match."
  },
  {
    "q": "FBA in the UK, or fulfil from the EU or our own warehouse?",
    "a": "For most brands selling seriously on Amazon.co.uk, UK FBA stock is what makes Prime delivery and conversion work; fulfilling British orders from the EU now means a customs border on every parcel. Seller-fulfilled still suits some bulky, slow or high-value lines. We model fees, storage and returns per ASIN before recommending."
  },
  {
    "q": "Can you deal with resellers and hijacked listings?",
    "a": "We can run the process properly: Brand Registry in place, catalogue control tightened, test buys and evidence gathered, and cases raised in the format Amazon actually acts on. We will not promise that every reseller disappears — anyone who does is selling you something — but most catalogue chaos is fixable."
  },
  {
    "q": "Do you only do Amazon, or our store as well?",
    "a": "Both, deliberately. Amazon-only brands are one policy change from a very bad quarter, so we like the store kept healthy as the margin and data channel. If you already have a store team you trust, we will happily run Amazon alone and coordinate on price and stock."
  },
  {
    "q": "How is pricing structured, and in what currency?",
    "a": "Retainer-based, scoped to catalogue size, ad spend and how much of the operation we own, and UK engagements can be invoiced and reported in GBP. We do not take a percentage that rewards us for spending more of your ad budget; indicative ranges are on our pricing page."
  },
  {
    "q": "What size of seller do you work with?",
    "a": "Brands with a real product, Brand Registry or the trademark to get it, and enough volume — or a funded launch — for proper advertising and stock planning to pay. Pure arbitrage and dropshipping accounts are not a fit, and we will say so on the first call."
  }
];

/*
 * Service + Breadcrumb + FAQPage only. The root layout already emits
 * the Organization, and FaqAccordion emits FAQPage on platform pages
 * only, so nothing here duplicates. Deliberately no LocalBusiness:
 * we serve UK Amazon brands remotely and have no office or address
 * there to claim — areaServed states the service area, nothing more.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Amazon agency services for UK brands",
      serviceType: "Amazon.co.uk listing optimisation, PPC, FBA and account management",
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Locations We Serve", item: "https://dazzlecommerce.com/locations-we-serve/" },
        { "@type": "ListItem", position: 3, name: "Amazon Agency UK", item: PAGE_URL },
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
  "Amazon.co.uk run as its own marketplace, not a copy of your US or EU account",
  "Listings, Sponsored Ads, FBA stock and account health under one owner",
  "UK VAT, customs and labelling questions flagged early, never guessed at",
  "Calls, reporting and peak cover scheduled around UK working hours"
];
const heroStats = [
  {
    "value": "GBP",
    "label": "Pricing and reporting",
    "icon": "fa-solid fa-sterling-sign"
  },
  {
    "value": "FBA",
    "label": "UK stock, planned",
    "icon": "fa-solid fa-boxes-stacked"
  }
];
const marketTiles = [
  {
    "value": "GBP",
    "label": "Pounds, plainly",
    "sub": "Fees, budgets and margin reported in GBP"
  },
  {
    "value": ".co.uk",
    "label": "Its own store",
    "sub": "Separate catalogue, ads and stock from the EU"
  },
  {
    "value": "Prime",
    "label": "The expectation",
    "sub": "Fast, tracked delivery shoppers compare you on"
  },
  {
    "value": "Q4",
    "label": "Peak, prepared",
    "sub": "Black Friday and Christmas stock planned early"
  }
];
const oppGroups = [
  {
    "title": "What Amazon.co.uk gives a brand",
    "items": [
      "A large, habit-formed Prime audience that starts product searches on Amazon",
      "One country, one language and one currency — simpler than a multi-store EU rollout",
      "FBA delivery and returns that a small team could not match from its own unit",
      "Brand tools — Store, A+ Content, Vine where eligible — that reward registered brands"
    ]
  },
  {
    "title": "What makes it hard",
    "items": [
      "The UK is no longer inside EU fulfilment networks, so stock and customs split in two",
      "Referral, FBA and storage fees that quietly eat a price set from the US or EU",
      "Resellers, grey imports and lookalike listings in competitive categories",
      "Advertising auctions where every serious competitor in the category is also bidding"
    ]
  }
];
const services = [
  {
    "num": "01",
    "title": "Amazon Listing Optimisation",
    "href": "/amazon-listing-optimization/",
    "icon": "fa-solid fa-list-check",
    "body": "Titles, bullets, images and A+ Content written for how UK shoppers search and compare — British spelling, metric sizes where they belong, and claims your product can actually support."
  },
  {
    "num": "02",
    "title": "Amazon PPC",
    "href": "/amazon-ppc-agency/",
    "icon": "fa-solid fa-rectangle-ad",
    "body": "Sponsored Products, Brands and Display structured by intent and margin, with search-term harvesting and negatives worked weekly rather than left to Amazon's defaults."
  },
  {
    "num": "03",
    "title": "Amazon SEO",
    "href": "/amazon-seo-services/",
    "icon": "fa-solid fa-magnifying-glass",
    "body": "Keyword architecture across title, bullets, backend terms and A+ so the listing indexes for the terms UK buyers use, not the ones a US keyword tool suggested."
  },
  {
    "num": "04",
    "title": "FBA & Inventory Planning",
    "href": "/ecommerce-management/",
    "icon": "fa-solid fa-boxes-stacked",
    "body": "Replenishment, storage-fee exposure, stranded and ageing stock, and peak-season inbound timing — because an out-of-stock hero ASIN loses rank faster than it regains it."
  },
  {
    "num": "05",
    "title": "Brand Registry & Protection",
    "href": "/amazon-agency/",
    "icon": "fa-solid fa-shield-halved",
    "body": "Brand Registry setup support, catalogue control, and a worked process for incorrect details, hijacked listings and resellers who should not be on your page."
  },
  {
    "num": "06",
    "title": "Creative & A+ Content",
    "href": "/ecommerce-creative-content/",
    "icon": "fa-solid fa-palette",
    "body": "Main images that survive a mobile search grid, infographics that answer the objection, and Brand Store pages that turn an ad click into a range browse."
  },
  {
    "num": "07",
    "title": "Marketplace Management",
    "href": "/marketplace-management-marketing/",
    "icon": "fa-solid fa-shop",
    "body": "eBay UK and other channels run alongside Amazon deliberately, with price architecture that stops your own listings competing with each other."
  },
  {
    "num": "08",
    "title": "Your Own Store, Too",
    "href": "/shopify-agency/",
    "icon": "fa-solid fa-store",
    "body": "Shopify or WooCommerce kept as the margin and data channel, with catalogue and stock kept consistent so Amazon growth does not hollow out the business you own."
  }
];
const channels = [
  {
    "img": "/images/uk-channel-market.webp",
    "alt": "Warehouse operative arranging marketplace stock on shelving",
    "title": "Amazon.co.uk, properly run",
    "body": "The core of this page: catalogue, advertising, FBA and account health managed as one account with one margin number, not four disconnected tasks.",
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
    "img": "/images/uk-channel-store.webp",
    "alt": "Smartphone beside a miniature shopping trolley representing a brand's own online store",
    "title": "The store you own",
    "body": "Amazon rents you demand; your store owns the customer. We keep both honest — range, price and stock decided per channel instead of drifting.",
    "links": [
      {
        "label": "Shopify agency",
        "href": "/shopify-agency/"
      },
      {
        "label": "Shopify agency London",
        "href": "/shopify-agency-london/"
      },
      {
        "label": "WooCommerce",
        "href": "/woocommerce-agency/"
      },
      {
        "label": "eCommerce agency UK",
        "href": "/ecommerce-agency-uk/"
      }
    ]
  },
  {
    "img": "/images/uk-channel-acq.webp",
    "alt": "Tablet showing eCommerce performance charts on a desk",
    "title": "Demand beyond the marketplace",
    "body": "Search, social and email that build a brand people type into Amazon by name — the cheapest ranking signal there is, and the one pure PPC agencies skip.",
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
    "img": "/images/uk-europe-in.webp",
    "alt": "Worker loading boxes into a delivery truck for export",
    "eyebrow": "UK IS NOT THE EU",
    "title": "VAT, EORI and a border in the middle",
    "body": "Since Brexit, selling into the UK and selling into the EU are two operations. Goods crossing that border need customs declarations, the right EORI numbers and VAT treatment sorted before the first pallet moves — and Amazon's European networks no longer treat British stock as interchangeable.",
    "bullets": [
      "UK and EU stock planned separately, with FBA placement decided per market",
      "VAT registration and EORI questions raised at scoping, with specialists brought in",
      "Importer, labelling and product-compliance checks before listings go live",
      "Landed cost rebuilt from duty, freight and fees — not converted from a US price"
    ],
    "links": [
      {
        "label": "eCommerce agency UK",
        "href": "/ecommerce-agency-uk/"
      },
      {
        "label": "Locations we serve",
        "href": "/locations-we-serve/"
      }
    ]
  },
  {
    "img": "/images/uk-land-peak.webp",
    "alt": "Christmas lights over a London shopping street during peak trading",
    "eyebrow": "PEAK",
    "title": "Prime Day to Christmas, without the panic",
    "body": "British peak is compressed and unforgiving: Black Friday, Christmas cut-offs, then January returns. FBA inbound deadlines and storage limits mean the work is done months ahead or not at all.",
    "bullets": [
      "Inbound and deal calendar built backwards from Amazon's cut-offs",
      "Ad budgets and bids planned for auction inflation, not surprised by it",
      "Returns and refurbishment cost inside the January numbers",
      "Listing and image refreshes finished before traffic arrives"
    ],
    "links": [
      {
        "label": "Amazon PPC",
        "href": "/amazon-ppc-agency/"
      },
      {
        "label": "eCommerce management",
        "href": "/ecommerce-management/"
      }
    ]
  }
];
const steps = [
  {
    "num": "01",
    "title": "Understand",
    "body": "Margin per ASIN after referral fees, FBA, storage, returns and ads — in GBP, with landed cost included. Most UK accounts have never seen that number cleanly."
  },
  {
    "num": "02",
    "title": "Audit",
    "body": "Catalogue, listings, ad account, inventory health, Brand Registry status and account-health flags, plus what resellers are doing on your pages."
  },
  {
    "num": "03",
    "title": "Strategize",
    "body": "A ranked plan: which ASINs earn investment, which get repriced or retired, and what stock the next two quarters actually need."
  },
  {
    "num": "04",
    "title": "Execute",
    "body": "Listing rebuilds, campaign restructure, FBA replenishment rhythm and catalogue clean-up run by one team on one calendar."
  },
  {
    "num": "05",
    "title": "Optimize",
    "body": "Weekly search-term, bid and price work against contribution per ASIN, with a monthly review that separates growth from bought revenue."
  },
  {
    "num": "06",
    "title": "Scale",
    "body": "EU stores, the US, or new categories added once the UK account is profitable — each as its own operation, with its own stock and tax questions answered first."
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
    "icon": "fa-solid fa-sterling-sign",
    "title": "Margin-first, in pounds",
    "body": "Contribution after every Amazon fee, returns and advertising — not sales and an ACoS figure quoted without the costs underneath it.",
    "bullets": [
      "Fee and storage changes modelled as they land",
      "Price decisions defended with evidence",
      "Unprofitable ASINs named plainly"
    ]
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Remote, on UK time",
    "body": "We will not pretend to a British office we do not have. We work remotely, keep UK working hours for calls and peak cover, and put the saving into senior time.",
    "bullets": [
      "Calls and reporting in your working day",
      "Peak events watched live",
      "Written updates you can forward internally"
    ]
  }
];
const fits = [
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home, kitchen and living",
    "body": "Comparison-heavy categories where images, dimensions and A+ Content decide the click, and where FBA fees on bulky items need pricing discipline.",
    "links": [
      {
        "label": "Listing optimisation",
        "href": "/amazon-listing-optimization/"
      },
      {
        "label": "Creative and content",
        "href": "/ecommerce-creative-content/"
      }
    ]
  },
  {
    "img": "/images/uk-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Health, beauty and supplements",
    "body": "Compliant claims, Subscribe & Save where the product supports it, and review quality protected — categories where a policy strike costs more than a slow month.",
    "links": [
      {
        "label": "Amazon SEO",
        "href": "/amazon-seo-services/"
      },
      {
        "label": "Amazon agency",
        "href": "/amazon-agency/"
      }
    ]
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Consumer electronics and accessories",
    "body": "Specification-led listings, compatibility content that cuts returns, and advertising structured around model and use-case searches rather than broad waste.",
    "links": [
      {
        "label": "Amazon PPC",
        "href": "/amazon-ppc-agency/"
      },
      {
        "label": "Marketplace management",
        "href": "/marketplace-management-marketing/"
      }
    ]
  }
];

export default function AmazonAgencyUkPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {/* 1. Hero */}
      <section className="hero amukx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Amazon.co.uk &amp; the United Kingdom</Pill>
              <h1>Amazon Agency UK, for Brands That Count the Fees</h1>
              <p className="lead">We are a remote-first Amazon agency working with brands selling on Amazon.co.uk — listings, Sponsored Ads, FBA inventory and account health run as one programme, in pounds. Britain is a mature, Prime-shaped market with a customs border between it and the EU; treated as its own operation it is excellent business, treated as an afterthought it leaks margin quietly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row amukx-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a UK Amazon call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="amukx-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/uk-hero.webp" alt="Warehouse team walking a fulfilment aisle at a UK distribution centre" width={1920} height={1280} priority />
              </div>
              <div className="amukx-hero-stats">
                {heroStats.map((s) => (
                  <div className="amukx-hero-stat" key={s.label}>
                    <span className="amukx-hero-stat-icon">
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
      <section className="section amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-globe" center>The UK Amazon Market</Pill>
            <h2>One Marketplace, One Border, No Shortcuts</h2>
            <p className="lead">UK shoppers start product searches on Amazon out of habit and judge every listing against Prime delivery. Since Brexit the operational picture changed underneath that habit: stock, VAT and fulfilment split between the UK and the EU, and accounts that never rebuilt their numbers are the ones that stall.</p>
          </div>
          <div className="amukx-market-split">
            <div className="amukx-market-lists">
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
            <div className="amukx-market-img">
              <Image src="/images/uk-exp-inbound.webp" alt="Cargo ship and cranes at a commercial dock" width={1920} height={1280} />
            </div>
          </div>
          <div className="amukx-market-stats">
            {marketTiles.map((s) => (
              <div className="amukx-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section section-soft amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Run</Pill>
            <h2>Amazon Services for UK Brands</h2>
            <p className="lead">Eight service lines under one plan and one owner. On this page they are the Amazon.co.uk view; follow any card for the full method.</p>
          </div>
          <div className="amukx-service-grid">
            {services.map((s) => (
              <article className="amukx-service-card" key={s.num}>
                <div className="amukx-service-top">
                  <span className="amukx-service-num">{s.num}</span>
                  <span className="amukx-tile amukx-tile-blue">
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
          <p className="amukx-closing">Running the whole business, not just the marketplace? See our <Link href="/ecommerce-agency-uk/">eCommerce agency work across the UK</Link>, <Link href="/ecommerce-agency-london/">London brands</Link> and every market under <Link href="/locations-we-serve/">locations we serve</Link>.</p>
        </div>
      </section>

      {/* 4. Channels / platforms */}
      <section className="section amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-compass" center>Channels</Pill>
            <h2>Amazon First, But Never Amazon Only</h2>
            <p className="lead">A healthy UK brand usually runs three layers: Amazon.co.uk for demand, its own store for margin and data, and the search and social work that makes people ask for the brand by name. We plan them as one system.</p>
          </div>
          <div className="amukx-channel-grid">
            {channels.map((c) => (
              <article className="amukx-channel-card" key={c.title}>
                <Image className="amukx-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="amukx-link-rows">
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
      <section className="section section-soft amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-truck-fast" center>Border &amp; Peak</Pill>
            <h2>The Two Things UK Sellers Get Wrong</h2>
            <p className="lead">Most underperforming UK accounts share two causes: the border was treated as paperwork instead of an operating model, and peak was treated as a promotion instead of a supply-chain deadline. Both are plannable.</p>
          </div>
          <div className="amukx-deliv-grid">
            {detailGroups.map((g) => (
              <article className="amukx-deliv-card" key={g.title}>
                <Image className="amukx-deliv-img" src={g.img} alt={g.alt} width={1920} height={1280} />
                <h4 className="amukx-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="amukx-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="amukx-closing">We are not your customs broker or tax adviser. We make sure their answers arrive before your stock does.</p>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-diagram-project" center>How We Work</Pill>
            <h2>Our Growth Framework</h2>
            <p className="lead">Six steps, in this order, on every UK Amazon engagement. You always know which one you are in.</p>
          </div>
          <div className="amukx-step-grid">
            {steps.map((s) => (
              <article className="amukx-step-card" key={s.num}>
                <span className="amukx-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="amukx-closing">Want the diagnostic before the retainer? Start with an <Link href="/ecommerce-audit/">eCommerce audit</Link> or a <Link href="/book-a-strategy-call/">strategy call</Link>.</p>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amukx-page">
        <div className="container">
          <div className="amukx-why-split">
            <div className="amukx-head amukx-head-left">
              <Pill icon="fa-solid fa-award">Why Us</Pill>
              <h2>Why UK Brands Choose Dazzle Commerce</h2>
              <p className="lead">Three things clients tell us are different about working with us.</p>
            </div>
            <div className="amukx-why-img">
              <Image src="/images/uk-whyus.webp" alt="Colleagues reviewing an eCommerce plan in a conference room" width={1920} height={1280} />
            </div>
          </div>
          <div className="amukx-why-grid">
            {whyCards.map((w) => (
              <article className="amukx-why-card" key={w.title}>
                <span className="amukx-tile amukx-tile-blue">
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
          <p className="amukx-closing">Ready to compare us properly? Start with <Link href="/case-studies/">the case studies</Link> and <Link href="/pricing/">what engagements cost</Link>.</p>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="section amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-bag-shopping" center>Who This Fits</Pill>
            <h2>UK Categories We Are Built For</h2>
            <p className="lead">Amazon.co.uk rewards categories where comparison, reviews and fast delivery decide the sale. These are the ones where our way of running an account tends to pay fastest.</p>
          </div>
          <div className="amukx-channel-grid">
            {fits.map((c) => (
              <article className="amukx-channel-card" key={c.title}>
                <Image className="amukx-channel-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="amukx-link-rows">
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
      <section className="section section-soft amukx-page">
        <div className="container">
          <div className="amukx-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Questions UK Amazon Brands Ask Us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section amukx-page final-cta-blue amukx-cta">
        <div className="container">
          <h2>Ready to Run Amazon.co.uk Properly?</h2>
          <p className="lead">Tell us what you sell, where your stock sits and what the account feels stuck on. We will come back with an honest read on what is fixable first — and what is not worth doing at all.</p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a UK Amazon call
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

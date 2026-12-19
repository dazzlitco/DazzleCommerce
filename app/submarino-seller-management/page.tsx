import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
  description: "Submarino closed into Americanas in July 2024. We migrate Submarino sellers to the Americanas marketplace: catalogue, CNPJ, Pix and frete.",
  alternates: { canonical: "https://dazzlecommerce.com/submarino-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/submarino-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
    description: "Submarino closed into Americanas in July 2024. We migrate Submarino sellers to the Americanas marketplace: catalogue, CNPJ, Pix and frete.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Submarino Seller Management Agency | Brazil Marketplace Growth",
    description: "Submarino closed into Americanas in July 2024. We migrate Submarino sellers to the Americanas marketplace: catalogue, CNPJ, Pix and frete.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Submarino today?",
    "a": "You cannot. Americanas S.A. folded Submarino into Americanas in July 2024 and the Submarino site no longer trades as a separate marketplace. The honest route is the Americanas marketplace, and that is what we set up."
  },
  {
    "q": "What happened to Submarino sellers and listings?",
    "a": "The brand and operation were consolidated into Americanas. Catalogue data, reviews and reputation should never be assumed to have transferred cleanly; we audit what survives and rebuild the rest."
  },
  {
    "q": "What are Americanas seller fees for former Submarino sellers?",
    "a": "Commissions and any logistics or promotional charges vary by category and agreement, with Brazilian tax and frete on top. There is no Submarino rate card to quote; we model the actual Americanas terms offered."
  },
  {
    "q": "Who is eligible to sell on Americanas?",
    "a": "Businesses that can invoice in Brazil with CNPJ and nota fiscal, meet product rules and deliver reliably. Foreign brands generally need a Brazilian entity or local partner."
  },
  {
    "q": "Will my Submarino customers find me on Americanas?",
    "a": "Only if the brand is present, correctly categorised and searchable there. Relaunch visibility, current imagery and flawless early orders do the work redirects cannot."
  },
  {
    "q": "Do Submarino reviews transfer to Americanas?",
    "a": "Do not count on it. Plan as if reputation is re-earned, and treat early Americanas orders and atendimento as brand capital."
  },
  {
    "q": "What replaces Submarino promotions?",
    "a": "Americanas app campaigns, cupons, Pix discounts, cartão parcelado and the big Brazilian peaks — Dia do Consumidor, Mães, Namorados, Black Friday and Natal."
  },
  {
    "q": "Should former Submarino sellers also consider Mercado Livre or Amazon.com.br?",
    "a": "Often yes. Americanas inherits much of the old audience, but the right Brazilian mix depends on category, frete and margin, and we will say so plainly."
  },
  {
    "q": "Can Americanas stores help former Submarino sellers?",
    "a": "Where marketplace and category rules allow, store collection and the physical network are advantages Submarino never really offered. They can shorten delivery in many cities, provided stock data and packaging are accurate enough for a customer journey to a real counter."
  },
  {
    "q": "What should we do with old Submarino content and imagery?",
    "a": "Audit it, do not worship it. Bestseller data and good photography may travel; dated packshots, old taxonomy and promotional copy from a closed site should be rebuilt for Americanas categories, app browsing and current Brazilian Portuguese."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "July 2024",
    "label": "Submarino folded in"
  },
  {
    "icon": "fa-solid fa-ticket",
    "value": "Americanas",
    "label": "The surviving marketplace"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Rebuilt",
    "label": "Catalogue & reputation"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Brazil-wide",
    "label": "Stores and delivery"
  }
];

const heroChecks = [
  "Honest starting point: Submarino closed into Americanas in July 2024, so we migrate sellers rather than pretend otherwise",
  "Catalogue, images and product data salvaged where possible, rebuilt for Americanas categories where not",
  "CNPJ, nota fiscal, frete, Pix and parcela economics set up for the marketplace that actually trades"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Paying for a closed platform",
    "body": "Agencies and old contracts still promising Submarino growth after July 2024."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Listings that redirect nowhere useful",
    "body": "Customers and search traffic landing in a store where your range is absent."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Reviews left behind",
    "body": "Years of Submarino reputation not automatically present on Americanas."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Catalogue in the wrong taxonomy",
    "body": "Book-and-tech era data forced into a generalist store’s aisles."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Old promotional habits",
    "body": "Submarino coupon instincts applied to Americanas app and Pix mechanics."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Tax and account loose ends",
    "body": "CNPJ, nota fiscal and seller records tangled between old and new operations."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Frete promises from another era",
    "body": "Delivery terms that no longer match Americanas logistics or regions."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Images dated by a decade",
    "body": "Submarino-era packshots beside current Americanas brands."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Customers never told",
    "body": "Loyal buyers searching the old name and finding rivals instead."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Range built for narrower shelves",
    "body": "Categories that thrived on Submarino needing repositioning in a bigger store."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "First orders treated casually",
    "body": "New reputation damaged before it has a chance to form."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Migration delayed every quarter",
    "body": "Competitors taking the Americanas shelf your range should occupy."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Submarino Exit & Asset Audit",
    "body": "What catalogue, data, images and customer equity can be salvaged.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Americanas Marketplace Onboarding",
    "body": "CNPJ, tax, documentation and category approval."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Catalogue Rebuild in Portuguese",
    "body": "Taxonomy, attributes, medidas, voltagem and garantia redone.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Americanas Discovery",
    "body": "Categories, app browsing and search matched to the bigger store.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Pix, Parcela & Cupom Promotion",
    "body": "Current Americanas mechanics, modelled by margin."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creative Refresh",
    "body": "Current imagery and Portuguese graphics for a new shopfront.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Reputation Rebuilding",
    "body": "Flawless early orders, review care and atendimento.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Brazilian Channel Advice",
    "body": "Where Americanas sits beside Mercado Livre and others.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Salvage Audit",
    "items": [
      "Product data, images and bestsellers worth carrying over",
      "Dead lines and dated content left behind deliberately",
      "Customer and category equity assessed honestly"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Rebuilt Listings",
    "items": [
      "Brazilian Portuguese titles for Americanas taxonomy",
      "Medidas, voltagem, material and garantia complete",
      "Delivery and retira em loja expectations current",
      "Gift and occasion detail where the store rewards it"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "New Architecture",
    "items": [
      "Generalist categories chosen, not inherited",
      "Tech, home, beauty and gifting placed correctly",
      "Sets and accessories for app-led baskets",
      "Seasonal lines separated from the core"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Reputation Care",
    "items": [
      "Early reviews read and answered daily",
      "Returns traced to migration data errors",
      "Slow lines repriced through Pix and parcela",
      "Catalogue refreshed for each Americanas peak"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Dispatch and stock accuracy from the first Americanas order",
    "Nota fiscal correct, old account loose ends closed",
    "Regional delivery and store collection watched"
  ],
  [
    "Portuguese atendimento worthy of Submarino’s old reputation",
    "Damage, returns and garantia cases tracked",
    "App campaign orders staffed properly"
  ],
  [
    "Consumidor, Mães, Namorados and Black Friday calendars aligned",
    "Reporting on kept orders and new reputation",
    "Weekly fixes ranked by trust at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Americanas categories and filters before old Submarino keywords",
    "Brazilian terms current shoppers actually type",
    "Attributes complete for a generalist store"
  ],
  [
    "Mobile and app-first titles and first images",
    "New reviews earned through flawless fulfilment",
    "Gift and seasonal terms refreshed in season"
  ],
  [
    "Brand searches landing on live Americanas listings",
    "Sets surfaced for occasion baskets",
    "Redirect-era dead ends tidied where possible"
  ]
];

const paidLists: string[][] = [
  [
    "Pix discounts and parcelas modelled as separate levers",
    "App cupons and sponsored visibility where available",
    "Relaunch offers that reintroduce the brand"
  ],
  [
    "Dia do Consumidor, Namorados and Black Friday by intent",
    "Frete incentives only where geography allows",
    "Gift-season bundles with delivery certainty"
  ],
  [
    "Margin after tax, frete, damage and returns",
    "Spend weighed across Brazilian marketplaces",
    "Judged on kept orders and repeat buyers"
  ]
];

const healthLists: string[][] = [
  [
    "New-account ratings and complaints read daily at first",
    "Tax, listing and document flags cleared fast",
    "Delivery performance by state and carrier"
  ],
  [
    "Damage and returns by migration-era cause",
    "Garantia case ageing watched closely",
    "Stock age before Black Friday"
  ],
  [
    "CNPJ and nota fiscal obligations current",
    "Americanas campaign and holiday awareness",
    "Exceptions with owners, not nostalgia"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and a speaker",
    "title": "Electronics & audio range"
  },
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Product photography prepared for a main listing image",
    "title": "Main-image standards"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "In-context product photography for a marketplace listing",
    "title": "Lifestyle imagery"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Shelves stocked with skincare and cosmetics products",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fashion flat lays"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Campaign banner creative for a marketplace promotion",
    "title": "Campaign banners"
  },
  {
    "img": "/images/aliexpress-tile-variation.webp",
    "alt": "Product variation image showing available options",
    "title": "Variation imagery"
  },
  {
    "img": "/images/sft-merchandising.webp",
    "alt": "Dumbbells and a resistance band laid out on a wooden surface",
    "title": "Sports & fitness range"
  }
];

const creativeLists: string[][] = [
  [
    "Current packshots replacing Submarino-era imagery",
    "Scale and material detail in Portuguese",
    "Tech connections, compatibility and in-the-box shots",
    "Home and beauty presentation for a generalist store"
  ],
  [
    "Gift-ready images for Mães, Namorados and Natal",
    "Medidas and voltagem graphics where needed",
    "App-thumbnail clarity tested on phones",
    "Brand story reintroduced without pretending nothing changed"
  ]
];

const journeyLabels = [
  "Old customer searches",
  "Finds you on Americanas",
  "Pays by Pix or parcela",
  "Trust rebuilt"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Recognition",
    "items": [
      "Brand findable in the new store",
      "Range familiar, presentation current",
      "Relaunch offers with a reason"
    ]
  },
  {
    "title": "Confidence",
    "items": [
      "Complete Portuguese product data",
      "Garantia and delivery honest",
      "Early reviews earned properly"
    ]
  },
  {
    "title": "Payment Choice",
    "items": [
      "Pix discount for cash buyers",
      "Parcelas for considered purchases",
      "Cupons without margin panic"
    ]
  },
  {
    "title": "Return Visits",
    "items": [
      "Americanas app habits and occasions",
      "Service worthy of the old name",
      "Seasonal ranges worth coming back for"
    ]
  }
];

const campaignTimeline = [
  "Closure audit",
  "Salvage assets",
  "Americanas rebuild",
  "Relaunch",
  "Black Friday",
  "Reputation review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Calendar You Inherit",
    "items": [
      "Dia do Consumidor and app campaigns",
      "Mães, Namorados and gifting seasons",
      "Black Friday brasileira and Natal"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Current Mechanics",
    "items": [
      "Pix, parcela and cupom levers chosen deliberately",
      "Relaunch visibility separated from everyday trading",
      "Price integrity across Brazilian channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Operations",
    "items": [
      "Freight and stock booked months ahead",
      "Regional delivery beyond the Sudeste",
      "Atendimento staffed for app surges"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Kept orders and new reviews together",
      "Which old customers found you again",
      "Range lessons for the bigger store"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Closure Audit",
    "body": "Confirm accounts, assets, tax loose ends and what survives."
  },
  {
    "num": "02",
    "title": "Americanas Setup",
    "body": "CNPJ, nota fiscal, documents and category approval."
  },
  {
    "num": "03",
    "title": "Catalogue Rebuild",
    "body": "Taxonomy, Portuguese data and creative redone."
  },
  {
    "num": "04",
    "title": "Careful Relaunch",
    "body": "Core range live, early orders made flawless."
  },
  {
    "num": "05",
    "title": "Seasonal Trading",
    "body": "Consumidor, gifting, Black Friday and Natal."
  },
  {
    "num": "06",
    "title": "Grow in the Bigger Store",
    "body": "Categories widened where reputation allows."
  }
];

const fitRows = [
  {
    "goal": "You sold on Submarino and stalled",
    "fit": "Asset audit and Americanas migration."
  },
  {
    "goal": "You planned Submarino, then it closed",
    "fit": "Honest Americanas entry instead."
  },
  {
    "goal": "Reviews and traffic were lost",
    "fit": "Reputation rebuilding and brand discovery."
  },
  {
    "goal": "Catalogue does not fit Americanas",
    "fit": "Taxonomy and Portuguese data rebuild."
  },
  {
    "goal": "Win Black Friday in the new store",
    "fit": "Freight, stock and Pix offers early."
  },
  {
    "goal": "Reach beyond the Sudeste",
    "fit": "Regional delivery and store collection."
  },
  {
    "goal": "Keep old customers",
    "fit": "Relaunch communication and flawless service."
  },
  {
    "goal": "Choose the right Brazilian mix",
    "fit": "Americanas beside rivals, coherently priced."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "We Tell You It Closed",
    "body": "No retainer built on a platform that stopped trading in 2024."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Migration Craft",
    "body": "Assets salvaged, taxonomy rebuilt, reputation re-earned."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Brazilian Tax Realism",
    "body": "CNPJ, nota fiscal and ICMS handled from day one."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Portuguese Properly",
    "body": "Current listings for current Americanas shoppers."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Pix and Parcela Fluency",
    "body": "Payment levers modelled separately."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Regional Logistics",
    "body": "Frete and delivery planned state by state."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Reputation Protection",
    "body": "Early orders treated as brand capital."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Channel Honesty",
    "body": "Americanas recommended only where it fits."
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
    "name": "Illustrative: former Submarino tech seller",
    "sub": "Americanas — migration scenario",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones on a bright yellow background",
    "gallery": "Catalogue and taxonomy rebuild",
    "challenge": "Strong electronics range stranded when Submarino folded in, data built for narrower shelves.",
    "services": "Asset audit, Americanas onboarding and creative.",
    "strategy": "Rebuilt categories, compatibility data, Pix and parcela offers, careful relaunch.",
    "result": "The intended direction: old customers finding the brand again in the bigger store.",
    "metrics": [
      {
        "value": "Live",
        "label": "On Americanas"
      },
      {
        "value": "Clearer",
        "label": "Categories"
      },
      {
        "value": "Rebuilt",
        "label": "Reviews"
      }
    ]
  },
  {
    "name": "Illustrative: books and gifts range",
    "sub": "Americanas — gifting scenario",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Occasion repositioning",
    "challenge": "Submarino-era gift lines with dated imagery and no app-season planning.",
    "services": "Creative refresh, seasonal trading and operations.",
    "strategy": "Gift-ready presentation, Mães and Namorados calendars, delivery certainty.",
    "result": "The intended direction: occasions carrying a range nostalgia cannot.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Gifting"
      },
      {
        "value": "Current",
        "label": "Imagery"
      },
      {
        "value": "Steadier",
        "label": "Peaks"
      }
    ]
  },
  {
    "name": "Illustrative: home brand that missed Submarino",
    "sub": "Americanas — new entry scenario",
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful garments in a fashion boutique",
    "gallery": "Honest first marketplace",
    "challenge": "A brand budgeted for Submarino after closure, unsure where its customer went.",
    "services": "Channel advice, tax setup and catalogue.",
    "strategy": "Americanas entry with medidas, frete mapping and first-home sets.",
    "result": "The intended direction: money spent on a trading marketplace, not a memory.",
    "metrics": [
      {
        "value": "Honest",
        "label": "Channel choice"
      },
      {
        "value": "Ready",
        "label": "Tax & frete"
      },
      {
        "value": "Calmer",
        "label": "Launch"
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
    <div className="sub-card-head">
      <span className="sub-tile sub-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sub-list-card">
      <div className="sub-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SubmarinoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sub-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Submarino Seller Management</Pill>
              <h1>Submarino Sellers: Your Route Into the Americanas Marketplace</h1>
              <p className="lead">Plainly first: you can no longer sell on Submarino. Americanas S.A. folded the Submarino brand and site into Americanas in July 2024, ending a pioneer of Brazilian eCommerce — books, games, electronics and the famous Submarino service culture included. Any agency still selling you Submarino onboarding is selling a closed shop. What we do instead is move former Submarino sellers, and brands that wanted that customer, into the Americanas marketplace properly: catalogue, tax, frete, Pix and reputation rebuilt rather than assumed.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sub-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Submarino audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sub-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/elc-acquisition.webp"
                  alt="A shopper browsing electronics in a brightly lit store"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sub-hero-stats">
                {heroStats.map((s) => (
                  <div className="sub-hero-stat" key={s.label}>
                    <span className="sub-hero-stat-icon">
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
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Submarino is gone — here is what sellers do now</h2>
            <p className="lead">The problems now are migration problems: dead listings, lost reviews, customers searching a brand that redirects, and ranges built for Submarino’s book-and-tech shopper landing in a broader Americanas store.</p>
          </div>
          <div className="sub-prob-grid">
            {problems.map((pr) => (
              <article className="sub-prob-card" key={pr.title}>
                <span className="sub-tile sub-tile-orange sub-tile-lg">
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
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Migration services for former Submarino sellers</h2>
            <p className="lead">Audit what survives, rebuild for Americanas categories, and trade the new account with Brazilian tax, freight and payment reality in the plan.</p>
          </div>
          <div className="sub-services-grid">
            {services.map((sv) => (
              <article className="sub-service-card" key={sv.num}>
                <p className="sub-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sub-closing">Americanas may not be the only Brazilian home for the range — see <Link href="/platforms/">all platforms we support</Link> before deciding.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Running the Americanas account that replaced Submarino</h2>
            <p className="lead">Americanas combines a huge physical store network with its marketplace, so retira em loja, regional delivery and Portuguese atendimento shape daily operations.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sub-closing">The operating backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to a migration.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Rebuilding a Submarino catalogue for Americanas</h2>
            <p className="lead">Submarino product data rarely transfers cleanly. Titles, categories, attributes, images and garantia terms are rebuilt for Americanas taxonomy in Brazilian Portuguese.</p>
          </div>
          <div className="sub-ops-grid">
            {catalogCards.map((c) => (
              <article className="sub-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sub-closing">Copying Submarino titles into Americanas taxonomy buries products in the wrong aisles of a much bigger store.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery on Americanas after the consolidation</h2>
            <p className="lead">Americanas shoppers browse a general store — home, tech, beauty, groceries-adjacent lines and gifts — not Submarino’s narrower shelves. Placement must be rethought, not copied.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sub-closing">Americanas search and Google Brasil reward different work; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Americanas promotions, Pix and cupons</h2>
            <p className="lead">Pix discounts, cartão parcelado, cupons, app-led offers and Black Friday mechanics replace the old Submarino promotional habits.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sub-closing">App cupons and Black Friday media need a plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Creative refreshed for a new shopfront</h2>
            <p className="lead">A new shopfront deserves current imagery: true scale, Portuguese graphics and gift-ready presentation for Americanas occasions.</p>
          </div>
          <div className="sub-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sub-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sub-bullets-card">
            <div className="sub-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sub-closing">Refreshed Portuguese creative comes from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sub-page sub-navy">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Keeping Submarino customers through the move</h2>
            <p className="lead">Former Submarino customers were loyal to service. Keeping them means flawless first orders, honest delivery and reviews earned again from zero where necessary.</p>
          </div>
          <div className="sub-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sub-journey-item">
                <h4 className="sub-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sub-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sub-conv-grid">
            {conversionCards.map((c) => (
              <article className="sub-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sub-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sub-closing sub-closing-navy">Reviews do not always travel with a brand. Early Americanas orders must be boringly perfect.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Seller health on Americanas, from day one</h2>
            <p className="lead">New seller reputation is fragile. Dispatch, nota fiscal, damage and complaint handling are watched closely from the first order.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>The Americanas calendar former Submarino sellers inherit</h2>
            <p className="lead">Dia do Consumidor, Dia das Mães, Dia dos Namorados, Black Friday and Natal, plus Americanas app campaigns through the year.</p>
          </div>
          <div className="sub-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sub-timeline-item">
                <h4 className="sub-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sub-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sub-ops-grid">
            {campaignCards.map((c) => (
              <article className="sub-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sub-closing">Black Friday freight and stock are booked months ahead, migration or no migration.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Migration in six honest stages</h2>
            <p className="lead">Confirm what closed, salvage the assets, rebuild, launch, then grow. Six stages with no nostalgia tax.</p>
          </div>
          <div className="sub-steps-grid">
            {steps.map((st) => (
              <article className="sub-step-card" key={st.num}>
                <p className="sub-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sub-closing">Close the old chapter cleanly, then build the Americanas account as if reputation starts today. It largely does.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Help by where your Submarino business stands</h2>
            <p className="lead">Stranded seller, delayed migrant or new brand wanting that audience — the starting point decides the work.</p>
          </div>
          <div className="sub-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sub-compare-row${i % 2 === 1 ? " sub-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why we will not pretend Submarino still trades</h2>
            <p className="lead">Honesty about a closed platform is the first service. The rest is Brazilian marketplace craft: tax, frete, Portuguese and reputation.</p>
          </div>
          <div className="sub-why-grid">
            {whyUs.map((w) => (
              <article className="sub-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Migration scenarios, clearly illustrative</h2>
            <p className="lead">Illustrative migration scenarios only. No invented clients, no precise recovery statistics, and certainly no Submarino results from a site that no longer trades.</p>
          </div>
          <div className="sub-case-grid">
            {cases.map((c) => (
              <article className="sub-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sub-case-sub">{c.sub}</p>
                <Image className="sub-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sub-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sub-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sub-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sub-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sub-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sub-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sub-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sub-case-btns">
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
      <section className="section sub-page">
        <div className="container">
          <div className="sub-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Submarino and Americanas questions, answered straight</h2>
            <p className="lead">Closure, eligibility and Americanas fees raise the questions below. General matters are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sub-page final-cta-blue sub-cta">
        <div className="container">
          <h2>Move the business, keep the customers</h2>
          <p className="lead">If you used to sell on Submarino — or planned to — send your old range and Brazilian paperwork. We will map the honest route into Americanas and what can be salvaged.</p>
          <div className="btn-row sub-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Submarino audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "MegaMarket Seller Management Agency | Sber Marketplace Growth",
  description: "MegaMarket (Sber) seller management for brands selling in Russia: seller eligibility, Russian-language product cards, bonus-driven promotions, fulfilment options and pickup-point delivery.",
  alternates: { canonical: "https://dazzlecommerce.com/megamarket-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/megamarket-seller-management/",
    siteName: "Dazzle Commerce",
    title: "MegaMarket Seller Management Agency | Sber Marketplace Growth",
    description: "MegaMarket (Sber) seller management for brands selling in Russia: seller eligibility, Russian-language product cards, bonus-driven promotions, fulfilment options and pickup-point delivery.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaMarket Seller Management Agency | Sber Marketplace Growth",
    description: "MegaMarket (Sber) seller management for brands selling in Russia: seller eligibility, Russian-language product cards, bonus-driven promotions, fulfilment options and pickup-point delivery.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can a foreign company sell directly on MegaMarket?",
    "a": "There is no widely publicised foreign-seller programme comparable to Ozon Global. In practice MegaMarket sellers are Russian legal entities and sole traders who pass full verification, so a foreign brand typically needs its own Russian entity or an authorised Russian partner or distributor as seller of record. We confirm the current position for your case first; acceptance is never guaranteed."
  },
  {
    "q": "How do MegaMarket fees and bonuses work?",
    "a": "Commission depends on category and cooperation model, with logistics, returns and advertising on top. Sber's bonus programme also shapes the effective price shoppers pay, and bonus co-funding terms affect what you keep. We model net margin per SKU on the current terms for your model rather than quoting a generic rate."
  },
  {
    "q": "What fulfilment options are there?",
    "a": "Models range from seller-fulfilled delivery to marketplace and partner fulfilment options where offered for your category and region, with collection through pickup points. Availability changes, so we confirm the current schemes and service levels for your range before committing stock."
  },
  {
    "q": "Why does another seller win on our product card?",
    "a": "MegaMarket keeps one card per product and merges duplicates, so several sellers can share a card. Price, delivery time, rating and bonus offer then decide whose offer the shopper picks. Winning means offer engineering, not just owning the card."
  },
  {
    "q": "What documents and marking do we need?",
    "a": "Expect EAEU conformity documents — an EAC certificate or declaration depending on category — Russian labelling, Chestny Znak marking for categories such as apparel, footwear and perfume, and trademark authorisation for branded goods. Cards and even seller answers pass moderation, so content must be accurate and in Russian."
  },
  {
    "q": "How do sanctions affect selling on MegaMarket?",
    "a": "Directly. A Russian entity, Russian banking, bonus-programme participation and stock movement all sit inside sanctions and counter-sanctions rules that depend on your country, owners, bank and category. This needs your lawyer and bank involved from the first conversation; we flag the questions and do not provide legal advice."
  },
  {
    "q": "Who owns the MegaMarket account and catalogue?",
    "a": "The seller of record does — which is why the structure matters. If a partner sells on your behalf, account, card, rating and exit rights must be written into that agreement before launch, and we help you specify them."
  },
  {
    "q": "Can you run MegaMarket alongside Ozon and Wildberries?",
    "a": "Yes. One Russian-language catalogue and document pack can serve several Russian marketplaces, with pricing planned so bonus and promotion mechanics on one platform do not destroy margin on another. MegaMarket often works best once the other channels prove demand."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-building-columns",
    "value": "Sber ecosystem",
    "label": "Banking & bonus traffic"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Pickup-first",
    "label": "Regional collection points"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Higher",
    "label": "Bonus-led conversion"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Rating & service"
  }
];

const heroChecks = [
  "Eligibility first: MegaMarket sellers generally trade through a Russian legal entity or sole-trader structure, so foreign brands usually need their own Russian entity or an authorised local partner — we verify the route, banking and sanctions position before any spend, and acceptance is never guaranteed",
  "Russian-language product cards built for shared-card competition, where several sellers can sit on one card and offer quality decides the sale",
  "Unit economics modelled after category commission, logistics, returns and bonus co-funding, because the bonus price shoppers see is not the margin you keep"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No route in established",
    "body": "Assuming a foreign-seller programme exists, then discovering a Russian entity or partner is required."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Documents and marking missing",
    "body": "EAC certificates, declarations or Chestny Znak codes absent, so cards fail moderation."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Cards not written in Russian",
    "body": "Translated content that fails moderation or misses the terms shoppers search by."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Losing on shared cards",
    "body": "Duplicate cards merged, then a rival offer winning on price, delivery or bonuses."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Bonus economics unmodelled",
    "body": "Bonus-led prices that look competitive and quietly erase the margin."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promise losing the sale",
    "body": "Slow or unreliable delivery against offers collected tomorrow at a pickup point."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery below the category bar",
    "body": "Thin image sets beside rich cards answering every specification question."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns unplanned in pricing",
    "body": "Electronics and apparel returns turning a busy month into a loss."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions and reviews unworked",
    "body": "Moderated buyer answers left blank, denting the rating offer ranking depends on."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Advertising without unit economics",
    "body": "Paying for visibility on SKUs that lose money after commission and bonuses."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Peak season missed",
    "body": "11.11, Black Friday and New Year arriving with no stock or promotion plan."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Partner-structure risk",
    "body": "A local partner holding the account, cards and ratings with no written exit terms."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "MegaMarket Account Management",
    "body": "Eligibility and entity-route check, registration support and the weekly trading rhythm once live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product Cards & Catalog Management",
    "body": "Russian titles, characteristics and imagery built to pass moderation and win shared cards."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "MegaMarket SEO & Discovery",
    "body": "Keyword research for how Russian shoppers search inside the Sber ecosystem.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Advertising, Bonuses & Promotions",
    "body": "Visibility, sale events and bonus mechanics modelled against net margin.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-truck",
    "title": "Fulfilment & Pickup-Point Logistics",
    "body": "Model choice, regional stock placement and delivery-promise management."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Card Creative",
    "body": "Imagery and specification graphics that hold their own on shared cards.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Offer & Conversion Optimization",
    "body": "Price, bonus, delivery and rating architecture that wins the offer slot.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Russia Expansion",
    "body": "SKU-level profit after every fee, plus a route across Ozon, Wildberries and Yandex Market.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Russian keyword research from shopper search behaviour",
      "Competitor offer, price, bonus and delivery analysis",
      "EAC, marking and trademark document mapping per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Cards",
    "items": [
      "Titles with brand, product and key specification clear",
      "Descriptions accurate enough to pass moderation first time",
      "Full characteristics, compatibility and what's-in-the-box detail",
      "Copy written in Russian for comparison shoppers"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, capacity",
      "Duplicate-card discipline by barcode and article number",
      "Category placement matched to MegaMarket taxonomy",
      "Seasonal range architecture, core versus promotional lines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Offer win-rate tracking on shared cards by SKU",
      "Returns-reason analysis feeding card fixes",
      "Slow-line markdown and re-presentation cycle",
      "Continuous card updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — entity file, verification and brand presentation",
    "Card maintenance, characteristics and seasonal refreshes included",
    "Price, bonus and competitor-offer monitoring"
  ],
  [
    "Buyer questions answered in Russian within moderation rules",
    "Operational monitoring — dispatch, delivery and rating",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and bonus-calendar maintenance",
    "Reporting on profit per SKU after commission, logistics and bonuses",
    "Weekly optimization queue prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian shopper search behaviour",
    "Titles and characteristics carrying the terms shoppers type",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Offer quality on shared cards — price, delivery, rating, bonuses",
    "First-frame imagery as a click-through factor in grids",
    "Ecosystem visibility across Sber surfaces where eligible"
  ],
  [
    "Delivery speed by region through stock placement",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across MegaMarket, Ozon and Wildberries"
  ]
];

const paidLists: string[][] = [
  [
    "Visibility placements tested by category and offer quality",
    "Sale-event offers constructed by margin and stock position",
    "Bonus mechanics modelled into the effective offer price"
  ],
  [
    "Campaign timing around 11.11, Black Friday, New Year and 8 March",
    "Card imagery and titles refreshed for every event",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Spend capped by SKU-level profit after all platform costs",
    "Budget split across MegaMarket and other Russian channels",
    "Promotion measured on kept orders and net margin, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Rating, reviews and buyer-question response monitoring",
    "Moderation status — rejected cards, offers or answers",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock cover and regional placement by demand",
    "Price and bonus monitoring against competing offers"
  ],
  [
    "EAC document and Chestny Znak marking maintenance",
    "Promotion and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/bty-hero.webp",
    "alt": "Skincare bottles and tubes arranged on white shelves",
    "title": "Beauty card imagery"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers looking at a phone and payment card in a café",
    "title": "Ecosystem shopping journey"
  },
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic working under the open bonnet of a car",
    "title": "Auto category presentation"
  },
  {
    "img": "/images/fdb-freshness.webp",
    "alt": "A man holding a crate of onions and spring vegetables",
    "title": "Grocery and fresh imagery"
  },
  {
    "img": "/images/sft-community.webp",
    "alt": "A group training with dumbbells in a bright studio",
    "title": "Sporting goods cards"
  },
  {
    "img": "/images/hlt-education.webp",
    "alt": "A scientist pipetting samples in a laboratory",
    "title": "Health and supplement trust"
  },
  {
    "img": "/images/international-ecommerce-expansion-localization.webp",
    "alt": "A cork world map with pins across Europe and Asia",
    "title": "Regional market planning"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "Workers loading furniture boxes into a delivery truck",
    "title": "Bulky-goods delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Infographic first frames, not just packshots",
    "Specification and scale graphics that prevent returns",
    "What's-in-the-box and compatibility visuals",
    "Lifestyle context for home, beauty and tech lines"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Seasonal and sale-event creative refreshed in advance",
    "Brand presentation maintained to marketplace standard",
    "Short product clips for demonstration-led lines"
  ]
];

const journeyLabels = [
  "Sber app search",
  "Offer comparison",
  "Pickup point",
  "Bonus repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Effective price after bonuses against competing offers",
      "Range architecture, core lines beside seasonal heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives shared-card comparison",
      "Specification and compatibility clarity in Russian",
      "Stock availability kept honest in peak weeks"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Rating defended through review work",
      "Delivery promises to pickup points kept",
      "Documents and marking in order before listing"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Bonus mechanics that bring shoppers back",
      "Seasonal range drops returning buyers look for",
      "Quality that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Documents & marking",
  "Cards ready",
  "Season launch",
  "Sale event",
  "Post-event"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Retail Calendar",
    "items": [
      "11.11, Black Friday, New Year, 23 February and 8 March planned ahead",
      "Ranges built around climate and seasonal demand",
      "Stock placed regionally before peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Event and bonus offers modelled per SKU after all costs",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across Russian marketplaces during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Card imagery and titles refreshed ahead of peak",
      "New lines launched inside event traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Event",
    "items": [
      "Profit after commission, logistics, bonuses and returns",
      "Kept-order quality of event buyers versus evergreen buyers",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Eligibility & Audit",
    "body": "Entity or partner route, banking and sanctions position, documents, marking, cards and pricing. If there is no workable route, we say so here."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword and competitor-offer research, category price architecture, plus a margin model with commission and bonuses in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Russian retail calendar, with fulfilment model and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Cards, characteristics, imagery and documents fixed to pass moderation before advertising spend."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Visibility, bonuses and sale events timed to demand, scaled only where SKU profit holds."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Rating, delivery and returns monitored weekly, then scaling — more categories, or adjacent Russian marketplaces."
  }
];

const fitRows = [
  {
    "goal": "Check if we can sell at all",
    "fit": "Eligibility audit — entity or partner route, banking and sanctions."
  },
  {
    "goal": "Launch on MegaMarket",
    "fit": "Registration support, document pack, Russian cards and first stock plan."
  },
  {
    "goal": "Win shared product cards",
    "fit": "Offer engineering — price, bonuses, delivery and rating."
  },
  {
    "goal": "Improve search visibility",
    "fit": "MegaMarket SEO plus attribute completeness and offer quality."
  },
  {
    "goal": "Make bonuses profitable",
    "fit": "Bonus and promotion mechanics modelled per SKU."
  },
  {
    "goal": "Protect seller rating",
    "fit": "Russian review and question management within moderation rules."
  },
  {
    "goal": "Clear slow lines",
    "fit": "Markdown cadence, re-presentation and bundle offers for aged stock."
  },
  {
    "goal": "Expand across Russia",
    "fit": "One catalogue and document pack across MegaMarket, Ozon and Wildberries."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Honest About the Door",
    "body": "No assumed foreign-seller programme; entity, partner and sanctions questions answered first."
  },
  {
    "icon": "fa-solid fa-building-columns",
    "title": "Ecosystem-Aware Trading",
    "body": "Bonus mechanics and Sber-surface visibility built into pricing, not bolted on."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Russian-Language Cards",
    "body": "Titles, characteristics and buyer answers written in Russian to pass moderation."
  },
  {
    "icon": "fa-solid fa-file-circle-check",
    "title": "Documents & Marking Discipline",
    "body": "EAC and Chestny Znak mapped per SKU before listing, not after a rejection."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Shared-Card Offer Engineering",
    "body": "Price, bonus, delivery and rating tuned to win the offer slot."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "SKU-Level Profit Reporting",
    "body": "Net margin after commission, logistics, bonuses, advertising and returns."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Russian Calendar Discipline",
    "body": "11.11 to 8 March planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Partner Terms Specified",
    "body": "Account, card and exit rights written down before a partner sells for you."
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
    "name": "Lumea Beauty",
    "sub": "MegaMarket — cosmetics",
    "img": "/images/aliexpress-tile-main.webp",
    "alt": "A serum dropper bottle beside a texture and ingredients panel",
    "gallery": "Lumea ingredient-led cards",
    "challenge": "Good product losing shared cards to rivals with clearer cards and stronger bonus offers.",
    "services": "Cards, offer engineering and promotions.",
    "strategy": "Rebuild cards in Russian with ingredient detail, then model bonus offers per SKU before the 8 March peak.",
    "result": "Offer win-rate and kept orders up without deeper headline discounts.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Offer win-rate"
      },
      {
        "value": "More",
        "label": "Kept orders"
      },
      {
        "value": "Steadier",
        "label": "Margin"
      }
    ]
  },
  {
    "name": "Hartfield Home Living",
    "sub": "MegaMarket — home & furniture",
    "img": "/images/walmart-tile-lifestyle.webp",
    "alt": "A styled sideboard and shelving in a warm living room",
    "gallery": "Hartfield seasonal range edit",
    "challenge": "Slow variants tying up cash and spring home-refresh moments missed.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, regional stock placement.",
    "result": "Aged stock cleared faster and margin per season improved on the same range.",
    "metrics": [
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Nordvelt Apparel",
    "sub": "MegaMarket — clothing",
    "img": "/images/fsh-hero.webp",
    "alt": "A clothing store rail of colourful garments under industrial lighting",
    "gallery": "Nordvelt size-grid rebuild",
    "challenge": "Orders lost to refusals: no measurement grids and colour photos that did not match the garments.",
    "services": "Cards, creative and returns optimization.",
    "strategy": "Rebuild cards with measurement grids and infographics, then plan seasonal stock by size curve.",
    "result": "Kept orders and rating up, refusal cost down on core lines.",
    "metrics": [
      {
        "value": "More",
        "label": "Kept orders"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Steadier",
        "label": "Rating"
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
    <div className="mgm-card-head">
      <span className="mgm-tile mgm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mgm-list-card">
      <div className="mgm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MegaMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mgm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">MegaMarket Seller Management</Pill>
              <h1>MegaMarket Seller Management for Brands Selling in Russia</h1>
              <p className="lead">MegaMarket is the Sber ecosystem's general marketplace — formerly SberMegaMarket — where banking, bonuses and shopping sit in one app and pickup points reach deep into Russian regions. That ecosystem traffic is attractive, but the door is narrower than on Ozon or Yandex Market: in practice sellers trade as Russian legal entities or sole traders, there is no widely publicised foreign-seller programme to rely on, and shared product cards, moderation and bonus mechanics shape how offers compete. We establish whether you have a workable route in — your own Russian entity or an authorised partner — before building anything, then run cards, pricing and promotions like a local team.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mgm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MegaMarket audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mgm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/case-nutriblend.webp"
                  alt="A customer paying by phone at a shop counter with shelves of parcels behind"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mgm-hero-stats">
                {heroStats.map((s) => (
                  <div className="mgm-hero-stat" key={s.label}>
                    <span className="mgm-hero-stat-icon">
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
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>MegaMarket seller challenges we solve</h2>
            <p className="lead">MegaMarket rewards offers that Sber-ecosystem shoppers can trust — price after bonuses, delivery to a nearby pickup point and rating on shared product cards. Most stalled sellers have an eligibility, moderation or offer problem long before advertising is the issue.</p>
          </div>
          <div className="mgm-prob-grid">
            {problems.map((pr) => (
              <article className="mgm-prob-card" key={pr.title}>
                <span className="mgm-tile mgm-tile-orange mgm-tile-lg">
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
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our MegaMarket services</h2>
            <p className="lead">Eight services covering the whole Russian operation. On MegaMarket, the entity route, documents and shared-card offer quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="mgm-services-grid">
            {services.map((sv) => (
              <article className="mgm-service-card" key={sv.num}>
                <p className="mgm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mgm-closing">Selling elsewhere in Russia too? See <Link href="/ozon-seller-management/">Ozon</Link>, <Link href="/wildberries-seller-management/">Wildberries</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Dispatch discipline and moderation-clean content are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mgm-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to MegaMarket.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Card work is unusually front-loaded, because moderation, Russian search and shared-card comparison all judge the listing before the shopper does.</p>
          </div>
          <div className="mgm-ops-grid">
            {catalogCards.map((c) => (
              <article className="mgm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mgm-closing">On the last few brands we took on, most cards were duplicates waiting to be merged. Cleaning the catalogue first is usually free offer quality.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>MegaMarket search &amp; organic visibility</h2>
            <p className="lead">MegaMarket discovery mixes internal search, category browsing, ecosystem surfaces and sale events. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mgm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>MegaMarket advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on MegaMarket centre on visibility placements, sale events and bonus mechanics. Timing them to the Russian calendar and capping them by SKU profit matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mgm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The card is the storefront in shared-card comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="mgm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mgm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mgm-bullets-card">
            <div className="mgm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mgm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mgm-page mgm-navy">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on MegaMarket, effective price after bonuses, delivery speed and rating decide which offer wins.</p>
          </div>
          <div className="mgm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mgm-journey-item">
                <h4 className="mgm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mgm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mgm-conv-grid">
            {conversionCards.map((c) => (
              <article className="mgm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mgm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mgm-closing mgm-closing-navy">A bonus offer that wins the card and loses money on every order is not a promotion, it is a leak. Modelling the bonus first is often worth more than any discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Rating, moderation status and delivery performance affect offer ranking and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Russian retail calendar concentrates around 11.11, Black Friday, New Year, 23 February, 8 March, back-to-school and the dacha season. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="mgm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mgm-timeline-item">
                <h4 className="mgm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mgm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mgm-ops-grid">
            {campaignCards.map((c) => (
              <article className="mgm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mgm-closing">Peak moments are won on documents, cards and regional stock placement, not last-minute bonus offers. Treating 11.11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our MegaMarket growth process</h2>
            <p className="lead">Six steps. Eligibility, documents and card quality sit at the front, because nothing else can start until the brand may sell and products are shoppable.</p>
          </div>
          <div className="mgm-steps-grid">
            {steps.map((st) => (
              <article className="mgm-step-card" key={st.num}>
                <p className="mgm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mgm-closing">Advertising an offer that loses money after bonuses is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>MegaMarket services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="mgm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mgm-compare-row${i % 2 === 1 ? " mgm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for MegaMarket</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="mgm-why-grid">
            {whyUs.map((w) => (
              <article className="mgm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>MegaMarket results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="mgm-case-grid">
            {cases.map((c) => (
              <article className="mgm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mgm-case-sub">{c.sub}</p>
                <Image className="mgm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mgm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mgm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mgm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mgm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mgm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mgm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mgm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mgm-case-btns">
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
      <section className="section mgm-page">
        <div className="container">
          <div className="mgm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>MegaMarket FAQs</h2>
            <p className="lead">Eight questions that come up in most MegaMarket conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mgm-page final-cta-blue mgm-cta">
        <div className="container">
          <h2>Find out whether your brand can sell profitably on MegaMarket</h2>
          <p className="lead">Book a MegaMarket audit. We will review your entity or partner route, documents and marking, card quality, pricing and bonus economics, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row mgm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a MegaMarket audit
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

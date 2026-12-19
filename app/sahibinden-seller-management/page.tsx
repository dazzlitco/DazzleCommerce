import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sahibinden Seller Management Agency | Türkiye Classifieds Growth",
  description: "Sahibinden seller management for Turkish dealers and brands: vasıta, emlak and electronics classifieds listings in Turkish, doping boosts, store presentation, chat response and safe local transactions.",
  alternates: { canonical: "https://dazzlecommerce.com/sahibinden-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/sahibinden-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Sahibinden Seller Management Agency | Türkiye Classifieds Growth",
    description: "Sahibinden seller management for Turkish dealers and brands: vasıta, emlak and electronics classifieds listings in Turkish, doping boosts, store presentation, chat response and safe local transactions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahibinden Seller Management Agency | Türkiye Classifieds Growth",
    description: "Sahibinden seller management for Turkish dealers and brands: vasıta, emlak and electronics classifieds listings in Turkish, doping boosts, store presentation, chat response and safe local transactions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Sahibinden, including from outside Türkiye?",
    "a": "Sahibinden is Türkiye's domestic classifieds platform and trading is overwhelmingly in Turkish, province by province. Buyers expect a local seller they can message, meet and inspect goods with, so selling credibly usually means Turkish presence, stock or a local partner. We will tell you plainly if your model fits."
  },
  {
    "q": "How do Sahibinden fees and doping work?",
    "a": "Posting terms vary by category — vasıta and emlak in particular have their own structures — with doping and featured visibility, and mağaza packages, on top. Exact options and prices change, so we model visibility cost against completed sales in your provinces rather than quoting generic rates."
  },
  {
    "q": "What categories fit Sahibinden best?",
    "a": "Vasıta (vehicles) and emlak (real estate) are the platform's giants, with electronics, home goods, jobs and services also strong. If your range needs card checkout and national courier fulfilment as standard, a transactional marketplace may fit better — we will say so before you spend."
  },
  {
    "q": "Why do our ads get views but no messages?",
    "a": "Usually presentation and locality: titles not written for Turkish search, vague province targeting, stock photos on used goods, or missing kilometre, damage, room or square-metre detail. Buyers compare nearby ads quickly and skip listings that withhold essentials."
  },
  {
    "q": "Who handles viewing, handover and payment?",
    "a": "In most categories buyer and seller arrange it between themselves — there is no platform checkout behind the deal. We set clear viewing terms, location and payment expectations in every ad, with guidance on kapora deposits and safe handover for high-value items."
  },
  {
    "q": "How do we avoid scams on Sahibinden?",
    "a": "Watch for fake payment receipts, kapora tricks and overpayment schemes; verify funds through your own bank before releasing goods or documents, and meet in safe places for viewings. We build these checks into your message routine."
  },
  {
    "q": "Who owns the Sahibinden account and ads?",
    "a": "You do, always. The account, mağaza, ads and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Sahibinden alongside OLX and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several classifieds channels, with pricing and province targeting planned per market. See our OLX and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-car",
    "value": "Vasıta",
    "label": "Vehicles & parts"
  },
  {
    "icon": "fa-solid fa-house",
    "value": "Emlak",
    "label": "Property listings"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Message-led",
    "label": "Enquiries & viewings"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Screened, honest ads"
  }
];

const heroChecks = [
  "Türkiye first: Sahibinden is a single-country platform, so the plan starts with your provinces, categories and local presence",
  "Ads in Turkish, written for how buyers search vasıta, emlak and electronics — with condition, location and transaction terms stated up front",
  "Doping and featured spend modelled against completed sales, not views — classifieds traffic that never messages is not growth"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-language",
    "title": "Ads not written for Turkish search",
    "body": "Titles translated word-for-word or left in English, missing the terms Turkish buyers actually type for cars, homes and phones."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Province targeting too broad",
    "body": "Ads pinned to Istanbul while stock sits in Ankara or Izmir, drawing buyers who will never travel."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Stock images or one blurry shot on used cars and electronics, so buyers assume the worst and message someone else."
  },
  {
    "icon": "fa-solid fa-car",
    "title": "Vasıta ads missing essentials",
    "body": "No kilometre, model year, fuel, gear or damage (hasar) detail where buyers filter on exactly that."
  },
  {
    "icon": "fa-solid fa-house",
    "title": "Emlak ads without essentials",
    "body": "Property ads missing room count, square metres, building age, dues or availability, drawing unsuitable enquiries."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow message replies",
    "body": "Buyers message several sellers at once; the first credible reply books the viewing."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing off the local market",
    "body": "Prices set nationally while the same car or flat fetches very different money province by province."
  },
  {
    "icon": "fa-solid fa-user-secret",
    "title": "Scams and no-shows",
    "body": "Fake payment receipts, kapora (deposit) tricks and viewing no-shows with no screening routine."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Doping bought blind",
    "body": "Visibility boosts spread evenly instead of on the listings and provinces where margin supports them."
  },
  {
    "icon": "fa-solid fa-store",
    "title": "No mağaza presence",
    "body": "Trading at volume on a basic profile where a store presentation would build trust and repeat business."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale ads",
    "body": "Sold items left live and the same stock reposted, risking moderation and buyer frustration."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sold",
    "body": "Views counted, completed sales and viewings not — no idea which provinces actually perform."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Sahibinden Account Management",
    "body": "Account and mağaza setup where it fits, province strategy and the weekly listing and message rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ad titles, attributes, condition detail and photo sets completed for Turkish search and comparison."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Sahibinden SEO & Discovery",
    "body": "Keyword research for how Turkish buyers search vasıta, emlak, electronics and home goods.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Doping and featured visibility where offered, budgeted by province and margin, not vanity views.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Moving season, university intake, bayram and year-end demand planned with stock and ads ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Real-condition photography that builds trust on used cars, property and electronics.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Message scripts in Turkish, response discipline and viewing arrangements that close sales safely.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries, viewings and completed sales by province, plus a route into adjacent Turkish channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Turkish buyer search behaviour",
      "Competitor ad and price analysis by province and category",
      "Category and attribute mapping for vasıta, emlak and electronics"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key specification up front, in Turkish",
      "Condition, kilometre, damage and service detail stated plainly",
      "Location, viewing terms and payment expectations in every ad",
      "Copy written for buyers comparing nearby ads on a phone"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Stock grouped the way buyers filter — fuel, gear, rooms, square metres",
      "Province and district targeting matched to real viewing behaviour",
      "Photo standards: real item, every angle, defects shown",
      "Core range versus one-off used stock kept clearly separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and sell-through tracking by ad, province and price band",
      "Message drop-off analysis feeding ad fixes",
      "Stale-ad refresh, reprice and re-photo cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — profile, mağaza presentation and verification where offered",
    "Ad publishing, renewal and expiry management by province",
    "Pricing checks against comparable local listings"
  ],
  [
    "Message handling in Turkish within agreed response windows",
    "Viewing and handover coordination, with safe-meeting guidance",
    "Sold-item removal and duplicate-ad cleanup"
  ],
  [
    "Doping and featured-placement maintenance by listing",
    "Reporting on enquiries, viewings and completed sales by province",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Turkish keyword research from buyer search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Correct category and subcategory placement",
    "Freshness and renewal timing so ads stay near the top",
    "Photo quality as a click-through factor in ad grids"
  ],
  [
    "Price position against comparable ads in the same province",
    "Seasonal ad refreshes ahead of local demand peaks",
    "Competitor tracking across Sahibinden and rival classifieds"
  ]
];

const paidLists: string[][] = [
  [
    "Doping selection by margin, stock depth and provincial demand",
    "Featured placements tested category by category",
    "Bundle offers — accessories, spares, services — that raise deal value"
  ],
  [
    "Spend timed to moving season, university intake and bayram peaks",
    "Ad photos and titles refreshed before boosting, not after",
    "New-province launch support separated from evergreen trading"
  ],
  [
    "Boost cost modelled against completed sales, not clicks",
    "Budget split across provinces by proven sell-through",
    "Promotion measured on net margin after delivery and handover costs"
  ]
];

const healthLists: string[][] = [
  [
    "Ad status monitoring — rejected, flagged or expired listings",
    "Account and mağaza standing checks",
    "Message response-time tracking against agreed windows"
  ],
  [
    "Scam-pattern screening: fake receipts, kapora and overpayment tricks",
    "No-show and failed-viewing tracking by province",
    "Pricing monitoring against local competitors"
  ],
  [
    "Category-rule and prohibited-item compliance",
    "Doping spend versus completed-sale tracking",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-insight-cro.webp",
    "alt": "Close-up of a car brake assembly mounted on workshop equipment",
    "title": "Vasıta & parts"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A removal truck being loaded with furniture on a city street",
    "title": "Moving & home goods"
  },
  {
    "img": "/images/elc-hero.webp",
    "alt": "Headphones and speakers arranged on wooden wall shelves",
    "title": "Electronics"
  },
  {
    "img": "/images/dub-ind-home.webp",
    "alt": "A bright living room with a grey sofa and garden views",
    "title": "Emlak & home"
  },
  {
    "img": "/images/dub-cx-language.webp",
    "alt": "A woman in a headscarf working at a laptop with papers beside her",
    "title": "Turkish-language operations"
  },
  {
    "img": "/images/resx-category.webp",
    "alt": "A person browsing a grid of product listings on a laptop",
    "title": "Listing management"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers on slatted wooden shelving",
    "title": "Tech category edit"
  },
  {
    "img": "/images/dub-ind-auto.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open",
    "title": "Used car presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual vehicle, property or item — never stock shots",
    "Condition and damage close-ups that prevent disputes at viewing",
    "Floor-plan and dimension graphics for emlak listings",
    "Lifestyle context for home and electronics lines"
  ],
  [
    "Consistent photo sets across every listing and province",
    "Seasonal campaign creative for bayram and moving peaks",
    "Mağaza branding kept within Sahibinden ad rules",
    "Short walkaround clips for cars and high-value property"
  ]
];

const journeyLabels = [
  "Turkish search",
  "Ad page",
  "Message enquiry",
  "Viewing & handover"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ads in the same province",
      "Range split between core stock and one-off used items",
      "Negotiation room planned, not improvised in messages"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison on a phone",
      "Condition, kilometre and damage clarity up front",
      "Location and availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Mağaza profile and verification where available",
      "Fast, polite replies in Turkish that book the viewing",
      "Safe meeting, kapora and payment guidance in every deal"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock alerts for repeat local buyers",
      "Accessories, spares and services offered with the main item",
      "Fair dealing that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Ads & trust ready",
  "Boost window",
  "Peak demand",
  "Follow-up",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Turkish Demand Calendar",
    "items": [
      "Moving, university, bayram and year-end peaks mapped by category",
      "Ranges built around seasonal local demand",
      "Stock and staffing planned against message volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Doping construction with modelled net margin",
      "Markdown cadence by item age, not blanket cuts",
      "Price monitoring across rival classifieds during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows in proven provinces",
      "Photo and title refresh ahead of demand surges",
      "New-category support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after doping, delivery and failed viewings",
      "Completed-sale quality from peak buyers",
      "Learnings fed into the next province's plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Account and mağaza type, provinces, ad quality, pricing, photos, reply speed and safety routines. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Turkish keyword research, competitor ad analysis by province, plus a margin model with doping and delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Turkish demand peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix ad titles, attributes, photos and condition detail before buying visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Doping and featured placements timed to local peaks, scaled into proven provinces."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Messages, moderation and completed sales monitored weekly, then scaling — more provinces or categories."
  }
];

const fitRows = [
  {
    "goal": "Launch or relaunch in Türkiye",
    "fit": "Account setup — mağaza presentation, province strategy and Turkish ad templates."
  },
  {
    "goal": "Fix ads that get views but no messages",
    "fit": "Listing management — titles, photos, condition detail and price position by province."
  },
  {
    "goal": "Improve Turkish discovery",
    "fit": "Sahibinden SEO in Turkish plus category, attribute and province-filter completeness."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Ad optimization plus reply discipline plus doping, in that order."
  },
  {
    "goal": "Win moving or university season",
    "fit": "Stock, ad refresh and boost planning for your category's biggest weeks."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Buyer screening, kapora guidance and safe-meeting routines that protect staff."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice, re-photo and bundle offers for aged items, province by province."
  },
  {
    "goal": "Expand across classifieds",
    "fit": "Multi-channel strategy across Sahibinden, OLX and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-language",
    "title": "Turkish-First Presentation",
    "body": "Buyers search and negotiate in Turkish, and our ads and messages meet them there."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Province-Level Locality",
    "body": "Sahibinden buyers filter by province and district; we target where you can genuinely serve."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Honesty",
    "body": "Kilometre, damage and property detail treated as conversion work, not a liability to hide."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "We Protect Reply Time",
    "body": "Response speed monitored weekly, because the first credible reply books the viewing."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Safety Routines Built In",
    "body": "Scam screening, kapora guidance and safe handover on every deal, not after an incident."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, viewings and completed sales by province drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after doping and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Sahibinden alongside OLX and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Anadolu Kitchen Outlet",
    "sub": "Sahibinden — home & kitchen",
    "img": "/images/cs-kit-hero.webp",
    "alt": "A modern kitchen with open shelves, jars and stainless-steel pans",
    "gallery": "Anadolu home range edit",
    "challenge": "Good stock, weak ads: translated titles, no dimensions and Istanbul targeting for stock held in Ankara.",
    "services": "Ad catalogue, Turkish copy and province targeting.",
    "strategy": "Rebuild every ad in Turkish with dimension graphics and correct province targeting, then dope only the fastest-moving lines.",
    "result": "More qualified messages per listing and faster stock turn in the pilot provinces.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Qualified enquiries"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      },
      {
        "value": "Fewer",
        "label": "Wasted messages"
      }
    ]
  },
  {
    "name": "Bosphorus Living",
    "sub": "Sahibinden — emlak & furniture",
    "img": "/images/fur-insight-seo.webp",
    "alt": "A spacious apartment living room with floor-to-ceiling windows at sunset",
    "gallery": "Bosphorus property presentation",
    "challenge": "Property and furniture ads missing room, square-metre and dues detail, drawing unsuitable enquiries and viewing no-shows.",
    "services": "Emlak listings, screening and seasonal planning.",
    "strategy": "Essentials-first Turkish ad templates, floor-plan graphics and pre-viewing screening questions.",
    "result": "Better-matched enquiries and fewer wasted viewings through moving season.",
    "metrics": [
      {
        "value": "Better",
        "label": "Enquiry quality"
      },
      {
        "value": "Fewer",
        "label": "No-shows"
      },
      {
        "value": "Faster",
        "label": "Deals agreed"
      }
    ]
  },
  {
    "name": "Vatan Oto Galeri",
    "sub": "Sahibinden — used cars (vasıta)",
    "img": "/images/aut-insight-retain.webp",
    "alt": "Close-up of a silver alloy wheel with a red brake caliper",
    "gallery": "Vatan vasıta photo routine",
    "challenge": "Cars listed without clear damage or service history, replies taking a day, and viewings lost to faster galeris.",
    "services": "Vasıta listings, reply discipline and doping planning.",
    "strategy": "Complete attribute sets, walkaround photo routines and same-hour Turkish replies, with doping on proven price bands.",
    "result": "Steadier viewing bookings and fewer price-only hagglers.",
    "metrics": [
      {
        "value": "More",
        "label": "Viewings booked"
      },
      {
        "value": "Faster",
        "label": "Replies"
      },
      {
        "value": "Steadier",
        "label": "Sale prices"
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
    <div className="shb-card-head">
      <span className="shb-tile shb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="shb-list-card">
      <div className="shb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function SahibindenSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero shb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Sahibinden Seller Management</Pill>
              <h1>Sahibinden Seller Management for Türkiye Classifieds Sellers</h1>
              <p className="lead">Sahibinden.com is Türkiye's classifieds giant — vasıta (vehicles), emlak (real estate), electronics, home goods, jobs and services advertised province by province, overwhelmingly in Turkish. Most deals are agreed by message or phone and completed in person, so local presence, Turkish-language presentation and trust decide who sells. We run Sahibinden like a Turkish local operation: ads written the way buyers search, mağaza (store) presentation where it earns its keep, doping visibility spent where margin supports it, and routines that keep scams and no-shows from eating the profit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row shb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sahibinden audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="shb-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-europe-shop-night.webp"
                  alt="A warmly lit shopfront on a cobbled European street at dusk"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="shb-hero-stats">
                {heroStats.map((s) => (
                  <div className="shb-hero-stat" key={s.label}>
                    <span className="shb-hero-stat-icon">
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
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Sahibinden seller challenges we solve</h2>
            <p className="lead">Sahibinden rewards sellers who look local, specific and trustworthy in Turkish. Most stalled accounts have a language, presentation or response-time problem long before price is the issue.</p>
          </div>
          <div className="shb-prob-grid">
            {problems.map((pr) => (
              <article className="shb-prob-card" key={pr.title}>
                <span className="shb-tile shb-tile-orange shb-tile-lg">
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
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Sahibinden services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On Sahibinden, Turkish presentation, locality and trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="shb-services-grid">
            {services.map((sv) => (
              <article className="shb-service-card" key={sv.num}>
                <p className="shb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="shb-closing">Selling on classifieds elsewhere too? See <Link href="/olx-seller-management/">OLX</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; store management</h2>
            <p className="lead">The daily operational work. Message response time and ad freshness are the two things that most often hold a Sahibinden seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="shb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Sahibinden.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on Sahibinden means ad quality at volume: complete attributes and honest condition detail are what Turkish search filters and buyers judge first.</p>
          </div>
          <div className="shb-ops-grid">
            {catalogCards.map((c) => (
              <article className="shb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shb-closing">On the last few Sahibinden accounts we took on, most vasıta ads never stated damage history clearly. Adding it cut wasted messages immediately.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Sahibinden search &amp; organic visibility</h2>
            <p className="lead">Sahibinden discovery is Turkish search, category browsing, province filters and recency. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="shb-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sahibinden advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Sahibinden centre on doping and featured visibility, varying by category. Province selection and timing matter more than total spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="shb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Ad photos &amp; classifieds creative</h2>
            <p className="lead">Photos are the storefront in classifieds comparison, especially on used cars and property. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="shb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="shb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="shb-bullets-card">
            <div className="shb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="shb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section shb-page shb-navy">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; enquiry optimization</h2>
            <p className="lead">There is no Sahibinden checkout to optimise in most categories, so conversion means everything upstream — and on Sahibinden, Turkish presentation, honest detail and reply speed do most of the selling.</p>
          </div>
          <div className="shb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="shb-journey-item">
                <h4 className="shb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shb-conv-grid">
            {conversionCards.map((c) => (
              <article className="shb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list shb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="shb-closing shb-closing-navy">A seller who only competes on price trains buyers to haggle harder. Building a trusted mağaza profile is often worth more than another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Account health, safety &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ad moderation, account standing and scam prevention affect whether you can trade at all, not just how well.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Sahibinden demand follows Turkish life — moving season, university intake, bayram holidays, wedding season and year-end vehicle buying. Planning stock and doping around them decides a large share of the year.</p>
          </div>
          <div className="shb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="shb-timeline-item">
                <h4 className="shb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right shb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="shb-ops-grid">
            {campaignCards.map((c) => (
              <article className="shb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="shb-closing">Peak moments are won on ad quality and reply capacity, not last-minute price cuts. Treating university intake as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Sahibinden growth process</h2>
            <p className="lead">Six steps. Turkish presentation, locality and ad quality sit at the front, because nothing else can start until buyers nearby can find and believe your ads.</p>
          </div>
          <div className="shb-steps-grid">
            {steps.map((st) => (
              <article className="shb-step-card" key={st.num}>
                <p className="shb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="shb-closing">Boosting weak ads harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Sahibinden services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="shb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`shb-compare-row${i % 2 === 1 ? " shb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Sahibinden</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="shb-why-grid">
            {whyUs.map((w) => (
              <article className="shb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Sahibinden results &amp; case studies</h2>
            <p className="lead">Three Turkish classifieds sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="shb-case-grid">
            {cases.map((c) => (
              <article className="shb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="shb-case-sub">{c.sub}</p>
                <Image className="shb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="shb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="shb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="shb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="shb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="shb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="shb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="shb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row shb-case-btns">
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
      <section className="section shb-page">
        <div className="container">
          <div className="shb-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Sahibinden FAQs</h2>
            <p className="lead">Eight questions that come up in most Sahibinden conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section shb-page final-cta-blue shb-cta">
        <div className="container">
          <h2>Find out what your stock could do on Sahibinden</h2>
          <p className="lead">Book a Sahibinden audit. We will review account and mağaza setup, provinces, Turkish ad quality, pricing, photos, reply speed and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row shb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Sahibinden audit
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

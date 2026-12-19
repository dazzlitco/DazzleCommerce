import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "OLX Seller Management Agency | Classifieds Growth Across Markets",
  description: "OLX seller management for dealers and brands: country-by-country classifieds listings, local-language ad copy, featured boosts, chat response and safe local pickup across OLX markets.",
  alternates: { canonical: "https://dazzlecommerce.com/olx-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/olx-seller-management/",
    siteName: "Dazzle Commerce",
    title: "OLX Seller Management Agency | Classifieds Growth Across Markets",
    description: "OLX seller management for dealers and brands: country-by-country classifieds listings, local-language ad copy, featured boosts, chat response and safe local pickup across OLX markets.",
  },
  twitter: {
    card: "summary_large_image",
    title: "OLX Seller Management Agency | Classifieds Growth Across Markets",
    description: "OLX seller management for dealers and brands: country-by-country classifieds listings, local-language ad copy, featured boosts, chat response and safe local pickup across OLX markets.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is OLX available in my country, and can I sell from abroad?",
    "a": "OLX operates as separate country sites, and availability, categories and business-seller options differ by market. In most categories buyers expect a local seller, local language and local pickup, so trading credibly usually means a local presence or partner. We check your target markets first and tell you plainly where the model works."
  },
  {
    "q": "How do OLX fees and boosts work?",
    "a": "Posting is free in many categories and markets, with paid featured, top or bump-style visibility and business packages on top; exact options and prices vary by country and category. We model boost cost against completed sales in your cities rather than quoting generic rates."
  },
  {
    "q": "What categories fit OLX best?",
    "a": "Cars, phones and electronics, furniture, property and jobs are the classic classifieds strengths, with fashion and services growing in several markets. If your range needs national shipping and checkout, a transactional marketplace may fit better — we will say so before you spend."
  },
  {
    "q": "Why do our ads get views but no chats?",
    "a": "Usually local relevance and trust: wrong language, vague location, stock photos on used goods, or a price out of line with nearby ads. Buyers compare nearby listings quickly, and ads that withhold condition detail get skipped."
  },
  {
    "q": "Who handles pickup, delivery and payment?",
    "a": "In most OLX categories the buyer and seller arrange it between themselves — there is no platform checkout standing behind the deal. We set clear pickup points, delivery radius and payment guidance in every ad, with safety routines for meetings and high-value items."
  },
  {
    "q": "How do we avoid scams on OLX?",
    "a": "Screen for the common patterns — fake payment links, overpayment and courier tricks — keep communication in chat where possible, meet in safe public places and never ship against unverified payment. We build these checks into your chat routine."
  },
  {
    "q": "Who owns the OLX account and ads?",
    "a": "You do, always. The account, ads, ratings and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run OLX alongside Gumtree and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several classifieds channels, with pricing and city targeting planned per market. See our Gumtree and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-earth-americas",
    "value": "Multi-country",
    "label": "Local classifieds sites"
  },
  {
    "icon": "fa-solid fa-comments",
    "value": "Chat-led",
    "label": "Enquiries & negotiation"
  },
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "Pickup & city targeting"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Safer",
    "label": "Verified, honest ads"
  }
];

const heroChecks = [
  "Country first: OLX availability, categories, business-seller options and ad rules differ by market, so every plan starts with where you can actually trade",
  "Ads written in the local language for local search habits, with condition, location and pickup or delivery terms stated up front",
  "Boost and featured spend modelled against completed sales, not views — classifieds traffic that never chats is not growth"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-earth-americas",
    "title": "One plan for every country",
    "body": "Copying ads across OLX markets with different languages, categories and buyer habits, then wondering why only one converts."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Wrong language, wrong terms",
    "body": "Titles in English where buyers search in Portuguese, Polish, Urdu or Bahasa — invisible in local search."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Location set too broadly",
    "body": "Ads pinned to the wrong city or a whole region, drawing enquiries from buyers who will never travel for pickup."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Stock images or one blurry shot on used goods, so buyers assume the worst and message someone else."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow chat replies",
    "body": "Classifieds buyers message three sellers at once; the first credible reply usually wins the sale."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without local context",
    "body": "Prices set from home-market costs instead of what the same car, phone or sofa fetches in that city."
  },
  {
    "icon": "fa-solid fa-user-secret",
    "title": "Scam and no-show drain",
    "body": "Fake buyers, payment-link tricks and pickup no-shows eating staff time with no screening routine."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts bought blind",
    "body": "Featured and top-ad spend spread evenly instead of on the listings and cities where margin supports it."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale ads",
    "body": "The same item listed repeatedly or left live after it sold, risking moderation and annoying buyers."
  },
  {
    "icon": "fa-solid fa-briefcase",
    "title": "Business account not set up",
    "body": "Trading at volume on a personal profile where a business or pro option would give better tools and trust."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery promises unclear",
    "body": "No stated pickup point, delivery radius or cost, so chats die at the logistics question."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No view of what sold",
    "body": "Views counted, completed sales not — no idea which cities and categories actually make money."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "OLX Account Management",
    "body": "Country account setup, business-seller options where available, and the weekly listing and chat rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Ad titles, attributes, condition detail and photo sets completed for local search and comparison."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "OLX SEO & Discovery",
    "body": "Keyword research in each market's language, for how buyers search cars, phones, property and furniture.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Featured, top and bump-style visibility where offered, budgeted by city and margin, not vanity views.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Payday, festive-season and back-to-school demand planned per country, with stock and ads ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Real-condition photography that builds trust on used and refurbished goods.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Enquiry & Conversion Optimization",
    "body": "Chat scripts, response-time discipline and pickup arrangements that close local sales safely.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and completed sales by city and category, plus a route into adjacent classifieds channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research in each market's language and slang",
      "Competitor ad and price analysis by city and category",
      "Category and attribute requirement mapping per country"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, model and key specification up front",
      "Condition, age, usage and defects stated plainly on used goods",
      "Pickup location, delivery radius and payment terms in every ad",
      "Copy written for buyers comparing nearby ads on a phone"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants and stock grouped the way buyers filter — size, storage, fuel, rooms",
      "City and neighbourhood targeting matched to real pickup behaviour",
      "Photo standards: real item, multiple angles, defects shown",
      "Core range versus one-off used stock kept clearly separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and sell-through tracking by ad, city and price band",
      "Chat drop-off analysis feeding ad fixes",
      "Stale-ad refresh, reprice and re-photo cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — country profiles, business-seller setup and verification where offered",
    "Ad publishing, renewal and expiry management across cities",
    "Pricing checks against comparable local listings"
  ],
  [
    "Chat handling within agreed response windows, in the local language",
    "Pickup and delivery coordination, with clear meeting-point guidance",
    "Sold-item removal and duplicate-ad cleanup"
  ],
  [
    "Boost and featured-placement maintenance by listing",
    "Reporting on enquiries, chats and completed sales by city",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Local-language keyword research from buyer search behaviour",
    "Title optimization with model and specification terms up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Correct category and subcategory placement in each country",
    "Freshness and renewal timing so ads stay near the top",
    "Photo quality as a click-through factor in ad grids"
  ],
  [
    "Price position against comparable ads in the same city",
    "Seasonal ad refreshes ahead of local demand peaks",
    "Competitor tracking across OLX and rival classifieds"
  ]
];

const paidLists: string[][] = [
  [
    "Boost selection by margin, stock depth and city demand",
    "Featured placements tested category by category",
    "Bundle and multi-item offers that raise basket value"
  ],
  [
    "Spend timed to payday and festive peaks in each market",
    "Ad creative and titles refreshed before boosting, not after",
    "New-city launch support separated from evergreen trading"
  ],
  [
    "Boost cost modelled against completed sales, not clicks",
    "Budget split across countries by proven sell-through",
    "Promotion measured on net margin after delivery costs"
  ]
];

const healthLists: string[][] = [
  [
    "Ad status monitoring — rejected, flagged or expired listings",
    "Account standing and verification status by country",
    "Chat response-time tracking against agreed windows"
  ],
  [
    "Scam-pattern screening: fake payment links, overpayment tricks",
    "No-show and failed-pickup tracking by city",
    "Pricing monitoring against local competitors"
  ],
  [
    "Category-rule and prohibited-item compliance per market",
    "Boost spend versus completed-sale tracking",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/aut-hero.webp",
    "alt": "A mechanic inspecting a car engine with the bonnet open in a workshop",
    "title": "Cars & vehicles"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A smartphone, mouse, stylus and earbuds laid out on a desk",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A bright living room with sculptural white sofas and armchairs",
    "title": "Furniture & home"
  },
  {
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Rails of colourful clothing in a bright fashion store",
    "title": "Fashion listings"
  },
  {
    "img": "/images/ind-channel-store.webp",
    "alt": "A seller packing parcels at a desk with a laptop and boxes",
    "title": "Seller operations"
  },
  {
    "img": "/images/dub-commerce-mobile.webp",
    "alt": "A smartphone and paper shopping bag on a teal background",
    "title": "Mobile-first ads"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-cairo-bazaar.webp",
    "alt": "A lantern-lit bazaar arcade crowded with stalls and shoppers",
    "title": "Local marketplaces"
  },
  {
    "img": "/images/ind-journey-deliver.webp",
    "alt": "A courier handing parcels to a customer at her front door",
    "title": "Pickup & delivery"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item, never stock shots on used goods",
    "Condition close-ups that prevent disputes at pickup",
    "Scale and dimension graphics for furniture and appliances",
    "Lifestyle context for home and fashion lines"
  ],
  [
    "Consistent photo sets across every variant and city",
    "Seasonal campaign creative for festive peaks",
    "Business branding kept within each country's ad rules",
    "Short walkaround clips for cars and high-value items"
  ]
];

const journeyLabels = [
  "Local search",
  "Ad page",
  "Chat enquiry",
  "Pickup & payment"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable ads in the same city",
      "Range split between core stock and one-off used items",
      "Negotiation room planned, not improvised in chat"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison on a phone",
      "Condition and specification clarity up front",
      "Location and availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Verified profile and business details where available",
      "Fast, polite chat replies in the local language",
      "Safe meeting and payment guidance in every deal"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock alerts for repeat local buyers",
      "Accessories and spares offered with the main item",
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
    "title": "Country Calendars",
    "items": [
      "Festive, payday and back-to-school peaks mapped per market",
      "Ranges built around seasonal local demand",
      "Stock and staffing planned against chat volume"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Boost construction with modelled net margin",
      "Markdown cadence by item age, not blanket cuts",
      "Price monitoring across rival classifieds during peaks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for peak windows in proven cities",
      "Photo and title refresh ahead of demand surges",
      "New-category support inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after boosts, delivery and failed pickups",
      "Completed-sale quality from peak buyers",
      "Learnings fed into the next country's plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Country availability, account type, ad quality, pricing, photos, chat speed and safety routines. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local-language keyword research, competitor ad analysis by city, plus a margin model with boost and delivery costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan per country around local demand peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix ad titles, attributes, photos and condition detail before buying visibility."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Boosts and featured placements timed to local peaks, scaled into proven cities."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Chats, moderation and completed sales monitored weekly, then scaling — more cities, categories or countries."
  }
];

const fitRows = [
  {
    "goal": "Launch in a new OLX country",
    "fit": "Country setup — availability check, account type, local-language ad templates and city targeting."
  },
  {
    "goal": "Fix ads that get views but no chats",
    "fit": "Listing management — titles, photos, condition detail and price position by city."
  },
  {
    "goal": "Improve local discovery",
    "fit": "OLX SEO in the local language plus category and attribute completeness."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Ad optimization plus chat discipline plus boosts, in that order."
  },
  {
    "goal": "Win a festive peak",
    "fit": "Stock, ad refresh and boost planning for your market's biggest season."
  },
  {
    "goal": "Reduce scams and no-shows",
    "fit": "Buyer screening, safe-meeting guidance and payment routines that protect staff."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice, re-photo and bundle offers for aged items, city by city."
  },
  {
    "goal": "Expand across classifieds",
    "fit": "Multi-channel strategy across OLX, Gumtree and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-earth-americas",
    "title": "Country-by-Country Focus",
    "body": "OLX is many local sites, not one global store, and we plan each market on its own terms."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Local-Language Ads",
    "body": "Titles and chat in the language buyers actually search and negotiate in."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Honesty",
    "body": "Used-goods detail treated as conversion work, not a liability to hide."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "We Protect Response Time",
    "body": "Chat speed monitored weekly, because the first credible reply usually wins."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Safety Routines Built In",
    "body": "Scam screening and safe pickup guidance on every deal, not after an incident."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, completed sales and stock age by city drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after boosts and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "OLX alongside Gumtree, Jiji and your own store, with catalogue and pricing kept in harmony."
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
    "name": "Metro Motors Group",
    "sub": "OLX — used cars, multi-city",
    "img": "/images/aut-catalog.webp",
    "alt": "A silver vintage car parked in a warehouse lined with shelving",
    "gallery": "Metro forecourt ad rebuild",
    "challenge": "Good stock, weak ads: English titles, two photos per car and no pickup location, so chats came from buyers hours away.",
    "services": "Ad catalogue, local-language copy and boost planning.",
    "strategy": "Rebuild every ad with local search terms, full photo sets and city targeting, then boost only the fastest-moving price bands.",
    "result": "More qualified chats per car and faster stock turn in the two pilot cities.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Qualified chats"
      },
      {
        "value": "Faster",
        "label": "Stock turn"
      },
      {
        "value": "Fewer",
        "label": "Wasted enquiries"
      }
    ]
  },
  {
    "name": "Casa Living Outlet",
    "sub": "OLX — furniture & home",
    "img": "/images/fur-acquisition.webp",
    "alt": "A styled living room with a beige sofa, armchairs and framed artwork",
    "gallery": "Casa seasonal range edit",
    "challenge": "Slow variants tying up warehouse space and moving-season demand missed because ads were never refreshed.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Item-age markdown cadence, dimension graphics on every ad, and seasonal ranges planned around moving season.",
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
    "name": "PocketTech Refurbished",
    "sub": "OLX — phones & electronics",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones, a smartphone and a smartwatch beside a closed laptop",
    "gallery": "PocketTech condition-grade creative",
    "challenge": "Buyers distrusted refurbished grades, haggled hard in chat and often failed to show for pickup.",
    "services": "Merchandising, trust content and chat routines.",
    "strategy": "Grade definitions with close-up photos, warranty terms in every ad, and deposit guidance for high-value pickups.",
    "result": "Steadier full-price sales and fewer failed pickups through peak.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Failed pickups"
      },
      {
        "value": "Higher",
        "label": "Chat-to-sale rate"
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
    <div className="olx-card-head">
      <span className="olx-tile olx-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="olx-list-card">
      <div className="olx-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function OlxSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero olx-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">OLX Seller Management</Pill>
              <h1>OLX Seller Management for Classifieds Sellers Across Markets</h1>
              <p className="lead">OLX is not one marketplace but a family of country classifieds sites — cars, phones, furniture, property and jobs bought and sold locally, city by city, in markets from India and Indonesia to Brazil, Poland, Pakistan and Egypt. There is no single global checkout to optimise: buyers browse nearby ads, open a chat and arrange pickup or delivery themselves. We run OLX like a local classifieds operation in each country you trade in — right language, right city targeting, honest condition detail and fast chat replies — so enquiries turn into completed local sales.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row olx-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OLX audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="olx-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-marketplace-sao-paulo-avenue.webp"
                  alt="A busy city avenue with high-rise buildings, buses and crowds crossing the street"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="olx-hero-stats">
                {heroStats.map((s) => (
                  <div className="olx-hero-stat" key={s.label}>
                    <span className="olx-hero-stat-icon">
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
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>OLX seller challenges we solve</h2>
            <p className="lead">OLX rewards sellers who look local, specific and responsive in each city they list in. Most stalled accounts have a country, language or trust problem long before price is the issue.</p>
          </div>
          <div className="olx-prob-grid">
            {problems.map((pr) => (
              <article className="olx-prob-card" key={pr.title}>
                <span className="olx-tile olx-tile-orange olx-tile-lg">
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
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our OLX services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On OLX, country fit, local language and chat speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="olx-services-grid">
            {services.map((sv) => (
              <article className="olx-service-card" key={sv.num}>
                <p className="olx-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="olx-closing">Selling on classifieds elsewhere too? See <Link href="/gumtree-seller-management/">Gumtree</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; store management</h2>
            <p className="lead">The daily operational work. Chat response time and ad freshness are the two things that most often hold an OLX seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="olx-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to OLX.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on OLX means ad quality at volume: complete attributes and honest condition detail are what local search filters and buyers judge first.</p>
          </div>
          <div className="olx-ops-grid">
            {catalogCards.map((c) => (
              <article className="olx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="olx-closing">On the last few OLX accounts we took on, most ads never stated a pickup area. Adding one cut wasted chats immediately.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>OLX search &amp; organic visibility</h2>
            <p className="lead">OLX discovery is local search, category browsing, location filters and recency. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="olx-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>OLX advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on OLX centre on featured, top and bump-style boosts, and they vary by country and category. Timing and city selection matter more than total spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="olx-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Ad photos &amp; classifieds creative</h2>
            <p className="lead">Photos are the storefront in classifieds comparison, especially on used goods. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="olx-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="olx-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="olx-bullets-card">
            <div className="olx-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="olx-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section olx-page olx-navy">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; enquiry optimization</h2>
            <p className="lead">There is no OLX checkout to optimise in most categories, so conversion means everything upstream — and on OLX, local relevance, honest condition detail and chat speed do most of the selling.</p>
          </div>
          <div className="olx-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="olx-journey-item">
                <h4 className="olx-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right olx-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="olx-conv-grid">
            {conversionCards.map((c) => (
              <article className="olx-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list olx-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="olx-closing olx-closing-navy">A seller who only competes on price trains buyers to haggle harder. Building a trusted local profile is often worth more than another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  olx-page">
        <div className="container">
          <div className="olx-head">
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
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">OLX demand follows each country's calendar — festive seasons, payday cycles, back-to-school and moving season differ by market. Planning stock and boosts around them decides a large share of the year.</p>
          </div>
          <div className="olx-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="olx-timeline-item">
                <h4 className="olx-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right olx-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="olx-ops-grid">
            {campaignCards.map((c) => (
              <article className="olx-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="olx-closing">Peak moments are won on ad quality and chat capacity, not last-minute price cuts. Treating a festive peak as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our OLX growth process</h2>
            <p className="lead">Six steps. Country fit, local language and ad quality sit at the front, because nothing else can start until buyers nearby can find and trust your ads.</p>
          </div>
          <div className="olx-steps-grid">
            {steps.map((st) => (
              <article className="olx-step-card" key={st.num}>
                <p className="olx-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="olx-closing">Boosting weak ads harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>OLX services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="olx-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`olx-compare-row${i % 2 === 1 ? " olx-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for OLX</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="olx-why-grid">
            {whyUs.map((w) => (
              <article className="olx-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>OLX results &amp; case studies</h2>
            <p className="lead">Three classifieds sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="olx-case-grid">
            {cases.map((c) => (
              <article className="olx-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="olx-case-sub">{c.sub}</p>
                <Image className="olx-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="olx-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="olx-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="olx-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="olx-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="olx-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="olx-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="olx-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row olx-case-btns">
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
      <section className="section olx-page">
        <div className="container">
          <div className="olx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>OLX FAQs</h2>
            <p className="lead">Eight questions that come up in most OLX conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section olx-page final-cta-blue olx-cta">
        <div className="container">
          <h2>Find out what your stock could do on OLX</h2>
          <p className="lead">Book an OLX audit. We will review country fit, account type, ad quality, pricing, photos, chat speed and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row olx-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book an OLX audit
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

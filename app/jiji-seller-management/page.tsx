import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jiji Seller Management Agency | African Classifieds Growth",
  description: "Jiji seller management for African dealers and brands: country classifieds listings in Nigeria, Kenya, Ghana and beyond, premium boosts, chat and call response, pay-on-delivery trust and safe local pickup.",
  alternates: { canonical: "https://dazzlecommerce.com/jiji-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/jiji-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Jiji Seller Management Agency | African Classifieds Growth",
    description: "Jiji seller management for African dealers and brands: country classifieds listings in Nigeria, Kenya, Ghana and beyond, premium boosts, chat and call response, pay-on-delivery trust and safe local pickup.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jiji Seller Management Agency | African Classifieds Growth",
    description: "Jiji seller management for African dealers and brands: country classifieds listings in Nigeria, Kenya, Ghana and beyond, premium boosts, chat and call response, pay-on-delivery trust and safe local pickup.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Where does Jiji operate, and can I sell from abroad?",
    "a": "Jiji runs separate country sites across Africa, including Nigeria, Kenya, Ghana, Uganda and Tanzania, and availability and premium options differ by market. Buyers expect a local seller, local delivery or pickup and often pay-on-delivery, so trading credibly usually means local stock or a local partner."
  },
  {
    "q": "How do Jiji fees and premium boosts work?",
    "a": "Posting is free in many categories, with premium placements, boosts and seller packages on top; exact options and prices vary by country and category. We model premium cost against completed sales in your cities rather than quoting generic rates."
  },
  {
    "q": "What categories fit Jiji best?",
    "a": "Phones and electronics, cars and parts, fashion, property and services are the classic classifieds strengths. If your range needs card checkout and national courier fulfilment as standard, a transactional marketplace may fit better — we will say so before you spend."
  },
  {
    "q": "Why do our ads get views but no enquiries?",
    "a": "Usually trust and locality: stock photos on used goods, vague location, missing condition detail, or a price out of line with nearby ads. Buyers compare local listings quickly and skip ads that withhold detail."
  },
  {
    "q": "Who handles delivery and payment?",
    "a": "In most categories buyer and seller arrange it between themselves, and pay-on-delivery is common. We set clear pickup points, delivery areas and fees, and payment terms in every ad, with safety routines for meetings and high-value items."
  },
  {
    "q": "How do we avoid scams on Jiji?",
    "a": "Screen for fake payment alerts and advance-fee tricks, verify payment before releasing goods, meet in safe public places and be wary of buyers who refuse pay-on-delivery norms. We build these checks into your chat and call routine."
  },
  {
    "q": "Who owns the Jiji account and ads?",
    "a": "You do, always. The account, ads and trading history sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Jiji alongside OLX and our own store?",
    "a": "Yes. One catalogue and stock pool can serve several classifieds channels, with pricing and city targeting planned per market. See our OLX and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-earth-africa",
    "value": "Multi-country",
    "label": "African classifieds sites"
  },
  {
    "icon": "fa-solid fa-phone",
    "value": "Call & chat",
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
    "label": "Screened, honest ads"
  }
];

const heroChecks = [
  "Country first: Jiji availability, categories and premium options differ by market, so every plan starts with where you can actually trade and deliver",
  "Ads written for mobile-first buyers comparing nearby sellers, with condition, location and pay-on-delivery terms stated up front",
  "Premium and boost spend modelled against completed sales, not views — classifieds traffic that never calls is not growth"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-earth-africa",
    "title": "One plan for every country",
    "body": "Copying ads across Jiji markets with different currencies, cities and buyer habits, then wondering why only one converts."
  },
  {
    "icon": "fa-solid fa-location-dot",
    "title": "Location set too broadly",
    "body": "Ads pinned to a capital city while stock sits elsewhere, drawing buyers who will never travel or pay for delivery."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide condition",
    "body": "Stock images or one blurry shot on used phones and cars, so buyers assume the worst and call someone else."
  },
  {
    "icon": "fa-solid fa-phone",
    "title": "Missed calls and slow chat",
    "body": "Jiji buyers call and message several sellers; the first credible answer usually wins the sale."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing without local context",
    "body": "Prices set from import costs instead of what the same phone, car or sofa fetches in that city."
  },
  {
    "icon": "fa-solid fa-user-secret",
    "title": "Scam and fake-buyer drain",
    "body": "Fake payment alerts, advance-fee tricks and delivery no-shows eating staff time with no screening routine."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Premium spend bought blind",
    "body": "Boosts spread evenly instead of on the listings and cities where margin and demand support them."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Duplicate and stale ads",
    "body": "The same item listed repeatedly or left live after it sold, risking moderation and buyer frustration."
  },
  {
    "icon": "fa-solid fa-briefcase",
    "title": "No premium seller presence",
    "body": "Trading at volume on a basic profile where premium or business options would build trust and visibility."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Delivery terms unclear",
    "body": "No stated pickup point, delivery area, fee or pay-on-delivery policy, so chats die at the logistics question."
  },
  {
    "icon": "fa-solid fa-money-bill-wave",
    "title": "Payment trust not addressed",
    "body": "Buyers asked to pay in advance with no reassurance, in markets where pay-on-delivery is the norm."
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
    "title": "Jiji Account Management",
    "body": "Country account setup, premium seller options where available, and the weekly listing and enquiry rhythm.",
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
    "title": "Jiji SEO & Discovery",
    "body": "Keyword research for how buyers search phones, cars, fashion and property in each market.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosts & Paid Visibility",
    "body": "Premium, top and boost visibility where offered, budgeted by city and margin, not vanity views.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Local Campaigns",
    "body": "Festive season, back-to-school and payday demand planned per country, with stock and ads ready."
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
    "body": "Chat and call scripts, response discipline and delivery arrangements that close sales safely.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and completed sales by city and category, plus a route into adjacent African channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from buyer search behaviour in each market",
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
      "Pickup location, delivery area and payment terms in every ad",
      "Copy written for mobile-first buyers comparing nearby ads"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants and stock grouped the way buyers filter — storage, size, fuel, rooms",
      "City and neighbourhood targeting matched to real delivery behaviour",
      "Photo standards: real item, multiple angles, defects shown",
      "Core range versus one-off used stock kept clearly separate"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry and sell-through tracking by ad, city and price band",
      "Chat and call drop-off analysis feeding ad fixes",
      "Stale-ad refresh, reprice and re-photo cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — country profiles, premium setup and verification where offered",
    "Ad publishing, renewal and expiry management across cities",
    "Pricing checks against comparable local listings"
  ],
  [
    "Chat and call handling within agreed response windows",
    "Pickup and delivery coordination, including pay-on-delivery routines",
    "Sold-item removal and duplicate-ad cleanup"
  ],
  [
    "Premium and boost maintenance by listing",
    "Reporting on enquiries, calls and completed sales by city",
    "Weekly optimization queued by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from local buyer search behaviour",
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
    "Competitor tracking across Jiji and rival classifieds"
  ]
];

const paidLists: string[][] = [
  [
    "Boost selection by margin, stock depth and city demand",
    "Premium placements tested category by category",
    "Bundle offers that raise the value of a delivery trip"
  ],
  [
    "Spend timed to festive, back-to-school and payday peaks",
    "Ad photos and titles refreshed before boosting, not after",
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
    "Chat and call response-time tracking"
  ],
  [
    "Scam-pattern screening: fake payment alerts, advance-fee tricks",
    "Failed-delivery and no-show tracking by city",
    "Pricing monitoring against local competitors"
  ],
  [
    "Category-rule and prohibited-item compliance per market",
    "Premium spend versus completed-sale tracking",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, leather wallet, sunglasses and shoe laid out flat",
    "title": "Fashion listings"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing glass counters of phones and electronics in a store",
    "title": "Phones & electronics"
  },
  {
    "img": "/images/aut-conversion.webp",
    "alt": "Close-up of a car's brake disc and suspension assembly",
    "title": "Cars & parts"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle arranged on striped cloth",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/ind-lang-street.webp",
    "alt": "A colourful street mural and small shops along a busy road",
    "title": "Local street-level selling"
  },
  {
    "img": "/images/dub-commerce-market.webp",
    "alt": "Bowls of colourful spices and goods at a covered market stall",
    "title": "Local marketplaces"
  },
  {
    "img": "/images/hlt-acquisition.webp",
    "alt": "A woman stretching on a bed beside bright bedroom windows",
    "title": "Home & bedroom"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "Rails of colourful clothing inside a two-level fashion store",
    "title": "Fashion retail"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item, never stock shots on used goods",
    "Condition close-ups that prevent disputes at pickup or delivery",
    "Scale and dimension graphics for furniture and appliances",
    "Lifestyle context for fashion and home lines"
  ],
  [
    "Consistent photo sets across every variant and city",
    "Seasonal campaign creative for festive peaks",
    "Premium seller branding kept within each country's ad rules",
    "Short walkaround clips for cars and high-value items"
  ]
];

const journeyLabels = [
  "Local search",
  "Ad page",
  "Chat or call",
  "Pickup or delivery"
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
      "Premium or verified profile where available",
      "Fast, polite chat and call handling",
      "Pay-on-delivery and safe-meeting guidance in every deal"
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
      "Festive, back-to-school and payday peaks mapped per market",
      "Ranges built around seasonal local demand",
      "Stock and staffing planned against enquiry volume"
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
      "Net margin after boosts, delivery and failed orders",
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
    "body": "Country availability, account type, ad quality, pricing, photos, response speed and safety routines. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Local keyword research, competitor ad analysis by city, plus a margin model with boost and delivery costs in it."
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
    "body": "Premium placements and boosts timed to local peaks, scaled into proven cities."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, moderation and completed sales monitored weekly, then scaling — more cities, categories or countries."
  }
];

const fitRows = [
  {
    "goal": "Launch in a new Jiji country",
    "fit": "Country setup — availability check, account type, ad templates and city targeting."
  },
  {
    "goal": "Fix ads that get views but no enquiries",
    "fit": "Listing management — titles, photos, condition detail and price position by city."
  },
  {
    "goal": "Improve local discovery",
    "fit": "Jiji SEO plus category, attribute and location-filter completeness."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Ad optimization plus response discipline plus premium spend, in that order."
  },
  {
    "goal": "Win a festive peak",
    "fit": "Stock, ad refresh and boost planning for your market's biggest season."
  },
  {
    "goal": "Reduce scams and failed deliveries",
    "fit": "Buyer screening, pay-on-delivery routines and safe-meeting guidance."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Reprice, re-photo and bundle offers for aged items, city by city."
  },
  {
    "goal": "Expand across African channels",
    "fit": "Multi-channel strategy across Jiji, OLX and your own store on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-earth-africa",
    "title": "Country-by-Country Focus",
    "body": "Jiji is many local markets, not one continental store, and we plan each on its own terms."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Deals close in chat, by phone and in person; we build the trust and routines that complete them."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Honesty",
    "body": "Used-goods detail treated as conversion work, not a liability to hide."
  },
  {
    "icon": "fa-solid fa-phone",
    "title": "We Protect Response Time",
    "body": "Call and chat speed monitored weekly, because the first credible answer usually wins."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Safety Routines Built In",
    "body": "Scam screening, pay-on-delivery and safe pickup guidance on every deal."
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
    "body": "Jiji alongside OLX and your own store, with catalogue and pricing kept in harmony."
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
    "name": "GlowBox Beauty",
    "sub": "Jiji — beauty & personal care",
    "img": "/images/cs-sabaa-hero.webp",
    "alt": "Skincare tubes and jars arranged on a soft white surface",
    "gallery": "GlowBox product photo sets",
    "challenge": "Good products, weak ads: supplier stock photos, no delivery area and advance-payment demands buyers would not accept.",
    "services": "Ad catalogue, photography and payment-trust content.",
    "strategy": "Real product photo sets, city targeting and clear pay-on-delivery terms in every ad, with premium boosts on proven lines.",
    "result": "More qualified chats per listing and steadier completed orders in the pilot cities.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Qualified chats"
      },
      {
        "value": "Steadier",
        "label": "Completed orders"
      },
      {
        "value": "Fewer",
        "label": "Failed deliveries"
      }
    ]
  },
  {
    "name": "HomeEase Appliances",
    "sub": "Jiji — home appliances",
    "img": "/images/cs-vac-hero.webp",
    "alt": "A woman carrying a canister vacuum cleaner across a living room",
    "gallery": "HomeEase demonstration creative",
    "challenge": "Slow variants tying up cash and festive demand missed because ads were never refreshed or boosted in time.",
    "services": "Range operations, campaigns and analytics.",
    "strategy": "Item-age markdown cadence, demonstration photos and seasonal ranges planned around festive peaks.",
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
    "name": "AutoParts Direct",
    "sub": "Jiji — car parts & accessories",
    "img": "/images/aut-fitment.webp",
    "alt": "A polished car engine with blue hoses and chrome fittings",
    "gallery": "AutoParts fitment detail",
    "challenge": "Buyers unsure parts would fit their model, haggling hard in chat and often failing to collect.",
    "services": "Merchandising, fitment content and chat routines.",
    "strategy": "Compatibility detail by make and model, condition close-ups and deposit guidance for high-value orders.",
    "result": "Steadier full-price sales and fewer failed collections through peak.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Full-price mix"
      },
      {
        "value": "Fewer",
        "label": "Failed collections"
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
    <div className="jji-card-head">
      <span className="jji-tile jji-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jji-list-card">
      <div className="jji-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JijiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jji-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Jiji Seller Management</Pill>
              <h1>Jiji Seller Management for African Classifieds Sellers</h1>
              <p className="lead">Jiji is Africa's classifieds marketplace — phones, cars, fashion, property and services advertised city by city in markets including Nigeria, Kenya, Ghana, Uganda and Tanzania. Most deals are agreed in chat or by phone and completed in person or on delivery, so trust, locality and response speed decide who sells. We run Jiji as a local operation in each country you trade in: ads in the terms buyers actually search, premium visibility spent where margin supports it, and screening routines that keep scams and failed deliveries from eating the profit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jji-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jiji audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jji-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/international-ecommerce-expansion-market-mena.webp"
                  alt="Aerial view of a dense city of sand-coloured buildings under a hazy sky"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jji-hero-stats">
                {heroStats.map((s) => (
                  <div className="jji-hero-stat" key={s.label}>
                    <span className="jji-hero-stat-icon">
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
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Jiji seller challenges we solve</h2>
            <p className="lead">Jiji rewards sellers who look local, specific and reachable in each city they list in. Most stalled accounts have a trust, locality or response-time problem long before price is the issue.</p>
          </div>
          <div className="jji-prob-grid">
            {problems.map((pr) => (
              <article className="jji-prob-card" key={pr.title}>
                <span className="jji-tile jji-tile-orange jji-tile-lg">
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
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Jiji services</h2>
            <p className="lead">Eight services covering the whole classifieds operation. On Jiji, country fit, trust and response speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="jji-services-grid">
            {services.map((sv) => (
              <article className="jji-service-card" key={sv.num}>
                <p className="jji-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jji-closing">Selling on classifieds elsewhere too? See <Link href="/olx-seller-management/">OLX</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Classifieds account &amp; store management</h2>
            <p className="lead">The daily operational work. Call and chat response time and ad freshness are the two things that most often hold a Jiji seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jji-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Jiji.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Ad listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on Jiji means ad quality at volume: complete attributes and honest condition detail are what local search filters and buyers judge first.</p>
          </div>
          <div className="jji-ops-grid">
            {catalogCards.map((c) => (
              <article className="jji-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jji-closing">On the last few Jiji accounts we took on, most ads never stated a delivery area or payment terms. Adding both cut wasted chats immediately.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Jiji search &amp; organic visibility</h2>
            <p className="lead">Jiji discovery is local search, category browsing, location filters and recency. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jji-closing">Classifieds search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Jiji advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Jiji centre on premium placements and boosts, varying by country and category. City selection and timing matter more than total spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jji-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Ad photos &amp; classifieds creative</h2>
            <p className="lead">Photos are the storefront in classifieds comparison, especially on used goods. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="jji-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jji-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jji-bullets-card">
            <div className="jji-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jji-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jji-page jji-navy">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; enquiry optimization</h2>
            <p className="lead">There is no Jiji checkout to optimise in most categories, so conversion means everything upstream — and on Jiji, local relevance, honest condition detail and fast answers do most of the selling.</p>
          </div>
          <div className="jji-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jji-journey-item">
                <h4 className="jji-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jji-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jji-conv-grid">
            {conversionCards.map((c) => (
              <article className="jji-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jji-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jji-closing jji-closing-navy">A seller who only competes on price trains buyers to haggle harder. Building a trusted local profile is often worth more than another discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jji-page">
        <div className="container">
          <div className="jji-head">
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
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">Jiji demand follows each country's calendar — festive seasons, back-to-school, harvest and payday cycles differ by market. Planning stock and boosts around them decides a large share of the year.</p>
          </div>
          <div className="jji-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jji-timeline-item">
                <h4 className="jji-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jji-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jji-ops-grid">
            {campaignCards.map((c) => (
              <article className="jji-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jji-closing">Peak moments are won on ad quality and response capacity, not last-minute price cuts. Treating a festive peak as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Jiji growth process</h2>
            <p className="lead">Six steps. Country fit, trust and ad quality sit at the front, because nothing else can start until buyers nearby can find and believe your ads.</p>
          </div>
          <div className="jji-steps-grid">
            {steps.map((st) => (
              <article className="jji-step-card" key={st.num}>
                <p className="jji-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jji-closing">Boosting weak ads harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Jiji services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="jji-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jji-compare-row${i % 2 === 1 ? " jji-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Jiji</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="jji-why-grid">
            {whyUs.map((w) => (
              <article className="jji-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Jiji results &amp; case studies</h2>
            <p className="lead">Three African classifieds sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="jji-case-grid">
            {cases.map((c) => (
              <article className="jji-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jji-case-sub">{c.sub}</p>
                <Image className="jji-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jji-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jji-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jji-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jji-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jji-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jji-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jji-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jji-case-btns">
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
      <section className="section jji-page">
        <div className="container">
          <div className="jji-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Jiji FAQs</h2>
            <p className="lead">Eight questions that come up in most Jiji conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jji-page final-cta-blue jji-cta">
        <div className="container">
          <h2>Find out what your stock could do on Jiji</h2>
          <p className="lead">Book a Jiji audit. We will review country fit, account type, ad quality, pricing, photos, response speed and safety routines, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row jji-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jiji audit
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

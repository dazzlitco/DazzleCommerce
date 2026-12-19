import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bikroy Seller Management Agency | Bangladesh Classifieds Growth",
  description: "Bikroy seller management for Bangladesh businesses: Bangla and English listings, local buyer trust, promoted visibility, shop presentation and safe handover from Dhaka to Chattogram.",
  alternates: { canonical: "https://dazzlecommerce.com/bikroy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bikroy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bikroy Seller Management Agency | Bangladesh Classifieds Growth",
    description: "Bikroy seller management for Bangladesh businesses: Bangla and English listings, local buyer trust, promoted visibility, shop presentation and safe handover from Dhaka to Chattogram.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bikroy Seller Management Agency | Bangladesh Classifieds Growth",
    description: "Bikroy seller management for Bangladesh businesses: Bangla and English listings, local buyer trust, promoted visibility, shop presentation and safe handover from Dhaka to Chattogram.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can businesses sell on Bikroy, or is it only for individuals?",
    "a": "Both. Individuals post classified ads, and businesses can present themselves more professionally with shop-style presence and promoted listings where available. The right setup depends on your volume and category; we will map the current options before you commit spend."
  },
  {
    "q": "How do Bikroy fees and promotion costs work?",
    "a": "Posting and promotion terms vary by category and the visibility options you choose, and they change over time. We model cost per qualified enquiry on current terms rather than quoting generic rates, and we only promote listings whose margin can carry it."
  },
  {
    "q": "Should our listings be in Bangla or English?",
    "a": "Usually both. Many buyers search in Bangla, many in English, and product names are often typed in English either way. We write titles and descriptions that cover both without keyword stuffing, and keep prices, condition and location unambiguous."
  },
  {
    "q": "Why do we get enquiries but few completed sales?",
    "a": "Commonly price opacity, vague condition notes, slow replies, or a location that makes inspection impractical. On a local classifieds platform, the listing that answers condition, location and price first usually wins the meetup."
  },
  {
    "q": "Who handles delivery and payment?",
    "a": "Typically buyer and seller arrange handover and payment between themselves, often in person after inspection. We set up clear handover, payment-verification and record-keeping routines, and we never advise shipping against unverified payment promises."
  },
  {
    "q": "How do we avoid scams on Bikroy?",
    "a": "Meet in a public place, inspect before paying, verify payment has actually cleared rather than trusting screenshots, and be wary of buyers who rush you or ask to move off-platform with unusual payment requests. We build these checks into your enquiry scripts."
  },
  {
    "q": "Who owns the Bikroy account and listings?",
    "a": "You do, always. The account, shop presence, listings and enquiry history sit with your business. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Bikroy alongside Daraz and our own store?",
    "a": "Yes. Bikroy is strong for local, inspect-first demand while Daraz suits shipped eCommerce. One stock pool can serve both, with pricing and availability kept consistent. See our Daraz and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-location-dot",
    "value": "Local",
    "label": "City-by-city demand"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Bangla + EN",
    "label": "Bilingual listings"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Trust-led",
    "label": "Verified enquiries"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Steadier",
    "label": "Sell-through"
  }
];

const heroChecks = [
  "Honest model first: most Bikroy sales close offline after chat or a call, so we optimise for qualified local enquiries and safe meetups, not a checkout funnel",
  "Listings written the way Bangladeshi buyers actually search — Bangla and English terms, clear condition, location and price up front",
  "Promoted visibility and shop options used selectively, with costs modelled per enquiry so boosting a listing still leaves margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Listings buyers cannot find",
    "body": "English-only titles missing the Bangla and transliterated terms buyers actually type."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition left vague",
    "body": "'Good condition' with no detail, so buyers assume the worst and enquire elsewhere."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Location too imprecise",
    "body": "No area named, so nearby buyers who would collect today never get in touch."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide flaws",
    "body": "Stock images or dark photos that collapse trust at the inspection stage."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Slow enquiry replies",
    "body": "Messages answered hours later, after the buyer has met another seller."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Price games",
    "body": "'Negotiable' with no anchor, inviting lowball chats instead of serious buyers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Promotion without maths",
    "body": "Boosting every ad, including low-margin ones, with no cost-per-enquiry view."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No business identity",
    "body": "A serious shop presenting like a one-off seller, losing trust on higher-value items."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Unsafe handover habits",
    "body": "Meeting anywhere, accepting payment screenshots, and learning about scams the hard way."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale ads left live",
    "body": "Sold items still listed, wasting enquiries and denting seller credibility."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No category strategy",
    "body": "Phones, furniture and vehicles listed with the same template and no local demand view."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Enquiries not tracked",
    "body": "No record of which ads produce buyers, so budget follows gut feel."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bikroy Account Management",
    "body": "Shop setup, listing rhythm and enquiry handling once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, condition detail, location and photos completed to a trust standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bikroy SEO & Discovery",
    "body": "Keyword research for how Bangladeshi buyers search in Bangla and English.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Visibility",
    "body": "Promoted listings where eligible, modelled against cost per enquiry.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Local Demand Management",
    "body": "City and area targeting, seasonal demand and stock matched to local searches."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Honest, bright product photography that survives in-person inspection.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Enquiry Optimization",
    "body": "Price clarity, condition proof and reply scripts that turn chats into meetups.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Enquiries and sell-through by category, plus a route across Bangladesh channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from Bangla and English search behaviour",
      "Competitor listing and price analysis in your city and category",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with product, model and key specification clear",
      "Honest condition notes, age, warranty and reason for selling",
      "Price, negotiability and location stated plainly",
      "Copy written for buyers comparing nearby options"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants and models listed the way buyers filter",
      "Category placement matched to Bikroy browsing habits",
      "Photo standards that show real condition, including flaws",
      "Core range versus one-off and clearance listings separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Enquiry tracking by listing, area and price band",
      "Drop-off analysis from chat to meetup to sale",
      "Stale ad refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — shop presentation, listing templates and brand consistency",
    "Ad maintenance, renewals and sold-item removal included",
    "Pricing checks against comparable local listings"
  ],
  [
    "Enquiry handling within agreed response windows, in Bangla and English",
    "Meetup scheduling and handover checklists for your team",
    "Scam-pattern screening on unusual buyer requests"
  ],
  [
    "Promotion maintenance and budget pacing by category",
    "Performance reporting on enquiries, meetups and completed sales",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Bangla and English buyer behaviour",
    "Title optimization with product and model terms up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "Location accuracy so nearby buyers actually see you",
    "Photo quality as a click-through factor in listing grids",
    "Freshness and renewal timing as standing visibility inputs"
  ],
  [
    "Price position against comparable local listings",
    "Seasonal content refreshed ahead of Eid and year-end demand",
    "Competitor tracking across Bangladesh classifieds and marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Promotion selection by margin, stock and enquiry history",
    "Visibility tested by category and city before scaling",
    "Budget caps per listing, not open-ended boosting"
  ],
  [
    "Campaign timing around Eid, salary weeks and seasonal peaks",
    "Creative and copy refreshed before promotion starts",
    "Launch support separated from evergreen trading activity"
  ],
  [
    "Cost per qualified enquiry as the headline metric",
    "Channel-level budget split across Bikroy and other Bangladesh channels",
    "Promotion measured against completed sales, not views"
  ]
];

const healthLists: string[][] = [
  [
    "Enquiry volume, reply time and chat-to-meetup tracking",
    "Listing status — expired, flagged or duplicated ads",
    "Meetup completion and no-show tracking"
  ],
  [
    "Scam-pattern and suspicious-enquiry logging",
    "Stock and sell-through monitoring by category and city",
    "Pricing monitoring against local competitors"
  ],
  [
    "Shop presentation and identity maintenance",
    "Seasonal demand and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/daraz-tile-main.webp",
    "alt": "Five pairs of eyeglasses arranged on a lit circular display",
    "title": "Main listing photo"
  },
  {
    "img": "/images/daraz-tile-spec.webp",
    "alt": "A designer reviewing brand guidelines and colour palettes on a monitor",
    "title": "Specification detail"
  },
  {
    "img": "/images/daraz-tile-lifestyle.webp",
    "alt": "Shampoo, conditioner and serum bottles styled beside a brass tap",
    "title": "Lifestyle context"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "Colourful tailor's measuring tapes coiled on a white surface",
    "title": "Size & scale reference"
  },
  {
    "img": "/images/daraz-tile-store.webp",
    "alt": "A seller reviewing headphone product designs on a desktop monitor",
    "title": "Shop presentation"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone on a tripod filming a beach scene",
    "title": "Listing video"
  },
  {
    "img": "/images/daraz-tile-banner.webp",
    "alt": "Mobile app screens being designed on a desktop monitor",
    "title": "Promotion creative"
  },
  {
    "img": "/images/daraz-tile-voucher.webp",
    "alt": "Two colleagues planning user flows at dual monitors and a whiteboard",
    "title": "Campaign planning"
  }
];

const creativeLists: string[][] = [
  [
    "Real photos of the actual item, not catalogue shots",
    "Condition close-ups, including honest flaw shots",
    "Scale references for furniture and appliances",
    "Location and collection context where it builds trust"
  ],
  [
    "Consistent backgrounds across a shop's listings",
    "Seasonal campaign creative for Eid and peak weeks",
    "Brand presentation maintained across every ad",
    "Short walkaround clips for vehicles and electronics"
  ]
];

const journeyLabels = [
  "Search",
  "Listing",
  "Chat / call",
  "Meet & inspect"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable listings in the same city",
      "Negotiability stated clearly, with a sensible anchor",
      "Promotion reserved for listings that already convert"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Photos that survive grid comparison and inspection",
      "Condition, age and warranty clarity",
      "Location precise enough to plan a meetup"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Business identity and consistent shop presentation",
      "Fast, polite replies in the buyer's language",
      "Safe meetup and payment-verification routines"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Fresh stock drops local buyers return for",
      "Repeat-buyer pricing on consumables and accessories",
      "Honest dealing that earns referrals"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Listings ready",
  "Promotion test",
  "Peak demand",
  "Meetup push",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Bangladesh Calendar",
    "items": [
      "Eid, wedding season and year-end planned ahead",
      "Ranges built around seasonal local demand",
      "Stock and staffing planned against enquiry peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Promoted listings chosen by margin and conversion history",
      "Price adjustments by listing, not blanket cuts",
      "Competitor price monitoring during peak weeks"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for high-demand windows",
      "Photo and title refresh ahead of peak",
      "New stock supported inside peak traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Cost per enquiry and per completed sale reviewed",
      "Sell-through quality from promoted listings",
      "Learnings fed into the next seasonal plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop presentation, listing quality, pricing, photos, reply speed and handover safety. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Bangla and English keyword research, local competitor analysis, plus a margin model with promotion costs in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the Bangladesh retail calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix titles, condition detail, location and photos before spending on promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Promoted visibility timed to demand peaks, scaled into proven listings."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Enquiries, meetups and sales monitored weekly, then scaling — more categories, cities or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get found locally",
    "fit": "Listing optimization — Bangla and English titles, location and category placement."
  },
  {
    "goal": "Fix ads that get views, not enquiries",
    "fit": "Condition detail, honest photos, price clarity and reply scripts."
  },
  {
    "goal": "Improve search discovery",
    "fit": "Bikroy SEO plus attribute completeness and freshness discipline."
  },
  {
    "goal": "Increase completed sales",
    "fit": "Enquiry handling plus meetup scheduling plus safe handover routines."
  },
  {
    "goal": "Win Eid and peak season",
    "fit": "Stock, content and promotion planning for seasonal demand."
  },
  {
    "goal": "Protect seller reputation",
    "fit": "Fast replies, accurate ads and sold items removed promptly."
  },
  {
    "goal": "Clear slow stock",
    "fit": "Price cadence, re-presentation and bundle offers for aged items."
  },
  {
    "goal": "Expand across Bangladesh",
    "fit": "Multi-channel strategy across Bikroy, Daraz and your own store on one stock plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Bangladesh-First Focus",
    "body": "We write for how Bangladeshi buyers search and inspect, in Bangla and English."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Sales close offline after inspection; we optimise enquiries and meetups, not a fictional checkout."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Condition Discipline",
    "body": "Honest condition detail treated as conversion work, not a risk."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Reputation",
    "body": "Reply speed, ad accuracy and handover safety monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Eid and salary-cycle demand planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Enquiries, meetups and sell-through drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Cost per completed sale after promotion spend — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Bikroy alongside Daraz and your own store, with stock and pricing kept in harmony."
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
    "name": "Dhaka Optics Corner",
    "sub": "Bikroy — eyewear & accessories",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model seated in a photo studio beside lighting equipment",
    "gallery": "Studio listing photography",
    "challenge": "Good stock, weak ads: English-only titles and catalogue photos that buyers did not trust.",
    "services": "Listings, photography and enquiry handling.",
    "strategy": "Bilingual titles, real-item photography and area-level location detail, then promoted only the proven frames.",
    "result": "More qualified enquiries and steadier completed sales at firmer prices.",
    "metrics": [
      {
        "value": "More",
        "label": "Qualified enquiries"
      },
      {
        "value": "Firmer",
        "label": "Achieved prices"
      },
      {
        "value": "Faster",
        "label": "Reply times"
      }
    ]
  },
  {
    "name": "Chattogram Home Goods",
    "sub": "Bikroy — kitchen & appliances",
    "img": "/images/daraz-case-kitchenary.webp",
    "alt": "Cast-iron pans with tomatoes, garlic and herbs on a blue surface",
    "gallery": "Kitchen range re-presentation",
    "challenge": "Slow variants tying up cash and Eid demand missed because listings were never refreshed.",
    "services": "Range operations, promotions and analytics.",
    "strategy": "Variant-level price cadence, seasonal listings planned ahead, and bundle offers on aged stock.",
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
    "name": "Sylhet Wellness Store",
    "sub": "Bikroy — health & personal care",
    "img": "/images/daraz-case-nutriblend.webp",
    "alt": "A plain black supplement jar with a blank white label",
    "gallery": "Shop identity rebuild",
    "challenge": "A real shop presenting like a one-off seller, with buyers wary on higher-value items.",
    "services": "Shop presentation, trust content and promotions.",
    "strategy": "Consistent shop identity, condition and authenticity detail, and safe-handover scripts for the team.",
    "result": "Higher enquiry-to-sale conversion and larger average baskets.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Failed meetups"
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
    <div className="bik-card-head">
      <span className="bik-tile bik-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bik-list-card">
      <div className="bik-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BikroySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bik-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bikroy Seller Management</Pill>
              <h1>Bikroy Seller Management for Bangladesh Classifieds Sellers</h1>
              <p className="lead">Bikroy is Bangladesh's best-known classifieds marketplace, where buyers in Dhaka, Chattogram, Khulna and beyond search for phones, vehicles, property, electronics and everyday goods — often in Bangla, often expecting to inspect and collect locally. That makes Bikroy a trust and locality game, not a checkout game. We build listings, shop presentation and enquiry handling that turn local searches into verified, safe sales.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bik-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bikroy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bik-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="Shoppers browsing colourful stalls in a busy South Asian market lane"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bik-hero-stats">
                {heroStats.map((s) => (
                  <div className="bik-hero-stat" key={s.label}>
                    <span className="bik-hero-stat-icon">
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
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bikroy seller challenges we solve</h2>
            <p className="lead">Bikroy rewards sellers who look local, reachable and honest about condition. Most stalled sellers have a trust, language or reply-speed problem long before price is the issue.</p>
          </div>
          <div className="bik-prob-grid">
            {problems.map((pr) => (
              <article className="bik-prob-card" key={pr.title}>
                <span className="bik-tile bik-tile-orange bik-tile-lg">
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
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bikroy services</h2>
            <p className="lead">Eight services covering the whole Bangladesh classifieds operation. On Bikroy, local trust and reply speed gate everything else, so that is where the work starts.</p>
          </div>
          <div className="bik-services-grid">
            {services.map((sv) => (
              <article className="bik-service-card" key={sv.num}>
                <p className="bik-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bik-closing">Selling shipped goods in Bangladesh too? See <Link href="/daraz-seller-management/">Daraz</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Reply speed and ad freshness are the two things that most often hold a Bikroy seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bik-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Bikroy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a classifieds buyer judges condition, location and price before ever sending a message.</p>
          </div>
          <div className="bik-ops-grid">
            {catalogCards.map((c) => (
              <article className="bik-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bik-closing">On the last few sellers we took on, most ads never named the area. Adding it is usually free enquiries from buyers who can collect today.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bikroy search &amp; organic visibility</h2>
            <p className="lead">Bikroy discovery mixes search, category browsing, location filtering and promoted placements. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bik-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bikroy advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Bikroy centre on promoted visibility for listings that already convert. Promoting a weak ad only buys faster rejection, so sequencing matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bik-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photos are the inspection before the inspection on Bikroy. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bik-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bik-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bik-bullets-card">
            <div className="bik-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bik-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bik-page bik-navy">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control a checkout, so optimization means everything upstream — and on Bikroy, condition honesty, location and reply speed do much of the selling.</p>
          </div>
          <div className="bik-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bik-journey-item">
                <h4 className="bik-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bik-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bik-conv-grid">
            {conversionCards.map((c) => (
              <article className="bik-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bik-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bik-closing bik-closing-navy">A seller who hides flaws trains buyers to haggle hard or walk away. Honest condition notes are often worth more than a lower asking price.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ad freshness, reply speed and completed-sale records affect buyer trust and promotion efficiency directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Bangladesh demand concentrates around Eid, salary cycles, wedding season and year-end. Planning stock and promotions around them decides a large share of the year.</p>
          </div>
          <div className="bik-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bik-timeline-item">
                <h4 className="bik-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bik-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bik-ops-grid">
            {campaignCards.map((c) => (
              <article className="bik-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bik-closing">Peak moments are won on listing quality and reply capacity, not last-minute boosting. Treating Eid week as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bikroy growth process</h2>
            <p className="lead">Six steps. Listing quality, location accuracy and enquiry handling sit at the front, because nothing else can start until buyers trust the ad enough to message.</p>
          </div>
          <div className="bik-steps-grid">
            {steps.map((st) => (
              <article className="bik-step-card" key={st.num}>
                <p className="bik-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bik-closing">Promoting a weak listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bikroy services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="bik-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bik-compare-row${i % 2 === 1 ? " bik-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bikroy</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="bik-why-grid">
            {whyUs.map((w) => (
              <article className="bik-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bikroy results &amp; case studies</h2>
            <p className="lead">Three Bangladesh sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="bik-case-grid">
            {cases.map((c) => (
              <article className="bik-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bik-case-sub">{c.sub}</p>
                <Image className="bik-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bik-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bik-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bik-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bik-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bik-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bik-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bik-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bik-case-btns">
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
      <section className="section bik-page">
        <div className="container">
          <div className="bik-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bikroy FAQs</h2>
            <p className="lead">Eight questions that come up in most Bikroy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bik-page final-cta-blue bik-cta">
        <div className="container">
          <h2>Find out what your business could do on Bikroy</h2>
          <p className="lead">Book a Bikroy audit. We will review shop presentation, listing quality, bilingual search coverage, pricing, photos, reply speed and handover safety, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row bik-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bikroy audit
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

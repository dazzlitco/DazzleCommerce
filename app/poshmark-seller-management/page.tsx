import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Poshmark Seller Management Agency | Resale Closet Growth",
  description: "Poshmark seller management for resale closets and fashion brands: listing and closet optimization, sharing and Posh Party strategy, offers, promoted listings where eligible, and resale operations.",
  alternates: { canonical: "https://dazzlecommerce.com/poshmark-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/poshmark-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Poshmark Seller Management Agency | Resale Closet Growth",
    description: "Poshmark seller management for resale closets and fashion brands: listing and closet optimization, sharing and Posh Party strategy, offers, promoted listings where eligible, and resale operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poshmark Seller Management Agency | Resale Closet Growth",
    description: "Poshmark seller management for resale closets and fashion brands: listing and closet optimization, sharing and Posh Party strategy, offers, promoted listings where eligible, and resale operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Poshmark a normal online store?",
    "a": "No. Poshmark is a peer-to-peer social resale marketplace: members run closets, list new and pre-owned items, photograph and ship them themselves, and build followers. There is no central catalogue or warehouse fulfilment. Brands can sell there, but they operate like a closet, not like a Shopify storefront."
  },
  {
    "q": "How do Poshmark fees work?",
    "a": "Poshmark generally charges a commission on each sale rather than listing fees, with the structure differing between lower-priced and higher-priced items, and buyers typically pay shipping unless you fund a shipping discount through an offer. Rates and terms change, so we model net payout per item with the current fee schedule before pricing anything."
  },
  {
    "q": "Why are our listings not selling?",
    "a": "Usually visibility and trust: listings that are never shared sink in followers’ feeds, cover photos lose the scroll, or measurements and condition detail are missing. Price matters, but most stalled closets have an activity or presentation problem first."
  },
  {
    "q": "What are Posh Parties and do they matter?",
    "a": "Posh Parties are themed in-app events where listings matching the theme get featured to party attendees. For closets with relevant stock they are a real visibility lever, provided listings are ready and shared during the party window."
  },
  {
    "q": "Should we accept offers or hold price?",
    "a": "Price with offer room from the start, then accept offers that clear your modelled net payout. Declining everything trains buyers to stop offering; accepting everything trains them to lowball. The data on like-to-offer conversion tells us where your closet sits."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "You do. Sellers ship with Poshmark’s prepaid label once an item sells, and cases are opened when an item arrives materially different from its description. Honest condition grading and measurements are the cheapest case prevention there is."
  },
  {
    "q": "Who owns the Poshmark closet?",
    "a": "You do, always. The closet, followers, listings and ratings sit with your account. We work as your operating partner with the access you grant, and if the relationship ends everything — content, photography, pricing history and documentation — stays with you."
  },
  {
    "q": "Can you manage Poshmark alongside eBay and Depop?",
    "a": "Yes, and most resale operations need channel harmony: one inventory pool, cross-listing discipline and pricing planned together so channels do not undercut each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-share-nodes",
    "value": "+38%",
    "label": "Closet shares"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "4.9",
    "label": "Seller rating held"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "3.1x",
    "label": "Offer conversion"
  },
  {
    "icon": "fa-solid fa-box",
    "value": "<24h",
    "label": "Avg. ship time"
  }
];

const heroChecks = [
  "Honest model first: Poshmark is peer-to-peer resale — you list, photograph, ship and handle buyers yourself, with Poshmark taking a commission on sales",
  "Closet activity treated as the ranking input it is: sharing, party participation and offer timing on a schedule, not when someone remembers",
  "Pricing built around offers and bundle discounts, so the headline price has room to negotiate without destroying margin"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Weak listing photos",
    "body": "Dark, cluttered cover shots that lose the feed scroll before the item is ever opened."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Closet never shared",
    "body": "Listings published once and left, while active closets share theirs back to the top of followers’ feeds."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Condition grading vague",
    "body": "No measurements, flaws unmentioned, and returns and cases following from surprised buyers."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing with no offer room",
    "body": "Prices set at the walk-away number, so every offer feels like a loss and gets declined."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "No follower strategy",
    "body": "Few followers and no party participation, so new listings launch to an empty room."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Slow shipping",
    "body": "Orders shipped late, ratings slipping, and repeat buyers quietly going elsewhere."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Bundles ignored",
    "body": "No bundle discount or closet organisation, so single-item orders carry all the shipping friction."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Cute titles with no brand, size or style keywords that Poshmark search actually matches."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Posh Parties missed",
    "body": "Themed parties where listings get featured, skipped because nobody tracked the schedule."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Questions unanswered",
    "body": "Comments about fit and fabric sitting for days while the buyer buys from another closet."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Dead inventory never repriced or relisted, tying up cash in stock that stopped moving."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Managed in spare moments",
    "body": "Sharing, offers and shipping squeezed around everything else, so the closet rhythm collapses."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Poshmark Closet Management",
    "href": "/ecommerce-management/",
    "body": "Closet operations, listing cadence, sharing schedule and the weekly rhythm that keeps a closet visible."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, descriptions, measurements, condition notes and attributes completed for every item."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Poshmark SEO & Listing Optimization",
    "href": "/ecommerce-seo/",
    "body": "Keyword research for how buyers search brand, size and style on Poshmark."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Offers & Promotion Management",
    "href": "/ecommerce-ppc/",
    "body": "Offer-to-likers timing, bundle discounts and promoted listings where your closet is eligible."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Posh Party & Event Management",
    "body": "Party themes, seasonal closet edits and sale moments planned with stock ready to share."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Cover shots, flat lays, detail and flaw photography that earn trust at feed speed."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Sell-Through Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Pricing, offers, bundles and relisting that turn likes into completed sales."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Resale Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through by brand and category, sourcing guidance and multi-channel resale planning."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from buyer search behaviour",
      "Comparable sold-price analysis by brand and size",
      "Category and attribute requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with brand, item, size and style clear",
      "Measurements and fabric content in full",
      "Condition and flaws described honestly",
      "Copy written for buyers comparing similar items"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Closet Structure",
    "items": [
      "Listing setup and category placement",
      "Size, colour and brand attributes completed",
      "Cover-photo standards across the closet",
      "New-drop launch readiness and sharing plan"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by brand and category",
      "Stale listing repricing and relisting cycle",
      "Like-to-offer conversion reviewed weekly",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Closet management — profile, policies and listing cadence",
    "Sharing schedule for your listings and community sharing",
    "Pricing and offer monitoring across comparable closets"
  ],
  [
    "Follower growth and party participation management",
    "Operational monitoring — ship time, cases and ratings",
    "Inventory coordination including sourcing and intake grading"
  ],
  [
    "Bundle discount and closet organisation maintenance",
    "Performance reporting on sales, sell-through and ratings",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from buyer search behaviour",
    "Title optimization with brand and size up front",
    "Attribute completeness, which feeds search filtering"
  ],
  [
    "Sharing cadence keeping listings fresh in feeds",
    "Party participation for themed visibility",
    "Follower growth as a standing audience input"
  ],
  [
    "Price position against comparable sold items",
    "Cover-photo quality as a click-through factor",
    "Competitor closet tracking by brand and category"
  ]
];

const paidLists: string[][] = [
  [
    "Offer-to-likers structure by margin and stock age",
    "Bundle discount design that lifts basket size",
    "Promoted listings where eligible, tested by category"
  ],
  [
    "Offer timing built around parties and paydays",
    "Like and comment analysis reviewed weekly",
    "New-drop support separated from evergreen closet activity"
  ],
  [
    "Shipping-discount offers modelled against commission",
    "Channel-level budget split across Poshmark, eBay and Depop",
    "Promotion measured against net payout, not headline price"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, love notes and comment monitoring",
    "Listing status — removed, flagged or non-compliant items",
    "Ship time and tracking-upload performance"
  ],
  [
    "Case and return tracking with cause analysis",
    "Inventory age and sell-through monitoring",
    "Pricing monitoring across comparable closets"
  ],
  [
    "Brand authenticity and policy compliance maintenance",
    "Party and promotion calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of a shirt, wallet, glasses and shoe",
    "title": "Cover shot & flat lay"
  },
  {
    "img": "/images/lazada-case-aurelia.webp",
    "alt": "Model wearing a white tailored blazer",
    "title": "Modelled fit photo"
  },
  {
    "img": "/images/shopee-case-aurelia.webp",
    "alt": "Model in a silver strapless gown in profile",
    "title": "Occasion styling"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded garments packed in a cardboard box",
    "title": "Packaging & shipping"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "Colourful tape measures coiled together",
    "title": "Measurements"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hand holding a fan of colour swatches",
    "title": "Colour accuracy"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Seller filming herself with a camera on a tripod",
    "title": "Live & video selling"
  },
  {
    "img": "/images/cs-lumen-hero.webp",
    "alt": "White t-shirt on a rail against a mood board",
    "title": "Closet branding"
  }
];

const creativeLists: string[][] = [
  [
    "Cover photos that read clearly at feed thumbnail size",
    "Detail and flaw photography that prevents cases",
    "Measurement graphics for fit-critical items",
    "Lifestyle and modelled shots where the item allows"
  ],
  [
    "Colour-accurate imagery under consistent lighting",
    "Party and seasonal closet-edit creative",
    "Closet banner and profile presentation maintained",
    "Short video and live-show support where eligible"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing page",
  "Offer / bundle",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable sold items",
      "Titles aligned to buyer search intent",
      "Bundle and closet-edit presentation"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Cover-photo sequence and legibility",
      "Measurements and condition clarity",
      "Offer and shipping-discount framing"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Ratings, love notes and answered comments",
      "Honest flaw disclosure",
      "Fast, tracked shipping"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Follower updates on new drops",
      "Repeat-buyer offers and bundles",
      "Sourcing matched to what your buyers want"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Source & grade",
  "Listings ready",
  "Sharing push",
  "Party / peak",
  "Post-campaign"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Resale Calendar",
    "items": [
      "Posh Parties and seasonal moments planned ahead",
      "Closet edits built around party themes",
      "Stock and photography planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer and bundle construction with modelled payout",
      "Shipping-discount offer design",
      "Price monitoring across resale channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Sharing intensity scaled for party windows",
      "Closet banner and edit refresh",
      "New-drop support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Campaign",
    "items": [
      "Net payout after commission and shipping offers",
      "Sell-through quality from event buyers",
      "Learnings fed into the next party cycle"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Closet activity, listing quality, search visibility, pricing, offers, shipping and ratings. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Buyer keyword research, comparable sold-price analysis, plus a payout model with commission and shipping offers in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the party and seasonal calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, measurements and condition notes before pushing traffic."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Offers, bundles and party participation timed to likes and events, scaled into peaks."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, ship time and sell-through monitored weekly, then scaling — more categories, live selling, or adjacent resale channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a serious closet",
    "fit": "Closet setup — branding, listing standards, sharing rhythm and sourcing guidance."
  },
  {
    "goal": "Fix listings that do not sell",
    "fit": "Listing management — photos, measurements, condition notes and titles."
  },
  {
    "goal": "Improve closet visibility",
    "fit": "Poshmark SEO plus sharing and party strategy."
  },
  {
    "goal": "Increase sales",
    "fit": "Listing optimization plus offers plus parties, in that order."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Follower strategy, bundles and new-drop communication."
  },
  {
    "goal": "Protect ratings",
    "fit": "Shipping discipline, honest grading and case management."
  },
  {
    "goal": "Clear stale inventory",
    "fit": "Repricing, relisting and bundle construction for aged stock."
  },
  {
    "goal": "Expand across resale",
    "fit": "Multi-channel strategy across Poshmark, eBay, Depop and Mercari on one inventory plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Resale-Native Focus",
    "body": "Poshmark buyers compare condition and price at feed speed, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Model",
    "body": "Peer-to-peer resale means you ship and service buyers; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-share-nodes",
    "title": "Activity as the Engine",
    "body": "Sharing and parties treated as ranking work, not social-media garnish."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Comments, cases and ship time monitored weekly, because trust gates conversion on Poshmark."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Party Calendar Discipline",
    "body": "Themed parties and seasonal edits planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, like-to-offer rate and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net payout after commission and shipping offers — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Poshmark alongside eBay, Depop and Mercari, with inventory kept in harmony."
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
    "name": "Atelier Resale Co.",
    "sub": "Poshmark — designer resale",
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "gallery": "Atelier Resale closet photography",
    "challenge": "Great stock, invisible closet: listings shared rarely, no measurements, and offers declined on principle.",
    "services": "Closet management, listings and offers.",
    "strategy": "Rebuild listings around buyer questions, set a daily sharing rhythm, and price with offer room built in.",
    "result": "Sell-through and offer conversion up across the core brands, with ratings held at 4.9.",
    "metrics": [
      {
        "value": "+38%",
        "label": "Closet shares"
      },
      {
        "value": "+27%",
        "label": "Sell-through"
      },
      {
        "value": "4.9",
        "label": "Avg. rating"
      }
    ]
  },
  {
    "name": "Northline Vintage",
    "sub": "Poshmark — vintage clothing",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique",
    "gallery": "Northline seasonal closet edit",
    "challenge": "Stale inventory tying up cash and party moments missed because drops were never ready in time.",
    "services": "Inventory operations, parties and analytics.",
    "strategy": "Age-based repricing and relisting, party-themed edits planned a month out, and bundle discounts on aged stock.",
    "result": "Aged stock cleared faster and margin per order improved on the same inventory.",
    "metrics": [
      {
        "value": "-31%",
        "label": "Stock age"
      },
      {
        "value": "+19%",
        "label": "Margin/order"
      },
      {
        "value": "3.1x",
        "label": "Offer conversion"
      }
    ]
  },
  {
    "name": "Marlowe Closet",
    "sub": "Poshmark — contemporary fashion",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Neutral garments on a rail beside a steamer",
    "gallery": "Marlowe new-drop creative",
    "challenge": "New listings launched to almost no followers, so good items sat while weaker closets sold first.",
    "services": "Follower growth, creative and promotions.",
    "strategy": "Cover-photo standards, follower and party strategy, and offer timing matched to like activity.",
    "result": "New drops selling through in days rather than weeks on similar stock.",
    "metrics": [
      {
        "value": "+44%",
        "label": "New-drop sales"
      },
      {
        "value": "62%",
        "label": "Sales in peaks"
      },
      {
        "value": "+29%",
        "label": "Repeat buyers"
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
    <div className="psh-card-head">
      <span className="psh-tile psh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="psh-list-card">
      <div className="psh-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function PoshmarkSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero psh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Poshmark Seller Management</Pill>
              <h1>Poshmark Seller Management for Resale Closets</h1>
              <p className="lead">Poshmark is a social resale marketplace, not a conventional web store: individual closets sell new and pre-owned fashion to other members, and visibility comes from sharing, followers, parties and offers as much as from search. We run closets like a business, with that social engine worked deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row psh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Poshmark audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="psh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Clothing rails of colourful garments in a bright boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="psh-hero-stats">
                {heroStats.map((s) => (
                  <div className="psh-hero-stat" key={s.label}>
                    <span className="psh-hero-stat-icon">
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
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Poshmark seller challenges we solve</h2>
            <p className="lead">Poshmark rewards active, well-photographed closets with honest condition grading. Most stalled closets are inactive or hard to shop long before price is the problem.</p>
          </div>
          <div className="psh-prob-grid">
            {problems.map((pr) => (
              <article className="psh-prob-card" key={pr.title}>
                <span className="psh-tile psh-tile-orange psh-tile-lg">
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
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Poshmark services</h2>
            <p className="lead">Eight services covering the whole closet. On Poshmark, photography and activity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="psh-services-grid">
            {services.map((sv) => (
              <article className="psh-service-card" key={sv.num}>
                <p className="psh-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="psh-closing">Selling pre-owned elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Sharing consistency and ship time are the two things that most often hold a closet back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="psh-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Poshmark.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a resale item sells on its photos, measurements and condition honesty.</p>
          </div>
          <div className="psh-ops-grid">
            {catalogCards.map((c) => (
              <article className="psh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="psh-closing">On the last few closets we took on, most listings had no measurements. Adding them is usually free conversion and fewer cases.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Poshmark search &amp; organic visibility</h2>
            <p className="lead">Poshmark discovery mixes search, feed sharing, parties and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="psh-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Poshmark advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Poshmark are mostly offers, bundles and parties rather than classic ads. Timing them to likes and events matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="psh-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the storefront on Poshmark. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="psh-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="psh-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="psh-bullets-card">
            <div className="psh-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="psh-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section psh-page psh-navy">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Poshmark, trust and responsiveness do much of the selling.</p>
          </div>
          <div className="psh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="psh-journey-item">
                <h4 className="psh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right psh-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="psh-conv-grid">
            {conversionCards.map((c) => (
              <article className="psh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list psh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="psh-closing psh-closing-navy">A closet that never shares quietly caps its own traffic no matter how good the listings are. Fixing activity is often worth more than new stock.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, ship time and case outcomes affect buyer trust and closet standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The resale calendar concentrates around Posh Parties, seasonal wardrobe changes and gifting peaks. Planning drops and offers around them decides a large share of the year.</p>
          </div>
          <div className="psh-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="psh-timeline-item">
                <h4 className="psh-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right psh-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="psh-ops-grid">
            {campaignCards.map((c) => (
              <article className="psh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="psh-closing">Peak moments are won on listing and sharing preparation, not last-minute price cuts. Treating parties as normal days is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Poshmark growth process</h2>
            <p className="lead">Six steps. Photography and closet activity sit at the front, because nothing else can start until listings are shoppable and visible.</p>
          </div>
          <div className="psh-steps-grid">
            {steps.map((st) => (
              <article className="psh-step-card" key={st.num}>
                <p className="psh-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="psh-closing">Sharing weak listings harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Poshmark services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most closets need two of these, not eight.</p>
          </div>
          <div className="psh-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`psh-compare-row${i % 2 === 1 ? " psh-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Poshmark</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="psh-why-grid">
            {whyUs.map((w) => (
              <article className="psh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Poshmark results &amp; case studies</h2>
            <p className="lead">Three closets with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="psh-case-grid">
            {cases.map((c) => (
              <article className="psh-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="psh-case-sub">{c.sub}</p>
                <Image className="psh-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="psh-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="psh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="psh-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="psh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="psh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="psh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="psh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row psh-case-btns">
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
      <section className="section psh-page">
        <div className="container">
          <div className="psh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Poshmark FAQs</h2>
            <p className="lead">Eight questions that come up in most Poshmark conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section psh-page final-cta-blue psh-cta">
        <div className="container">
          <h2>Find out what your Poshmark closet is actually capable of</h2>
          <p className="lead">Book a Poshmark audit. We will review closet activity, listing quality, search visibility, pricing, offers, shipping and ratings, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row psh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Poshmark audit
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

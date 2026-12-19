import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Depop Seller Management Agency | Fashion Resale Growth",
  description: "Depop seller management for fashion resale and vintage shops: listings, photos, pricing, offers, Boosted Listings, shipping and reviews, run as a real channel.",
  alternates: { canonical: "https://dazzlecommerce.com/depop-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/depop-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Depop Seller Management Agency | Fashion Resale Growth",
    description: "Depop seller management for fashion resale and vintage shops: listings, photos, pricing, offers, Boosted Listings, shipping and reviews, run as a real channel.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Depop Seller Management Agency | Fashion Resale Growth",
    description: "Depop seller management for fashion resale and vintage shops: listings, photos, pricing, offers, Boosted Listings, shipping and reviews, run as a real channel.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Is Depop right for a brand selling new products?",
    "a": "Sometimes, but be honest about the fit. Depop's audience comes primarily for secondhand, vintage and distinctive one-off fashion, and discovery rewards that. Brands do sell new, deadstock, samples and archive pieces successfully when the product suits the audience and listings are presented like a shop, not a warehouse feed. If your range is generic new stock competing on price, another marketplace will usually serve you better — we will say so in the audit rather than sell you a channel that fights your product."
  },
  {
    "q": "How do Depop fees work?",
    "a": "It depends on your country, and Depop has changed its model in recent years — in some markets a buyer-side marketplace fee replaced the old seller commission, while payment processing charges still apply to sellers. Boosted Listings, if you use them, add a further percentage on boosted sales. Rather than quote a headline number that may not match your market, we confirm the current fee schedule for your country and build it, plus shipping and returns, into a per-item margin model before pricing anything."
  },
  {
    "q": "Can you manage a shop where every item is one of one?",
    "a": "Yes — that is the normal Depop model, and it changes the work. There is no replenishment, so value comes from throughput: how fast good stock is photographed, listed, priced right and sold, and how little time each piece consumes. We build listing templates, condition-grading standards and pricing bands so one-off inventory moves like a system rather than a pile of individual decisions."
  },
  {
    "q": "What makes a Depop listing sell?",
    "a": "A clear first photo that shows the actual item, honest condition notes, measurements rather than just a label size, searchable keywords and style tags buyers really use, and a price anchored to what similar pieces have sold for. Followers, likes and offers are signals along the way; slow listings usually have a photo, price or description problem, in that order."
  },
  {
    "q": "Should we use Boosted Listings?",
    "a": "Selectively. Boosting puts a listing in front of more buyers for an extra fee on the sale, which can pay on higher-value or slow-moving pieces and waste money on items that would sell anyway. We test boosting by category and price band and judge it on sell-through and net margin, not on impressions."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "We set up the policy and the workflow with you: Depop shipping labels where available or your own tracked service, dispatch times you can actually meet, and packaging that protects the item. Returns on Depop are largely a matter of your shop policy and buyer-protection rules, so accurate descriptions and measurements are the cheapest returns policy there is."
  },
  {
    "q": "Can Depop sit alongside eBay, Vinted or our own store?",
    "a": "Yes, and for resale it usually should — different audiences value the same piece differently. The risk is double-selling one-off stock, so inventory needs one source of truth and delisting discipline across channels. We plan assortment per channel instead of mirroring everything everywhere."
  },
  {
    "q": "Who owns the Depop account?",
    "a": "You do, always. The shop, its followers, reviews and sales history stay yours. We work with agreed access, document pricing and listing standards, and hand everything back cleanly if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "+42%",
    "label": "Sell-through rate"
  },
  {
    "icon": "fa-solid fa-camera",
    "value": "4x",
    "label": "Photos per listing"
  },
  {
    "icon": "fa-solid fa-tag",
    "value": "-18%",
    "label": "Days to sell"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "4.9",
    "label": "Review average"
  }
];

const heroChecks = [
  "Honest condition grading and measurements on every piece, because one-offs live or die on trust",
  "Pricing set against sold comparables, not against what the item cost new",
  "Offers, messages and dispatch handled daily, so buyers are not left waiting"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-camera",
    "title": "Photos that hide the item",
    "body": "Dark, cluttered or heavily filtered first photos on a feed where the thumbnail is the whole pitch."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Label size, no measurements",
    "body": "Vintage and secondhand sizing varies wildly, so buyers guess — and guessing buyers do not buy, or they return."
  },
  {
    "icon": "fa-solid fa-eye-slash",
    "title": "Condition left vague",
    "body": "'Good condition' with no mention of the mark, fade or missing button that decides whether a buyer trusts you."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced from retail memory",
    "body": "Asking near the original shop price for a used piece, while sold comparables sit far below it."
  },
  {
    "icon": "fa-solid fa-hashtag",
    "title": "Tags nobody searches",
    "body": "Keyword stuffing and aesthetic labels with no relationship to the terms buyers type for that garment."
  },
  {
    "icon": "fa-solid fa-clock",
    "title": "Listings left to go stale",
    "body": "Good pieces buried because nothing is refreshed, repriced or rephotographed after the first week."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messages answered late",
    "body": "Questions and offers sitting for days in a marketplace where the buyer simply buys from someone else."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Offers handled emotionally",
    "body": "Every offer accepted in a panic or rejected on principle, with no floor price decided in advance."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Dispatch promises missed",
    "body": "Slow posting and untracked parcels turning a happy buyer into a dispute and a poor review."
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Stock with no system",
    "body": "One-off inventory in bags and boxes, so sold items get relisted and listed items cannot be found."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosting everything",
    "body": "Paying the boosted fee on pieces that would have sold organically, and never checking which it was."
  },
  {
    "icon": "fa-solid fa-users-slash",
    "title": "Run as a side hustle",
    "body": "Listing only when there is spare time, so the shop's momentum rises and collapses with your diary."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Depop Shop Management",
    "href": "/ecommerce-management/",
    "body": "Shop settings, policies, listing rhythm and the daily operations that keep a resale shop moving."
  },
  {
    "num": "02",
    "icon": "fa-solid fa-shirt",
    "title": "Listing & Catalog Management",
    "body": "Listing creation for one-off stock: titles, descriptions, condition grading, measurements and tags."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Depop SEO & Discovery",
    "href": "/ecommerce-seo/",
    "body": "Keyword and style-tag research based on how Depop buyers actually search for vintage and resale fashion."
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boosted Listings Management",
    "href": "/ecommerce-ppc/",
    "body": "Boosting tested by category and price band, judged on net margin rather than reach."
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Drops & Promotion Management",
    "body": "Timed drops, sale pricing and seasonal pushes planned around fashion demand, not left to chance."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "href": "/ecommerce-creative-content/",
    "body": "Photo standards, styling direction and shop presentation that make one-off pieces look worth their price."
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Optimization",
    "href": "/conversion-rate-optimization/",
    "body": "Offer strategy, price presentation, trust signals and response times that turn likes into sales."
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Growth Strategy",
    "href": "/ecommerce-marketing/",
    "body": "Sell-through, days-to-sell and margin reporting by category, brand and price band."
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Sold-comparable research by brand, era and category",
      "Keyword and style-tag research from buyer search behaviour",
      "Price-band analysis before a piece is listed"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles built around brand, garment, era and size",
      "Condition graded honestly, flaws photographed and named",
      "Measurements recorded, not just label size",
      "Fabric, fit and styling notes buyers ask about"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Shop Structure",
    "items": [
      "Categories and collections that make browsing easy",
      "Consistent listing templates for one-off stock",
      "Sold items removed promptly across every channel",
      "Shop policies written clearly and kept current"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Stale listings refreshed, repriced or rephotographed",
      "Likes-to-sale conversion tracked by category",
      "Offer patterns reviewed against floor prices",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — policies, shipping settings and notifications",
    "Listing publication on a steady rhythm, not in occasional dumps",
    "Pricing and offer monitoring against sold comparables"
  ],
  [
    "Message and offer handling with agreed response times",
    "Inventory control for one-off stock, including cross-channel delisting",
    "Dispatch workflow — labels, packaging and posting deadlines"
  ],
  [
    "Review and dispute monitoring with cause analysis",
    "Drop and sale planning around seasonal fashion demand",
    "Performance reporting on sell-through, margin and days to sell"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from how buyers search Depop, not Google",
    "Titles that lead with brand, garment type, era and size",
    "Style tags chosen for relevance, not volume alone"
  ],
  [
    "Category and attribute accuracy so filters include you",
    "Description depth — fabric, fit, condition, measurements",
    "Photo quality as a discovery and click-through factor"
  ],
  [
    "Follower and repeat-buyer cultivation through consistent drops",
    "Refresh and relist timing for ageing stock",
    "Competitor shop tracking by niche and price band"
  ]
];

const paidLists: string[][] = [
  [
    "Boosted Listings tested by category, brand and price band",
    "Boosting reserved for pieces where reach is the constraint",
    "Boost fee modelled into net margin before switching it on"
  ],
  [
    "Sale and discount mechanics planned with floor prices",
    "Drop timing coordinated with follower attention",
    "Off-platform promotion where it genuinely adds buyers"
  ],
  [
    "Boosted versus organic sell-through compared honestly",
    "Budget scaled into proven categories, cut from the rest",
    "Paid activity judged on contribution after fees and shipping"
  ]
];

const healthLists: string[][] = [
  [
    "Review rating and buyer feedback monitoring",
    "Dispute and refund tracking with root-cause analysis",
    "Dispatch time against the promise in your policies"
  ],
  [
    "Listing compliance — prohibited items, counterfeit rules, imagery",
    "Accurate condition claims to protect buyer-protection standing",
    "Account standing and any warnings acted on early"
  ],
  [
    "Stock accuracy checks for one-off inventory",
    "Pricing and offer audit against current sold comparables",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "title": "Flat-lay product photos"
  },
  {
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model in a white t-shirt and denim shorts in a photo studio",
    "title": "On-model shots"
  },
  {
    "img": "/images/daraz-tile-scale.webp",
    "alt": "An assortment of colourful tape measures",
    "title": "Measurement photos"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothes packed neatly inside an open cardboard box",
    "title": "Packaging & dispatch"
  },
  {
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Rail of neutral-toned garments in a bright clothing studio",
    "title": "Shop presentation"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling seller sitting beside a camera on a tripod at home",
    "title": "Seller content"
  },
  {
    "img": "/images/daraz-tile-video.webp",
    "alt": "A smartphone on a tripod set up to film outdoors",
    "title": "Listing video"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers looking at a phone and payment card together at a cafe",
    "title": "Buyer trust signals"
  }
];

const creativeLists: string[][] = [
  [
    "First photo showing the actual item, clean and well lit",
    "Flaws photographed up close rather than hidden",
    "Measurement photos for vintage and tailored pieces",
    "Consistent backgrounds so the shop grid looks like a shop"
  ],
  [
    "On-model or styled shots where fit is the selling point",
    "Drop and sale creative prepared ahead of the date",
    "Short video for movement, fabric and condition proof",
    "Shop banner and profile presentation kept current"
  ]
];

const journeyLabels = [
  "Discovery",
  "Listing",
  "Offer / Buy",
  "Dispatched",
  "Review"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price anchored to sold comparables",
      "Titles and tags matched to buyer intent",
      "Era, brand and rarity made explicit"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First-photo quality and thumbnail clarity",
      "Condition and flaw transparency",
      "Measurements and fit guidance"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Review history and response speed",
      "Clear shop policies on shipping and returns",
      "Honest grading, every time"
    ]
  },
  {
    "title": "Delivery",
    "items": [
      "Dispatch within the promised window",
      "Tracked shipping as standard",
      "Packaging that protects the piece"
    ]
  }
];

const campaignTimeline = [
  "Source",
  "Grade & price",
  "Photograph",
  "List",
  "Drop / boost",
  "Review & reprice"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Drop Calendar",
    "items": [
      "Regular drops followers can anticipate",
      "Seasonal pushes — festival, back-to-school, party season",
      "Stock and photography planned ahead of each drop"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Sale pricing with floor prices agreed in advance",
      "Bundle encouragement for multi-item buyers",
      "Markdown timing for ageing pieces"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Promotion",
    "items": [
      "Boosted Listings where the maths supports them",
      "Follower and repeat-buyer communication",
      "Social promotion tied to live stock, not dead links"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Drop",
    "items": [
      "Sell-through and margin reviewed by category",
      "Unsold pieces repriced, rephotographed or moved channel",
      "Learnings fed into sourcing decisions"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop presentation, listing quality, pricing against sold comparables, response times, dispatch performance and fees in your market. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "What buyers in your niche search for, what comparable pieces actually sell for, and which categories earn their handling time."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A listing rhythm, pricing bands, drop calendar and channel plan with target sell-through and margin."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix photos, measurements and condition notes before spending anything on boosting."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Drops, selective boosting and follower cultivation, scaled into the categories that prove out."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Sell-through and reviews monitored weekly, then scaling — more stock, new niches, or additional resale channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a Depop shop",
    "fit": "Shop setup, policies, listing templates and a first drop planned properly."
  },
  {
    "goal": "Sell stale stock",
    "fit": "Listing management — rephotography, repricing and refresh discipline for ageing pieces."
  },
  {
    "goal": "Improve discovery",
    "fit": "Depop SEO — keywords, style tags and titles buyers actually search."
  },
  {
    "goal": "Increase sell-through",
    "fit": "Listing optimization plus offer strategy plus selective boosting, in that order."
  },
  {
    "goal": "Run regular drops",
    "fit": "Drop management — sourcing rhythm, photography pipeline and promotion."
  },
  {
    "goal": "Protect your reviews",
    "fit": "Operations work — dispatch discipline, honest grading and dispute prevention."
  },
  {
    "goal": "Make boosting pay",
    "fit": "Boosted Listings management tested by category against net margin."
  },
  {
    "goal": "Sell across resale channels",
    "fit": "Multi-channel strategy across Depop, Vinted, eBay and your own store on one stock system."
  }
];

const whyUs: OpsCard[] = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Resale-Native, Not Catalog Thinking",
    "items": []
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Measurements & Honest Grading",
    "items": []
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Priced on Sold Comparables",
    "items": []
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Photography Standards",
    "items": []
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Daily Offer & Message Handling",
    "items": []
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "items": []
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "items": []
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "items": []
  }
];

const whyUsBodies = [
  "Depop rewards one-off presentation and social discovery, not bulk catalog habits. We work to how it actually sells.",
  "Condition and measurements are recorded properly on every piece, because trust is the conversion rate on resale.",
  "Prices come from what similar pieces sold for, not from retail nostalgia or guesswork.",
  "A consistent photo standard across the shop grid, so buyers read quality before they read the description.",
  "Offers and questions answered promptly, with floor prices agreed so decisions are fast and consistent.",
  "Sell-through, days-to-sell and likes-to-sale data drive repricing and sourcing decisions.",
  "Margin after marketplace and payment fees, boosting, shipping and returns — less flattering, more useful.",
  "Depop alongside Vinted, eBay and your own store, with one-off stock controlled across all of them."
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
    "name": "Archive Rail",
    "sub": "Depop UK — vintage designer clothing",
    "img": "/images/aus-ind-fashion.webp",
    "alt": "Colourful clothing rails inside a bright fashion store",
    "gallery": "Archive Rail shop grid",
    "challenge": "Strong vintage stock listed irregularly with vague condition notes, so good pieces sat for months while weaker ones sold by luck.",
    "services": "Shop management, listing management and photography standards.",
    "strategy": "Grade and measure everything, price from sold comparables, and list in weekly drops followers could anticipate.",
    "result": "Sell-through up sharply within two drop cycles, with fewer condition disputes and a growing repeat-buyer base.",
    "metrics": [
      {
        "value": "+42%",
        "label": "Sell-through"
      },
      {
        "value": "-18%",
        "label": "Days to sell"
      },
      {
        "value": "4.9",
        "label": "Review average"
      }
    ]
  },
  {
    "name": "Denim District",
    "sub": "Depop US — vintage denim and workwear",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "A model in a white t-shirt and denim shorts in a photo studio",
    "gallery": "Denim District fit photos",
    "challenge": "Label sizes on decades-old denim told buyers nothing, so questions piled up and conversion stayed low despite heavy likes.",
    "services": "Conversion optimization, listing management and operations.",
    "strategy": "Add waist, inseam and rise measurements with fit photos to every listing, and answer offers against agreed floor prices.",
    "result": "Likes converted to sales at a materially higher rate, and size-related returns fell away.",
    "metrics": [
      {
        "value": "+31%",
        "label": "Like-to-sale"
      },
      {
        "value": "-24%",
        "label": "Size returns"
      },
      {
        "value": "Same day",
        "label": "Offer replies"
      }
    ]
  },
  {
    "name": "Studio Samples",
    "sub": "Depop UK — brand samples and deadstock",
    "img": "/images/fsh-merchandising.webp",
    "alt": "Folded shirt, wallet, glasses and accessories arranged as a flat lay",
    "gallery": "Studio Samples flat lays",
    "challenge": "A fashion brand clearing samples with warehouse-style listings that the Depop audience scrolled straight past.",
    "services": "Creative, drop management and Boosted Listings testing.",
    "strategy": "Present samples as limited one-offs with styled photography and timed drops, boosting only the higher-value pieces.",
    "result": "Sample stock cleared at better net prices than bulk discounting, without training customers to wait for sales.",
    "metrics": [
      {
        "value": "+27%",
        "label": "Net price"
      },
      {
        "value": "3 drops",
        "label": "To clear stock"
      },
      {
        "value": "Selective",
        "label": "Boosting"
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
    <div className="dep-card-head">
      <span className="dep-tile dep-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dep-list-card">
      <div className="dep-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DepopSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dep-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">Depop Seller Management</Pill>
              <h1>Depop Seller Management for Fashion Resale Shops That Want to Sell Like a Business</h1>
              <p className="lead">Depop is a peer-to-peer fashion marketplace built around secondhand, vintage and one-off pieces — closer to a social feed than a traditional catalog. We manage listings, photography standards, pricing, offers, shipping and reviews so a resale shop sells consistently instead of in bursts.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dep-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Depop audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dep-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/fsh-hero.webp" alt="Clothing rails with colourful garments inside a fashion studio showroom" width={1920} height={1280} priority />
              </div>
              <div className="dep-hero-stats">
                {heroStats.map((s) => (
                  <div className="dep-hero-stat" key={s.label}>
                    <span className="dep-hero-stat-icon">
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
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Depop seller challenges we solve</h2>
            <p className="lead">Depop rewards honest, well-photographed one-offs priced against reality. Most struggling shops are stuck on presentation and pricing before promotion is even relevant.</p>
          </div>
          <div className="dep-prob-grid">
            {problems.map((p) => (
              <article className="dep-prob-card" key={p.title}>
                <span className="dep-tile dep-tile-orange dep-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Depop services</h2>
            <p className="lead">Eight services covering the whole shop. On Depop, listing quality and trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="dep-services-grid">
            {services.map((s) => (
              <article className="dep-service-card" key={s.num}>
                <p className="dep-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dep-closing">Selling on other resale channels too? Most of our clients do. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Depop shop & listing management</h2>
            <p className="lead">The daily operational work. Response speed and dispatch reliability are the two things that most often hold a shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dep-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Depop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings & shop optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because a one-off piece gets one chance to be found, understood and trusted.</p>
          </div>
          <div className="dep-ops-grid">
            {catalogCards.map((c) => (
              <article className="dep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dep-closing">On the last few Depop shops we took on, most listings had no measurements. Adding them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Depop search & discovery</h2>
            <p className="lead">Discovery on Depop blends search, style tags, followers and the feed. Keywords alone address only part of it.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dep-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boosted Listings & paid growth</h2>
            <p className="lead">Boosting should be selective and measured. Paying to promote pieces that would sell anyway is the common waste.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dep-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content & shop creative</h2>
            <p className="lead">Photography is the shopfront on Depop. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="dep-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dep-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dep-bullets-card">
            <div className="dep-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dep-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion */}
      <section className="section dep-page dep-navy">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion & shop performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Depop, trust and response speed do much of the selling.</p>
          </div>
          <div className="dep-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dep-journey-item">
                <h4 className="dep-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dep-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dep-conv-grid">
            {conversionCards.map((c) => (
              <article className="dep-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dep-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dep-closing dep-closing-navy">A vague condition note quietly caps conversion no matter how good the piece is. Honesty is a growth lever here.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Shop operations & seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, disputes and dispatch performance affect both buyer trust and account standing.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, promotions & seasonal peaks</h2>
            <p className="lead">Fashion resale has its own calendar — festival season, back-to-school, party season and payday cycles. Drops planned around it outperform constant random listing.</p>
          </div>
          <div className="dep-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dep-timeline-item">
                <h4 className="dep-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dep-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dep-ops-grid">
            {campaignCards.map((c) => (
              <article className="dep-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dep-closing">Drops are won on stock and photography preparation, not last-minute discounts.</p>
        </div>
      </section>

      {/* 12. How It Works */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Depop growth process</h2>
            <p className="lead">Six steps. Listing quality and trust sit at the front, because nothing else can start until pieces are presented honestly and priced against reality.</p>
          </div>
          <div className="dep-steps-grid">
            {steps.map((s) => (
              <article className="dep-step-card" key={s.num}>
                <p className="dep-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="dep-closing">Boosting badly photographed listings is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Depop services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most shops need two of these, not eight.</p>
          </div>
          <div className="dep-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dep-compare-row${i % 2 === 1 ? " dep-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Depop</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="dep-why-grid">
            {whyUs.map((w, i) => (
              <article className="dep-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Depop results & case studies</h2>
            <p className="lead">Three shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="dep-case-grid">
            {cases.map((c) => (
              <article className="dep-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dep-case-sub">{c.sub}</p>
                <Image className="dep-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dep-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dep-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dep-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dep-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dep-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dep-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dep-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dep-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section dep-page">
        <div className="container">
          <div className="dep-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Depop FAQs</h2>
            <p className="lead">Eight questions that come up in most Depop conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dep-page final-cta-blue dep-cta">
        <div className="container">
          <h2>Find out what your Depop shop is actually capable of</h2>
          <p className="lead">Book a Depop audit. We will review shop presentation, listing quality, pricing against sold comparables, offers, dispatch and fees in your market, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row dep-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Depop audit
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

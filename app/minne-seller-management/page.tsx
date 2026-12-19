import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "minne Seller Management Agency | Japan Handmade Marketplace Growth",
  description: "minne seller management for handmade makers in Japan: Japanese listings, maker storytelling, seasonal features, domestic shipping, pricing after commission and repeat buyers.",
  alternates: { canonical: "https://dazzlecommerce.com/minne-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/minne-seller-management/",
    siteName: "Dazzle Commerce",
    title: "minne Seller Management Agency | Japan Handmade Marketplace Growth",
    description: "minne seller management for handmade makers in Japan: Japanese listings, maker storytelling, seasonal features, domestic shipping, pricing after commission and repeat buyers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "minne Seller Management Agency | Japan Handmade Marketplace Growth",
    description: "minne seller management for handmade makers in Japan: Japanese listings, maker storytelling, seasonal features, domestic shipping, pricing after commission and repeat buyers.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on minne?",
    "a": "Makers and creators selling their own original handmade work. Eligibility, identity, payout and address requirements are set by GMO Pepabo and can change; a Japanese bank account, domestic address or local entity may be needed in practice. We check your position against current terms before building anything, and never promise approval."
  },
  {
    "q": "What is minne, exactly?",
    "a": "A Japanese handmade marketplace operated by GMO Pepabo, where individual makers open a shop and sell ceramics, jewellery, textiles, paper goods, food-adjacent gifts, baby items and more to mainly domestic shoppers. Discovery runs through search, categories, seasonal features and following favourite makers."
  },
  {
    "q": "Do I need to write in Japanese?",
    "a": "Yes, effectively. Shoppers, search terms, messages and platform guidance are Japanese. Machine-translated titles miss the words buyers use for materials, occasions and gift recipients, so listings and customer replies need proper Japanese."
  },
  {
    "q": "How do minne fees work?",
    "a": "Plan in general around a sales commission when an item sells, plus your materials, packaging, postage and payment-related costs under the current terms. Rates and options change, so we model each piece on the terms in force rather than quoting a stale percentage."
  },
  {
    "q": "Can I sell made-to-order work?",
    "a": "Made-to-order and custom pieces suit minne well, provided production time, variation, cancellation limits and shipping dates are unmistakable before purchase. Most disputes come from a lead time the buyer never saw."
  },
  {
    "q": "Who ships the order?",
    "a": "You do, normally within Japan. Choose a service that fits fragile or bulky work, state postage and dispatch timing clearly, and pack for a gift opening as well as for survival. International shipping should only be offered where terms, customs and returns genuinely work."
  },
  {
    "q": "Who owns the minne shop?",
    "a": "You do, always. The shop, followers, reviews and sales history sit with the maker. We work with the access you grant and leave documentation with you."
  },
  {
    "q": "Can minne sit beside Creema and Etsy?",
    "a": "Yes, with different copy for each audience and one honest stock count for one-off pieces. See our platforms page for the wider handmade picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-hand",
    "value": "Handmade",
    "label": "Original work only"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Japanese",
    "label": "Domestic shoppers"
  },
  {
    "icon": "fa-solid fa-store",
    "value": "Maker-led",
    "label": "Your own shop"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "Japan",
    "label": "Domestic delivery"
  }
];

const heroChecks = [
  "Honest model first: minne, run by GMO Pepabo, is for original handmade and creator work — mass-produced resale does not belong here and can be removed",
  "Japanese titles, materials, size, lead time and care notes written the way domestic shoppers actually search and ask questions",
  "Prices modelled after sales commission, packaging and Japan postage, so a sold-out made-to-order piece still pays for your bench time"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Work that is not original",
    "body": "Bought-in or mass-produced lines listed beside handmade work, risking removal and shop trust."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Eligibility assumed",
    "body": "Address, payout or identity requirements discovered after photography and translation are paid for."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Translated, not searched",
    "body": "English product names rendered literally instead of Japanese material and occasion terms."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Dim bench photography",
    "body": "Beautiful work shot under workshop light, losing to plainer pieces with clear daylight images."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Lead times buried",
    "body": "Made-to-order timing hidden at the foot of a description, then an anxious message on day two."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Postage surprises",
    "body": "Fragile ceramics priced without proper packing or domestic delivery in the margin."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasons arrived late",
    "body": "Mother's Day, summer, Halloween and Christmas gifts listed after shoppers already chose."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "One-off stock errors",
    "body": "The same unique piece live on three channels and sold twice in one weekend."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow Japanese replies",
    "body": "Sizing and custom questions answered late, when a prompt reply often makes the sale."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Size without scale",
    "body": "No hand, ruler or worn shot, so earrings and bowls arrive smaller than imagined."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No maker story",
    "body": "A shop with products but no person, process or reason to follow it."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Collections unlinked",
    "body": "Matching cups, refills and gift sets never merchandised together."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "minne Shop Management",
    "body": "Eligibility check, shop setup, collection planning and the weekly rhythm of listings, messages and dispatch.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Japanese Listing Management",
    "body": "Titles, tags, materials, dimensions, lead times and care notes completed in natural Japanese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "minne SEO & Discovery",
    "body": "Keyword research for materials, occasions, recipients and the seasons Japanese shoppers plan around.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Features & Promotions",
    "body": "Seasonal feature readiness and coupons or campaigns where eligible, modelled against bench time.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Made-to-Order Operations",
    "body": "Capacity, lead times and custom options set so orders stay joyful rather than overwhelming."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Maker Photography & Creative",
    "body": "Daylight product, process and scale imagery that shows the hand in the work.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Gift Optimization",
    "body": "Gift wrap, message cards, set building and delivery clarity that finish purchases.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by piece and season, plus a sensible route to Creema, Etsy or your own store.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Japanese keyword research by material, occasion and recipient",
      "Competitor maker, price and feature analysis in your craft",
      "Category, tag and originality requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles leading with the piece, material and use in natural Japanese",
      "Exact dimensions, weight, materials and handmade variation",
      "Production and dispatch timing stated before purchase",
      "Care, repair and gift options answered up front"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections by season, occasion and price for gift shoppers",
      "One-off, repeatable and made-to-order work clearly separated",
      "Variations grouped by colour, size or personalisation",
      "Core pieces kept live while seasonal work rotates"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views, favourites and sales tracked by listing",
      "Questions and returns feeding description fixes",
      "Photography refreshed on pieces that attract but do not convert",
      "Sold-out favourites revived or honestly retired"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — profile, collections and maker story",
    "Listing maintenance and seasonal refreshes",
    "Price and postage monitoring across Japanese handmade shops"
  ],
  [
    "Japanese customer messages within a same-day rhythm",
    "Dispatch, tracking and lead-time monitoring",
    "Custom order tracking from brief to parcel"
  ],
  [
    "Feature and campaign readiness",
    "Reporting on favourites, conversion and net margin",
    "Weekly optimisation prioritised by maker capacity"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Japanese gift and craft search",
    "Titles with material and occasion terms up front",
    "Tags and attributes completed for filtering"
  ],
  [
    "Category placement matched to how shoppers browse",
    "First image treated as the click decision",
    "Followers and reviews as standing visibility"
  ],
  [
    "Seasonal listings live well before the occasion",
    "Shop updates that give followers a reason to return",
    "Competitor maker tracking without copying designs"
  ]
];

const paidLists: string[][] = [
  [
    "Seasonal offers built around gift deadlines",
    "Coupons or campaigns where eligible, tested by margin",
    "Gift sets that raise basket without discounting craft"
  ],
  [
    "Feature submissions prepared with strong imagery",
    "Launch support for new collections",
    "Restock announcements to existing followers"
  ],
  [
    "Discount depth checked against commission and postage",
    "Budget split across minne and other handmade channels",
    "Promotion judged on net margin and capacity, not orders alone"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, messages and response-time monitoring",
    "Listing status — flagged, removed or non-compliant work",
    "Dispatch and made-to-order deadline tracking"
  ],
  [
    "Breakage and returns analysis by piece and packing",
    "One-off stock accuracy across every channel",
    "Postage and materials cost monitoring"
  ],
  [
    "Originality and intellectual-property checks",
    "Japanese seasonal calendar awareness",
    "A short exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "A maker throwing a clay vase",
    "title": "Process imagery"
  },
  {
    "img": "/images/etsy-tile-banner.webp",
    "alt": "A craftsperson finishing a handmade bowl",
    "title": "Shop banner craft"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold rings displayed on stands in a jewellery shop",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch chart over a desk",
    "title": "Colour variations"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A tape measure on a white background",
    "title": "Size and scale"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Materials close-up"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace displayed in a lit glass case",
    "title": "Gift presentation"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box",
    "title": "Parcel and unboxing"
  }
];

const creativeLists: string[][] = [
  [
    "Daylight hero image on a calm, consistent background",
    "Hand, worn or in-use shot for true scale",
    "Material and stitch or glaze close-ups",
    "Process photo proving the maker made it"
  ],
  [
    "Colour-accurate images for every variation",
    "Gift wrap and message-card visuals",
    "Seasonal styling without hiding the piece",
    "Short clips of movement, texture or making"
  ]
];

const journeyLabels = [
  "Occasion search",
  "Maker discovery",
  "Lead-time check",
  "Follow & return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price that includes bench time, not just materials",
      "Repeatable core beside one-off heroes",
      "Gift price bands shoppers recognise"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "First image clear at thumbnail size",
      "Scale, material and variation shown honestly",
      "Lead time visible before the cart"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Maker story, reviews and prompt Japanese replies",
      "Packing and breakage approach explained",
      "Custom limits stated kindly and clearly"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers told about restocks and seasons",
      "Collections that invite a second piece",
      "Care and repair that keep the relationship"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Make",
  "Photograph",
  "List early",
  "Gift peak",
  "Restock"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Japanese Gift Calendar",
    "items": [
      "New Year, Mother's Day, summer, Halloween and Christmas planned ahead",
      "Making capacity booked before listings promise it",
      "Delivery cut-offs worked backwards from the occasion"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Gift sets and wrap before blanket discounts",
      "Coupons where eligible, with margin modelled",
      "Postage thresholds checked by parcel size"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Feature Traffic",
    "items": [
      "Imagery and titles ready for seasonal features",
      "Follower updates timed to restocks",
      "New collections launched into existing demand"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after commission, materials and postage",
      "Which pieces exhausted capacity for too little",
      "Learnings fed into next season's making plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, originality, listings, Japanese copy, photography, pricing, capacity and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese keyword and maker research, plus a margin model with commission, materials, bench time and postage."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month making and listing plan around Japanese gift seasons, sized to real capacity."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix shop story, listings, images and lead times before chasing features."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal collections, follower updates and campaigns timed to gift deadlines."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Messages, deadlines and reviews weekly, then scaling only where capacity and quality allow."
  }
];

const fitRows = [
  {
    "goal": "Open a shop properly",
    "fit": "Eligibility check, Japanese shop setup and a focused first collection."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Titles, tags, scale imagery, lead times and gift clarity."
  },
  {
    "goal": "Be found in Japanese search",
    "fit": "Material and occasion keywords plus complete attributes."
  },
  {
    "goal": "Sell beyond sale events",
    "fit": "Core repeatable pieces, followers and seasonal rhythm."
  },
  {
    "goal": "Win gift seasons",
    "fit": "Making capacity, photography and cut-offs planned backwards."
  },
  {
    "goal": "Protect reviews",
    "fit": "Prompt Japanese replies and dispatch promises kept."
  },
  {
    "goal": "Price craft sustainably",
    "fit": "Bench time, commission, packing and postage in every price."
  },
  {
    "goal": "Add Creema or Etsy",
    "fit": "One stock truth, channel-specific copy and no double-sold one-offs."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Maker-First Focus",
    "body": "minne shoppers buy a person as much as a piece; we build the shop around that."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Eligibility",
    "body": "Japanese address, payout and originality rules are checked before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Japanese Copy Discipline",
    "body": "Listings written for domestic search, not translated from English."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Capacity",
    "body": "Lead times and order limits set so success does not break the maker."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gift Calendar Discipline",
    "body": "Seasons planned by making time, not by the date shoppers panic."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Making",
    "body": "Favourites, questions and sell-through decide what to make next."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, materials and postage — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "minne beside Creema, Etsy and your own store, with one-off stock kept honest."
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
    "name": "Studio Ceramics Maker",
    "sub": "minne — ceramics & tableware",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "A handmade pot taking shape on the wheel",
    "gallery": "Ceramics listing rebuild",
    "challenge": "Lovely glazes, no scale shots, lead times buried and breakage priced as an afterthought.",
    "services": "Japanese listings, photography and packing.",
    "strategy": "Hand-and-table scale images, clear made-to-order dates, gift sets and postage modelled by parcel.",
    "result": "Fewer size questions and steadier gift-season orders within capacity.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Fewer",
        "label": "Breakages"
      },
      {
        "value": "Steadier",
        "label": "Gift sales"
      }
    ]
  },
  {
    "name": "Independent Jeweller",
    "sub": "minne — jewellery & accessories",
    "img": "/images/jwl-insight-cro.webp",
    "alt": "A jeweller heating metal with a torch at a cluttered workbench",
    "gallery": "Jewellery collection edit",
    "challenge": "One-offs scattered across channels and Mother's Day pieces listed too late to make.",
    "services": "Collections, stock control and seasonal planning.",
    "strategy": "One stock truth, occasion collections made early, and worn imagery for every core piece.",
    "result": "No double sales and a calmer, earlier gift peak.",
    "metrics": [
      {
        "value": "Zero",
        "label": "Double sales"
      },
      {
        "value": "Earlier",
        "label": "Season launch"
      },
      {
        "value": "More",
        "label": "Followers"
      }
    ]
  },
  {
    "name": "Textile & Paper Shop",
    "sub": "minne — textiles & stationery",
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fans of blue, purple and red fabric swatch cards",
    "gallery": "Textile colour and set creative",
    "challenge": "Colour variations confused buyers and matching items were never sold as sets.",
    "services": "Merchandising, creative and analytics.",
    "strategy": "Colour-accurate swatches, gift sets and follower restock updates.",
    "result": "Larger baskets and fewer colour-related messages.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Fewer",
        "label": "Questions"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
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
    <div className="min-card-head">
      <span className="min-tile min-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="min-list-card">
      <div className="min-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MinneSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero min-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">minne Seller Management</Pill>
              <h1>minne Seller Management for Handmade Makers in Japan</h1>
              <p className="lead">minne is GMO Pepabo's handmade marketplace for Japan: individual makers, original work, Japanese shoppers and a strong gift culture. It is not a place to dump a general catalogue. Originality, natural Japanese, honest lead times and domestic delivery decide whether a shop earns followers, and bench-time pricing decides whether selling there is worth it. We run minne shops around the maker's capacity, not against it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row min-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a minne audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="min-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="min-hero-stats">
                {heroStats.map((s) => (
                  <div className="min-hero-stat" key={s.label}>
                    <span className="min-hero-stat-icon">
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
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>minne seller challenges we solve</h2>
            <p className="lead">minne rewards original work presented by a real person. Most stalled shops have a language, photography, lead-time or pricing problem long before demand is the issue.</p>
          </div>
          <div className="min-prob-grid">
            {problems.map((pr) => (
              <article className="min-prob-card" key={pr.title}>
                <span className="min-tile min-tile-orange min-tile-lg">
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
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our minne services</h2>
            <p className="lead">Eight services covering the whole minne operation. Eligibility, originality and Japanese listings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="min-services-grid">
            {services.map((sv) => (
              <article className="min-service-card" key={sv.num}>
                <p className="min-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="min-closing">Selling handmade elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Prompt Japanese replies and dispatch promises kept are the two things buyers remember.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="min-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to a minne maker shop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work means collections, not SKUs: repeatable core pieces, one-offs and made-to-order work each need different promises.</p>
          </div>
          <div className="min-ops-grid">
            {catalogCards.map((c) => (
              <article className="min-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="min-closing">On the last few handmade shops we reviewed, lead time and true scale were the two facts buyers had to hunt for. Surfacing them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>minne search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes Japanese search, categories, seasonal features and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="min-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>minne features &amp; promotional growth</h2>
            <p className="lead">Promotional levers centre on seasonal features, gift sets and campaigns where eligible. Timing them to making capacity matters more than discount depth.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="min-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">The first image is the shopfront in a grid of handmade work. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="min-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="min-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="min-bullets-card">
            <div className="min-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="min-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section min-page min-navy">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — scale, lead time, gift readiness and trust in the maker.</p>
          </div>
          <div className="min-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="min-journey-item">
                <h4 className="min-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right min-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="min-conv-grid">
            {conversionCards.map((c) => (
              <article className="min-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list min-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="min-closing min-closing-navy">Discounting handmade work to chase volume usually buys exhaustion. Gift sets, followers and a repeatable core are worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, deadlines, breakage and one-off stock accuracy affect trust directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Japanese gift seasons concentrate demand, and handmade capacity cannot be hired overnight. Planning making time backwards from cut-offs decides the year.</p>
          </div>
          <div className="min-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="min-timeline-item">
                <h4 className="min-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right min-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="min-ops-grid">
            {campaignCards.map((c) => (
              <article className="min-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="min-closing">Gift peaks are won in the making schedule, not the week before. Treating Mother's Day as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our minne growth process</h2>
            <p className="lead">Six steps. Eligibility, originality and Japanese listings sit at the front, because nothing else can start until the shop is allowed and understood.</p>
          </div>
          <div className="min-steps-grid">
            {steps.map((st) => (
              <article className="min-step-card" key={st.num}>
                <p className="min-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="min-closing">Promoting a shop with unclear lead times only creates anxious messages faster. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>minne services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most makers need two of these, not eight.</p>
          </div>
          <div className="min-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`min-compare-row${i % 2 === 1 ? " min-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for minne</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="min-why-grid">
            {whyUs.map((w) => (
              <article className="min-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>minne results &amp; case studies</h2>
            <p className="lead">Three representative handmade shops in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="min-case-grid">
            {cases.map((c) => (
              <article className="min-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="min-case-sub">{c.sub}</p>
                <Image className="min-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="min-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="min-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="min-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="min-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="min-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="min-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="min-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row min-case-btns">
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
      <section className="section min-page">
        <div className="container">
          <div className="min-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>minne FAQs</h2>
            <p className="lead">Eight questions that come up in most minne conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section min-page final-cta-blue min-cta">
        <div className="container">
          <h2>Find out what your handmade shop could do on minne</h2>
          <p className="lead">Book a minne audit. We will review eligibility, originality, Japanese listings, photography, pricing, capacity and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row min-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a minne audit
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

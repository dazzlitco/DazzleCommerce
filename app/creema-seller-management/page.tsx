import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Creema Seller Management Agency | Japan Handmade Creator Growth",
  description: "Creema seller management for creators in Japan: Japanese handmade listings, editorial feature readiness, custom orders, domestic shipping, pricing and follower growth.",
  alternates: { canonical: "https://dazzlecommerce.com/creema-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/creema-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Creema Seller Management Agency | Japan Handmade Creator Growth",
    description: "Creema seller management for creators in Japan: Japanese handmade listings, editorial feature readiness, custom orders, domestic shipping, pricing and follower growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creema Seller Management Agency | Japan Handmade Creator Growth",
    description: "Creema seller management for creators in Japan: Japanese handmade listings, editorial feature readiness, custom orders, domestic shipping, pricing and follower growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Creema?",
    "a": "Creators selling their own original handmade work, subject to Creema's current registration, identity, payout and address requirements. A Japanese base, bank account or local arrangements may be needed in practice. We verify eligibility against current terms first and never guarantee acceptance or a feature."
  },
  {
    "q": "How is Creema different from minne?",
    "a": "Both serve Japanese handmade shoppers, but Creema leans harder into creator identity, editorial curation and a designed, collectible feel. The same pieces can work on both; the photography, shop story and collection edit should not simply be copied across."
  },
  {
    "q": "Is Japanese essential?",
    "a": "Yes. Listings, custom-order conversations, reviews and platform communication are Japanese, and nuance matters when a buyer is commissioning something personal. We write and reply in natural Japanese rather than translating English literally."
  },
  {
    "q": "How do Creema fees work?",
    "a": "In general, expect a commission on sales plus materials, packaging, delivery and any optional services under current terms. We do not quote a stale rate here; each collection is modelled on the terms in force and on real making time."
  },
  {
    "q": "Can you get my shop featured?",
    "a": "No one can promise that. Editorial selection sits with Creema. What we can do is make imagery, story, seasonal timing and stock feature-ready, so selection is possible and useful if it comes."
  },
  {
    "q": "Who handles shipping and customs?",
    "a": "The creator ships, normally within Japan, with postage, dispatch and fragile packing stated clearly. Any overseas option should be checked against current terms, customs, prohibited materials and returns before it is switched on."
  },
  {
    "q": "Who owns the Creema shop?",
    "a": "You do. Followers, reviews, works and history belong to the creator's shop. We operate with granted access and document everything."
  },
  {
    "q": "Can Creema run beside minne and Etsy?",
    "a": "Yes, with one stock truth for one-offs and channel-specific edits. See our platforms page for the wider handmade picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-pen-nib",
    "value": "Creator",
    "label": "Original handmade"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Japanese",
    "label": "Domestic audience"
  },
  {
    "icon": "fa-solid fa-newspaper",
    "value": "Editorial",
    "label": "Features matter"
  },
  {
    "icon": "fa-solid fa-heart",
    "value": "Followers",
    "label": "Repeat collectors"
  }
];

const heroChecks = [
  "Honest model first: Creema is a creator marketplace, not general retail — originality, craft quality and a coherent world matter more than catalogue size",
  "Japanese listing copy and photography prepared for editorial features, because a feature-ready shop is discovered differently from a searchable one",
  "Pricing after sales commission, materials, making time and Japan delivery, with custom-order limits set before a feature sends demand"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A catalogue, not a world",
    "body": "Unrelated pieces with no creator identity, so shoppers cannot remember or follow the shop."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Eligibility discovered late",
    "body": "Payout, address or identity gaps found after a collection is photographed."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Feature-unready imagery",
    "body": "Inconsistent backgrounds and crops that editorial pages cannot use."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "English thinking in Japanese",
    "body": "Literal translation missing material, mood and occasion words buyers search."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Custom orders unbounded",
    "body": "Every request accepted until quality, dates and the creator give way."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Making time unpriced",
    "body": "Materials costed, hours ignored, and a bestseller that loses money."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasons missed editorially",
    "body": "Christmas work finished when features were planned weeks earlier."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "One-offs double-sold",
    "body": "Unique work live everywhere with no single stock truth."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Vague variation notes",
    "body": "Handmade differences unexplained, then treated as defects on arrival."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "No scale or worn shot",
    "body": "Sculptural pieces photographed beautifully and sized mysteriously."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Followers never fed",
    "body": "New work appears silently, with no updates or restock rhythm."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sets and series hidden",
    "body": "Collectors never shown the next piece in the series."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Creema Creator Shop Management",
    "body": "Eligibility, shop identity, collection edit and the weekly creator rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Japanese Listing Management",
    "body": "Titles, materials, dimensions, variation notes and lead times in natural Japanese."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Creema SEO & Discovery",
    "body": "Search terms for craft, material, mood and occasion, plus category discipline.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Editorial & Campaign Readiness",
    "body": "Feature-ready imagery and seasonal collections, without promising selection.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Custom Order Operations",
    "body": "Briefs, deposits where terms allow, capacity and delivery dates kept honest."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Creator Photography & Creative",
    "body": "A consistent visual world: product, process, portrait and detail.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Collector Optimization",
    "body": "Series, sets, gift readiness and follower updates that bring buyers back.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Favourites to sales by collection, plus minne, Etsy or own-store routes.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Japanese research by craft, material and occasion",
      "Creator and editorial feature analysis in your field",
      "Category, tag and originality mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that carry piece, material and use clearly",
      "Dimensions, weight, materials and handmade variation",
      "Making and dispatch time before purchase",
      "Care, repair and custom limits answered up front"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections edited as series, not stock dumps",
      "One-off, repeatable and custom work separated",
      "Colour and size variations shown accurately",
      "Archive pieces used to tell the creator story"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Favourites, views and sales by collection",
      "Questions feeding description and photo fixes",
      "Feature readiness reviewed each season",
      "Slow series re-edited rather than endlessly discounted"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop identity, profile and collection maintenance",
    "Seasonal listing and banner refreshes",
    "Price and delivery monitoring among Japanese creators"
  ],
  [
    "Japanese messages and custom briefs handled promptly",
    "Making deadlines and dispatch tracking",
    "Fragile packing and delivery exceptions"
  ],
  [
    "Editorial and campaign preparation",
    "Reporting on followers, conversion and net margin",
    "Weekly priorities sized to studio capacity"
  ]
];

const organicLists: string[][] = [
  [
    "Japanese keywords for material, mood and occasion",
    "Titles readable by shoppers and search alike",
    "Tags and attributes completed fully"
  ],
  [
    "Category browsing matched to collector behaviour",
    "Consistent first images across the shop",
    "Followers and reviews as durable visibility"
  ],
  [
    "Seasonal collections live before features close",
    "Shop updates with process and restocks",
    "Creator tracking without imitating designs"
  ]
];

const paidLists: string[][] = [
  [
    "Campaigns or coupons where eligible, margin-checked",
    "Gift sets and series bundles before discounts",
    "Limited editions with honest quantities"
  ],
  [
    "Feature-ready launches timed to seasons",
    "Follower announcements for restocks",
    "New series introduced to existing collectors"
  ],
  [
    "Offer depth checked against commission and hours",
    "Spend split across Creema, minne and Etsy",
    "Success judged on net margin and capacity"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, messages and response times",
    "Listing compliance and originality status",
    "Custom and dispatch deadline tracking"
  ],
  [
    "Breakage, variation complaints and returns",
    "One-off stock accuracy across channels",
    "Materials and postage cost drift"
  ],
  [
    "Intellectual-property and materials checks",
    "Japanese editorial and gift calendar",
    "Exceptions reported plainly, weekly"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Elegant jewellery pieces presented on a soft background",
    "title": "Editorial jewellery"
  },
  {
    "img": "/images/etsy-tile-banner.webp",
    "alt": "A craftsperson finishing a handmade bowl",
    "title": "Creator at work"
  },
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "A diamond necklace displayed on a mannequin bust",
    "title": "Worn scale shot"
  },
  {
    "img": "/images/fur-insight-conversion.webp",
    "alt": "Folded fabric swatches in bright colours arranged in rows",
    "title": "Textile colourways"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A tape measure on a white background",
    "title": "Dimensions and scale"
  },
  {
    "img": "/images/jwl-insight-seo.webp",
    "alt": "An assortment of jewellery laid out on a table",
    "title": "Collection edit"
  },
  {
    "img": "/images/bty-insight-retention.webp",
    "alt": "A beauty gift box with lipstick, nail polish and sachets",
    "title": "Gift set styling"
  },
  {
    "img": "/images/ret-unbox.webp",
    "alt": "Hands holding a branded delivery box",
    "title": "Parcel presentation"
  }
];

const creativeLists: string[][] = [
  [
    "One consistent background and light across the shop",
    "Detail crops editorial pages can actually use",
    "Scale, worn or in-hand imagery",
    "Process and studio photos with a person in them"
  ],
  [
    "Series photographed together for collectors",
    "Seasonal styling that keeps the piece honest",
    "Gift wrap and card visuals",
    "Short making clips where movement sells craft"
  ]
];

const journeyLabels = [
  "Feature or search",
  "Creator world",
  "Piece & lead time",
  "Follow the series"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A recognisable creator world, not random stock",
      "Hours and skill visible in the price",
      "Series at collector-friendly steps"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Editorial-grade first image",
      "Scale and variation shown honestly",
      "Lead time impossible to miss"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Story, reviews and prompt Japanese replies",
      "Custom boundaries stated warmly",
      "Repair and care explained"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Followers fed with process and restocks",
      "Next piece in the series always visible",
      "Limited editions that reward collectors"
    ]
  }
];

const campaignTimeline = [
  "Edit",
  "Make",
  "Shoot",
  "Feature-ready",
  "Gift peak",
  "Next series"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Editorial Seasons",
    "items": [
      "Collections ready before feature planning, not the occasion",
      "Making capacity reserved for peak pieces",
      "Delivery cut-offs worked backwards"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer Mechanics",
    "items": [
      "Sets, series and limited editions first",
      "Coupons where eligible, margin modelled",
      "No discount that erases making time"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Discovery Traffic",
    "items": [
      "Imagery and story prepared for selection",
      "Follower updates around launches",
      "Restocks announced, not whispered"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Net margin after commission, hours and delivery",
      "Which series earned collectors",
      "Next collection edited from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Eligibility, originality, shop identity, Japanese copy, imagery, pricing and capacity. You keep it either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Japanese search and creator research, plus margin by piece including hours."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A year of collections around editorial seasons and studio capacity."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Edit the shop, reshoot heroes and fix lead times before promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Feature-ready launches, follower rhythm and gift seasons."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Deadlines, reviews and stock weekly; scale series, not chaos."
  }
];

const fitRows = [
  {
    "goal": "Launch as a creator",
    "fit": "Eligibility, identity and a tight first collection."
  },
  {
    "goal": "Look feature-ready",
    "fit": "Consistent imagery, story and seasonal timing."
  },
  {
    "goal": "Be found in Japanese",
    "fit": "Craft, material and occasion search terms."
  },
  {
    "goal": "Sell custom safely",
    "fit": "Briefs, limits, dates and pricing that protect you."
  },
  {
    "goal": "Win gift seasons",
    "fit": "Collections made and shot well ahead."
  },
  {
    "goal": "Build collectors",
    "fit": "Series, followers and restock rhythm."
  },
  {
    "goal": "Price the hours",
    "fit": "Commission, materials, time and delivery in every price."
  },
  {
    "goal": "Add minne or Etsy",
    "fit": "Channel-specific edits, one stock truth."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Creator-World Focus",
    "body": "We edit a shop people can remember, not a pile of listings."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Features",
    "body": "Selection sits with Creema; we prepare you and say so plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Japanese Nuance",
    "body": "Copy and custom conversations handled in natural Japanese."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Capacity Protected",
    "body": "Custom limits and lead times set before demand arrives."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Editorial Calendar",
    "body": "Collections ready when features are planned."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Evidence-Led Editing",
    "body": "Favourites and sales decide the next series."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, hours and delivery."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Creema beside minne and Etsy without double-selling one-offs."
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
    "name": "Metalwork Creator",
    "sub": "Creema — jewellery & objects",
    "img": "/images/jwl-acquisition-2.webp",
    "alt": "A large gemstone ring on a dark cone stand",
    "gallery": "Metalwork editorial reshoot",
    "challenge": "Strong pieces, inconsistent photos and no series logic for collectors.",
    "services": "Shop edit, photography and Japanese copy.",
    "strategy": "One visual world, series collections and feature-ready seasonal heroes.",
    "result": "More favourites converting and collectors returning for series pieces.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "More",
        "label": "Followers"
      },
      {
        "value": "Steadier",
        "label": "Full-price sales"
      }
    ]
  },
  {
    "name": "Ceramic Studio",
    "sub": "Creema — ceramics",
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping clay on a pottery wheel in a maker workshop",
    "gallery": "Ceramic process and scale imagery",
    "challenge": "Custom orders unbounded and Christmas work finished too late for features.",
    "services": "Capacity, collections and campaign planning.",
    "strategy": "Custom slots, early seasonal making and scale imagery on every form.",
    "result": "A calmer peak with dates kept and fewer anxious messages.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Late orders"
      },
      {
        "value": "Earlier",
        "label": "Season ready"
      },
      {
        "value": "Higher",
        "label": "Margin/season"
      }
    ]
  },
  {
    "name": "Textile Artist",
    "sub": "Creema — textiles & accessories",
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fans of blue, purple and red fabric swatch cards",
    "gallery": "Textile colourway system",
    "challenge": "Colourways confused buyers and matching pieces were never shown together.",
    "services": "Merchandising, creative and analytics.",
    "strategy": "Accurate swatches, sets and follower restock updates.",
    "result": "Larger baskets and fewer colour questions.",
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
        "value": "More",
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
    <div className="cre-card-head">
      <span className="cre-tile cre-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cre-list-card">
      <div className="cre-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CreemaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cre-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Creema Seller Management</Pill>
              <h1>Creema Seller Management for Handmade Creators in Japan</h1>
              <p className="lead">Creema is Japan's creator-led handmade marketplace, where shoppers follow makers, browse editorial features and commission personal pieces. A bigger catalogue is rarely the answer; a coherent creator world, natural Japanese, feature-ready photography and bounded custom work are. Eligibility and originality come first, and we never promise a feature Creema has not offered.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cre-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Creema audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cre-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-insight-cro.webp"
                  alt="A jeweller heating metal with a torch at a cluttered workbench"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cre-hero-stats">
                {heroStats.map((s) => (
                  <div className="cre-hero-stat" key={s.label}>
                    <span className="cre-hero-stat-icon">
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
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Creema seller challenges we solve</h2>
            <p className="lead">Creema rewards identity and craft. Most stalled shops look like stock lists, price their hours at zero, or finish seasonal work after features close.</p>
          </div>
          <div className="cre-prob-grid">
            {problems.map((pr) => (
              <article className="cre-prob-card" key={pr.title}>
                <span className="cre-tile cre-tile-orange cre-tile-lg">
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
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Creema services</h2>
            <p className="lead">Eight services for the whole creator operation. Eligibility, shop edit and Japanese listings gate the rest.</p>
          </div>
          <div className="cre-services-grid">
            {services.map((sv) => (
              <article className="cre-service-card" key={sv.num}>
                <p className="cre-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cre-closing">Selling handmade elsewhere too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">Daily operations: custom briefs, making deadlines and Japanese messages handled before they become problems.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cre-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to a Creema creator shop.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Collections are edited as series. One-offs, repeatable work and commissions need different promises and prices.</p>
          </div>
          <div className="cre-ops-grid">
            {catalogCards.map((c) => (
              <article className="cre-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cre-closing">Most creator shops we review need fewer, clearer collections — not more listings. Editing is usually the free win.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Creema search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes search, categories, editorial features and followers. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cre-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Creema editorial &amp; promotional growth</h2>
            <p className="lead">Growth levers are feature readiness, limited editions, sets and campaigns where eligible — not permanent discounting of craft.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cre-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Photography is the gallery wall. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cre-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cre-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cre-bullets-card">
            <div className="cre-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cre-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cre-page cre-navy">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so identity, scale, lead time and trust do the selling upstream.</p>
          </div>
          <div className="cre-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cre-journey-item">
                <h4 className="cre-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cre-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cre-conv-grid">
            {conversionCards.map((c) => (
              <article className="cre-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cre-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cre-closing cre-closing-navy">A feature sends demand to whatever promises the shop made. Lead times and custom limits must be right before it arrives.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">Reviews, deadlines, variation complaints and one-off stock accuracy, monitored weekly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Editorial seasons close before gift seasons do. Making and shooting early decides a large share of the year.</p>
          </div>
          <div className="cre-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cre-timeline-item">
                <h4 className="cre-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cre-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cre-ops-grid">
            {campaignCards.map((c) => (
              <article className="cre-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cre-closing">Editorial peaks are won weeks early. Treating Christmas making as a December job is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Creema growth process</h2>
            <p className="lead">Six steps, with eligibility and shop identity first, because promotion cannot fix an incoherent shop.</p>
          </div>
          <div className="cre-steps-grid">
            {steps.map((st) => (
              <article className="cre-step-card" key={st.num}>
                <p className="cre-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cre-closing">Promoting an incoherent shop harder only shows more people the confusion. The edit comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Creema services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most creators need two of these, not eight.</p>
          </div>
          <div className="cre-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cre-compare-row${i % 2 === 1 ? " cre-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Creema</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cre-why-grid">
            {whyUs.map((w) => (
              <article className="cre-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Creema results &amp; case studies</h2>
            <p className="lead">Three representative creator shops in Japan with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cre-case-grid">
            {cases.map((c) => (
              <article className="cre-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cre-case-sub">{c.sub}</p>
                <Image className="cre-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cre-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cre-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cre-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cre-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cre-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cre-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cre-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cre-case-btns">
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
      <section className="section cre-page">
        <div className="container">
          <div className="cre-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Creema FAQs</h2>
            <p className="lead">Eight questions that come up in most Creema conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cre-page final-cta-blue cre-cta">
        <div className="container">
          <h2>Find out what your creator shop could do on Creema</h2>
          <p className="lead">Book a Creema audit. We will review eligibility, shop identity, Japanese listings, imagery, pricing, custom capacity and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cre-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Creema audit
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

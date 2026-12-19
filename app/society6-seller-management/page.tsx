import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Society6 Seller Management Agency | Artist Shop & Print-on-Demand Growth",
  description: "Society6 seller management for artists and illustrators: shop curation, artwork tagging and discovery, product mockup quality, royalty pricing and seasonal collections.",
  alternates: { canonical: "https://dazzlecommerce.com/society6-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/society6-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Society6 Seller Management Agency | Artist Shop & Print-on-Demand Growth",
    description: "Society6 seller management for artists and illustrators: shop curation, artwork tagging and discovery, product mockup quality, royalty pricing and seasonal collections.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Society6 Seller Management Agency | Artist Shop & Print-on-Demand Growth",
    description: "Society6 seller management for artists and illustrators: shop curation, artwork tagging and discovery, product mockup quality, royalty pricing and seasonal collections.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do Society6 royalties actually work?",
    "a": "Society6 manufactures, ships and handles returns for print-on-demand products, and the artist earns a royalty — generally a percentage of the product price or a set amount depending on product and current terms. That is very different from keeping the retail price, so we model expected royalty per sale by product type before setting prices or planning ad spend. Exact rates change, so we always work from the current published terms."
  },
  {
    "q": "Do I keep the rights to my artwork?",
    "a": "Generally yes — you retain copyright and grant the platform a licence to reproduce the work on products it sells. The precise scope sits in Society6's current artist terms, and we review them with you before uploading a valuable back catalogue, especially if you also license work elsewhere."
  },
  {
    "q": "Can anyone open a Society6 shop?",
    "a": "Artists can generally join and upload, but being listed is not the same as being discovered. Curated features, search ranking and shopper favourites decide visibility, which is why tagging, collections and presentation matter from day one."
  },
  {
    "q": "Why are my designs getting views but no sales?",
    "a": "Usually presentation and fit: artwork cropped or scaled badly on the product, mockups that do not show the piece in a room, or prices that make the royalty look fine but the product uncompetitive. Views prove the subject works; the product page has to close it."
  },
  {
    "q": "Should every design be on every product?",
    "a": "No. A detailed illustration may sing as a framed print and fail on a duvet cover. Selective enablement keeps the shop credible and stops weak placements diluting your best work."
  },
  {
    "q": "Who handles production, shipping and returns?",
    "a": "Society6 does, as the print-on-demand manufacturer and seller of record for those orders. Your job is artwork, presentation and audience — and setting honest expectations about made-to-order timelines."
  },
  {
    "q": "Who owns the shop and artwork library?",
    "a": "You do, always. The shop, designs and royalty history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Society6 alongside Etsy and my own store?",
    "a": "Yes. One artwork library can serve several print-on-demand and retail channels, with pricing and exclusivity planned so channels do not undercut each other. See our Etsy and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-palette",
    "value": "Curated",
    "label": "Artist shop"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "No stock",
    "label": "Print-on-demand"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Higher",
    "label": "Design discovery"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Steadier",
    "label": "Royalty income"
  }
];

const heroChecks = [
  "Honest royalty maths first: earnings are a percentage or set royalty on products Society6 manufactures and ships, so volume and product mix matter more than headline prices",
  "Every design tagged, titled and categorised for how shoppers actually search for art, decor and gifts — not just how the artist describes the piece",
  "Mockups and product enablement checked design by design, so artwork sits correctly on prints, textiles, phone cases and furniture"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-upload",
    "title": "Upload-and-forget shops",
    "body": "Designs published in one bulk session, then left untouched while search behaviour and seasons move on."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tags nobody searches",
    "body": "Artist vocabulary instead of the room, colour, style and occasion terms shoppers type when buying decor."
  },
  {
    "icon": "fa-solid fa-expand",
    "title": "Artwork cropped badly",
    "body": "Designs stretched, clipped or centred wrong on duvets, tapestries and apparel, quietly killing conversion."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Every product enabled",
    "body": "The same design forced onto products it does not suit, diluting the shop and confusing buyers."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Royalty maths ignored",
    "body": "Pricing and product choices made without modelling what the royalty share actually pays per sale."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Weak shop presentation",
    "body": "No banner, no collection structure and no story, beside artists who merchandise like retailers."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasons missed",
    "body": "Autumn, holiday and back-to-school collections uploaded after shoppers have already bought."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Near-duplicate designs",
    "body": "Colour variants listed as separate works with identical tags, competing against each other in search."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No bestseller focus",
    "body": "Sales spread thinly across the catalogue while proven designs get no extra variants or promotion."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Silent shop, no audience",
    "body": "No social or email traffic pointed at the shop, leaving discovery entirely to on-site search."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Rights and licensing gaps",
    "body": "Uncertainty about what rights the platform licence grants and what the artist keeps."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Product fit untested",
    "body": "Never ordering samples or checking print quality, so scaling happens blind."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Society6 Shop Management",
    "body": "Shop setup, collection architecture and the weekly curation rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Tag Management",
    "body": "Titles, tags, categories and descriptions completed for shopper search, design by design."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Society6 SEO & Discovery",
    "body": "Keyword research for rooms, styles, colours and occasions shoppers buy art for.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Off-Site Traffic",
    "body": "Sale-event readiness plus social and email traffic that does not depend on site search.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Collection Planning",
    "body": "Holiday, autumn, spring refresh and dorm-season collections ready before demand peaks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Mockup & Creative Direction",
    "body": "Artwork placement, scale and product enablement checked across every product type.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Collection structure and related-design merchandising that turn one print into a room set.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Royalty Analytics & Expansion",
    "body": "Royalty by design and product type, plus a route into adjacent print-on-demand channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from decor and gift search behaviour",
      "Competitor artist and trending-style analysis in your niche",
      "Room, colour and occasion demand mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with subject, style and room use up front",
      "Tags covering subject, palette, style and occasion",
      "Descriptions that help shoppers picture the piece at home",
      "Collection copy that sells a set, not a single print"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections grouped the way shoppers browse — room, theme, palette",
      "Variants handled so designs do not compete with themselves",
      "Product enablement matched to artwork shape and detail",
      "Seasonal collections separated from evergreen work"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Royalty tracking by design and product type",
      "Underperforming designs re-tagged, re-placed or retired",
      "Bestsellers extended into new products and palettes",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — banner, bio, collections and featured designs",
    "Upload cadence planned around seasons, not inspiration alone",
    "Tag and title maintenance as search trends shift"
  ],
  [
    "Product enablement reviews — right designs on right products",
    "Mockup and placement checks after every bulk upload",
    "Sample ordering and print-quality spot checks"
  ],
  [
    "Sale and promotion calendar maintenance",
    "Royalty reporting by design, product and season",
    "Optimization queue prioritised by royalty impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from shopper search behaviour",
    "Title optimization with subject and style terms up front",
    "Tag completeness across subject, colour and occasion"
  ],
  [
    "Category and collection placement done properly",
    "Mockup quality as a click-through factor in grids",
    "Follower and favourite signals kept healthy"
  ],
  [
    "Price position against comparable artist shops",
    "Seasonal collections refreshed ahead of peak",
    "Competitor tracking across print-on-demand marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event readiness with hero designs merchandised first",
    "Social content built around room sets and gift occasions",
    "Email drops for new collections, timed to seasons"
  ],
  [
    "Campaign timing built around holidays and home-refresh peaks",
    "Creative that shows scale in real rooms, not flat mockups",
    "Launch support separated from evergreen shop activity"
  ],
  [
    "Spend modelled against royalty earned, not basket value",
    "Channel split across Society6 and your own store",
    "Promotion measured on royalty income, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Design and product status — removed, flagged or disabled listings",
    "Royalty statements reconciled against sales",
    "Shop presentation and collection order checks"
  ],
  [
    "Bestseller stock of attention — variants and palettes kept current",
    "Tag performance and search visibility tracking",
    "Price and royalty monitoring across product types"
  ],
  [
    "Licence and rights records maintained per design",
    "Sale-event and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Wall art in room settings"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home decor presentation"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A warm living room interior with cushions and wooden furniture",
    "title": "Textiles & cushions"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "A calm bedroom with layered bedding and soft neutral tones",
    "title": "Bedding & duvet placement"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A furnished lounge with sofa, rug and framed artwork",
    "title": "Furniture & large formats"
  },
  {
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Handmade items styled in a bright lifestyle setting",
    "title": "Lifestyle product shots"
  },
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Close-up detail of a handmade product's texture and finish",
    "title": "Print detail close-ups"
  },
  {
    "img": "/images/aus-ind-fashion.webp",
    "alt": "A clothing rail with colourful garments in a boutique",
    "title": "Apparel & accessories"
  }
];

const creativeLists: string[][] = [
  [
    "Artwork placement checked on every enabled product",
    "Scale-accurate room mockups for wall art",
    "Colour-accurate previews across textiles and prints",
    "Collection banners that sell a cohesive set"
  ],
  [
    "Seasonal campaign creative for sale events",
    "Social-first crops of bestsellers in real settings",
    "Artist story and process content for the shop page",
    "Short clips showing print texture and framing"
  ]
];

const journeyLabels = [
  "Search or browse",
  "Design page",
  "Product & size choice",
  "Repeat collector"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Royalty-aware pricing by product type",
      "Collections built around rooms and occasions",
      "Sale participation planned, not automatic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Mockups that survive grid comparison",
      "Artwork scale and placement shown honestly",
      "Framing and size options explained clearly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Print quality verified with samples",
      "Artist story and consistent style",
      "Realistic expectations on made-to-order delivery"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New collections followers return for",
      "Coordinating designs that complete a room",
      "Seasonal drops that reward repeat buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Create",
  "Tag & place",
  "Collection launch",
  "Sale event",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Art & Decor Calendar",
    "items": [
      "Holiday, autumn, spring and dorm peaks planned ahead",
      "Collections built around seasonal palettes and subjects",
      "Upload deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale participation modelled on royalty impact",
      "Hero designs merchandised ahead of events",
      "Price monitoring across print-on-demand rivals"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Social and email traffic scaled for event windows",
      "Mockup and title refresh ahead of peak",
      "New collection support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Royalty income after discounts, by collection",
      "Repeat-buyer quality from seasonal shoppers",
      "Learnings fed into the next collection plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Shop structure, tagging, mockup placement, product enablement, pricing and royalty history. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Shopper keyword research, competitor artist analysis, plus a royalty model by product type."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month collection plan around the decor and gifting calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix tags, placement and collections before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and off-site traffic timed to seasonal peaks, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Royalties and discovery monitored weekly, then scaling — more collections, or adjacent print-on-demand channels."
  }
];

const fitRows = [
  {
    "goal": "Launch an artist shop properly",
    "fit": "Shop setup — collections, banner, tagging standards and first seasonal drop."
  },
  {
    "goal": "Fix designs that get no views",
    "fit": "Tag and title rebuild plus category and collection placement."
  },
  {
    "goal": "Improve discovery",
    "fit": "Society6 SEO plus mockup quality and collection structure."
  },
  {
    "goal": "Increase royalty per sale",
    "fit": "Product-mix and pricing review modelled on actual royalty share."
  },
  {
    "goal": "Win holiday gifting",
    "fit": "Seasonal collections, sale readiness and off-site traffic planned ahead."
  },
  {
    "goal": "Build a repeat audience",
    "fit": "Follower, email and social rhythm around new collections."
  },
  {
    "goal": "Clean up a bloated catalogue",
    "fit": "Curation — retire, re-tag or re-place underperforming designs."
  },
  {
    "goal": "Expand beyond Society6",
    "fit": "Multi-channel print-on-demand strategy on one artwork library."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-palette",
    "title": "Artist-Shop Focus",
    "body": "Society6 shoppers buy rooms, moods and gifts, and we merchandise designs the way they browse."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Royalties",
    "body": "Earnings are a royalty share on products Society6 makes and ships; we model that before promising anything."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tagging Discipline",
    "body": "Search metadata treated as revenue work, not admin."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Mockup Quality Control",
    "body": "Placement and scale checked design by design, product by product."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Calendar Discipline",
    "body": "Holiday and home-refresh collections ready well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Royalty by design and product type drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Royalty income, not retail sales value — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Society6 alongside Etsy and your own store, with one artwork library kept in harmony."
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
    "name": "Marlowe Botanical Prints",
    "sub": "Society6 — wall art & textiles",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Marlowe room-set collections",
    "challenge": "Beautiful botanical work buried under artist-vocabulary tags, with designs enabled on products they did not suit.",
    "services": "Tagging rebuild, product enablement and collections.",
    "strategy": "Re-tag by room, palette and occasion, curate collections as room sets, and disable poor-fit products.",
    "result": "Discovery and royalty per design up, with fewer, stronger listings carrying the shop.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Design views"
      },
      {
        "value": "Higher",
        "label": "Royalty/design"
      },
      {
        "value": "Fewer",
        "label": "Dead listings"
      }
    ]
  },
  {
    "name": "Studio Northlight",
    "sub": "Society6 — abstract home decor",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "A bright studio workspace with design materials and a laptop",
    "gallery": "Northlight seasonal palette drops",
    "challenge": "Sales only during platform sales, and seasonal collections uploaded after the buying window.",
    "services": "Seasonal planning, pricing and off-site traffic.",
    "strategy": "Collection calendar set a quarter ahead, royalty-modelled pricing, and social drops timed to sale events.",
    "result": "Steadier full-price royalties and seasonal collections selling through earlier.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Royalty income"
      },
      {
        "value": "Earlier",
        "label": "Season sell-through"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Fern & Field Illustration",
    "sub": "Society6 — apparel & accessories",
    "img": "/images/cs-lumen-hero.webp",
    "alt": "A designer reviewing printed materials at a studio desk",
    "gallery": "Fern & Field apparel placement review",
    "challenge": "Strong illustrations cropped badly on apparel and phone cases, with near-duplicate variants competing in search.",
    "services": "Mockup correction, variant structure and discovery.",
    "strategy": "Re-place artwork per product, consolidate variants, and rebuild titles around gift occasions.",
    "result": "Conversion up on apparel lines and a cleaner catalogue that is easier to browse.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Cleaner",
        "label": "Catalogue"
      },
      {
        "value": "Higher",
        "label": "Gift-season sales"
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
    <div className="sc6-card-head">
      <span className="sc6-tile sc6-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="sc6-list-card">
      <div className="sc6-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function Society6SellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sc6-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-palette">Society6 Seller Management</Pill>
              <h1>Society6 Seller Management for Artists &amp; Illustrators</h1>
              <p className="lead">Society6 turns artwork into wall art, home decor, apparel and accessories without the artist holding stock — print-on-demand production, fulfilment and returns sit with Society6, and the artist earns a royalty on each sale. That model removes inventory risk, but it also means your earnings are a royalty share, not the retail price, and discovery depends on how well each design is tagged, presented and merchandised across dozens of product types. We manage Society6 shops like curated collections, not upload dumps.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sc6-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Society6 audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sc6-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="A maker arranging handmade goods and craft materials on a work table"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sc6-hero-stats">
                {heroStats.map((s) => (
                  <div className="sc6-hero-stat" key={s.label}>
                    <span className="sc6-hero-stat-icon">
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
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Society6 seller challenges we solve</h2>
            <p className="lead">Most Society6 shops do not fail on talent. They stall because hundreds of designs were uploaded once, tagged thinly, enabled on every product regardless of fit, and never curated into collections a shopper can browse.</p>
          </div>
          <div className="sc6-prob-grid">
            {problems.map((pr) => (
              <article className="sc6-prob-card" key={pr.title}>
                <span className="sc6-tile sc6-tile-orange sc6-tile-lg">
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
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Society6 services</h2>
            <p className="lead">Eight services covering the whole artist-shop operation. On Society6, discoverability and product presentation decide royalty volume, so that is where the work starts.</p>
          </div>
          <div className="sc6-services-grid">
            {services.map((sv) => (
              <article className="sc6-service-card" key={sv.num}>
                <p className="sc6-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="sc6-closing">Selling art elsewhere too? See <Link href="/etsy-shop-management/">Etsy</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Consistent uploading, tagging discipline and collection upkeep are what separate earning shops from dormant ones.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="sc6-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Society6.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on Society6 is design-by-design: one artwork becomes dozens of products, and each placement, tag set and price point is a separate chance to be found or skipped.</p>
          </div>
          <div className="sc6-ops-grid">
            {catalogCards.map((c) => (
              <article className="sc6-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sc6-closing">On the last few shops we took on, most designs had fewer than half the tags shoppers actually search by. Completing them is usually free discovery.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Society6 search &amp; organic visibility</h2>
            <p className="lead">Society6 discovery mixes site search, category browsing, curated features and off-site sharing. Tags alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="sc6-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Society6 advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Society6 centre on platform sale events and traffic you bring yourself — social, email and content. Because earnings are a royalty share, paid spend has to be modelled against royalty per sale, not retail price.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="sc6-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront for art. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="sc6-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="sc6-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="sc6-bullets-card">
            <div className="sc6-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="sc6-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section sc6-page sc6-navy">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, production or shipping, so optimization means everything upstream — and on Society6, mockup realism, collection structure and price-to-royalty balance do much of the selling.</p>
          </div>
          <div className="sc6-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sc6-journey-item">
                <h4 className="sc6-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sc6-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sc6-conv-grid">
            {conversionCards.map((c) => (
              <article className="sc6-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sc6-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sc6-closing sc6-closing-navy">A shop with 400 uncurated designs usually earns less than one with 80 well-tagged, well-placed ones. Curation is a revenue decision, not housekeeping.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Design status, royalty accuracy and shop presentation affect earnings directly, even though production and shipping sit with Society6.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Society6 calendar concentrates around holiday gifting, autumn home refresh, spring redecorating and back-to-school dorm season. Collections ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="sc6-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="sc6-timeline-item">
                <h4 className="sc6-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right sc6-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sc6-ops-grid">
            {campaignCards.map((c) => (
              <article className="sc6-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sc6-closing">Seasonal art is won on upload timing. A holiday collection published in December has already missed the shoppers who planned in October.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Society6 growth process</h2>
            <p className="lead">Six steps. Tagging, placement and collection structure sit at the front, because nothing else can start until designs are findable and presentable.</p>
          </div>
          <div className="sc6-steps-grid">
            {steps.map((st) => (
              <article className="sc6-step-card" key={st.num}>
                <p className="sc6-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="sc6-closing">Promoting an untagged catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Society6 services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="sc6-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`sc6-compare-row${i % 2 === 1 ? " sc6-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Society6</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="sc6-why-grid">
            {whyUs.map((w) => (
              <article className="sc6-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Society6 results &amp; case studies</h2>
            <p className="lead">Three artist shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="sc6-case-grid">
            {cases.map((c) => (
              <article className="sc6-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="sc6-case-sub">{c.sub}</p>
                <Image className="sc6-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="sc6-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="sc6-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sc6-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sc6-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sc6-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sc6-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sc6-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sc6-case-btns">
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
      <section className="section sc6-page">
        <div className="container">
          <div className="sc6-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Society6 FAQs</h2>
            <p className="lead">Eight questions that come up in most Society6 conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section sc6-page final-cta-blue sc6-cta">
        <div className="container">
          <h2>Find out what your artwork could earn on Society6</h2>
          <p className="lead">Book a Society6 audit. We will review shop structure, tagging, mockup placement, product enablement, pricing and royalty history, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row sc6-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Society6 audit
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

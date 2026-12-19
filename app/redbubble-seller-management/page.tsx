import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Redbubble Seller Management Agency | Print-on-Demand Growth",
  description: "Redbubble seller management for artists and designers: print-on-demand design catalogue, tags and titles, royalty margin settings, product fit and seasonal demand.",
  alternates: { canonical: "https://dazzlecommerce.com/redbubble-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/redbubble-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Redbubble Seller Management Agency | Print-on-Demand Growth",
    description: "Redbubble seller management for artists and designers: print-on-demand design catalogue, tags and titles, royalty margin settings, product fit and seasonal demand.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Redbubble Seller Management Agency | Print-on-Demand Growth",
    description: "Redbubble seller management for artists and designers: print-on-demand design catalogue, tags and titles, royalty margin settings, product fit and seasonal demand.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Who can sell on Redbubble?",
    "a": "Artists and designers who own or license their artwork. You upload designs, choose products and set margins; Redbubble handles production, shipping and customer service. Intellectual-property rules are enforced, and infringing designs are removed."
  },
  {
    "q": "How do Redbubble fees and royalties work?",
    "a": "There is no listing fee in the usual model: Redbubble sets a base price per product covering production and its margin, and you add your artist margin on top, earning that royalty per sale. Account tiers and fees can affect earnings, so we model net royalty per product before scaling."
  },
  {
    "q": "What sells best on Redbubble?",
    "a": "Giftable, searchable artwork: stickers, apparel, prints, phone cases and homeware tied to occasions, hobbies, humour and fandom-adjacent original art. Seasonal and evergreen niches both work when titles match search."
  },
  {
    "q": "Why are our designs visible but not selling?",
    "a": "Usually fit and findability: artwork not adapted to the product, titles and tags missing buyer language, or margins priced above comparable designs. Redbubble shoppers compare thumbnails quickly."
  },
  {
    "q": "Who handles printing, shipping and returns?",
    "a": "Redbubble and its print partners do. That removes inventory risk but also control, so design files must be print-ready and expectations set honestly in titles and descriptions."
  },
  {
    "q": "What about copyright and trademarks?",
    "a": "Only upload work you own or are licensed to use. Fan art, logos and trademarked phrases risk removal and account action. We audit catalogues for IP risk before scaling uploads."
  },
  {
    "q": "Who owns the Redbubble shop and designs?",
    "a": "You do. Your artwork and shop sit with you; Redbubble licenses designs to fulfil orders. We operate with the access you grant, and files stay documented with you."
  },
  {
    "q": "Can you run Redbubble alongside Etsy and our own store?",
    "a": "Yes. One design library can serve print-on-demand and your own store, with pricing kept coherent across channels. See our Etsy and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Print",
    "label": "On demand, no stock"
  },
  {
    "icon": "fa-solid fa-percent",
    "value": "Royalty",
    "label": "Margin you set"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Global",
    "label": "Gift demand"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Trusted",
    "label": "Platform fulfilment"
  }
];

const heroChecks = [
  "Honest model first: Redbubble is print-on-demand royalties, not retail margin — we model earnings per product before scaling uploads",
  "Designs adapted per product, because artwork that sings on a poster can fail on a shirt or sticker",
  "Titles and tags written for how shoppers search gifts, fandoms and occasions, within intellectual-property rules"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-image",
    "title": "Artwork not product-fit",
    "body": "Poster compositions cropped badly on shirts, stickers and cases."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Titles buyers cannot search",
    "body": "Artist language instead of gift, hobby and occasion terms shoppers type."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tags left half-empty",
    "body": "Discovery slots unused while rival designs fill every field."
  },
  {
    "icon": "fa-solid fa-percent",
    "title": "Margins set by guesswork",
    "body": "Royalties too thin to matter, or prices above every comparable design."
  },
  {
    "icon": "fa-solid fa-palette",
    "title": "Colour and file errors",
    "body": "Low-resolution uploads and muddy colour printing below expectation."
  },
  {
    "icon": "fa-solid fa-shirt",
    "title": "Every product enabled blindly",
    "body": "Designs on products they were never composed for, diluting the shop."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "IP risk in the catalogue",
    "body": "Trademarked phrases and fan art inviting removals and account action."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Seasonal moments missed",
    "body": "Gift seasons arriving with no occasion designs ready."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Near-duplicate uploads",
    "body": "Variations cannibalising each other instead of covering new searches."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No design-level view",
    "body": "Winners never extended, losers never retired or reworked."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Shop presentation neglected",
    "body": "No collections or artist story for repeat buyers to follow."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Collections unmerchandised",
    "body": "Related designs never grouped for gift buyers browsing a theme."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Redbubble Account Management",
    "body": "Shop setup, product strategy and the weekly design rhythm.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Design & Catalog Management",
    "body": "Artwork adapted, titled and tagged product by product."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Redbubble SEO & Discovery",
    "body": "Keyword research for how shoppers search gifts, hobbies and occasions.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Margin Strategy",
    "body": "Sale participation and margin settings modelled against royalty earnings.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Gift Peak Management",
    "body": "Holidays, occasions and fandom moments planned with designs ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Artwork & Creative",
    "body": "Print-ready files, colour checks and thumbnail-first composition.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Product fit, price clarity and collections that complete gift baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Royalties by design and product, plus routes across print channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from gift and occasion search behaviour",
      "Competing design and price analysis per niche",
      "IP and trademark risk mapping before upload"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with subject, style and occasion clear",
      "Tags covering synonyms, audiences and gift recipients",
      "Descriptions setting print and product expectations",
      "Copy written for shoppers comparing thumbnails"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Designs grouped into themed collections",
      "Products enabled only where artwork fits",
      "File standards for resolution and colour",
      "Core versus seasonal design architecture"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Royalty tracking by design, product and price band",
      "Winner extension into new products and variations",
      "Loser retirement and rework cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — shop profile, collections and product settings",
    "Design uploads, tagging and seasonal refreshes included",
    "Margin and competing-design monitoring across print marketplaces"
  ],
  [
    "Customer expectation management within platform policies",
    "Operational monitoring — removals, account standing and sales",
    "Quality issue tracking by product and design"
  ],
  [
    "Sale participation and promotion maintenance",
    "Performance reporting on royalties, conversion and net earnings",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from gift and occasion search behaviour",
    "Title optimization with subject and recipient up front",
    "Tag completeness, which feeds discovery"
  ],
  [
    "Collection structure and product placement done properly",
    "Thumbnail clarity as a click-through factor in grids",
    "Sales history as a standing visibility input"
  ],
  [
    "Price position against comparable designs",
    "Seasonal designs refreshed ahead of gift peaks",
    "Competitor tracking across print-on-demand marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by royalty margin and design age",
    "External traffic to proven designs, tested by niche",
    "Collection pricing that builds multi-item gift baskets"
  ],
  [
    "Campaign timing built around holidays and occasions",
    "Thumbnail-first creative for every push",
    "New-design support separated from evergreen winners"
  ],
  [
    "Discount participation modelled against royalty impact",
    "Channel-level budget split across print channels",
    "Promotion measured against net royalties, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Account standing, removals and IP monitoring",
    "Listing status — flagged or removed designs",
    "Sales and royalty tracking by product"
  ],
  [
    "Quality and returns signals by design",
    "Catalogue and sell-through monitoring by niche",
    "Pricing monitoring against comparable designs"
  ],
  [
    "File quality and colour maintenance",
    "Gift-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "A folded teal sweatshirt, cap, sunglasses and shoes on a coral background",
    "title": "Apparel design fit"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "A black t-shirt, shoes, sunglasses and wallet on a dark surface",
    "title": "Product range planning"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses and shoe arranged flat",
    "title": "Lifestyle product sets"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch book over a work desk",
    "title": "Colour & variant checks"
  },
  {
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "A hand holding a stylus over an open illustrated book beside a drawing tablet",
    "title": "Artwork creation"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothes stacked inside an open cardboard box",
    "title": "Platform fulfilment"
  },
  {
    "img": "/images/usa-ind-fashion.webp",
    "alt": "A clothing rail of colourful garments in a boutique",
    "title": "Apparel merchandising"
  },
  {
    "img": "/images/ecommerce-creative-content-aurelia-studio.webp",
    "alt": "A woman in striped trousers against a teal wall",
    "title": "Editorial styling"
  }
];

const creativeLists: string[][] = [
  [
    "Thumbnail-first composition for grid comparison",
    "Transparent and product-specific artwork versions",
    "Print-ready resolution and colour checks",
    "Text legibility tested at sticker size"
  ],
  [
    "Consistent style across collections",
    "Seasonal campaign and gift-guide creative",
    "Shop presentation maintained as an artist brand",
    "Short process clips for featured designs"
  ]
];

const journeyLabels = [
  "Gift search",
  "Design page",
  "Product choice",
  "Repeat buyer"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Margin against comparable designs and products",
      "Niche and occasion stated in every title",
      "Seasonal designs beside evergreen winners"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Artwork adapted to each product shape",
      "Colour and scale clarity in thumbnails",
      "Product expectations set honestly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Original artwork, IP-clean catalogue",
      "Platform fulfilment explained before purchase",
      "Quality signals monitored by product"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New-design drops followers return for",
      "Collections gift buyers browse by theme",
      "Style consistency that earns repeat orders"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Design & IP audit",
  "Catalogue ready",
  "Season launch",
  "Gift peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gift Calendar",
    "items": [
      "Holidays, occasions and seasonal moments planned ahead",
      "Designs built around gift demand",
      "Upload capacity planned against peak windows"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Margin settings with modelled royalty impact",
      "Sale participation by design, not blanket cuts",
      "Price monitoring across print channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for gift windows",
      "Thumbnail and title refresh ahead of peak",
      "New-design support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Net royalties after fees and discounts",
      "Sell-through quality from seasonal buyers",
      "Learnings fed into the next design plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Design catalogue, titles, tags, margins, product fit and IP risk. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Gift keyword research, competing-design analysis, plus a royalty model per product."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around gift seasons, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix artwork fit, titles and tags before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal designs and external traffic timed to gift demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Royalties, removals and winners monitored weekly, then scaling — more niches, or adjacent print channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a design shop",
    "fit": "Shop readiness — artwork files, product choices and margin settings."
  },
  {
    "goal": "Fix designs that do not sell",
    "fit": "Catalogue management — product fit, titles, tags and thumbnails."
  },
  {
    "goal": "Improve discovery",
    "fit": "Redbubble SEO plus collections and tag completeness."
  },
  {
    "goal": "Increase royalty earnings",
    "fit": "Margin strategy plus winner extension, in that order."
  },
  {
    "goal": "Win gift season",
    "fit": "Designs, titles and collections ready before holiday peaks."
  },
  {
    "goal": "Protect the account",
    "fit": "IP audit, file quality and removal monitoring."
  },
  {
    "goal": "Clear dead designs",
    "fit": "Retirement, rework and variation cadence for stale uploads."
  },
  {
    "goal": "Expand across print channels",
    "fit": "Multi-channel strategy across Redbubble, Etsy and your store on one design library."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "Print-on-Demand Focus",
    "body": "Shoppers compare thumbnails, product fit and price, and we build listings that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Royalties",
    "body": "Earnings are your margin over base price, not retail profit; we model it before you scale."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Tagging Discipline",
    "body": "Titles and tags treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "IP risk, removals and quality monitored weekly, because account health gates earnings."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Gift Calendar Discipline",
    "body": "Holiday seasons planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Royalties by design and product drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net royalties after fees and discounts — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Redbubble alongside Etsy and your store, with one design library kept in harmony."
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
    "name": "Fern & Fable Studio",
    "sub": "Redbubble — nature illustration",
    "img": "/images/etsy-tile-lifestyle.webp",
    "alt": "Hands shaping a small clay cup on a pottery wheel",
    "gallery": "Fern collection rebuild",
    "challenge": "Beautiful artwork, invisible listings: artist-language titles and no product adaptation.",
    "services": "Catalogue, tagging and product fit.",
    "strategy": "Re-title for gift search, adapt artwork per product, group into themed collections.",
    "result": "Conversion and royalties up on core designs.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Higher",
        "label": "Royalties"
      },
      {
        "value": "Steadier",
        "label": "Evergreen sales"
      }
    ]
  },
  {
    "name": "Pixel Pantry",
    "sub": "Redbubble — humour & food designs",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women shopping together on a phone at a cafe table",
    "gallery": "Pantry gift-season plan",
    "challenge": "Gift peaks missed because occasion designs were uploaded too late.",
    "services": "Seasonal planning, margins and analytics.",
    "strategy": "Occasion calendar, early uploads and margin testing by product.",
    "result": "Peak royalties improved on the same catalogue size.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak royalties"
      },
      {
        "value": "Lower",
        "label": "Dead designs"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Northline Prints",
    "sub": "Redbubble — travel & poster art",
    "img": "/images/ecommerce-creative-content-hero.webp",
    "alt": "A silhouetted crew member adjusting studio lighting equipment",
    "gallery": "Northline margin reset",
    "challenge": "Margins set by guesswork, winners never extended to new products.",
    "services": "Margin strategy, winner extension and IP audit.",
    "strategy": "Royalty modelling per product, winner variations, catalogue cleaned of IP risk.",
    "result": "Net earnings per design improved.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Earnings/design"
      },
      {
        "value": "Fewer",
        "label": "Removals"
      },
      {
        "value": "Steadier",
        "label": "Monthly royalties"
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
    <div className="rdb-card-head">
      <span className="rdb-tile rdb-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="rdb-list-card">
      <div className="rdb-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function RedbubbleSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero rdb-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shirt">Redbubble Seller Management</Pill>
              <h1>Redbubble Seller Management for Artists &amp; Designers</h1>
              <p className="lead">Redbubble turns artwork into products without inventory: you upload designs, set your royalty margin, and Redbubble prints, ships and handles returns across apparel, stickers, prints and homeware. The trade-off is control — base prices, print quality and fulfilment sit with the platform, and your earnings are the margin you set on top. We run design catalogues for that reality: searchable titles, product-fit artwork and margins set with evidence.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row rdb-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Redbubble audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="rdb-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/ecommerce-creative-content-marketplace-listing-images.webp" alt="A woman drawing on a tablet at a desk lined with bookshelves" width={1920} height={1280} priority />
              </div>
              <div className="rdb-hero-stats">
                {heroStats.map((s) => (
                  <div className="rdb-hero-stat" key={s.label}>
                    <span className="rdb-hero-stat-icon">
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
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Redbubble seller challenges we solve</h2>
            <p className="lead">Redbubble rewards searchable, product-fit artwork. Most stalled shops have a title, tagging or margin problem long before demand is the issue.</p>
          </div>
          <div className="rdb-prob-grid">
            {problems.map((pr) => (
              <article className="rdb-prob-card" key={pr.title}>
                <span className="rdb-tile rdb-tile-orange rdb-tile-lg">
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
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Redbubble services</h2>
            <p className="lead">Eight services covering the whole design-shop operation. On Redbubble, discoverability, product fit and royalty maths gate everything else, so that is where the work starts.</p>
          </div>
          <div className="rdb-services-grid">
            {services.map((sv) => (
              <article className="rdb-service-card" key={sv.num}>
                <p className="rdb-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="rdb-closing">Selling designs elsewhere too? See <Link href="/etsy-shop-management/">Etsy</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Upload quality and account standing are the two things that most often hold a designer back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="rdb-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Redbubble.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because thumbnail comparison and tag search both judge the design before the buyer does.</p>
          </div>
          <div className="rdb-ops-grid">
            {catalogCards.map((c) => (
              <article className="rdb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rdb-closing">On the last few shops we took on, most designs had half-empty tags. Filling them is usually free discovery.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Redbubble search &amp; organic visibility</h2>
            <p className="lead">Redbubble discovery mixes gift search, category browsing, collections and seasonal demand. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="rdb-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Redbubble advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Redbubble centre on sale participation, margin settings and external traffic to proven designs. Timing them to gift seasons matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="rdb-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Artwork is the product in thumbnail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="rdb-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="rdb-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="rdb-bullets-card">
            <div className="rdb-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="rdb-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section rdb-page rdb-navy">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout or fulfilment, so optimization means everything upstream — and on Redbubble, product fit, titles and margins do much of the selling.</p>
          </div>
          <div className="rdb-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="rdb-journey-item">
                <h4 className="rdb-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rdb-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rdb-conv-grid">
            {conversionCards.map((c) => (
              <article className="rdb-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list rdb-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="rdb-closing rdb-closing-navy">A designer who enables every product blindly trains shoppers to skip the shop. Curated product fit is worth more than catalogue size.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Account standing, removals and quality signals affect earnings directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The gift calendar concentrates around holidays, occasions and seasonal moments. Planning designs around them decides a large share of the year.</p>
          </div>
          <div className="rdb-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="rdb-timeline-item">
                <h4 className="rdb-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right rdb-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="rdb-ops-grid">
            {campaignCards.map((c) => (
              <article className="rdb-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="rdb-closing">Peak moments are won on design and tagging preparation, not last-minute margin cuts. Treating gift season as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Redbubble growth process</h2>
            <p className="lead">Six steps. Design fit and discoverability sit at the front, because nothing else can start until artwork is findable and printable.</p>
          </div>
          <div className="rdb-steps-grid">
            {steps.map((st) => (
              <article className="rdb-step-card" key={st.num}>
                <p className="rdb-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="rdb-closing">Promoting unsearchable designs harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Redbubble services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="rdb-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`rdb-compare-row${i % 2 === 1 ? " rdb-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Redbubble</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="rdb-why-grid">
            {whyUs.map((w) => (
              <article className="rdb-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Redbubble results &amp; case studies</h2>
            <p className="lead">Three design shops with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="rdb-case-grid">
            {cases.map((c) => (
              <article className="rdb-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="rdb-case-sub">{c.sub}</p>
                <Image className="rdb-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="rdb-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="rdb-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="rdb-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="rdb-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="rdb-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="rdb-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="rdb-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row rdb-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section rdb-page">
        <div className="container">
          <div className="rdb-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Redbubble FAQs</h2>
            <p className="lead">Eight questions that come up in most Redbubble conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section rdb-page final-cta-blue rdb-cta">
        <div className="container">
          <h2>Find out what your designs could earn on Redbubble</h2>
          <p className="lead">Book a Redbubble audit. We will review design fit, titles, tags, margins, product choices and IP risk, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row rdb-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Redbubble audit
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

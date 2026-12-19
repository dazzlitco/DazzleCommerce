import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "TeePublic Seller Management | Print-on-Demand Designs",
  description: "TeePublic seller management for print-on-demand designs: IP and licensing risk, fan art boundaries, search and tags, thin per-sale earnings and seasonal design calendars. No guaranteed sales.",
  alternates: { canonical: "https://dazzlecommerce.com/teepublic-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/teepublic-seller-management/",
    siteName: "Dazzle Commerce",
    title: "TeePublic Seller Management | Print-on-Demand Designs",
    description: "TeePublic seller management for print-on-demand designs: IP and licensing risk, fan art boundaries, search and tags, thin per-sale earnings and seasonal design calendars. No guaranteed sales.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TeePublic Seller Management | Print-on-Demand Designs",
    description: "TeePublic seller management for print-on-demand designs: IP and licensing risk, fan art boundaries, search and tags, thin per-sale earnings and seasonal design calendars. No guaranteed sales.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How much do TeePublic artists earn per sale?",
    "a": "Thin per-sale earnings under current terms, varying with product and whether the sale came at full price or in a site-wide promotion. Anyone quoting one fixed figure for every sale is simplifying. The model works on catalogue depth, niches and discovery, not on one design."
  },
  {
    "q": "Is fan art allowed?",
    "a": "Carefully, and often not in the way sellers hope. TeePublic runs licensed partnerships for some properties under specific rules, while unlicensed trademarks, characters, logos and likenesses remain infringement risk. We check what a licence actually covers before a design is drawn, not after a takedown."
  },
  {
    "q": "What decides whether designs get found?",
    "a": "Search relevance, tags, design quality, sales history and how well a design matches what gift buyers type. An enormous catalogue means vague titles and generic art simply never surface."
  },
  {
    "q": "Do site-wide sales help or hurt?",
    "a": "Both. Promotions drive volume across the platform while reducing what each sale earns under current terms. We model earnings across full-price and promotional sales together, because that blended number is the real one."
  },
  {
    "q": "Who prints, ships and handles returns?",
    "a": "TeePublic and its production partners, per current terms. You carry no stock and no parcels, and equally you control neither print quality nor delivery timing — samples and honest customer expectations matter."
  },
  {
    "q": "What designs tend to sell?",
    "a": "Specific interests with gift buyers attached: hobbies, pets, professions, retro aesthetics, science, books and in-jokes a community recognises instantly. Art that needs explaining in the title rarely survives a thumbnail."
  },
  {
    "q": "Can someone copy my design?",
    "a": "They can try, and popular niches attract clones. Keeping source files, dates and records makes infringement reports far easier, and we watch winners rather than discovering theft by accident."
  },
  {
    "q": "Is this passive income?",
    "a": "No. It is a low-inventory catalogue business that rewards steady, rights-safe design output and seasonal timing. Earnings can continue between uploads, but catalogues left alone decay against fresher competition."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-layer-group",
    "value": "Design-led",
    "label": "Artwork is the product"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Licensing",
    "label": "Rules per property"
  },
  {
    "icon": "fa-solid fa-boxes-stacked",
    "value": "Search",
    "label": "Tags decide discovery"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Thin earnings",
    "label": "Depth over one hit"
  }
];

const heroChecks = [
  "Intellectual property and licensing checked before drawing: fan art only where a current licence genuinely covers it, never on assumption",
  "Search and tags built around gift buyers and specific interests, because vague designs never surface in a catalogue this size",
  "Earnings modelled blended across full-price and promotional sales, with no guaranteed sales or passive-income claims"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Unlicensed fan art",
    "body": "Characters and logos uploaded on the theory that everyone does it."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Licences half-read",
    "body": "A partnership assumed to cover products and art it does not."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Vague titles and tags",
    "body": "Good artwork filed where no buyer will ever search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "One design, big expectations",
    "body": "A catalogue of four uploads judged as a business."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Generic motivational art",
    "body": "Text designs identical to thousands already live."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Artwork that dies in thumbnails",
    "body": "Fine detail and low contrast at search-result size."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dark art on dark shirts",
    "body": "Colourways offered without a contrast check."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Promotions unmodelled",
    "body": "Earnings expected at full price, paid at sale price."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonal designs in season",
    "body": "Halloween art finished when buyers have stopped ordering."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Copyists unchallenged",
    "body": "Winners cloned while source files sit unorganised."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Every design on every product",
    "body": "Stickers, cases and hoodies carrying art shaped for none."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Trends chased into trademarks",
    "body": "A viral phrase that turns out to be registered."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "TeePublic Artist Shop Management",
    "body": "Storefront, collections, account health and catalogue planning under current artist terms.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Design & Licensing Management",
    "body": "IP screening, licensed-property rules, file standards and records for every design."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "TeePublic Search & Tag Discovery",
    "body": "Titles, tags and niches matched to gift-buyer language, without trademark bait or stuffing.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Earnings & Promotion Planning",
    "body": "Blended earnings models across full-price and site-wide sales, so promotions are planned for.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal & Interest Calendar",
    "body": "Holidays, conventions, hobbies and awareness moments designed weeks ahead."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Print Design & Mockup Creative",
    "body": "Thumbnail-legible artwork, contrast checks and product-appropriate versions of each design.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Storefront Conversion",
    "body": "Collections and artist pages that turn one found design into a second purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Earnings per design and per hour, and honest routing between TeePublic, other print routes and your own shop.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Interests with gift buyers, not just fans",
      "Search language and competing design depth",
      "Licensing, earnings and promotion terms, current version"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Design Content",
    "items": [
      "Original art, or licensed art inside its rules",
      "Print-ready files with correct transparency",
      "Titles and tags in buyer language",
      "No logos, likenesses or lyrics on hope"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Designs grouped by interest and season",
      "Products chosen per artwork shape",
      "Colourways checked for contrast",
      "Collections a gift buyer can browse"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Views and earnings by design reviewed",
      "Winners extended into adjacent niches",
      "Dead designs retired without sentiment",
      "Copyists reported with source evidence"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Uploads, tags and product choices kept tidy",
    "Licence and source-file records maintained",
    "Promotional calendar tracked under current terms"
  ],
  [
    "Printing and shipping handled by the platform",
    "Quality and returns followed per terms",
    "Buyer expectations kept honest on timing"
  ],
  [
    "Earnings reconciled blended, not best-case",
    "Reporting on income per design and hour",
    "Exceptions — takedowns, clones, quality — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Titles gift buyers actually type",
    "Tags specific enough to mean something",
    "Designs matched to products they suit"
  ],
  [
    "Seasonal art live before the season",
    "Collections around interests and occasions",
    "Your own audience pointed at new work"
  ],
  [
    "Competing designs and niches watched",
    "Convention and holiday demand tracked",
    "No trademark bait in tags or titles"
  ]
];

const paidLists: string[][] = [
  [
    "Cold ads rarely survive thin per-sale earnings",
    "Your audience and community first, always",
    "Proven designs promoted, guesses not"
  ],
  [
    "Pushes timed to seasons and site promotions",
    "Social content showing the art being made",
    "Email to collectors of your work"
  ],
  [
    "Blended promotional earnings in the model",
    "Budget weighed against simply designing more",
    "Measured on net earnings, never on reach"
  ]
];

const healthLists: string[][] = [
  [
    "Takedown and licence notices acted on at once",
    "Account standing and approvals monitored",
    "Clone listings documented and reported"
  ],
  [
    "Print quality checked with real samples",
    "Returns reviewed by product and cause",
    "Sizing and colour expectations kept accurate"
  ],
  [
    "Tax and payout reporting under current rules",
    "Term and earnings changes reviewed as they land",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jumia-case-lumea.webp",
    "alt": "Pastel colour cards fanned out on a light surface",
    "title": "Colour studies"
  },
  {
    "img": "/images/ebay-tile-swatches.webp",
    "alt": "Fanned green, blue, purple and red colour swatch cards",
    "title": "Palette and contrast"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands holding a fanned colour swatch chart over a work table",
    "title": "Swatches on the table"
  },
  {
    "img": "/images/fsh-acquisition.webp",
    "alt": "Woman in a white T-shirt sitting before a camera on a tripod at home",
    "title": "Artist audience"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded neutral clothing stacked in an open cardboard box",
    "title": "Printed garments"
  },
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "Laptop and phone showing a design interface with colour swatches",
    "title": "Storefront design"
  },
  {
    "img": "/images/artcat-hero.webp",
    "alt": "Laptop showing an online store page on a wooden desk",
    "title": "Browsing designs"
  },
  {
    "img": "/images/tba-read.webp",
    "alt": "Hands packing a small parcel beside a laptop showing charts",
    "title": "Orders and charts"
  }
];

const creativeLists: string[][] = [
  [
    "Artwork legible at thumbnail size",
    "Bold shapes before fine detail",
    "Contrast tested on every garment colour",
    "Text readable without zooming"
  ],
  [
    "Versions shaped per product, not stretched",
    "Transparent files at print resolution",
    "Samples ordered for proven designs",
    "No traced or borrowed artwork, ever"
  ]
];

const journeyLabels = [
  "Interest search",
  "Design thumbnail",
  "Product & size",
  "Printed & shipped"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "A specific interest, instantly recognised",
      "Gift-worthy, not merely clever",
      "Products the artwork shape suits"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Thumbnail that reads in one glance",
      "Colourways with real contrast",
      "Title that confirms the joke or subject"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Original or properly licensed art",
      "Samples checked before a push",
      "Timing expectations stated honestly"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Seasonal cut-offs respected",
      "Collections ready for the second gift",
      "Winners defended from clones"
    ]
  }
];

const campaignTimeline = [
  "Interest research",
  "Art ready",
  "Uploaded early",
  "Season peak",
  "Gift cut-off",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Design Calendar",
    "items": [
      "Holidays, conventions, hobbies, awareness days",
      "Art uploaded weeks before demand",
      "Production and shipping cut-offs respected"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Site-wide sales anticipated in the model",
      "New work timed to promotional traffic",
      "Dead designs retired, not endlessly re-tagged"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Design Traffic",
    "items": [
      "Search and tags for discovery",
      "Your community for launches",
      "No trademark trends chased for a fortnight"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Blended earnings by design and niche",
      "Quality and returns causes reviewed",
      "Next season briefed from evidence"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Designs, rights, tags and blended earnings reviewed. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Interest demand, licence boundaries and a realistic per-sale model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A design and seasonal calendar, with niches ranked by buyers rather than taste."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Artwork standards, tags and product choices fixed before volume."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Seasonal uploads and audience pushes around proven interests."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Earnings per design monitored weekly, then depth where the model works."
  }
];

const fitRows = [
  {
    "goal": "Sell art without inventory",
    "fit": "Print-on-demand set up with earnings understood first."
  },
  {
    "goal": "Use fan licences safely",
    "fit": "Rules read properly, art kept inside what they cover."
  },
  {
    "goal": "Get designs found",
    "fit": "Titles and tags in gift-buyer language."
  },
  {
    "goal": "Survive site-wide sales",
    "fit": "Blended earnings modelled, launches timed to traffic."
  },
  {
    "goal": "Build catalogue depth",
    "fit": "Steady rights-safe output in niches with buyers."
  },
  {
    "goal": "Win seasonal peaks",
    "fit": "Holiday art live weeks early, cut-offs respected."
  },
  {
    "goal": "Defend winners from clones",
    "fit": "Source records kept, infringements reported fast."
  },
  {
    "goal": "Choose the right print channel",
    "fit": "TeePublic, Spreadshop or your own shop, per design."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Artist-First Thinking",
    "body": "We run TeePublic as a design catalogue business, not a lottery ticket."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Earnings",
    "body": "Thin, blended per-sale income in plain numbers; no guaranteed sales."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Licensing Discipline",
    "body": "Fan art only inside licences that genuinely cover it."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Takedowns, clones and quality monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasonal art finished while buyers are still ahead."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Earnings per design and hour drive effort, not upload counts."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Blended income after promotions — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "TeePublic, other print routes and your own shop in one plan."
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
    "name": "Illustrator catalogue",
    "sub": "TeePublic — interest niches",
    "img": "/images/tsb-laptop.webp",
    "alt": "Woman working on a laptop in an office lounge",
    "gallery": "Found by gift buyers",
    "challenge": "Strong art filed under titles nobody searched.",
    "services": "Niche research, tags and thumbnail rework.",
    "strategy": "Designs rebuilt around hobbies and occasions, contrast fixed.",
    "result": "Better discovery for work that deserved it.",
    "metrics": [
      {
        "value": "Better",
        "label": "Discovery"
      },
      {
        "value": "Clearer",
        "label": "Niches"
      },
      {
        "value": "Bolder",
        "label": "Thumbnails"
      }
    ]
  },
  {
    "name": "Fan-art seller",
    "sub": "TeePublic — licensing clean-up",
    "img": "/images/fsh-conversion.webp",
    "alt": "Two women looking at a phone and a payment card over coffee",
    "gallery": "Inside the rules",
    "challenge": "Unlicensed characters one notice from trouble.",
    "services": "Licence review, catalogue audit and original replacements.",
    "strategy": "Risky designs retired, licensed and original work built up.",
    "result": "A catalogue that can stay up.",
    "metrics": [
      {
        "value": "Safer",
        "label": "Rights"
      },
      {
        "value": "Cleaner",
        "label": "Catalogue"
      },
      {
        "value": "Steadier",
        "label": "Account"
      }
    ]
  },
  {
    "name": "Seasonal designer",
    "sub": "TeePublic — holiday designs",
    "img": "/images/ind-ind-fashion.webp",
    "alt": "Brightly coloured garments on rails in a clothing store",
    "gallery": "Early, for once",
    "challenge": "Holiday art uploaded after buyers had ordered.",
    "services": "Seasonal calendar and blended earnings model.",
    "strategy": "Designs live weeks ahead, launches timed to promotions.",
    "result": "Peaks met instead of missed.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Uploads"
      },
      {
        "value": "Clearer",
        "label": "Earnings"
      },
      {
        "value": "Fewer",
        "label": "Missed peaks"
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
    <div className="tee-card-head">
      <span className="tee-tile tee-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="tee-list-card">
      <div className="tee-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function TeePublicSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero tee-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">TeePublic Seller Management</Pill>
              <h1>TeePublic Seller Management for Print-on-Demand Designs</h1>
              <p className="lead">TeePublic sells designs, not garments: an enormous catalogue of artist artwork printed to order, discovered through search and tags, and bought largely as gifts for specific interests. Earnings per sale are thin and thinner in site-wide promotions, fan art sits inside licensing rules that must actually be read, and nobody is guaranteed discovery. We manage the rights, niches, tags and seasonal output that turn artwork into a catalogue business rather than a handful of hopeful uploads.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row tee-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TeePublic audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="tee-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-creative-content-ad-banners.webp"
                  alt="Hand with a stylus drawing on a tablet beside an open illustrated book"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="tee-hero-stats">
                {heroStats.map((s) => (
                  <div className="tee-hero-stat" key={s.label}>
                    <span className="tee-hero-stat-icon">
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
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>TeePublic seller challenges we solve</h2>
            <p className="lead">Most disappointment here is rights, discovery and arithmetic: unlicensed fan art, vague tags, and earnings expected at full price. The drawing is rarely the weakest part.</p>
          </div>
          <div className="tee-prob-grid">
            {problems.map((pr) => (
              <article className="tee-prob-card" key={pr.title}>
                <span className="tee-tile tee-tile-orange tee-tile-lg">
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
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our TeePublic services</h2>
            <p className="lead">Eight services in the order this channel judges you: licensing and niches, discoverable designs, then seasons, promotions and depth.</p>
          </div>
          <div className="tee-services-grid">
            {services.map((sv) => (
              <article className="tee-service-card" key={sv.num}>
                <p className="tee-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="tee-closing">Comparing print routes? See <Link href="/platforms/">all 484 platforms we support</Link>, including <Link href="/spreadshop-seller-management/">Spreadshop management</Link> and <Link href="/ko-fi-agency/">Ko-fi</Link> for direct supporters.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Artist shop and catalogue management</h2>
            <p className="lead">Daily operations without stock — uploads and tags kept tidy, licence records on file, quality and returns followed per platform terms.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="tee-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a licensing gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Design catalogue &amp; licensing optimization</h2>
            <p className="lead">The catalogue is the asset. Original or properly licensed art, shaped per product, in niches with gift buyers, beats volume uploaded on hope.</p>
          </div>
          <div className="tee-ops-grid">
            {catalogCards.map((c) => (
              <article className="tee-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tee-closing">On many accounts we review, the best-selling design is also the most legally exposed. Fixing that order matters.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>TeePublic search, tags &amp; discovery</h2>
            <p className="lead">Buyers search hobbies, pets, professions and jokes for someone else. Titles and tags in their words matter more than the title you gave the artwork.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="tee-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>TeePublic earnings &amp; promotion planning</h2>
            <p className="lead">Site-wide sales bring volume and cut per-sale earnings at the same time. Planning on the blended number is the only honest way to run it.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="tee-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, catalogue depth usually beats spend.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Print design, thumbnails &amp; creative</h2>
            <p className="lead">Designs are chosen at thumbnail size and judged at full print size. Eight asset types below — illustrative pool photography, not platform screenshots — in the order they usually matter.</p>
          </div>
          <div className="tee-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="tee-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="tee-bullets-card">
            <div className="tee-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="tee-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section tee-page tee-navy">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from interest search to printed gift</h2>
            <p className="lead">Conversion is instant recognition: the right interest, legible in a glance, on a product that suits it, arriving before the occasion.</p>
          </div>
          <div className="tee-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="tee-journey-item">
                <h4 className="tee-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tee-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tee-conv-grid">
            {conversionCards.map((c) => (
              <article className="tee-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list tee-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="tee-closing tee-closing-navy">A design that needs its title to explain it has already lost the thumbnail. Clarity quietly out-earns cleverness.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>Operations, licensing &amp; account health</h2>
            <p className="lead">The monitoring layer. Takedowns, clones and print quality decide whether a catalogue keeps earning or disappears.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Seasonal designs &amp; convention peaks</h2>
            <p className="lead">The calendar runs on holidays, conventions and awareness moments — drawn weeks ahead, with shipping cut-offs respected.</p>
          </div>
          <div className="tee-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="tee-timeline-item">
                <h4 className="tee-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right tee-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="tee-ops-grid">
            {campaignCards.map((c) => (
              <article className="tee-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="tee-closing">Halloween is won in August. October is for buyers who planned better than most sellers.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our TeePublic growth process</h2>
            <p className="lead">Six steps, with rights and earnings deliberately first. Uploading faster into infringement risk only reaches the takedown sooner.</p>
          </div>
          <div className="tee-steps-grid">
            {steps.map((st) => (
              <article className="tee-step-card" key={st.num}>
                <p className="tee-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="tee-closing">Depth in safe niches beats one risky hit. Licensing and tags come before volume.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>TeePublic services by business goal</h2>
            <p className="lead">Start from the outcome: a catalogue that stays up, designs that get found, or seasonal income that is planned rather than hoped for.</p>
          </div>
          <div className="tee-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`tee-compare-row${i % 2 === 1 ? " tee-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for TeePublic</h2>
            <p className="lead">Eight reasons you can check. Ask us which designs we would retire on rights grounds alone — that answer tells you more than a portfolio.</p>
          </div>
          <div className="tee-why-grid">
            {whyUs.map((w) => (
              <article className="tee-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>TeePublic results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for illustrators, fan-art sellers and seasonal designers — directional outcomes only, never guaranteed sales, discovery or earnings. Full write-ups on the case studies page.</p>
          </div>
          <div className="tee-case-grid">
            {cases.map((c) => (
              <article className="tee-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="tee-case-sub">{c.sub}</p>
                <Image className="tee-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="tee-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="tee-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="tee-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="tee-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="tee-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="tee-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="tee-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row tee-case-btns">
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
      <section className="section tee-page">
        <div className="container">
          <div className="tee-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>TeePublic FAQs</h2>
            <p className="lead">Eight questions that come up in most TeePublic conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section tee-page final-cta-blue tee-cta">
        <div className="container">
          <h2>Build a catalogue that can stay up</h2>
          <p className="lead">Book a TeePublic audit. We will review licensing risk, niches, tags, thumbnail quality and blended earnings, and tell you which designs to push, which to retire, and which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row tee-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a TeePublic audit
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

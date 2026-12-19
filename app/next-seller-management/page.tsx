import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Next Seller Management Agency | UK Fashion & Home Marketplace",
  description: "Next seller management for fashion and home brands: Next Label and THE BRANDS readiness, sizing content, seasonal drops and returns control.",
  alternates: { canonical: "https://dazzlecommerce.com/next-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/next-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Next Seller Management Agency | UK Fashion & Home Marketplace",
    description: "Next seller management for fashion and home brands: Next Label and THE BRANDS readiness, sizing content, seasonal drops and returns control.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Seller Management Agency | UK Fashion & Home Marketplace",
    description: "Next seller management for fashion and home brands: Next Label and THE BRANDS readiness, sizing content, seasonal drops and returns control.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Next?",
    "a": "Third-party brands generally arrive through curated routes such as Next Label and THE BRANDS, or as ranged partners, chosen by Next's teams for category fit and customer demand. There is no open marketplace sign-up where any feed goes live. The proposition needs a differentiated range, UK sizing and compliance, imagery to standard, stock depth and margins that survive returns and sales."
  },
  {
    "q": "What are Next seller fees and terms?",
    "a": "There is no public tariff. Depending on the model, terms may involve wholesale margin or commission, fulfilment and returns charges, marketing contributions and markdown arrangements. We model the full economics — including bracketing, returns processing and sale participation — before you sign."
  },
  {
    "q": "Who is eligible for Next Label or THE BRANDS?",
    "a": "Established fashion, footwear, home, beauty and childrenswear brands with a clear customer, reliable supply, consistent sizing, quality control and content capability. Brands that cannot keep sizes available or photograph to standard will struggle however good the product."
  },
  {
    "q": "Can you guarantee a Next listing?",
    "a": "No. Next chooses brands to protect its range and customer. We build the evidence and the operation; anyone promising certainty is selling something they do not own."
  },
  {
    "q": "How do returns work, and why do they matter so much?",
    "a": "Next customers expect easy returns, in store and by post, and many order sizes to try. Who bears which cost depends on your agreement, but fit content, size guidance and quality decide how much comes back. Returns rate is a range-review number, not a warehouse footnote."
  },
  {
    "q": "What does the Next credit account mean for brands?",
    "a": "Many customers shop on account, spreading payment and ordering with confidence — and returning freely. It supports larger baskets and seasonal peaks, and it makes honest sizing and price architecture even more important."
  },
  {
    "q": "Online only or in stores too?",
    "a": "Third-party ranges are often online-led, with store presence at Next's discretion and click and collect shaping how customers receive and return goods. Plan content and stock for online first unless your agreement says otherwise."
  },
  {
    "q": "Next or ASOS, M&S and John Lewis?",
    "a": "Different customers, calendars and returns economics. Next brings family fashion, home and credit-account loyalty; ASOS brings youth volume and bracketing of its own; M&S and John Lewis bring their own curation. Sequence and price them deliberately."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-shirt",
    "value": "Next Label",
    "label": "Curated third-party brands"
  },
  {
    "icon": "fa-solid fa-truck-fast",
    "value": "THE BRANDS",
    "label": "Names beside own label"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Credit account",
    "label": "Confident, returning shoppers"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Seasons",
    "label": "Drops with hard edges"
  }
];

const heroChecks = [
  "Range and size curve argued against what Next already sells, own label included",
  "Fit, fabric and model detail written to reduce bracketing and returns",
  "Margins modelled through sales, VIP events, returns and fulfilment"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "A range Next already has",
    "body": "Own label covers the basics superbly; another navy knit needs a reason to exist."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Sizing nobody can trust",
    "body": "Inconsistent blocks, no model measurements, and customers ordering three sizes by default."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Imagery below standard",
    "body": "Flat marketplace shots beside Next on-model, movement and detail photography."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Size curves bought on hope",
    "body": "Depth in the wrong sizes, hero sizes gone in week two, odd sizes left for the sale."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Margins before returns",
    "body": "Commission agreed before bracketing, processing and markdown entered the spreadsheet."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Drops missed by a fortnight",
    "body": "Stock and content late for the season Next has already merchandised."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Colour that lies",
    "body": "Retouched shades and fabric that reads differently at home, returned at your cost."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "School and occasion blindness",
    "body": "Uniform, wedding guest, holiday and Christmas demand unplanned by brands built for them."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Sale participation by surprise",
    "body": "Markdown and VIP mechanics discovered after stock is committed."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Reviews unread",
    "body": "Fit, quality and washing complaints repeating while the next drop repeats the mistake."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Home without dimensions",
    "body": "Sofas, bedding and lighting listed without scale, materials or care."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Agencies promising Label",
    "body": "Certainty sold about a curated decision Next has not made."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Next Readiness and Range Strategy",
    "body": "Label and THE BRANDS fit, gap analysis and commercial modelling.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue, Sizing and Content",
    "body": "Fit, fabric, attributes and care to Next standards."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search and New In Visibility",
    "body": "Titles, filters, size availability and category placement.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Sales and Promotions",
    "body": "Markdown, VIP and seasonal events with margin discipline.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Returns Reduction",
    "body": "Reasons, size curves and content fixes that keep goods kept."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Fashion and Home Creative",
    "body": "On-model, detail, movement and room-set imagery.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Work",
    "body": "Product-page evidence that reduces bracketing.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Range Review and Expansion",
    "body": "Sell-through evidence and next season argued properly.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Range Research",
    "items": [
      "Live Next assortment, own label included, mapped by price and gap",
      "ASOS, M&S and John Lewis compared",
      "The drop that adds a customer, chosen deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Pages",
    "items": [
      "Fit, length, fabric, care and model measurements",
      "Size and colour attributes complete for filters",
      "Home dimensions, materials and assembly clear",
      "Copy that sets expectations honestly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Size and Price Architecture",
    "items": [
      "Curves by category, channel and season",
      "Hero sizes defended, odd sizes planned",
      "Sale and markdown economics agreed early",
      "Exclusives and capsules where they earn it"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trading Improvement",
    "items": [
      "Search, New In and conversion by style",
      "Returns reasons turned into content and block fixes",
      "Availability watched size by size",
      "Evidence ready for range review"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Drop calendar, content and stock kept in step",
    "Size-level availability monitoring",
    "Price and markdown checks across channels"
  ],
  [
    "Returns exceptions and quality signals handled",
    "Click and collect and delivery promises respected",
    "Reviews and questions answered properly"
  ],
  [
    "Sale setup with margin sign-off",
    "Reporting Next teams would recognise",
    "Weekly fixes by sell-through and returns impact"
  ]
];

const organicLists: string[][] = [
  [
    "Titles in the language Next shoppers search",
    "Size, colour, fit and fabric attributes complete",
    "New In timing planned, not stumbled into"
  ],
  [
    "Category and occasion placement argued",
    "Reviews read for fit truth every week",
    "Seasonal pages for holiday, uniform and Christmas"
  ],
  [
    "Hero sizes kept available, because sold out ranks nowhere",
    "Own-label and Label competitors watched",
    "Content updated when blocks or fabrics change"
  ]
];

const paidLists: string[][] = [
  [
    "Sale and VIP participation modelled before commitment",
    "Markdown by stock age and size, not blanket cuts",
    "Retail media where eligible and incremental"
  ],
  [
    "Occasion campaigns planned months ahead",
    "Imagery approved before any spend",
    "Hero styles separated from the long tail"
  ],
  [
    "Incrementality questioned against organic New In",
    "Spend balanced across Next and your own store",
    "Quick stops when returns eat the return"
  ]
];

const healthLists: string[][] = [
  [
    "Returns rate and reasons by style and size",
    "Ratings and fit complaints monitored",
    "Size-curve and availability drift flagged"
  ],
  [
    "Quality, washing and colourfastness signals",
    "Delivery and collection performance watched",
    "Price architecture across channels checked"
  ],
  [
    "Seasonal readiness against the Next calendar",
    "Content accuracy as ranges change",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "On-model fit"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Flat lay of apparel and accessories styled for a product shoot",
    "title": "Fabric and detail"
  },
  {
    "img": "/images/can-ind-home.webp",
    "alt": "Light sofa and shelving beside large windows",
    "title": "Childrenswear and uniform"
  },
  {
    "img": "/images/fsh-insight-seo.webp",
    "alt": "Sneakers beside a folded hoodie on a plain background",
    "title": "Home, room-set"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Footwear and accessories"
  },
  {
    "img": "/images/fsh-returns.webp",
    "alt": "Folded clothing packed into a box ready for delivery or return",
    "title": "Occasion and holiday"
  },
  {
    "img": "/images/uk-journey-discover.webp",
    "alt": "Shopper browsing an online store on a smartphone at home",
    "title": "Movement and drape"
  },
  {
    "img": "/images/fsh-conversion.webp",
    "alt": "Two shoppers comparing a fashion product on a phone with a payment card in hand",
    "title": "Scale and dimensions"
  }
];

const creativeLists: string[][] = [
  [
    "On-model with measurements stated",
    "Fabric, lining and construction close up",
    "Colour honest under daylight",
    "Length and fit shown, not implied"
  ],
  [
    "Movement clips for drape and occasion",
    "Room sets and scale for home",
    "Care and quality detail where it matters",
    "No retouching that changes the garment"
  ]
];

const journeyLabels = [
  "New In",
  "Filter by size",
  "Check fit",
  "Keep, not return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price and Sale Integrity",
    "items": [
      "Markdown planned, not panicked",
      "Credit-account confidence respected",
      "Channel pricing that protects Next"
    ]
  },
  {
    "title": "Fit Evidence",
    "items": [
      "Model measurements and size guidance",
      "Fabric, length and care complete",
      "Reviews on fit surfaced honestly"
    ]
  },
  {
    "title": "Availability",
    "items": [
      "Hero sizes defended through the drop",
      "Delivery and collection promises clear",
      "Quality consistent across repeats"
    ]
  },
  {
    "title": "Kept, Not Just Sold",
    "items": [
      "Bracketing reduced by better information",
      "Returns reasons fed into next season",
      "Accessories and outfits attached sensibly"
    ]
  }
];

const campaignTimeline = [
  "Drop planned",
  "Imagery ready",
  "Stock in",
  "Peak weeks",
  "Sale",
  "Range review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Next Year",
    "items": [
      "Spring and summer drops, holiday, school uniform, autumn, Christmas and end-of-season sales",
      "Stock and imagery committed to Next timelines",
      "Online, stores and collection considered together"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Markdown Mechanics",
    "items": [
      "Sale and VIP events modelled by style and size",
      "Capsules and exclusives with a margin case",
      "Competitor pricing checked before sign-off"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "New In and occasion merchandising prepared early",
      "Retail media where eligible and worthwhile",
      "Hero sizes defended while demand lasts"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Sale",
    "items": [
      "Sell-through, returns and margin together",
      "What Next will ask at review, answered",
      "Blocks, curves and content corrected next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Assess Label Fit",
    "body": "Range gap, customer, margins, sizing and supply — sometimes the answer is not yet."
  },
  {
    "num": "02",
    "title": "Build the Proposition",
    "body": "The drop, size curve, imagery plan and economics Next can interrogate."
  },
  {
    "num": "03",
    "title": "Prepare the Season",
    "body": "Content, stock, quality control and returns routines to standard."
  },
  {
    "num": "04",
    "title": "Launch the Drop",
    "body": "New In, search and sizes right from day one."
  },
  {
    "num": "05",
    "title": "Trade and Learn",
    "body": "Sell-through, fit reviews and returns turned into weekly fixes."
  },
  {
    "num": "06",
    "title": "Earn Next Season",
    "body": "Evidence for review, curves corrected, sale planned early."
  }
];

const fitRows = [
  {
    "goal": "Get onto Next",
    "fit": "Label fit, gap analysis and a commercial proposition."
  },
  {
    "goal": "Launch a drop properly",
    "fit": "Imagery, sizes and search ready for New In."
  },
  {
    "goal": "Cut returns",
    "fit": "Fit content, model measurements and block fixes."
  },
  {
    "goal": "Fix size curves",
    "fit": "Depth where customers are, less left for the sale."
  },
  {
    "goal": "Survive the sale",
    "fit": "Markdown and VIP mechanics modelled in advance."
  },
  {
    "goal": "Win an occasion",
    "fit": "Holiday, uniform, wedding guest or Christmas."
  },
  {
    "goal": "Grow home on Next",
    "fit": "Dimensions, materials and room-set content."
  },
  {
    "goal": "Sequence other retailers",
    "fit": "ASOS, M&S or direct, priced coherently."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Returns Obsessed",
    "body": "A kept dress is worth more than three dispatched ones. Fit content is where we start."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Listing Promises",
    "body": "Next chooses its brands. We improve the case and tell you the odds."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Size Curves, Not Guesses",
    "body": "Depth by size, category and season, corrected every drop."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Calendar Discipline",
    "body": "Drops, uniform, Christmas and sales planned to Next's clock."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Own Label Respected",
    "body": "The gap analysis includes the label you are really competing with."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Margin After Parcels",
    "body": "Returns, markdown and fulfilment in the model before terms."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Imagery to Standard",
    "body": "On-model, detail and colour honesty that passes and converts."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Evidence for Review",
    "body": "Sell-through and returns evidence kept review-ready."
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
    "name": "Illustrative: a womenswear brand seeking Label",
    "sub": "Next — curated fashion range",
    "img": "/images/case-studies-lumen-atelier.webp",
    "alt": "Fashion studio with a clothing rack and styled garments",
    "gallery": "Fashion range",
    "challenge": "Lovely product, inconsistent sizing, imagery below standard and margins untested against returns.",
    "services": "Readiness, sizing and commercial modelling.",
    "strategy": "Gap analysis against own label, fit blocks and model detail fixed, drop and curve planned, sale economics modelled.",
    "result": "A proposition Next can judge on customer and numbers. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Consistent",
        "label": "Fit and sizing"
      },
      {
        "value": "Modelled",
        "label": "Returns and sale"
      },
      {
        "value": "Chosen",
        "label": "A drop, not a dump"
      }
    ]
  },
  {
    "name": "Illustrative: childrenswear and uniform season",
    "sub": "Next — kids and school",
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "gallery": "Childrenswear listings",
    "challenge": "Good uniform basics listed late, sizes gone by August, parents left guessing fit.",
    "services": "Seasonal planning, size curves and content.",
    "strategy": "Uniform calendar worked backwards, age and fit guidance clear, hero sizes defended.",
    "result": "The school season treated as the fixed date it is. Illustrative only.",
    "metrics": [
      {
        "value": "Early",
        "label": "Uniform ready"
      },
      {
        "value": "Clear",
        "label": "Age and fit"
      },
      {
        "value": "Defended",
        "label": "Hero sizes"
      }
    ]
  },
  {
    "name": "Illustrative: a home brand online",
    "sub": "Next — home and furniture",
    "img": "/images/fsh-acquisition.webp",
    "alt": "Creator filming a fashion video on a camera",
    "gallery": "Home range",
    "challenge": "Sofas and bedding with lifestyle shots, no dimensions and returns that cost more than the margin.",
    "services": "Product information, room sets and returns analysis.",
    "strategy": "Scale, materials, care and assembly complete, delivery expectations honest, reasons coded weekly.",
    "result": "Fewer expensive surprises for customers and the brand. Illustrative, no invented figures.",
    "metrics": [
      {
        "value": "Measured",
        "label": "Every piece"
      },
      {
        "value": "Honest",
        "label": "Delivery and care"
      },
      {
        "value": "Coded",
        "label": "Returns reasons"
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
    <div className="nxt-card-head">
      <span className="nxt-tile nxt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nxt-list-card">
      <div className="nxt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NextSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nxt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Next Seller Management</Pill>
              <h1>Selling Through Next, Where Sizing Is Strategy</h1>
              <p className="lead">Next grew from the Directory into one of Britain's most disciplined fashion and home retailers: next.co.uk, a large store estate, click and collect, a long-standing credit account, and third-party brands sold through Next Label and THE BRANDS alongside its own label, Lipsy and partner names. Access is curated, seasons are unforgiving and returns are a design feature of the model, not an accident. We help brands earn a place in that system and then trade drops, sizes and sales without giving the margin back in parcels. The Directory inheritance still shows: Next customers plan wardrobes, school terms and rooms, order with confidence on account, and return what does not fit without ceremony or guilt.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nxt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Next audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nxt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="Rails of colourful garments in a fashion boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nxt-hero-stats">
                {heroStats.map((s) => (
                  <div className="nxt-hero-stat" key={s.label}>
                    <span className="nxt-hero-stat-icon">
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
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why fashion brands stall with Next</h2>
            <p className="lead">Next does not need more clothes. It needs brands that add a customer, a category or a price point — and can deliver sizes, imagery and stock on a retail calendar. Quality and consistency are examined as hard as design, because a block that changes between repeats or a fabric that pills becomes Next's customer problem.</p>
          </div>
          <div className="nxt-prob-grid">
            {problems.map((pr) => (
              <article className="nxt-prob-card" key={pr.title}>
                <span className="nxt-tile nxt-tile-orange nxt-tile-lg">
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
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we do for brands on Next</h2>
            <p className="lead">Eight services from range argument to returns analysis, because in fashion the sale is only the middle of the transaction.</p>
          </div>
          <div className="nxt-services-grid">
            {services.map((sv) => (
              <article className="nxt-service-card" key={sv.num}>
                <p className="nxt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nxt-closing">Comparing fashion routes? Look at <Link href="/asos-marketplace-seller-management/">ASOS Marketplace</Link> or <Link href="/platforms/">all platforms we support</Link> with returns economics in hand.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Trading a Next range week by week</h2>
            <p className="lead">Sizes, availability, delivery promises and content maintained at the pace of drops and sales, not quarterly tidy-ups.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nxt-closing">Our <Link href="/ecommerce-management/">eCommerce management</Link> model run to a fashion calendar: drops, sizes, sales and returns.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product pages that reduce the returns parcel</h2>
            <p className="lead">Fit, fabric, length, model measurements and care: the details that decide whether a dress is kept or comes back. Childrenswear needs age and height guidance parents trust, home needs dimensions and materials, and footwear needs fit truth — each category earns its keep differently.</p>
          </div>
          <div className="nxt-ops-grid">
            {catalogCards.map((c) => (
              <article className="nxt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nxt-closing">Model measurements, length, fabric and care decide whether a garment is kept. Missing fit detail is a returns policy you wrote yourself.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search, New In and the Next customer</h2>
            <p className="lead">Search, New In, category browse and filters by size and colour — visibility belongs to complete attributes and available sizes.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nxt-closing">Next filters and New In are not Google. Website search methodology is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Sales, VIP events and promotional discipline</h2>
            <p className="lead">End-of-season sales, VIP events and markdown discipline, planned with stock and margin rather than discovered in the sale rail. Sale and VIP mechanics also interact with your own website and other retailers, so price architecture has to be decided across channels before the season starts.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nxt-closing">Sales and VIP events sit inside wider paid planning on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery for fit, fabric and home</h2>
            <p className="lead">On-model, detail, movement and home context, shot to Next standards and honest about colour and fit.</p>
          </div>
          <div className="nxt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nxt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nxt-bullets-card">
            <div className="nxt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nxt-closing">On-model, movement and home imagery standards are on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nxt-page nxt-navy">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion when credit and returns are easy</h2>
            <p className="lead">Easy credit and easy returns raise conversion and expectations together. The product page has to reduce bracketing, not invite it. Bracketing is rational customer behaviour when fit is uncertain. Better measurements, fabric detail and honest reviews are how a brand makes it less necessary.</p>
          </div>
          <div className="nxt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nxt-journey-item">
                <h4 className="nxt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nxt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nxt-conv-grid">
            {conversionCards.map((c) => (
              <article className="nxt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nxt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nxt-closing nxt-closing-navy">A brand that lives in the sale rail trains customers to wait for it. Fit confidence sells at full price more quietly and more profitably.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Returns, ratings and range health</h2>
            <p className="lead">Returns reasons, size curves, ratings and availability watched as Next will watch them at range review.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Drops, school uniform and the Next sale calendar</h2>
            <p className="lead">Spring drops, summer holiday, school uniform, autumn layers, Christmas and the sale: Next trades in seasons with hard edges. Weather will still interfere, which is why size depth, repeat options and markdown triggers are agreed while there is time to act on them.</p>
          </div>
          <div className="nxt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nxt-timeline-item">
                <h4 className="nxt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nxt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nxt-ops-grid">
            {campaignCards.map((c) => (
              <article className="nxt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nxt-closing">Uniform, holiday and Christmas have hard dates. Imagery and size depth must be committed long before them.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How a Next engagement runs</h2>
            <p className="lead">Readiness first, range and size curve second, trading third — with a straight answer on whether Label fits you at all. If ASOS, M&S or your own store should come first, the readiness review will say so and sequence Next for when the range is stronger.</p>
          </div>
          <div className="nxt-steps-grid">
            {steps.map((st) => (
              <article className="nxt-step-card" key={st.num}>
                <p className="nxt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nxt-closing">Promoting styles with broken sizes or vague fit only accelerates returns. Fix the drop first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Next help by the season in front of you</h2>
            <p className="lead">Womenswear, menswear, childrenswear, home and beauty each behave differently here. Start with your category.</p>
          </div>
          <div className="nxt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nxt-compare-row${i % 2 === 1 ? " nxt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands keep us on Next</h2>
            <p className="lead">Fashion-calendar fluent, returns-obsessed and honest about curated access. That is the pitch.</p>
          </div>
          <div className="nxt-why-grid">
            {whyUs.map((w) => (
              <article className="nxt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Next scenarios, illustrative only</h2>
            <p className="lead">Illustrative scenarios, clearly labelled. No guaranteed listings and no invented sell-through.</p>
          </div>
          <div className="nxt-case-grid">
            {cases.map((c) => (
              <article className="nxt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nxt-case-sub">{c.sub}</p>
                <Image className="nxt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nxt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nxt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nxt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nxt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nxt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nxt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nxt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nxt-case-btns">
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
      <section className="section nxt-page">
        <div className="container">
          <div className="nxt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Selling on Next: your questions</h2>
            <p className="lead">Eight questions that come up in most Next conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nxt-page final-cta-blue nxt-cta">
        <div className="container">
          <h2>Ask for a Next readiness review</h2>
          <p className="lead">Send us the range, size curve and margins. We will assess Next Label fit, imagery and content gaps, returns risk and sale economics, and name the first two fixes. Include your returns rate and reasons if you have them. A brand that knows why garments come back is already ahead of one guessing.</p>
          <div className="btn-row nxt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Next audit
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

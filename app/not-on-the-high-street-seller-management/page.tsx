import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Not On The High Street Seller Management Agency | UK Gifting",
  description: "Not On The High Street seller management for UK creative businesses: curated applications, personalised gifting listings, seasonal peaks, dispatch and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/not-on-the-high-street-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_GB",
    url: "https://dazzlecommerce.com/not-on-the-high-street-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Not On The High Street Seller Management Agency | UK Gifting",
    description: "Not On The High Street seller management for UK creative businesses: curated applications, personalised gifting listings, seasonal peaks, dispatch and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Not On The High Street Seller Management Agency | UK Gifting",
    description: "Not On The High Street seller management for UK creative businesses: curated applications, personalised gifting listings, seasonal peaks, dispatch and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Not On The High Street?",
    "a": "No. It curates small creative businesses whose products, originality, presentation and service fit its customers. We prepare the application and range properly, but acceptance and timing are the marketplace's decision and never guaranteed."
  },
  {
    "q": "What sells best there?",
    "a": "Generally gifts with meaning: personalised and keepsake pieces, milestone and occasion ranges, distinctive homeware, jewellery, prints and food and drink. Commodity products available everywhere struggle, however well listed."
  },
  {
    "q": "How do Not On The High Street fees work?",
    "a": "Expect joining and commission arrangements under your seller terms, plus postage, packaging, gift wrap and any promotional investment. Terms change, so we model net margin from your actual agreement rather than quoting a headline rate."
  },
  {
    "q": "How should personalisation be handled?",
    "a": "Structured options, character limits, examples of exactly how text will appear, and a proofing step for high-value pieces. Most personalised-goods disputes are preventable listing problems."
  },
  {
    "q": "What about UK VAT and consumer law?",
    "a": "UK VAT, distance-selling information, product safety and labelling all apply, and personalised goods have specific treatment under consumer contracts rules. Wording should be clear and checked against your obligations, not copied from another seller."
  },
  {
    "q": "How big is the seasonal swing?",
    "a": "Substantial. Mother's Day and especially Christmas concentrate demand, and made-to-order capacity is the constraint. Materials, staffing, cut-offs and express options need planning months ahead."
  },
  {
    "q": "Who owns the shop and catalogue?",
    "a": "Your business does — seller relationship, product data, photography, reviews and history. We operate with granted access and document everything for handover."
  },
  {
    "q": "Can you run it beside Etsy and our own store?",
    "a": "Yes, with one governed product-data set adapted per channel, and pricing and exclusivity decisions made deliberately rather than by accident."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gift",
    "value": "Curated",
    "label": "Small creative businesses"
  },
  {
    "icon": "fa-solid fa-pen-nib",
    "value": "Personalised",
    "label": "Made for one recipient"
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "value": "Occasion-led",
    "label": "Deadlines drive demand"
  },
  {
    "icon": "fa-solid fa-sterling-sign",
    "value": "UK",
    "label": "VAT and consumer rules"
  }
];

const heroChecks = [
  "Honest model first: Not On The High Street selects small creative businesses — originality and presentation decide acceptance, and no agency can guarantee a place",
  "Listings built for gift buyers: occasion, recipient, personalisation preview, production time and last order date, before adjectives",
  "Christmas capacity, made-to-order lead times and personalised-goods returns modelled before a promotion is promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "No curated case",
    "body": "Applying with a generic catalogue instead of an original range with a maker story worth selecting."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Personalisation confusion",
    "body": "Character limits, fonts and previews left vague, so errors are engraved, printed or stitched in."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Occasion blindness",
    "body": "Products titled by what they are, never by who they are for or which milestone they mark."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Imagery without scale",
    "body": "Pretty flat lays with no hand, frame size or gift-box reference to judge the real thing."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Deadline promises broken",
    "body": "Made-to-order lead times unchanged in December while the order queue triples."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Gift costs hidden",
    "body": "Postage, wrap and express options surfacing late, after the buyer has committed emotionally."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Christmas planned in November",
    "body": "Stock, materials, staffing and cut-off dates decided after peak demand has started."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns misunderstood",
    "body": "Personalised goods treated like standard stock, with no clear UK consumer-rights wording."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messages left waiting",
    "body": "Gift buyers asking 'will it arrive by Friday?' and hearing back after they bought elsewhere."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Maker story missing",
    "body": "No studio, process or provenance content on a marketplace where that is the point."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Sets never built",
    "body": "Single items only, with no hampers, pairs or milestone bundles to lift basket value."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "One range all year",
    "body": "The same hero products in February and December, with no seasonal editions or refresh."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Not On The High Street Account Management",
    "body": "Readiness, range planning and the trading rhythm once you are accepted and live, built around gift buyers shopping by occasion and recipient.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Titles, attributes, imagery and delivery information completed for personalised jewellery, prints, homeware, hampers, baby, wedding and keepsake gifts."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Not On The High Street SEO & Discovery",
    "body": "Research around occasion, recipient, milestone, personalisation and material terms, from 'personalised gift for new grandparents' to 'first anniversary print'.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Campaigns and featured visibility where eligible, modelled against net margin rather than headline revenue.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Peak Season Management",
    "body": "Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak planned with stock, content and capacity ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Imagery and content that survives comparison in front of gift buyers shopping by occasion and recipient.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Clarity, availability and basket building that complete the purchase.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Sell-through by line and season, plus a route across Etsy, your own Shopify store, wholesale and selected UK marketplaces.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and browse research from occasion, recipient, milestone, personalisation and material terms, from 'personalised gift for new grandparents' to 'first anniversary print'",
      "Competitor range and price analysis in your category",
      "Category, attribute and compliance mapping: UK VAT, consumer contracts and distance-selling rules, product safety and labelling, food information where relevant, and clear terms for personalised goods"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles written for gift buyers shopping by occasion and recipient, with the deciding detail up front",
      "Full detail on personalisation options, character limits, production time, gift message and last order dates",
      "Delivery, returns and timing explained before purchase",
      "Copy written for this platform's shoppers, not copied from a supplier feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped the way shoppers filter — size, colour, finish or set",
      "Category placement matched to Not On The High Street architecture",
      "Imagery and content standards for direct comparison",
      "Seasonal architecture, core lines versus event heroes"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through tracking by line, variant and price band",
      "Returns-reason analysis feeding listing fixes",
      "Seasonal refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — readiness file, range and brand presentation for Not On The High Street",
    "Catalogue maintenance and seasonal refreshes included",
    "Pricing and competitor monitoring across UK channels"
  ],
  [
    "Customer service coordination within Not On The High Street response standards",
    "Operational monitoring — made-to-order production, personalisation proofing, gift wrapping and tracked UK dispatch to a promised date",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Promotion and campaign maintenance",
    "Performance reporting on sell-through, returns and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Research from occasion, recipient, milestone, personalisation and material terms, from 'personalised gift for new grandparents' to 'first anniversary print'",
    "Title optimization with the deciding terms up front",
    "Attribute completeness, which feeds search and filtering"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery quality as a click-through factor in grids",
    "Ratings and review volume as standing visibility inputs"
  ],
  [
    "Price position against comparable handmade and personalised ranges, postage and gift wrap included",
    "Seasonal content refreshed ahead of peak events",
    "Competitor tracking across adjacent channels"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin and stock position",
    "Featured and campaign placements where eligible, tested by category",
    "Bundles and sets that lift basket value"
  ],
  [
    "Timing built around Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak",
    "Creative and copy prepared for every event window",
    "Launch support separated from evergreen trading"
  ],
  [
    "Discount depth modelled against fees, VAT, fulfilment and returns",
    "Budget split across Not On The High Street and adjacent channels",
    "Promotion measured against net margin, not headline revenue"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reviews and customer-service monitoring",
    "Listing status — rejected, flagged or non-compliant products",
    "Dispatch, tracking and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and sell-through monitoring by line and season",
    "Pricing monitoring across UK competitors"
  ],
  [
    "Compliance maintenance: UK VAT, consumer contracts and distance-selling rules, product safety and labelling, food information where relevant, and clear terms for personalised goods",
    "Peak and seasonal calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-detail.webp",
    "alt": "Clay-covered hands forming a small pot on a wheel",
    "title": "Maker and process"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding a textured handmade clay vase in a workshop",
    "title": "Finished piece in hand"
  },
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "Hands fanning out a full spectrum of colour swatches",
    "title": "Colour and finish options"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended against a white background",
    "title": "Size without guesswork"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "Necklace on a display bust beside rings in a lit glass case",
    "title": "Keepsake jewellery"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Grey sofa in a bright living room with garden-facing glass",
    "title": "Homeware in situ"
  },
  {
    "img": "/images/fdb-hero.webp",
    "alt": "Shelves of labelled pouches of coffee or tea in rows",
    "title": "Food and drink gifts"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold necklaces and bracelets arranged on cushions and stands",
    "title": "Gift-ready presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Hero imagery that earns the click from gift buyers shopping by occasion and recipient",
    "Scale, size and detail graphics that prevent returns",
    "What's included, set contents and packaging visuals",
    "Context imagery for personalised jewellery, prints, homeware, hampers, baby, wedding and keepsake gifts"
  ],
  [
    "Colour-accurate imagery across every variant",
    "Campaign creative for Mother's Day and Christmas",
    "Brand presentation maintained to Not On The High Street standard",
    "Short product clips where movement or finish sells the piece"
  ]
];

const journeyLabels = [
  "Intent",
  "Discovery",
  "Delivery check",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable handmade and personalised ranges, postage and gift wrap included",
      "Range architecture, core lines beside event heroes",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Clarity on personalisation options, character limits, production time, gift message and last order dates",
      "Availability kept honest in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Maker story, reviews and a delivery promise that lands before the occasion",
      "Delivery and returns explained before purchase",
      "Responsive, human customer care"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "The next birthday, anniversary and Christmas list, plus gift sets and refills",
      "Seasonal ranges customers return for",
      "Habit built on reliability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Range & compliance",
  "Catalogue ready",
  "Season launch",
  "Peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The UK Trading Calendar",
    "items": [
      "Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak planned well ahead",
      "Ranges built around seasonal demand",
      "Stock and capacity planned against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by line, not blanket cuts",
      "Price monitoring across channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled for event windows",
      "Imagery and title refresh ahead of peak",
      "New lines supported inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, VAT, fulfilment and returns",
      "Sell-through quality, not just quantity",
      "Learnings fed into the next peak plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns for Not On The High Street. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Keyword and competitor research, plus a margin model with fees, VAT, fulfilment and returns in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix catalogue, imagery and delivery information before pushing promotions."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Campaigns and visibility timed to peak, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Ratings, delivery and returns monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get ready and launch",
    "fit": "Readiness case, catalogue and compliance file: UK VAT, consumer contracts and distance-selling rules, product safety and labelling, food information where relevant, and clear terms for personalised goods."
  },
  {
    "goal": "Fix listings that do not convert",
    "fit": "Catalogue management — attributes, imagery, variants and delivery clarity."
  },
  {
    "goal": "Improve site discovery",
    "fit": "Not On The High Street SEO plus category placement and attribute completeness."
  },
  {
    "goal": "Increase profitable sales",
    "fit": "Catalogue optimization plus presentation plus promotions, in that order."
  },
  {
    "goal": "Win peak season",
    "fit": "Stock, content and offer planning for Mother's Day and Christmas."
  },
  {
    "goal": "Protect ratings",
    "fit": "Responsive customer care, dispatch discipline and promises kept."
  },
  {
    "goal": "Clear end-of-season stock",
    "fit": "Markdown cadence, re-presentation and bundles for aged lines, with guardrails."
  },
  {
    "goal": "Expand across the UK",
    "fit": "Multi-channel strategy across Not On The High Street, Etsy, your own Shopify store, wholesale and selected UK marketplaces on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Platform-Shopper Focus",
    "body": "Not On The High Street customers are gift buyers shopping by occasion and recipient; we build for them, not generic marketplace traffic."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About the Bar",
    "body": "This is a curated selection of small creative businesses, so originality, presentation and service decide acceptance. We say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Product data and delivery information treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Ratings",
    "body": "Dispatch, tracking and returns monitored weekly, because service decides standing."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Sell-through, returns reasons and stock age drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, VAT, fulfilment and returns — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Not On The High Street alongside Etsy, your own Shopify store, wholesale and selected UK marketplaces, with catalogue and pricing kept in harmony."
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
    "name": "Personalised keepsake studio",
    "sub": "Not On The High Street — keepsakes",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black gift box to reveal a card inside",
    "gallery": "Personalisation rebuild",
    "challenge": "Lovely products with vague text options, no previews and a queue of 'can you change the name?' messages.",
    "services": "Catalogue, personalisation structure and service.",
    "strategy": "Structured options, character limits, worked examples and occasion-led titles.",
    "result": "Fewer errors and calmer peak trading.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Personalisation errors"
      },
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Calmer",
        "label": "Peak service"
      }
    ]
  },
  {
    "name": "Ceramics maker",
    "sub": "Not On The High Street — homeware",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Pottery tools, bowls and clay spread across a workbench",
    "gallery": "Maker story and scale",
    "challenge": "Studio shots with no scale, no process content and ranges unchanged all year.",
    "services": "Creative, catalogue and seasonal planning.",
    "strategy": "In-hand scale imagery, studio story, milestone gift sets and Christmas editions.",
    "result": "Stronger gifting basket and repeat occasion buyers.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Higher",
        "label": "Click-through"
      },
      {
        "value": "Earlier",
        "label": "Peak readiness"
      }
    ]
  },
  {
    "name": "Small batch beauty brand",
    "sub": "Not On The High Street — beauty gifts",
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white skincare bottles and jars on white shelves",
    "gallery": "Gift set architecture",
    "challenge": "Single products competing on price, with hampers and sets never built.",
    "services": "Range, pricing and promotions.",
    "strategy": "Occasion sets, gift wrap clarity and margin-modelled seasonal offers.",
    "result": "Healthier average order value without blanket discounting.",
    "metrics": [
      {
        "value": "Healthier",
        "label": "Order value"
      },
      {
        "value": "Clearer",
        "label": "Gift offer"
      },
      {
        "value": "Steadier",
        "label": "Margin"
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
    <div className="nth-card-head">
      <span className="nth-tile nth-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="nth-list-card">
      <div className="nth-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function NotOnTheHighStreetSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero nth-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Not On The High Street Seller Management</Pill>
              <h1>Not On The High Street Seller Management for Small Creative Businesses</h1>
              <p className="lead">Not On The High Street is a curated UK marketplace built around small creative businesses and gifts with a story: personalised jewellery, prints, homeware, food and drink, baby and wedding pieces, and thoughtful presents shoppers would not find in a chain store. Sellers are selected, not simply registered, and the customer is usually buying for someone else, often against a deadline. We build the application, the product pages and the peak plan around occasion, recipient, personalisation and delivery date — the four things that decide whether a gift is bought at all.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row nth-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Not On The High Street audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="nth-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping wet clay on a pottery wheel in a small studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="nth-hero-stats">
                {heroStats.map((s) => (
                  <div className="nth-hero-stat" key={s.label}>
                    <span className="nth-hero-stat-icon">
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
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Not On The High Street seller challenges we solve</h2>
            <p className="lead">Not On The High Street rewards brands that fit its customers and can meet its service standards. Most stalled sellers have a readiness, catalogue or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="nth-prob-grid">
            {problems.map((pr) => (
              <article className="nth-prob-card" key={pr.title}>
                <span className="nth-tile nth-tile-orange nth-tile-lg">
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
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Not On The High Street services</h2>
            <p className="lead">Eight services covering the whole Not On The High Street operation. Readiness, catalogue depth and fulfilment capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="nth-services-grid">
            {services.map((sv) => (
              <article className="nth-service-card" key={sv.num}>
                <p className="nth-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="nth-closing">Selling elsewhere in the UK too? See <Link href="/platforms/">all platforms we support</Link> for the wider picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and dispatch and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="nth-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Not On The High Street.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because Not On The High Street standards and comparison with established ranges both judge the listing before the shopper does.</p>
          </div>
          <div className="nth-ops-grid">
            {catalogCards.map((c) => (
              <article className="nth-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nth-closing">On many ranges we review, most listings never properly explain personalisation options, character limits, production time, gift message and last order dates. Fixing that is usually free conversion and fewer complaints.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Not On The High Street search &amp; organic visibility</h2>
            <p className="lead">Not On The High Street discovery mixes site search, category browsing, campaigns and seasonal moments. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="nth-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Not On The High Street advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Not On The High Street centre on campaigns, seasonal events and featured visibility where eligible. Timing them to the UK calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="nth-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront when your line sits beside established Not On The High Street ranges. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="nth-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="nth-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="nth-bullets-card">
            <div className="nth-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="nth-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section nth-page nth-navy">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Not On The High Street, clarity, price and trust do much of the selling.</p>
          </div>
          <div className="nth-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="nth-journey-item">
                <h4 className="nth-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nth-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nth-conv-grid">
            {conversionCards.map((c) => (
              <article className="nth-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list nth-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="nth-closing nth-closing-navy">Trust here is specific: maker story, reviews and a delivery promise that lands before the occasion. Building that into every listing is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; seasonal peaks</h2>
            <p className="lead">The calendar concentrates around Valentine's Day, Mother's Day, Father's Day, wedding season, back to school and the long Christmas peak. Planning range, stock and capacity around them decides a large share of the year.</p>
          </div>
          <div className="nth-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="nth-timeline-item">
                <h4 className="nth-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right nth-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="nth-ops-grid">
            {campaignCards.map((c) => (
              <article className="nth-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="nth-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Mother's Day and Christmas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Not On The High Street growth process</h2>
            <p className="lead">Six steps. Readiness, category fit and catalogue quality sit at the front, because nothing else can start until products are accepted, compliant and shoppable.</p>
          </div>
          <div className="nth-steps-grid">
            {steps.map((st) => (
              <article className="nth-step-card" key={st.num}>
                <p className="nth-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="nth-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Not On The High Street services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="nth-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`nth-compare-row${i % 2 === 1 ? " nth-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Not On The High Street</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="nth-why-grid">
            {whyUs.map((w) => (
              <article className="nth-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Not On The High Street results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for personalised jewellery, prints, homeware, hampers, baby, wedding and keepsake gifts in the UK — directional outcomes, not guaranteed results. Full write-ups on the case studies page.</p>
          </div>
          <div className="nth-case-grid">
            {cases.map((c) => (
              <article className="nth-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="nth-case-sub">{c.sub}</p>
                <Image className="nth-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="nth-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="nth-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="nth-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="nth-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="nth-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="nth-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="nth-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row nth-case-btns">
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
      <section className="section nth-page">
        <div className="container">
          <div className="nth-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Not On The High Street FAQs</h2>
            <p className="lead">Eight questions that come up in most Not On The High Street conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section nth-page final-cta-blue nth-cta">
        <div className="container">
          <h2>Find out what your brand could do on Not On The High Street</h2>
          <p className="lead">Book a Not On The High Street audit. We will review readiness, category fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row nth-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Not On The High Street audit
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

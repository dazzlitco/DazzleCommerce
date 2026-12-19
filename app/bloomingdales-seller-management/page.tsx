import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Bloomingdale's Seller Management | Curated Luxury Marketplace US",
  description: "Bloomingdale's seller management for approved luxury and premium brands: curation and brand approval, editorial presentation, pricing integrity, fulfilment and returns in the United States.",
  alternates: { canonical: "https://dazzlecommerce.com/bloomingdales-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/bloomingdales-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Bloomingdale's Seller Management | Curated Luxury Marketplace US",
    description: "Bloomingdale's seller management for approved luxury and premium brands: curation and brand approval, editorial presentation, pricing integrity, fulfilment and returns in the United States.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bloomingdale's Seller Management | Curated Luxury Marketplace US",
    description: "Bloomingdale's seller management for approved luxury and premium brands: curation and brand approval, editorial presentation, pricing integrity, fulfilment and returns in the United States.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can you get us listed on Bloomingdale's?",
    "a": "We can prepare and present a brand properly; we cannot promise a listing, and you should walk away from anyone who does. The marketplace is curated, categories have merchant owners, and fit, positioning, distribution and timing are their call."
  },
  {
    "q": "What kind of brand is approved?",
    "a": "Generally premium and luxury brands whose price, distribution and presentation sit comfortably beside the existing assortment — and who can meet US fulfilment, returns and service standards. A great value brand is still the wrong brand here."
  },
  {
    "q": "We sell the same lines discounted elsewhere. Is that a problem?",
    "a": "Usually, yes. Luxury curation depends on pricing integrity, and a range permanently on promotion on general marketplaces undermines both approval and full-price sell-through. Separate assortments or disciplined distribution come first."
  },
  {
    "q": "How do fees generally work?",
    "a": "Typically category-dependent commission or negotiated commercial terms, plus fulfilment, premium packaging, returns inspection, markdown exposure and any co-op or promotional contribution. Model full-price sell-through, not gross merchandise value."
  },
  {
    "q": "Do we need a US entity?",
    "a": "Expect US-facing requirements — entity or importer of record, tax documentation, US returns handling and customer service in US hours are the usual shape of it. Confirm the current seller requirements before committing inventory; we will map them in the audit."
  },
  {
    "q": "What about jewellery, beauty and materials claims?",
    "a": "Gold content, stone treatments, leather, fur and exotic materials, and cosmetics ingredients all carry FTC and state rules, and Proposition 65 can apply in California. Claims must be exact; luxury copy is not a licence to embellish."
  },
  {
    "q": "Is this the same as selling in Bloomingdale's stores?",
    "a": "No. Marketplace selling online is a different agreement from wholesale placement in physical stores, with different buyers, economics and obligations. One can support the other over time, but neither guarantees the other."
  },
  {
    "q": "Should we be on Nordstrom and Saks as well?",
    "a": "Often, eventually — but assortment and pricing must be planned across them, because luxury partners notice each other. We would rather launch one door beautifully than three doors identically and thinly."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gem",
    "value": "Curated luxury",
    "label": "Approval, not sign-up"
  },
  {
    "icon": "fa-solid fa-bag-shopping",
    "value": "Designer company",
    "label": "Judged by your neighbours"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Loyallists",
    "label": "Loyalty shoppers with expectations"
  },
  {
    "icon": "fa-solid fa-flag-usa",
    "value": "United States",
    "label": "Entity, tax and service levels"
  }
];

const heroChecks = [
  "Bloomingdale's marketplace is curated: brands are approved for fit, positioning and presentation, and nobody — us included — can promise you a listing",
  "Your neighbours are the benchmark: imagery, copy, packaging and delivery that look fine on a general marketplace look thin beside designer fashion, fine jewellery and beauty counters",
  "Pricing integrity matters more than promotion — a brand discounted everywhere else is a brand a luxury department store has little reason to carry"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Approval assumed",
    "body": "A catalogue built before a merchant has said yes."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Discounted everywhere else",
    "body": "Full price here, permanent promotion one search away."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Marketplace imagery",
    "body": "Flat packshots beside editorial designer photography."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Borrowed luxury language",
    "body": "Materials and origin implied rather than stated."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Thin size and fit data",
    "body": "Considered purchases abandoned over a missing measurement."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Ordinary packaging",
    "body": "A four-figure piece arriving like a phone case."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Slow, silent delivery",
    "body": "Loyallist expectations met with warehouse tracking."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as abuse",
    "body": "High-value returns handled without inspection or grace."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Sale-season panic",
    "body": "Markdowns improvised against the store's own calendar."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "No US operating base",
    "body": "Tax, returns and service improvised from abroad."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Identical doors",
    "body": "The same thin range on every luxury site at once."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Gifting ignored",
    "body": "December shoppers offered no box, note or certainty."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Bloomingdale's Brand Approval & Account Management",
    "body": "Positioning, assortment and the approval file, then the merchant rhythm once a brand is accepted.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Luxury Catalogue & Product Data",
    "body": "Materials, fit, dimensions, origin and care for fashion, jewellery, beauty and home."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Bloomingdale's SEO & Discovery",
    "body": "Designer, occasion and silhouette search, category placement and filter completeness.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Retail Media",
    "body": "Loyallist and seasonal moments where eligible, without training shoppers to wait for a code.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Collections & Gifting Management",
    "body": "Spring, fall, occasion and holiday ranges planned to a department-store calendar."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Editorial Photography & Creative",
    "body": "Imagery and copy that hold their own beside designer counters.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Fit certainty, sets and gifting that raise value without cheapening it.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Luxury Expansion",
    "body": "Full-price sell-through by line, plus a considered route across luxury doors.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Demand research in the words luxury department-store shoppers actually use — designer names, occasion, silhouette, material and size",
      "Competitor range, price architecture and presentation analysis across designer and contemporary fashion, fine and fashion jewellery, beauty, shoes, handbags and home",
      "Gatekeeping mapped before work starts: brand approval, category fit and presentation standards set by the merchant team"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles that put brand, product and the deciding detail first, without keyword stuffing",
      "Complete product data: materials and composition, fit and sizing, dimensions, origin, care and what arrives in the box",
      "Fit, scale and what is — and is not — included, stated before purchase",
      "Copy written for a curated luxury department store, not pasted from a general marketplace feed"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Variants grouped by size, colour and material the way shoppers filter and compare",
      "Category placement matched to how Bloomingdale's organises designer and contemporary fashion, fine and fashion jewellery, beauty, shoes, handbags and home",
      "Core lines, seasonal pieces and sets kept distinct rather than merged",
      "Dead, duplicate and out-of-season listings retired on a documented cycle"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Sell-through, returns and full-price sell-through tracked line by line",
      "Return and review reasons feeding size, colour and description fixes",
      "Price and availability changes rolled out everywhere at once",
      "A standing review cycle, so the catalogue never quietly rots"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — brand approval, category fit and presentation standards set by the merchant team, range presentation and the trading calendar",
    "Catalogue, imagery and attribute maintenance included",
    "Pricing watched against the brand's own boutique, rival luxury department stores and full-price designer platforms"
  ],
  [
    "Customer care coordination in the tone luxury department-store shoppers expect from a curated luxury department store",
    "Dispatch and delivery monitoring: fast, tracked US delivery in packaging worthy of the price, with gift expectations in December",
    "Returns handled with root-cause tracking — considered, high-value returns where condition, tags and authenticity are checked"
  ],
  [
    "Promotion and holiday gifting maintenance, planned rather than improvised",
    "Reporting on full-price sell-through, returns and net margin after every deduction",
    "Optimization queued weekly and prioritised by revenue and risk"
  ]
];

const organicLists: string[][] = [
  [
    "Search terms drawn from designer names, occasion, silhouette, material and size",
    "Titles and attributes built for Bloomingdale's filters, not generic SEO",
    "Attribute completeness, which quietly decides filter visibility"
  ],
  [
    "Category placement and variant structure done properly",
    "Imagery treated as a click-through factor, not decoration",
    "Ratings and reviews earned without incentives that break the rules"
  ],
  [
    "Price judged against the brand's own boutique, rival luxury department stores and full-price designer platforms, delivery and returns included",
    "Content refreshed ahead of holiday gifting",
    "Competitor tracking across Nordstrom, Saks, Neiman Marcus, Farfetch and your own boutique"
  ]
];

const paidLists: string[][] = [
  [
    "Offer construction by margin, stock depth and slow full-price sell-through and markdown pressure",
    "Sponsored or featured visibility where the platform offers it and your category is eligible",
    "Sets and attachments that raise basket value without cheapening the brand"
  ],
  [
    "Timing built around spring and fall collections, Friends and Family and Loyallist moments, holiday gifting, wedding and occasion season and the sale periods in between",
    "Creative and copy prepared for each moment, not recycled",
    "Launch support separated from always-on trading"
  ],
  [
    "Discount depth modelled against commission or commercial terms, freight and considered, high-value returns where condition, tags and authenticity are checked",
    "Budget split honestly across Bloomingdale's and Nordstrom, Saks, Neiman Marcus, Farfetch and your own boutique",
    "Promotion measured on net margin and repeat behaviour, not gross orders"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, complaints and service signals monitored with an escalation route",
    "Listing status — anything flagged, suppressed or out of step with US entity and sales-tax handling, FTC labelling and pricing rules, jewellery and materials claims, cosmetics rules and Proposition 65 where it applies",
    "Dispatch, tracking and delivery performance"
  ],
  [
    "Returns tracking with cause analysis: considered, high-value returns where condition, tags and authenticity are checked",
    "Stock depth and slow full-price sell-through and markdown pressure monitored before they become write-offs",
    "Pricing watched against the brand's own boutique, rival luxury department stores and full-price designer platforms"
  ],
  [
    "Compliance maintenance: US entity and sales-tax handling, FTC labelling and pricing rules, jewellery and materials claims, cosmetics rules and Proposition 65 where it applies",
    "Calendar awareness across spring and fall collections, Friends and Family and Loyallist moments, holiday gifting, wedding and occasion season and the sale periods in between",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/jwl-acquisition.webp",
    "alt": "Pearl necklace on a black bust beside a perfume bottle",
    "title": "Fine jewellery"
  },
  {
    "img": "/images/dub-ind-jewelry.webp",
    "alt": "Gold chains and bracelets on black busts and trays",
    "title": "Gold and materials"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "title": "Beauty counters"
  },
  {
    "img": "/images/conversion-rate-optimization-luxury-comforts.webp",
    "alt": "Green sectional sofa and red curtains in a bright living room",
    "title": "Luxury home"
  },
  {
    "img": "/images/jwl-insight-retention.webp",
    "alt": "Gold pendant necklace on a white bust with soft flowers",
    "title": "Pendants and gifting"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bangles hanging above cushions with bracelets",
    "title": "Bangles and sets"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on hessian",
    "title": "Packaging and gifting"
  },
  {
    "img": "/images/bty-insight-seo.webp",
    "alt": "Skincare bottles on round glass and gold tables",
    "title": "Skincare presentation"
  }
];

const creativeLists: string[][] = [
  [
    "Editorial on-model imagery with true colour and drape",
    "Material and craftsmanship close-ups: stitching, stones, hardware",
    "Scale and worn-size references for jewellery and bags",
    "What-arrives-in-the-box and gift packaging shots"
  ],
  [
    "Occasion and holiday campaign creative",
    "Beauty shade and texture imagery that matches the counter",
    "Home pieces styled in a room, at honest scale",
    "Short movement clips for dresses, shoes and jewellery"
  ]
];

const journeyLabels = [
  "Occasion or designer",
  "Compare the neighbours",
  "Fit and materials",
  "Buy with confidence"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price set against the brand's own boutique, rival luxury department stores and full-price designer platforms",
      "Core lines beside seasonal and set offers in designer and contemporary fashion, fine and fashion jewellery, beauty, shoes, handbags and home",
      "Promotion depth planned, never panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives comparison in a curated luxury department store",
      "Materials and composition, fit and sizing, dimensions, origin, care and what arrives in the box in plain sight",
      "Honest availability, especially in peak"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Authenticity, materials and origin stated plainly, with no borrowed designer language",
      "Fit, materials and limitations stated before purchase",
      "Delivery and returns promises you can actually keep"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Ranges luxury department-store shoppers come back for, season after season",
      "Newness and replenishment timed to the calendar",
      "Loyalty built on fit and availability, not only discounts"
    ]
  }
];

const campaignTimeline = [
  "Approval",
  "Assortment",
  "Catalogue ready",
  "Collection launch",
  "Gifting peak",
  "Sale & review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Luxury Department-Store Calendar",
    "items": [
      "Spring and fall collections, Friends and Family and Loyallist moments, holiday gifting, wedding and occasion season and the sale periods in between",
      "Ranges built around each moment rather than one range stretched across the year",
      "Stock and carrier capacity planned against holiday gifting"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offers with modelled net margin and slow full-price sell-through and markdown pressure in the numbers",
      "Markdown cadence by line, with an exit before the season turns",
      "Price monitoring against the brand's own boutique, rival luxury department stores and full-price designer platforms during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Visibility scaled only where eligible and worthwhile",
      "Imagery and copy refreshed ahead of peak",
      "New lines introduced inside existing traffic, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after terms, freight and considered, high-value returns where condition, tags and authenticity are checked",
      "Repeat behaviour from event buyers",
      "Learnings fed into the next season while they are still true"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Brand fit, distribution, pricing integrity, presentation and US readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Assortment gaps and neighbouring brands, plus a model with commission, fulfilment, returns and markdown in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around collections, Loyallist moments and gifting, with doors sequenced deliberately."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Catalogue, materials data and editorial imagery raised to the floor you are joining."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Eligible seasonal and loyalty visibility, priced for full-price sell-through."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Service, returns and sell-through reviewed weekly, then categories or doors where the brand has earned them."
  }
];

const fitRows = [
  {
    "goal": "Find out if we belong here",
    "fit": "An honest curation and distribution review before any catalogue spend."
  },
  {
    "goal": "Prepare an approval file",
    "fit": "Positioning, assortment, pricing integrity and presentation in merchant language."
  },
  {
    "goal": "Raise presentation",
    "fit": "Editorial imagery, materials data and copy beside designer neighbours."
  },
  {
    "goal": "Protect full price",
    "fit": "Assortment and promotion discipline across every door you sell through."
  },
  {
    "goal": "Win holiday gifting",
    "fit": "Boxes, notes, cut-offs and stock ready before December decides."
  },
  {
    "goal": "Reduce high-value returns",
    "fit": "Fit, scale and materials certainty before purchase."
  },
  {
    "goal": "Build a US operation",
    "fit": "Entity, tax, fulfilment and returns mapped to seller requirements."
  },
  {
    "goal": "Expand across luxury doors",
    "fit": "One governed catalogue, sequenced rather than sprayed."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-basket-shopping",
    "title": "Luxury-First Thinking",
    "body": "We start from curation and neighbours, then build the marketing inside them."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "A listing is never ours to promise, and we say so in the first conversation."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Catalogue Discipline",
    "body": "Materials, origin and fit treated as legal data, not adjectives."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Service, packaging and returns monitored like a merchant would."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Collections and gifting planned while stock can still be made."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Full-price sell-through and return causes drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after commission, fulfilment and markdown."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Luxury doors and your own boutique from one governed catalogue."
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
    "name": "Fine jewellery brand",
    "sub": "Bloomingdale's — jewellery",
    "img": "/images/ind-ind-jewelry.webp",
    "alt": "Glass case of gemstone necklaces, rings and earrings on black stands",
    "gallery": "Materials and scale",
    "challenge": "Beautiful pieces with vague gold and stone copy and no worn scale.",
    "services": "Approval file, product data and editorial imagery.",
    "strategy": "Exact materials claims, on-body scale and gift packaging as standard.",
    "result": "Fewer questions, steadier full-price trading.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Returns"
      },
      {
        "value": "Higher",
        "label": "Full-price share"
      },
      {
        "value": "Stronger",
        "label": "Gifting"
      }
    ]
  },
  {
    "name": "Luxury home range",
    "sub": "Bloomingdale's — home",
    "img": "/images/ecommerce-seo-luxury-comforts.webp",
    "alt": "Cream sofa, wooden coffee table and lamp in a sunlit living room",
    "gallery": "Room-scale presentation",
    "challenge": "Furniture photographed like warehouse stock, dimensions buried.",
    "services": "Creative, catalogue and delivery promises.",
    "strategy": "Styled rooms, honest scale and white-glove expectations set clearly.",
    "result": "Considered purchases made with less hesitation.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Scale"
      },
      {
        "value": "Fewer",
        "label": "Refusals"
      },
      {
        "value": "Larger",
        "label": "Basket"
      }
    ]
  },
  {
    "name": "Contemporary accessories brand",
    "sub": "Bloomingdale's — accessories",
    "img": "/images/jwl-insight-seo.webp",
    "alt": "Gold rings displayed on rows of beige cones",
    "gallery": "Distribution discipline",
    "challenge": "The same lines permanently promoted on general marketplaces.",
    "services": "Assortment separation and pricing integrity.",
    "strategy": "An exclusive-leaning range here, clearance kept elsewhere and quiet.",
    "result": "A brand a merchant could defend internally.",
    "metrics": [
      {
        "value": "Protected",
        "label": "Full price"
      },
      {
        "value": "Cleaner",
        "label": "Distribution"
      },
      {
        "value": "Healthier",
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
    <div className="bld-card-head">
      <span className="bld-tile bld-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bld-list-card">
      <div className="bld-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BloomingdalesSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bld-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Bloomingdale's Seller Management</Pill>
              <h1>Bloomingdale's Seller Management for Brands That Belong Beside the Designers</h1>
              <p className="lead">Bloomingdale's is American luxury department-store retail with a curated marketplace attached, not an open shelf with a famous name. Shoppers arrive for designers, occasions, beauty counters and gifts, and they judge an unfamiliar brand by the company it keeps. Approval is earned, presentation is compared and pricing integrity is noticed. We prepare brands for that scrutiny — and tell you plainly when another door fits better.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bld-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bloomingdale's audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bld-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-gifting.webp"
                  alt="Rings and a necklace on a bust inside a lit glass jewellery case"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bld-hero-stats">
                {heroStats.map((s) => (
                  <div className="bld-hero-stat" key={s.label}>
                    <span className="bld-hero-stat-icon">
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
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Bloomingdale's seller challenges we solve</h2>
            <p className="lead">Most brands that stall here were never refused on product. They were refused, or ignored, on distribution, discounting and presentation that did not belong beside the designers.</p>
          </div>
          <div className="bld-prob-grid">
            {problems.map((pr) => (
              <article className="bld-prob-card" key={pr.title}>
                <span className="bld-tile bld-tile-orange bld-tile-lg">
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
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Bloomingdale's services</h2>
            <p className="lead">Eight services in the order a merchant team will judge you: approval and assortment, catalogue and materials, then discovery, gifting and full-price sell-through.</p>
          </div>
          <div className="bld-services-grid">
            {services.map((sv) => (
              <article className="bld-service-card" key={sv.num}>
                <p className="bld-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bld-closing">Selling through other luxury doors too? See <Link href="/platforms/">all platforms we support</Link> for the wider, door-by-door picture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Curated-marketplace account management</h2>
            <p className="lead">Daily operations at department-store standard — packaging, delivery promises, gracious high-value returns and service in US hours.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bld-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with a curation gate in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalogue optimization</h2>
            <p className="lead">Materials, fit, dimensions, origin and care are the listing. In luxury, missing data reads as something to hide.</p>
          </div>
          <div className="bld-ops-grid">
            {catalogCards.map((c) => (
              <article className="bld-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bld-closing">On many premium ranges we review, the measurements and materials live in a line sheet nobody published. Putting them in the listing is the cheapest luxury upgrade there is.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Bloomingdale's search &amp; organic visibility</h2>
            <p className="lead">Discovery mixes designer search, occasion browsing, category filters and loyalty moments. You are found by fit with the assortment, not by keyword volume.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bld-closing">Department-store search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Bloomingdale's promotions &amp; paid growth</h2>
            <p className="lead">Promotional levers exist where categories are eligible, and the store's own calendar governs them. The skill is selling at full price between the events.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bld-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page, always inside pricing-integrity rules.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; editorial creative</h2>
            <p className="lead">Imagery must survive being placed next to a designer campaign. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="bld-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bld-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bld-bullets-card">
            <div className="bld-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bld-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bld-page bld-navy">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; basket performance optimization</h2>
            <p className="lead">You do not control checkout or the loyalty programme, so conversion is upstream: fit certainty, exact materials, gift readiness and stock in the right sizes.</p>
          </div>
          <div className="bld-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bld-journey-item">
                <h4 className="bld-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bld-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bld-conv-grid">
            {conversionCards.map((c) => (
              <article className="bld-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bld-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bld-closing bld-closing-navy">A gift bought with certainty in December is worth more than a discount bought in January. Fit, boxes and cut-offs quietly out-earn promotion.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Operations, service &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Delivery, packaging, returns condition and pricing integrity affect standing far more than a star rating.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Collections, Loyallists &amp; gifting peaks</h2>
            <p className="lead">Spring and fall collections, Friends and Family and Loyallist moments, occasion season and holiday gifting — planned with stock and boxes ready.</p>
          </div>
          <div className="bld-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bld-timeline-item">
                <h4 className="bld-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bld-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bld-ops-grid">
            {campaignCards.map((c) => (
              <article className="bld-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bld-closing">Holiday gifting is won on stock, packaging and delivery promises prepared in summer, not on creative invented in November.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Bloomingdale's growth process</h2>
            <p className="lead">Six steps, with curation deliberately first. Photographing a range a merchant has not approved is money in the wrong order.</p>
          </div>
          <div className="bld-steps-grid">
            {steps.map((st) => (
              <article className="bld-step-card" key={st.num}>
                <p className="bld-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bld-closing">Promoting an unapproved or over-distributed brand harder only gets it noticed for the wrong reasons. Curation comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Bloomingdale's services by business goal</h2>
            <p className="lead">Start from the outcome: an honest fit verdict, an approval file, or full-price sell-through on a range already trading.</p>
          </div>
          <div className="bld-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bld-compare-row${i % 2 === 1 ? " bld-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Bloomingdale's</h2>
            <p className="lead">Eight reasons you can check. Ask us which brands we would talk out of applying, and why — that answer tells you more than a portfolio.</p>
          </div>
          <div className="bld-why-grid">
            {whyUs.map((w) => (
              <article className="bld-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Bloomingdale's results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for jewellery, home and accessories — directional outcomes only, never guaranteed approval, listing or sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="bld-case-grid">
            {cases.map((c) => (
              <article className="bld-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bld-case-sub">{c.sub}</p>
                <Image className="bld-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bld-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bld-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bld-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bld-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bld-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bld-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bld-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bld-case-btns">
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
      <section className="section bld-page">
        <div className="container">
          <div className="bld-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Bloomingdale's FAQs</h2>
            <p className="lead">Eight questions that come up in most Bloomingdale's conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bld-page final-cta-blue bld-cta">
        <div className="container">
          <h2>Find out whether your brand belongs on this floor</h2>
          <p className="lead">Book a Bloomingdale's audit. We will review brand fit, distribution and pricing integrity, presentation, materials data and US readiness, and tell you whether to apply, what to fix first and which door to try instead if the answer is no — whether or not you hire us.</p>
          <div className="btn-row bld-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Bloomingdale's audit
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

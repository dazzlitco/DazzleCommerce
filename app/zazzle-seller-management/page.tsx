import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zazzle Seller Management Agency | Custom Gifts & Print-on-Demand Growth",
  description: "Zazzle seller management for designers and gift brands: customisable product design, template quality, occasion-led discovery, royalty pricing and seasonal collections.",
  alternates: { canonical: "https://dazzlecommerce.com/zazzle-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zazzle-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zazzle Seller Management Agency | Custom Gifts & Print-on-Demand Growth",
    description: "Zazzle seller management for designers and gift brands: customisable product design, template quality, occasion-led discovery, royalty pricing and seasonal collections.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zazzle Seller Management Agency | Custom Gifts & Print-on-Demand Growth",
    description: "Zazzle seller management for designers and gift brands: customisable product design, template quality, occasion-led discovery, royalty pricing and seasonal collections.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do Zazzle royalties actually work?",
    "a": "Zazzle manufactures, ships and supports each personalised order, and the designer earns a royalty — generally a percentage you influence through pricing, within the platform's current terms and product base prices. Earnings are a share, not the retail price, so we model royalty per sale by product before setting prices or planning spend. Exact mechanics change, so we work from current published terms."
  },
  {
    "q": "Do I keep the rights to my designs?",
    "a": "Generally yes — you retain copyright and grant the platform a licence to reproduce designs on products it sells. We review the current designer terms with you before uploading a valuable library, especially if you license the same work elsewhere."
  },
  {
    "q": "Can anyone open a Zazzle store?",
    "a": "Designers can generally join and publish, but visibility is earned through search relevance, template quality and shopper favourites. Being listed is not the same as being found for 'personalised wedding invitation'."
  },
  {
    "q": "Why do my products get views but no sales?",
    "a": "Usually personalisation friction: fields that are hard to edit, defaults that look broken, or previews that never show a finished personalised example. Shoppers came to make it theirs; if that feels risky, they leave."
  },
  {
    "q": "Should I publish every colour variant?",
    "a": "Rarely. Variant spam splits search signals and makes the store look automated. A curated set of strong variants, properly tagged, usually out-earns hundreds of duplicates."
  },
  {
    "q": "Who handles production, shipping and returns?",
    "a": "Zazzle does, as the print-on-demand manufacturer for those orders. Your job is design, templates and audience — plus honest expectations about made-to-order timelines for occasion deadlines."
  },
  {
    "q": "Who owns the store and design library?",
    "a": "You do, always. The store, designs and royalty history sit with you. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Zazzle alongside Etsy and my own store?",
    "a": "Yes. One design library can serve several print-on-demand and retail channels, with pricing planned so channels do not undercut each other. See our Etsy and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-gift",
    "value": "Occasion-led",
    "label": "Gift demand"
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "value": "Customisable",
    "label": "Template design"
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "value": "Higher",
    "label": "Product discovery"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Steadier",
    "label": "Royalty income"
  }
];

const heroChecks = [
  "Honest royalty maths first: earnings are a royalty share on products Zazzle makes and ships, so design volume, product mix and price points decide income",
  "Templates built for personalisation — editable text, photo placeholders and sensible defaults — because that is what Zazzle shoppers are buying",
  "Collections organised by occasion and recipient, the way gift buyers actually search, not by upload date"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-pen",
    "title": "No personalisation fields",
    "body": "Designs shoppers cannot customise, on a platform whose whole promise is making it personal."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Occasion keywords missing",
    "body": "Titles that describe the artwork but never mention wedding, baby shower, graduation or retirement."
  },
  {
    "icon": "fa-solid fa-copy",
    "title": "Variant spam",
    "body": "The same design in forty colours with identical tags, splitting search signals and looking like a catalogue dump."
  },
  {
    "icon": "fa-solid fa-coins",
    "title": "Royalty maths ignored",
    "body": "Prices and product choices set without modelling what the royalty share pays per sale."
  },
  {
    "icon": "fa-solid fa-font",
    "title": "Template text that breaks",
    "body": "Default wording, fonts and photo placeholders that look wrong the moment a shopper edits them."
  },
  {
    "icon": "fa-solid fa-images",
    "title": "Weak product presentation",
    "body": "Flat previews beside styled gift photography, losing the click in every grid."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Occasions missed",
    "body": "Mother's Day, graduation and holiday collections published after shoppers have ordered."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No collection structure",
    "body": "A store shoppers cannot browse by occasion, recipient or theme, so baskets stay at one item."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No bestseller focus",
    "body": "Proven designs never extended into matching suites — invitation, thank-you card, favour tag."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "No audience of your own",
    "body": "Discovery left entirely to on-site search, with no social or email traffic to the store."
  },
  {
    "icon": "fa-solid fa-scale-balanced",
    "title": "Rights and licensing gaps",
    "body": "Uncertainty about platform licence scope versus rights the designer keeps."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Quality never sampled",
    "body": "Print, paper and colour never checked in hand before scaling a collection."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Zazzle Store Management",
    "body": "Store setup, collection architecture and the weekly publishing rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Product & Template Management",
    "body": "Editable fields, defaults and product variants built so personalisation works first time."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Zazzle SEO & Discovery",
    "body": "Keyword research for occasions, recipients and relationships shoppers search by.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions & Off-Site Traffic",
    "body": "Sale-event readiness plus Pinterest, social and email traffic for occasion collections.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion Calendar Planning",
    "body": "Weddings, holidays, graduation and back-to-school collections ready before demand peaks."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Design & Creative Direction",
    "body": "Template typography, photo placeholders and product placement checked across formats.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Matching suites and collection structure that turn one card into a full occasion set.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Royalty Analytics & Expansion",
    "body": "Royalty by design, occasion and product, plus a route into adjacent print-on-demand channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword research from occasion and recipient search behaviour",
      "Competitor designer and trending-theme analysis",
      "Wedding, holiday and life-event demand mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with occasion, recipient and product up front",
      "Tags covering theme, colour, relationship and event",
      "Descriptions explaining what can be personalised",
      "Collection copy that sells the matching suite"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections grouped by occasion and recipient",
      "Suites linked — invitation, RSVP, thank-you, favour",
      "Variants handled so designs do not compete with themselves",
      "Seasonal collections separated from evergreen work"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Royalty tracking by design and product type",
      "Underperformers re-tagged, re-templated or retired",
      "Bestsellers extended into suites and new formats",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Store management — banner, collections and featured suites",
    "Publishing cadence planned around the occasion calendar",
    "Title and tag maintenance as search trends shift"
  ],
  [
    "Template quality checks — editable fields, fonts and defaults",
    "Product variant reviews so designs suit each format",
    "Sample ordering and print-quality spot checks"
  ],
  [
    "Sale and promotion calendar maintenance",
    "Royalty reporting by design, occasion and product",
    "Optimization queue prioritised by royalty impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from gift-buyer search behaviour",
    "Title optimization with occasion and recipient terms up front",
    "Tag completeness across theme, colour and relationship"
  ],
  [
    "Category and collection placement done properly",
    "Preview quality as a click-through factor in grids",
    "Favourites and store-follower signals kept healthy"
  ],
  [
    "Price position against comparable designer stores",
    "Occasion collections refreshed ahead of peak",
    "Competitor tracking across print-on-demand marketplaces"
  ]
];

const paidLists: string[][] = [
  [
    "Sale-event readiness with hero suites merchandised first",
    "Pinterest and social content built around occasions",
    "Email drops for new collections, timed to the calendar"
  ],
  [
    "Campaign timing built around holidays and wedding season",
    "Creative showing personalised examples, not blank templates",
    "Launch support separated from evergreen store activity"
  ],
  [
    "Spend modelled against royalty earned, not order value",
    "Channel split across Zazzle and your own store",
    "Promotion measured on royalty income, not headline sales"
  ]
];

const healthLists: string[][] = [
  [
    "Product status — removed, flagged or disabled listings",
    "Template and personalisation function checks",
    "Royalty statements reconciled against sales"
  ],
  [
    "Bestseller suites kept complete and current",
    "Tag performance and search visibility tracking",
    "Price and royalty monitoring across product types"
  ],
  [
    "Licence and rights records maintained per design",
    "Occasion and sale calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-tile-variation.webp",
    "alt": "A set of product variations arranged side by side",
    "title": "Colour & style variations"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands crafting a handmade item at a workbench",
    "title": "Made-to-order process"
  },
  {
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Seasonal handmade goods arranged in warm autumn tones",
    "title": "Seasonal gift collections"
  },
  {
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "Elegant jewellery pieces presented on a soft background",
    "title": "Personalised jewellery gifts"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold jewellery displayed on a dark surface",
    "title": "Gift-ready presentation"
  },
  {
    "img": "/images/aus-ind-jewelry.webp",
    "alt": "Delicate necklaces and earrings laid out for display",
    "title": "Occasion jewellery edit"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Beauty products merchandised on bright retail shelving",
    "title": "Gift set merchandising"
  },
  {
    "img": "/images/fsh-hero.webp",
    "alt": "A fashion editorial scene with styled clothing",
    "title": "Apparel customisation"
  }
];

const creativeLists: string[][] = [
  [
    "Editable text and photo fields tested like a shopper",
    "Realistic personalised examples in every preview",
    "Typography that survives names of any length",
    "Suite banners that sell the full occasion set"
  ],
  [
    "Seasonal campaign creative for sale events",
    "Pinterest-first pins for wedding and holiday suites",
    "Designer story and process content for the store page",
    "Short clips showing personalisation in action"
  ]
];

const journeyLabels = [
  "Occasion search",
  "Product page",
  "Personalise",
  "Matching suite"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Royalty-aware pricing by product type",
      "Collections built around occasions and recipients",
      "Sale participation planned, not automatic"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Previews that survive grid comparison",
      "Personalised examples shown, not blank templates",
      "Sizes, paper and formats explained clearly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Print quality verified with samples",
      "Designer story and consistent style",
      "Honest made-to-order delivery expectations"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "New suites followers return for",
      "Matching products that complete the occasion",
      "Seasonal drops that reward repeat gift buyers"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Design suite",
  "Template & tag",
  "Collection launch",
  "Occasion peak",
  "Post-season"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion Calendar",
    "items": [
      "Weddings, holidays and life events planned ahead",
      "Collections built around seasonal themes and palettes",
      "Publishing deadlines set before demand, not during it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Sale participation modelled on royalty impact",
      "Hero suites merchandised ahead of events",
      "Price monitoring across print-on-demand rivals"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Pinterest and social traffic scaled for occasion windows",
      "Preview and title refresh ahead of peak",
      "New suite support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Season",
    "items": [
      "Royalty income after discounts, by collection",
      "Repeat-buyer quality from occasion shoppers",
      "Learnings fed into the next occasion plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Store structure, template quality, tagging, product mix, pricing and royalty history. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Occasion keyword research, competitor designer analysis, plus a royalty model by product type."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month occasion plan with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix templates, tags and collections before pushing promotion."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Sale events and off-site traffic timed to occasions, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Royalties and discovery monitored weekly, then scaling — more suites, or adjacent print-on-demand channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a designer store properly",
    "fit": "Store setup — collections, template standards and first occasion suites."
  },
  {
    "goal": "Fix products that get no sales",
    "fit": "Template rebuild plus occasion titles, tags and placement."
  },
  {
    "goal": "Improve discovery",
    "fit": "Zazzle SEO plus preview quality and collection structure."
  },
  {
    "goal": "Increase royalty per sale",
    "fit": "Product-mix and pricing review modelled on actual royalty share."
  },
  {
    "goal": "Win wedding or holiday season",
    "fit": "Suites, sale readiness and off-site traffic planned ahead."
  },
  {
    "goal": "Sell complete suites",
    "fit": "Matching-product merchandising across each occasion."
  },
  {
    "goal": "Clean up a bloated catalogue",
    "fit": "Curation — retire, re-template or consolidate variants."
  },
  {
    "goal": "Expand beyond Zazzle",
    "fit": "Multi-channel print-on-demand strategy on one design library."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gift",
    "title": "Occasion-Led Merchandising",
    "body": "Zazzle shoppers buy for events and recipients, and we organise stores the way they search."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Royalties",
    "body": "Earnings are a royalty share on products Zazzle makes and ships; we model that before promising anything."
  },
  {
    "icon": "fa-solid fa-pen-ruler",
    "title": "Template Discipline",
    "body": "Editable fields, defaults and typography tested like a shopper, not assumed."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Keyword Discipline",
    "body": "Occasion and recipient metadata treated as revenue work, not admin."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Occasion Calendar Discipline",
    "body": "Wedding and holiday suites ready well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Royalty by design, occasion and product drives decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Royalty income, not retail sales value — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Zazzle alongside Etsy and your own store, with one design library kept in harmony."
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
    "name": "Paperbloom Studio",
    "sub": "Zazzle — wedding stationery",
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Jewellery and accessories arranged on a light background",
    "gallery": "Paperbloom wedding suites",
    "challenge": "Lovely invitations with no editable fields beyond names, and no matching RSVP or thank-you products to attach.",
    "services": "Template rebuild, suite merchandising and discovery.",
    "strategy": "Rebuild templates for full personalisation, complete the suites, and re-title around wedding search terms.",
    "result": "Conversion and basket size up, with suites carrying the store through wedding season.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Conversion"
      },
      {
        "value": "Larger",
        "label": "Basket size"
      },
      {
        "value": "Steadier",
        "label": "Royalty income"
      }
    ]
  },
  {
    "name": "Gifting Co. North",
    "sub": "Zazzle — personalised mugs & homeware",
    "img": "/images/jwl-hero.webp",
    "alt": "A jewellery display with necklaces on stands",
    "gallery": "Gifting Co. occasion collections",
    "challenge": "Thousands of colour variants with identical tags, splitting search visibility and burying the bestsellers.",
    "services": "Catalogue curation, tagging and occasion planning.",
    "strategy": "Consolidate variants, rebuild tags by recipient and occasion, and publish ahead of Mother's Day and holidays.",
    "result": "Fewer, stronger listings earning more royalty per design.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Royalty/design"
      },
      {
        "value": "Fewer",
        "label": "Dead listings"
      },
      {
        "value": "Earlier",
        "label": "Season sell-through"
      }
    ]
  },
  {
    "name": "Little Acorn Designs",
    "sub": "Zazzle — baby & family gifts",
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A maker weighing and packing handmade orders",
    "gallery": "Little Acorn baby-shower suites",
    "challenge": "Seasonal collections published after the buying window, and previews showing blank templates instead of personalised examples.",
    "services": "Occasion calendar, creative and off-site traffic.",
    "strategy": "Publishing calendar set a quarter ahead, personalised preview examples, and Pinterest traffic for baby-shower suites.",
    "result": "Seasonal royalties steadier and repeat gift buyers returning for the next occasion.",
    "metrics": [
      {
        "value": "Steadier",
        "label": "Seasonal royalties"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      },
      {
        "value": "Higher",
        "label": "Click-through"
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
    <div className="zaz-card-head">
      <span className="zaz-tile zaz-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zaz-list-card">
      <div className="zaz-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZazzleSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zaz-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-gift">Zazzle Seller Management</Pill>
              <h1>Zazzle Seller Management for Designers &amp; Gift Brands</h1>
              <p className="lead">Zazzle sells customisable products — invitations, cards, mugs, apparel, homeware and gifts that shoppers personalise with names, photos and dates. Production and fulfilment sit with Zazzle on a print-on-demand model, and designers earn a royalty on each sale. The opportunity is occasion-led demand: weddings, births, graduations and holidays. The trap is uploading static artwork that ignores the personalisation tools shoppers came for. We build Zazzle stores around templates, occasions and royalty maths.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zaz-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zazzle audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zaz-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-tile-banner.webp"
                  alt="A styled banner arrangement of handmade goods and decorative items"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zaz-hero-stats">
                {heroStats.map((s) => (
                  <div className="zaz-hero-stat" key={s.label}>
                    <span className="zaz-hero-stat-icon">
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
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zazzle seller challenges we solve</h2>
            <p className="lead">Most Zazzle stores stall for the same reason: pretty artwork uploaded as flat designs, with no editable fields, thin occasion keywords, and hundreds of near-identical products competing against each other.</p>
          </div>
          <div className="zaz-prob-grid">
            {problems.map((pr) => (
              <article className="zaz-prob-card" key={pr.title}>
                <span className="zaz-tile zaz-tile-orange zaz-tile-lg">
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
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zazzle services</h2>
            <p className="lead">Eight services covering the whole designer-store operation. On Zazzle, template quality and occasion discovery decide royalty volume, so that is where the work starts.</p>
          </div>
          <div className="zaz-services-grid">
            {services.map((sv) => (
              <article className="zaz-service-card" key={sv.num}>
                <p className="zaz-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zaz-closing">Selling designs elsewhere too? See <Link href="/etsy-shop-management/">Etsy</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Consistent publishing ahead of occasions, template upkeep and collection discipline separate earning stores from dormant ones.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zaz-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zazzle.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work on Zazzle is template-by-template: one design becomes invitations, mugs, shirts and homeware, and each version needs working personalisation, honest previews and occasion keywords.</p>
          </div>
          <div className="zaz-ops-grid">
            {catalogCards.map((c) => (
              <article className="zaz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zaz-closing">On the last few stores we took on, most products could not actually be personalised beyond a name. Fixing templates is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zazzle search &amp; organic visibility</h2>
            <p className="lead">Zazzle discovery mixes site search, category browsing, occasion landing pages and off-site sharing. Titles alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zaz-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zazzle advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Zazzle centre on platform sales and traffic you bring yourself — Pinterest, social and email suit occasion shopping particularly well. Because earnings are a royalty share, spend is modelled against royalty per sale, not basket value.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zaz-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation sells the personalisation. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zaz-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zaz-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zaz-bullets-card">
            <div className="zaz-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zaz-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zaz-page zaz-navy">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, production or shipping, so optimization means everything upstream — and on Zazzle, template usability, occasion clarity and suite merchandising do much of the selling.</p>
          </div>
          <div className="zaz-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zaz-journey-item">
                <h4 className="zaz-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zaz-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zaz-conv-grid">
            {conversionCards.map((c) => (
              <article className="zaz-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zaz-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zaz-closing zaz-closing-navy">A store with 2,000 near-identical variants usually earns less than one with 200 well-templated suites. Curation is a revenue decision, not housekeeping.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Product status, template function and royalty accuracy affect earnings directly, even though production and shipping sit with Zazzle.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Zazzle calendar is an occasion calendar: Valentine's, Mother's Day, wedding season, graduation, back-to-school and the holidays. Suites ready ahead of those moments decide a large share of the year.</p>
          </div>
          <div className="zaz-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zaz-timeline-item">
                <h4 className="zaz-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zaz-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zaz-ops-grid">
            {campaignCards.map((c) => (
              <article className="zaz-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zaz-closing">Occasion products are won on publishing timing. A graduation suite live in June has missed the families who ordered in April.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zazzle growth process</h2>
            <p className="lead">Six steps. Templates, occasion keywords and collection structure sit at the front, because nothing else can start until products are personalisable and findable.</p>
          </div>
          <div className="zaz-steps-grid">
            {steps.map((st) => (
              <article className="zaz-step-card" key={st.num}>
                <p className="zaz-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zaz-closing">Promoting un-personalisable products harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zazzle services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most sellers need two of these, not eight.</p>
          </div>
          <div className="zaz-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zaz-compare-row${i % 2 === 1 ? " zaz-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zazzle</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zaz-why-grid">
            {whyUs.map((w) => (
              <article className="zaz-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zazzle results &amp; case studies</h2>
            <p className="lead">Three designer stores with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zaz-case-grid">
            {cases.map((c) => (
              <article className="zaz-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zaz-case-sub">{c.sub}</p>
                <Image className="zaz-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zaz-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zaz-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zaz-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zaz-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zaz-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zaz-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zaz-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zaz-case-btns">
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
      <section className="section zaz-page">
        <div className="container">
          <div className="zaz-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zazzle FAQs</h2>
            <p className="lead">Eight questions that come up in most Zazzle conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zaz-page final-cta-blue zaz-cta">
        <div className="container">
          <h2>Find out what your designs could earn on Zazzle</h2>
          <p className="lead">Book a Zazzle audit. We will review store structure, template quality, occasion tagging, product mix, pricing and royalty history, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zaz-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Zazzle audit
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

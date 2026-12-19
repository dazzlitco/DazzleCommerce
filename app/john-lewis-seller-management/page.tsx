import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "John Lewis Seller Management Agency | UK Department Store Growth",
  description: "John Lewis supplier and seller management: curated range readiness, catalogue content, my John Lewis shoppers and service standards. No listing promises.",
  alternates: { canonical: "https://dazzlecommerce.com/john-lewis-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/john-lewis-seller-management/",
    siteName: "Dazzle Commerce",
    title: "John Lewis Seller Management Agency | UK Department Store Growth",
    description: "John Lewis supplier and seller management: curated range readiness, catalogue content, my John Lewis shoppers and service standards. No listing promises.",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Lewis Seller Management Agency | UK Department Store Growth",
    description: "John Lewis supplier and seller management: curated range readiness, catalogue content, my John Lewis shoppers and service standards. No listing promises.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on John Lewis?",
    "a": "There is no open self-service seller centre in the Amazon sense. Brands reach John Lewis through its buying teams as suppliers, and through curated third-party or marketplace arrangements where the Partnership chooses to extend a category. The route starts with a range proposition: what you add that the assortment lacks, at what margin, with what service and supply evidence."
  },
  {
    "q": "Can you guarantee a John Lewis listing?",
    "a": "No, and you should walk away from anyone who does. Buying decisions sit with John Lewis Partners balancing range, margin, quality and customer demand. We improve the proposition and the evidence; the decision remains theirs."
  },
  {
    "q": "What are John Lewis seller fees and terms?",
    "a": "There is no public tariff card. Wholesale margin, payment terms, marketing contributions, returns and service obligations — or commission and fees on any third-party route — are negotiated by category. We model the whole deal, including guarantees and price-match exposure, before you sign anything."
  },
  {
    "q": "Who is eligible to supply John Lewis?",
    "a": "Established brands with a differentiated range, UK-compliant products, reliable supply, packaging and service capability, and margins that survive a department-store model. Electricals must reckon with guarantee expectations; nursery and beauty with safety and claims scrutiny."
  },
  {
    "q": "What does Never Knowingly Undersold mean for suppliers?",
    "a": "John Lewis has long built trust on price matching, in its current form matching qualifying competitors. For a supplier that means your wider pricing — direct site, Amazon, discounters — can become John Lewis's problem and then yours. Channel price architecture needs deciding before launch, not after a price-match bill."
  },
  {
    "q": "Do we need to be in stores, or is online enough?",
    "a": "Ranges may be online-only, in selected stores or full estate, at the buyer's discretion. Online-only still carries John Lewis service, delivery and returns expectations, and Click & Collect through Waitrose is part of how customers shop."
  },
  {
    "q": "Who owns the customer and the data?",
    "a": "John Lewis owns its customer relationship and my John Lewis membership. You get the reporting your agreement provides. We plan within that reality rather than promising data nobody will hand over."
  },
  {
    "q": "What if John Lewis says no?",
    "a": "Then we use the readiness work elsewhere — Marks & Spencer, Next, Boots, Currys or your own store, depending on category — and revisit John Lewis when the range or evidence has genuinely changed."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Partnership",
    "label": "Owned by its Partners"
  },
  {
    "icon": "fa-solid fa-handshake",
    "value": "Curated",
    "label": "Buyers choose the range"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "my John Lewis",
    "label": "Loyal, considered shoppers"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Service",
    "label": "Guarantees customers use"
  }
];

const heroChecks = [
  "A range argument built against the live assortment — what you add, not how much you want the listing",
  "Margins modelled with guarantees, returns, marketing contributions and price-match exposure included",
  "Content and service standards set for the John Lewis customer, who reads the specification"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Pitching a catalogue, not a range",
    "body": "Two hundred SKUs sent to a buyer who needs twelve that fill a gap their current brands leave."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Duplicating the shelf",
    "body": "Another mid-priced kettle, candle or knit with no reason for a Partner to delist someone else."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Margins that ignore the model",
    "body": "Wholesale prices set before guarantees, returns, contributions and price matching entered the spreadsheet."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Amazon pricing undermining the pitch",
    "body": "The same product cheaper elsewhere, in a store whose promise is never knowingly to be undersold."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Thin product information",
    "body": "Missing dimensions, materials, care, compatibility or safety detail on pages customers actually read."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Guarantee surprise",
    "body": "Electricals brands discovering late what John Lewis customers expect when something fails in year two."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Supply that cannot keep Christmas",
    "body": "Availability promised on hope, in the quarter that decides whether a range survives review."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Photography below the fascia",
    "body": "Marketplace packshots beside considered, room-set and detail imagery."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Reviews left unattended",
    "body": "Recurring complaints about sizing, assembly or reliability with no product or content response."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Returns reasons unread",
    "body": "Home and fashion returns treated as cost, not as the specification and sizing evidence they are."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No plan for lists and gifting",
    "body": "Wedding, baby and Christmas gifting ignored by brands perfectly suited to them."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Agencies promising the listing",
    "body": "Fees paid for introductions and certainty nobody outside the Partnership can sell."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "John Lewis Readiness and Range Strategy",
    "body": "Assortment gap analysis, margin modelling and a buyer proposition with evidence.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue and Product Content",
    "body": "Specifications, attributes, guarantees and copy to John Lewis standards."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Search and Browse Visibility",
    "body": "Titles, filters and category placement so considered shoppers find the range.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Events and Promotions",
    "body": "Seasonal events, gifting and retail media where eligible, margin first.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Service and Returns Management",
    "body": "Guarantee, delivery and returns performance watched as a buyer watches it."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography and Creative",
    "body": "Room sets, detail, scale and demonstration for considered purchases.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion Work",
    "body": "Product-page evidence, reviews and comparison detail that earns the basket.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Range Review and Expansion",
    "body": "Trading evidence assembled for review, adjacent categories argued properly.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Assortment Research",
    "items": [
      "Live John Lewis range mapped by price, brand and gap",
      "Competitor department stores and specialists compared",
      "The twelve SKUs that argue best, chosen deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Information",
    "items": [
      "Dimensions, materials, care and compatibility complete",
      "Guarantees, safety and compliance stated accurately",
      "Attributes filled for every filter the category offers",
      "Copy written for a customer who reads"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range Architecture",
    "items": [
      "Good, better, best without cannibalising the buyer’s shelf",
      "Online, selected-store and full-estate scenarios",
      "Exclusives and bundles where they genuinely help",
      "Channel pricing aligned before launch"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trading Improvement",
    "items": [
      "Search, browse and conversion by SKU",
      "Reviews and returns reasons turned into fixes",
      "Availability protected on the lines that matter",
      "Evidence kept ready for range review"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Range and catalogue maintenance to Partnership standards",
    "Availability and delivery-promise monitoring",
    "Price and competitor checks, price-match exposure included"
  ],
  [
    "Guarantee, service and returns exception handling",
    "Store and online consistency where ranged in both",
    "Customer questions and reviews answered properly"
  ],
  [
    "Event and promotion setup with margin sign-off",
    "Reporting a buyer would recognise",
    "Weekly fixes ordered by trading impact"
  ]
];

const organicLists: string[][] = [
  [
    "Titles in the language John Lewis shoppers search",
    "Every filter attribute completed, not most of them",
    "Category and subcategory placement argued, not assumed"
  ],
  [
    "Specifications that answer comparison questions",
    "Reviews encouraged honestly and read weekly",
    "Seasonal content for gifting, wedding and nursery"
  ],
  [
    "Availability protected, because out of stock ranks nowhere",
    "Competitor ranges watched on johnlewis.com",
    "my John Lewis behaviour considered in merchandising"
  ]
];

const paidLists: string[][] = [
  [
    "Retail media and sponsored placement where eligible",
    "Event participation judged on margin, not revenue alone",
    "Gifting and list occasions planned months ahead"
  ],
  [
    "Price-match implications checked before any promotion",
    "Creative refreshed to fascia standard first",
    "Hero lines separated from the long tail"
  ],
  [
    "Incrementality questioned, not assumed",
    "Spend balanced across John Lewis and your own channels",
    "Quick stops when margin does not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and review themes monitored",
    "Guarantee claims and reliability signals tracked",
    "Delivery and Click & Collect performance watched"
  ],
  [
    "Returns reasons coded and acted on",
    "Availability and lead-time drift flagged",
    "Content and compliance accuracy checks"
  ],
  [
    "Price-match exposure across your channels",
    "Seasonal readiness against the John Lewis calendar",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Electricals in use"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Home, room-set properly"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails of colourful dresses and shirts in a fashion studio",
    "title": "Fashion with fit detail"
  },
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Beauty and fragrance"
  },
  {
    "img": "/images/elc-specification.webp",
    "alt": "A laptop, mouse and phone laid out on a desk for comparison",
    "title": "Nursery and safety"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Gifting and lists"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Detail and materials"
  },
  {
    "img": "/images/lon-channel-store.webp",
    "alt": "A seller packing online orders among stacked boxes",
    "title": "Scale and dimensions"
  }
];

const creativeLists: string[][] = [
  [
    "Room sets and context for considered purchases",
    "Controls, materials and construction in close-up",
    "Scale references customers can trust",
    "Safety and care information shown, not buried"
  ],
  [
    "Consistent, calm imagery that suits the fascia",
    "Demonstration clips for appliances and nursery",
    "Packaging and gifting presentation where relevant",
    "No lifestyle gloss hiding the specification"
  ]
];

const journeyLabels = [
  "Research",
  "Compare",
  "Read reviews",
  "Buy with confidence"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price With Integrity",
    "items": [
      "Channel pricing that survives price matching",
      "Event mechanics planned with margin",
      "Guarantee value explained, not assumed"
    ]
  },
  {
    "title": "Evidence on the Page",
    "items": [
      "Specifications, dimensions and materials complete",
      "Reviews and questions answered",
      "Delivery, installation and returns clear"
    ]
  },
  {
    "title": "Trust Borrowed Carefully",
    "items": [
      "Service promises your operation can keep",
      "Availability honest at Christmas",
      "Quality claims you can document"
    ]
  },
  {
    "title": "The Second Purchase",
    "items": [
      "my John Lewis occasions and lists respected",
      "Accessories and care products attached sensibly",
      "A range that earns its review"
    ]
  }
];

const campaignTimeline = [
  "Range agreed",
  "Content ready",
  "Stock committed",
  "Event peak",
  "Returns reviewed",
  "Range review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The John Lewis Year",
    "items": [
      "Christmas gifting, January home, wedding and baby season, back to school, electricals events",
      "Stock and content committed to buyer timelines, not yours",
      "Stores, online and Click & Collect considered together"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional Mechanics",
    "items": [
      "Events and price matching modelled before sign-off",
      "Bundles, exclusives and gift sets with a margin case",
      "Competitor pricing checked across the market"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Retail media where eligible and worthwhile",
      "Gifting and list merchandising prepared early",
      "Availability defended on hero lines"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Event",
    "items": [
      "Margin, returns and guarantee signals, not revenue alone",
      "What the buyer will ask at review, answered",
      "Lessons into next season's range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Assess Fit Honestly",
    "body": "Range against the live assortment, margins, service and supply. Sometimes the answer is not yet."
  },
  {
    "num": "02",
    "title": "Build the Proposition",
    "body": "The gap, the SKUs, the evidence and the commercial model a buyer can interrogate."
  },
  {
    "num": "03",
    "title": "Prepare the Operation",
    "body": "Content, packaging, guarantees, delivery and returns to standard."
  },
  {
    "num": "04",
    "title": "Launch Carefully",
    "body": "Catalogue, search and availability right from the first day of trading."
  },
  {
    "num": "05",
    "title": "Trade and Learn",
    "body": "Reviews, returns and conversion turned into weekly fixes."
  },
  {
    "num": "06",
    "title": "Earn the Review",
    "body": "Evidence assembled, adjacent range argued, Christmas planned early."
  }
];

const fitRows = [
  {
    "goal": "Approach a John Lewis buyer",
    "fit": "Gap analysis and a proposition with margins and evidence."
  },
  {
    "goal": "Launch an agreed range",
    "fit": "Content, operations and search ready for day one."
  },
  {
    "goal": "Fix thin product pages",
    "fit": "Specifications, attributes, guarantees and imagery."
  },
  {
    "goal": "Protect margin in events",
    "fit": "Promotion and price-match modelling before sign-off."
  },
  {
    "goal": "Reduce returns",
    "fit": "Sizing, dimensions and expectation-setting content."
  },
  {
    "goal": "Win gifting and lists",
    "fit": "Wedding, baby and Christmas merchandising."
  },
  {
    "goal": "Survive range review",
    "fit": "Trading evidence and a credible next range."
  },
  {
    "goal": "Choose another route first",
    "fit": "M&S, Next, Currys or direct, sequenced honestly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "No Listing Promises",
    "body": "Buyers decide. We improve the proposition and say so, which is why brands can trust the rest of the advice."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Range Logic First",
    "body": "Twelve SKUs that fill a gap beat a catalogue dump every time."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Margin in Full",
    "body": "Guarantees, returns, contributions and price matching in the model before terms are discussed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Content Customers Read",
    "body": "Specifications and dimensions treated as sales copy, because here they are."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Service Taken Seriously",
    "body": "Delivery, guarantees and returns run at the standard the fascia promises."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Evidence for Review",
    "body": "Trading, reviews and availability kept review-ready all year."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Channel Pricing Discipline",
    "body": "Your Amazon and direct prices considered part of the John Lewis deal."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Alternatives if Needed",
    "body": "If another retailer fits sooner, we will sequence it rather than force this one."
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
    "name": "Illustrative: a home brand approaching a buyer",
    "sub": "John Lewis — curated home range",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Home range",
    "challenge": "A strong direct brand with two hundred SKUs, no gap argument and margins untested against department-store terms.",
    "services": "Readiness, range selection and commercial modelling.",
    "strategy": "Map the live assortment, choose the lines that add something, model returns and contributions, prepare content to standard.",
    "result": "The honest aim: a proposition a buyer can evaluate, whatever the answer. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Chosen",
        "label": "SKUs, not a catalogue"
      },
      {
        "value": "Modelled",
        "label": "Margin in full"
      },
      {
        "value": "Ready",
        "label": "Content and service"
      }
    ]
  },
  {
    "name": "Illustrative: an electricals range online",
    "sub": "John Lewis — appliances and guarantees",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Electricals listings",
    "challenge": "Good products, thin specifications, guarantee expectations discovered through reviews.",
    "services": "Product information, service routines and search work.",
    "strategy": "Complete specifications and compatibility, explain guarantees, watch claims and returns reasons weekly.",
    "result": "Considered shoppers given the evidence they came for. Illustrative scenario only.",
    "metrics": [
      {
        "value": "Complete",
        "label": "Specifications"
      },
      {
        "value": "Clear",
        "label": "Guarantee story"
      },
      {
        "value": "Watched",
        "label": "Claims and reviews"
      }
    ]
  },
  {
    "name": "Illustrative: a gifting brand at Christmas",
    "sub": "John Lewis — seasonal gifting",
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "gallery": "Gifting range",
    "challenge": "A giftable range that planned Christmas in October and stocked for an average week.",
    "services": "Seasonal planning, content and availability.",
    "strategy": "Lists and gifting merchandising prepared with buyer timelines, hero lines defended, margin checked before events.",
    "result": "Christmas treated as the range review it really is. Illustrative, no invented figures.",
    "metrics": [
      {
        "value": "Early",
        "label": "Season committed"
      },
      {
        "value": "Defended",
        "label": "Hero availability"
      },
      {
        "value": "Checked",
        "label": "Event margin"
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
    <div className="jle-card-head">
      <span className="jle-tile jle-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="jle-list-card">
      <div className="jle-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function JohnLewisSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jle-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">John Lewis Seller Management</Pill>
              <h1>John Lewis Readiness for Brands That Can Earn the Shelf</h1>
              <p className="lead">John Lewis is not an open marketplace you join with a form and a feed. It is a Partnership — owned by the Partners who work in it — selling a curated range across electricals, home, fashion, beauty and nursery, in department stores and on johnlewis.com, with my John Lewis members, Click &amp; Collect through Waitrose, and service promises customers genuinely hold it to. Supplier and third-party routes exist where the buying teams want them. Nobody honest can promise you a listing; we can make your brand the kind of proposition a buyer can say yes to, and then run it properly if they do. Customers also arrive with lists — wedding, baby, Christmas — and with parents, partners and measurements in hand. Few British retailers are shopped quite so deliberately.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jle-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a John Lewis audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jle-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fur-hero.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jle-hero-stats">
                {heroStats.map((s) => (
                  <div className="jle-hero-stat" key={s.label}>
                    <span className="jle-hero-stat-icon">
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
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why John Lewis says no, or says nothing</h2>
            <p className="lead">Most approaches fail before price is discussed: the range duplicates what the buyer already has, the margins cannot carry the service model, or the brand cannot evidence quality and supply.</p>
          </div>
          <div className="jle-prob-grid">
            {problems.map((pr) => (
              <article className="jle-prob-card" key={pr.title}>
                <span className="jle-tile jle-tile-orange jle-tile-lg">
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
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>What we do before and after a John Lewis listing</h2>
            <p className="lead">Eight pieces of work spanning the pitch, the catalogue and the trading — because on John Lewis those are one continuous examination.</p>
          </div>
          <div className="jle-services-grid">
            {services.map((sv) => (
              <article className="jle-service-card" key={sv.num}>
                <p className="jle-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="jle-closing">Weighing other routes as well? Compare <Link href="/ebay-store-management/">eBay</Link> or browse <Link href="/platforms/">all platforms we support</Link> before approaching a buyer.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Supplier operations at Partnership standard</h2>
            <p className="lead">Availability, delivery promises, guarantees and returns handled at the standard the fascia implies, every week, not just at launch.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="jle-closing">Our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, held to Partnership standards for content, availability and service.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product pages worthy of the John Lewis customer</h2>
            <p className="lead">The John Lewis customer reads. Specifications, guarantees, reviews and honest dimensions do more work here than lifestyle copy. Installation, recycling, care and compatibility belong on the page where relevant, because the cost of a considered purchase is never only the ticket price.</p>
          </div>
          <div className="jle-ops-grid">
            {catalogCards.map((c) => (
              <article className="jle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jle-closing">Dimensions, materials, guarantees and compatibility are the details John Lewis customers compare on. A page missing them asks for trust it has not earned.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search and browse on johnlewis.com</h2>
            <p className="lead">Search, category browse, filters and my John Lewis personalisation decide who is seen. Attribute completeness is quiet, decisive work.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="jle-closing">johnlewis.com search and Google reward different things. Website methodology is on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Promotions, events and retail media where eligible</h2>
            <p className="lead">Seasonal events, price-match mechanics and retail media where eligible — planned with margin in view, because Never Knowingly Undersold has consequences.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="jle-closing">Events and retail media sit inside a wider paid plan, described on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography and content for a considered purchase</h2>
            <p className="lead">Considered purchases need scale, detail and context: the sofa in a room, the appliance's controls, the nursery product's safety story.</p>
          </div>
          <div className="jle-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="jle-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="jle-bullets-card">
            <div className="jle-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="jle-closing">Room sets, detail and demonstration standards are on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section jle-page jle-navy">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion when trust is the product</h2>
            <p className="lead">You do not own the checkout or the customer relationship. You own whether the product page deserves the trust around it. Reviews are read closely here, so a recurring complaint answered with a product or content fix is worth more than a campaign.</p>
          </div>
          <div className="jle-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jle-journey-item">
                <h4 className="jle-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jle-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jle-conv-grid">
            {conversionCards.map((c) => (
              <article className="jle-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jle-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jle-closing jle-closing-navy">A range that only sells on event pricing teaches customers to wait and gives the buyer a hard review meeting. Full-price evidence matters.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Service, guarantees and returns</h2>
            <p className="lead">Ratings, guarantee claims, delivery performance and returns reasons, watched as the buyer will watch them at range review.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Christmas, wedding season and the John Lewis year</h2>
            <p className="lead">Christmas and gifting, January home, wedding and baby lists, back to school: the John Lewis year has a shape, and stock must match it. Electricals launches, home refresh and nursery seasons each have their own buyer timelines, and missing one usually means waiting for the next.</p>
          </div>
          <div className="jle-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="jle-timeline-item">
                <h4 className="jle-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right jle-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jle-ops-grid">
            {campaignCards.map((c) => (
              <article className="jle-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jle-closing">Christmas is won when stock and content are committed to buyer timelines, not when the decorations go up.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How we work a John Lewis account</h2>
            <p className="lead">Readiness first, range argument second, trading third. We will tell you if the honest answer is not yet.</p>
          </div>
          <div className="jle-steps-grid">
            {steps.map((st) => (
              <article className="jle-step-card" key={st.num}>
                <p className="jle-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="jle-closing">Promotion cannot rescue a thin specification. Complete the product page, then argue for visibility.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>John Lewis help by the decision in front of you</h2>
            <p className="lead">Approaching a buyer, launching a range or defending one at review are different jobs. Start with yours.</p>
          </div>
          <div className="jle-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`jle-compare-row${i % 2 === 1 ? " jle-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why brands use us for John Lewis</h2>
            <p className="lead">No invented relationships, no guaranteed listings — range logic, evidence and operations a Partnership buyer can respect.</p>
          </div>
          <div className="jle-why-grid">
            {whyUs.map((w) => (
              <article className="jle-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>John Lewis scenarios, illustrative only</h2>
            <p className="lead">Illustrative scenarios, labelled as such. John Lewis outcomes depend on buyers and customers, and we will not fabricate either.</p>
          </div>
          <div className="jle-case-grid">
            {cases.map((c) => (
              <article className="jle-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="jle-case-sub">{c.sub}</p>
                <Image className="jle-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="jle-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="jle-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jle-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jle-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jle-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jle-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jle-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jle-case-btns">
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
      <section className="section jle-page">
        <div className="container">
          <div className="jle-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Selling through John Lewis: questions</h2>
            <p className="lead">Eight questions that come up in most John Lewis conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section jle-page final-cta-blue jle-cta">
        <div className="container">
          <h2>Ask for a John Lewis readiness review</h2>
          <p className="lead">Send us the range, margins and evidence. We will assess fit against the current John Lewis assortment, service capability and content, and tell you plainly whether to approach, prepare or walk away. If the range is not ready, you will leave with the specific gaps — margin, evidence, service or content — rather than a vague encouragement.</p>
          <div className="btn-row jle-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a John Lewis audit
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

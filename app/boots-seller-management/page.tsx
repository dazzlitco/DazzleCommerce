import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Boots Seller Management Agency | UK Health & Beauty Marketplace",
  description: "Boots marketplace and supplier management: health and beauty onboarding readiness, compliant claims, Advantage Card shoppers and promotions.",
  alternates: { canonical: "https://dazzlecommerce.com/boots-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/boots-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Boots Seller Management Agency | UK Health & Beauty Marketplace",
    description: "Boots marketplace and supplier management: health and beauty onboarding readiness, compliant claims, Advantage Card shoppers and promotions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boots Seller Management Agency | UK Health & Beauty Marketplace",
    description: "Boots marketplace and supplier management: health and beauty onboarding readiness, compliant claims, Advantage Card shoppers and promotions.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How do I sell on Boots?",
    "a": "Two main routes: being ranged by Boots' buying teams as a supplier, or joining its curated marketplace or dropship programme in categories Boots has chosen to extend, typically fulfilling orders yourself. Both are selective and begin with category fit, compliance evidence, margin and service capability — there is no open self-service sign-up for anyone with a feed."
  },
  {
    "q": "What are Boots seller fees?",
    "a": "No public one-size tariff. Supplier terms involve wholesale margin, promotional funding and marketing contributions; marketplace arrangements generally involve commission and possibly other fees, set by category and agreement. We model promotions, points-era expectations, returns and fulfilment before you commit."
  },
  {
    "q": "Who is eligible to sell on Boots?",
    "a": "UK-compliant health, beauty, baby, fragrance and electrical-beauty brands with safety documentation, substantiated claims, reliable stock and service. Medicines, pharmacy-only and many regulated lines are restricted and may simply not be available to marketplace sellers; we check the route before building plans on it."
  },
  {
    "q": "Can you guarantee a Boots listing?",
    "a": "No. Buyers and the marketplace team decide what protects the Boots customer and the range. We make the proposition compliant, commercial and evidenced; the decision is theirs."
  },
  {
    "q": "What claims can we make on boots.com?",
    "a": "Only what UK cosmetics, food-supplement and advertising rules allow and your evidence supports. Ingredient percentages, before-and-after imagery, SPF, vitamin benefits and baby products all attract proper scrutiny. We write content that sells inside the rules rather than being delisted outside them."
  },
  {
    "q": "How does the Advantage Card affect sellers?",
    "a": "Members shop points, Price Advantage and personalised offers, and they replenish where the card rewards them. Your promotional funding and price architecture need to assume that behaviour rather than be surprised by it."
  },
  {
    "q": "Who fulfils marketplace orders?",
    "a": "In dropship and marketplace models the seller commonly picks, packs and dispatches to Boots' service standards, with returns obligations in the agreement. Ranged supplier stock follows Boots' own supply chain. We confirm the model in your terms and staff to it."
  },
  {
    "q": "Boots or Superdrug, Lookfantastic and Amazon?",
    "a": "Different customers and economics. Boots brings pharmacy trust and Advantage Card replenishment; specialists bring beauty depth; Amazon brings volume and price pressure. Sequence them deliberately so pricing does not unravel."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-prescription-bottle-medical",
    "value": "Advantage Card",
    "label": "Points customers plan around"
  },
  {
    "icon": "fa-solid fa-heart-pulse",
    "value": "Pharmacy trust",
    "label": "Claims properly scrutinised"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "Curated",
    "label": "Supplier or marketplace"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Replenishment",
    "label": "The second purchase matters"
  }
];

const heroChecks = [
  "Claims, ingredients and warnings checked against UK rules before a buyer or regulator does it for you",
  "Promotional economics modelled with 3 for 2, Price Advantage and returns included",
  "Fulfilment and service set to Boots standards, especially where you dispatch the parcel"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Claims the evidence cannot carry",
    "body": "Clinically proven, dermatologist approved and miracle percentages with no dossier behind them."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Assuming an open marketplace",
    "body": "A feed and a logo sent to a curated programme that chooses categories and brands deliberately."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Medicines treated as ordinary retail",
    "body": "Regulated and pharmacy lines planned as if they were shampoo."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Margins before promotions",
    "body": "Wholesale or commission agreed before 3 for 2, points events and returns entered the model."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Ingredient lists missing or wrong",
    "body": "INCI, allergens, directions and warnings incomplete on pages customers and compliance both read."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shades that mislead",
    "body": "Foundation and colour imagery that guarantees returns and one-star reviews."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Dispatch below the fascia",
    "body": "Marketplace orders shipped late in plain packaging to customers who think they bought from Boots."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "No replenishment thinking",
    "body": "Launch spikes chased while repeat purchase, the category's real money, goes unplanned."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonality discovered late",
    "body": "Sun care in July, hay fever after the pollen, Christmas gift sets without stock."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Reviews and reactions ignored",
    "body": "Irritation, scent, size and efficacy complaints unanswered and unlearned from."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Amazon pricing undermining Boots",
    "body": "The same serum cheaper elsewhere while Boots funds the trust and the points."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Own-brand blindness",
    "body": "Pitching against No7 and Boots own label without a reason the range needs you."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Boots Readiness and Route Strategy",
    "body": "Supplier versus marketplace fit, category gaps and commercial modelling.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Compliance and Claims Content",
    "body": "Ingredients, warnings, directions and claims written inside UK rules."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Catalogue and Search Visibility",
    "body": "Concern and ingredient search, attributes and category placement.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotions and Retail Media",
    "body": "3 for 2, Price Advantage, points events and media where eligible.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Fulfilment and Service Management",
    "body": "Dispatch, returns and questions to Boots standards."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Beauty Creative",
    "body": "Texture, shade, routine and demonstration content that stays honest.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion and Replenishment",
    "body": "Product-page evidence and repeat-purchase mechanics.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Range Review and Expansion",
    "body": "Trading evidence and adjacent categories argued properly.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Category Research",
    "items": [
      "Live Boots range, own brand included, mapped by price and gap",
      "Superdrug, Lookfantastic and Amazon compared",
      "The lines that add something, chosen deliberately"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Compliant Product Pages",
    "items": [
      "INCI, allergens, directions and warnings complete",
      "Claims matched to evidence on file",
      "Shade, size and scent described accurately",
      "Attributes for concern, skin type and ingredient filters"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range and Price Architecture",
    "items": [
      "Hero, replenishment and gift lines distinguished",
      "Promotional funding planned by mechanic",
      "Channel pricing aligned before launch",
      "Exclusives and sets where they earn their place"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Trading Improvement",
    "items": [
      "Search, offers and conversion by SKU",
      "Reviews and returns reasons turned into fixes",
      "Availability defended in season",
      "Evidence kept ready for review"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Catalogue and claims maintenance as rules and formulas change",
    "Availability and dispatch-promise monitoring",
    "Price and promotion checks across channels"
  ],
  [
    "Customer questions, reactions and returns handled properly",
    "Marketplace fulfilment exceptions cleared daily",
    "Store and online consistency where ranged in both"
  ],
  [
    "Event setup with margin sign-off",
    "Reporting Boots teams would recognise",
    "Weekly fixes by trading and risk impact"
  ]
];

const organicLists: string[][] = [
  [
    "Titles with brand, product, concern and size",
    "Ingredient and skin-type attributes completed",
    "Category placement argued, not assumed"
  ],
  [
    "Offers and seasonal pages planned early",
    "Reviews encouraged honestly and read weekly",
    "Advantage Card habits considered in merchandising"
  ],
  [
    "Availability protected in hay fever and sun season",
    "Competitor and own-brand ranges watched",
    "Content updated when formulas change"
  ]
];

const paidLists: string[][] = [
  [
    "3 for 2 and bundle mechanics modelled before sign-off",
    "Price Advantage and points events judged on margin",
    "Retail media where eligible and incremental"
  ],
  [
    "Christmas gifting and gift sets planned months ahead",
    "Creative and claims approved before spend",
    "Hero and replenishment lines budgeted apart"
  ],
  [
    "New-to-brand versus repeat questioned honestly",
    "Spend balanced across Boots and your own store",
    "Quick stops when margin does not follow"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings, reactions and review themes monitored",
    "Dispatch and returns performance tracked",
    "Claims and ingredient accuracy audited"
  ],
  [
    "Availability and lead-time drift flagged",
    "Expiry, batch and packaging issues watched",
    "Price architecture across channels checked"
  ],
  [
    "Seasonal readiness against the Boots calendar",
    "Compliance changes briefed before deadlines",
    "A weekly exception list with owners"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/uk-ind-beauty.webp",
    "alt": "Blue and white pump bottles arranged on white shelves",
    "title": "Skincare texture and routine"
  },
  {
    "img": "/images/bty-conversion.webp",
    "alt": "Three skincare products arranged on a white table",
    "title": "Shade accuracy"
  },
  {
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Skincare oil bottles and a cream jar among dried leaves",
    "title": "Vitamins and wellbeing"
  },
  {
    "img": "/images/usa-ind-health.webp",
    "alt": "Amber and white supplement bottles on a wooden table",
    "title": "Baby and mother"
  },
  {
    "img": "/images/bty-acquisition.webp",
    "alt": "Beauty shopper holding an open compact",
    "title": "Electrical beauty in use"
  },
  {
    "img": "/images/can-ind-health.webp",
    "alt": "A row of supplement and vitamin bottles on a shelf",
    "title": "Fragrance and gifting"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Ingredients and evidence"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "Customer showing her skin after a skincare routine",
    "title": "Size and what is included"
  }
];

const creativeLists: string[][] = [
  [
    "Texture, application and routine order shown",
    "Shades on real skin tones, labelled honestly",
    "Ingredients and warnings legible, not buried",
    "Size and usage duration made clear"
  ],
  [
    "Demonstration clips for devices and tools",
    "Gift packaging where the season needs it",
    "Before-and-after only where rules and evidence allow",
    "No retouching that creates a claim"
  ]
];

const journeyLabels = [
  "Concern",
  "Compare",
  "Check ingredients",
  "Replenish with points"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Price and Points",
    "items": [
      "Promotions explained without arithmetic",
      "Advantage Card value considered",
      "Channel pricing that protects Boots"
    ]
  },
  {
    "title": "Evidence on the Page",
    "items": [
      "Ingredients, directions and warnings complete",
      "Reviews and questions answered",
      "Shade, size and scent without surprises"
    ]
  },
  {
    "title": "Trust and Safety",
    "items": [
      "Claims your dossier supports",
      "Dispatch and returns to fascia standard",
      "Expiry and authenticity beyond doubt"
    ]
  },
  {
    "title": "The Repeat Order",
    "items": [
      "Replenishment timing by product life",
      "Routine attachment that makes sense",
      "Sets and refills where customers want them"
    ]
  }
];

const campaignTimeline = [
  "Season planned",
  "Claims approved",
  "Stock committed",
  "Peak weeks",
  "Returns reviewed",
  "Range review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Boots Year",
    "items": [
      "Hay fever, sun care, back to school, cough and cold, Christmas gifting and January wellbeing",
      "Stock and content committed to seasonal timelines",
      "Pharmacy, beauty hall and online considered together"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotional Mechanics",
    "items": [
      "3 for 2, Price Advantage and points events modelled in full",
      "Gift sets and exclusives with a margin case",
      "Competitor pricing checked before sign-off"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Visibility in Season",
    "items": [
      "Offers pages and retail media where worthwhile",
      "Concern-led content ready before demand",
      "Availability defended on hero lines"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Afterwards",
    "items": [
      "Margin, returns, reactions and repeat rate",
      "What Boots will ask at review, answered",
      "Lessons into next season's range"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Check the Route",
    "body": "Supplier, marketplace or not available — category fit, regulation and margins first."
  },
  {
    "num": "02",
    "title": "Build the Evidence",
    "body": "Claims dossier, safety documents, range gap and commercial model."
  },
  {
    "num": "03",
    "title": "Prepare Content and Service",
    "body": "Compliant pages, packaging, dispatch and returns to standard."
  },
  {
    "num": "04",
    "title": "Launch in Season",
    "body": "Catalogue, search and availability right when demand arrives."
  },
  {
    "num": "05",
    "title": "Trade and Replenish",
    "body": "Reviews, repeat rate and promotions turned into weekly fixes."
  },
  {
    "num": "06",
    "title": "Earn Expansion",
    "body": "Evidence for review, adjacent categories and Christmas planned early."
  }
];

const fitRows = [
  {
    "goal": "Get onto Boots",
    "fit": "Route strategy, compliance evidence and a commercial proposition."
  },
  {
    "goal": "Launch a marketplace range",
    "fit": "Content, fulfilment and search ready for day one."
  },
  {
    "goal": "Fix claims and ingredients",
    "fit": "Pages rewritten inside UK rules, evidence on file."
  },
  {
    "goal": "Survive 3 for 2",
    "fit": "Promotional mechanics modelled before funding them."
  },
  {
    "goal": "Reduce shade returns",
    "fit": "Accurate colour, size and expectation content."
  },
  {
    "goal": "Win a season",
    "fit": "Hay fever, sun, flu or Christmas planned properly."
  },
  {
    "goal": "Build replenishment",
    "fit": "Repeat mechanics by product life and routine."
  },
  {
    "goal": "Sequence other retailers",
    "fit": "Superdrug, Lookfantastic or direct, priced coherently."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Compliance Literate",
    "body": "Claims, INCI and warnings are part of the creative brief, not a legal afterthought."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "No Listing Promises",
    "body": "Boots chooses its brands. We improve the proposition and tell you the odds plainly."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Margin After Promotions",
    "body": "3 for 2, points and returns in the model before terms are agreed."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Pharmacy-Grade Care",
    "body": "Reactions, expiry and authenticity treated with the seriousness a pharmacy expects."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Replenishment Thinking",
    "body": "The second and sixth purchase planned from the first listing."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Fulfilment Discipline",
    "body": "If you dispatch, the parcel still has to feel like Boots."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Own Brand Respected",
    "body": "No7 and own label are in the gap analysis, not wished away."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Evidence for Review",
    "body": "Trading and safety evidence kept review-ready all year."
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
    "name": "Illustrative: a skincare brand seeking Boots",
    "sub": "Boots — curated beauty range",
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "gallery": "Skincare range",
    "challenge": "Strong social following, claims running ahead of evidence and margins untested against 3 for 2.",
    "services": "Readiness, claims work and commercial modelling.",
    "strategy": "Dossier first, compliant pages, hero lines chosen against own brand and competitors, promotions modelled.",
    "result": "A proposition Boots can scrutinise without flinching. Illustrative, not a client claim.",
    "metrics": [
      {
        "value": "Evidenced",
        "label": "Every claim"
      },
      {
        "value": "Modelled",
        "label": "Promotional margin"
      },
      {
        "value": "Chosen",
        "label": "Hero lines only"
      }
    ]
  },
  {
    "name": "Illustrative: vitamins on the marketplace",
    "sub": "Boots — wellbeing and replenishment",
    "img": "/images/case-nutriblend.webp",
    "alt": "Customer paying by card at a shop counter with shelves behind",
    "gallery": "Wellbeing listings",
    "challenge": "Good products, late dispatch, supplement claims copied from another market.",
    "services": "Compliance content, fulfilment and repeat mechanics.",
    "strategy": "UK-allowed benefit language, dispatch to standard, replenishment timing by pack size.",
    "result": "Trust and repeat purchase treated as the business model. Illustrative only.",
    "metrics": [
      {
        "value": "Allowed",
        "label": "Benefit language"
      },
      {
        "value": "On time",
        "label": "Seller dispatch"
      },
      {
        "value": "Planned",
        "label": "Repeat orders"
      }
    ]
  },
  {
    "name": "Illustrative: electrical beauty at Christmas",
    "sub": "Boots — devices and gifting",
    "img": "/images/ebay-case-grooming.webp",
    "alt": "Amber dropper bottle and black tin on a dark surface",
    "gallery": "Device range",
    "challenge": "A giftable device that planned Christmas in November and explained itself in jargon.",
    "services": "Seasonal planning, demonstration content and availability.",
    "strategy": "Gift sets and content committed early, safety and warranty clear, hero stock defended.",
    "result": "Christmas handled as the range review it is. Illustrative, no invented figures.",
    "metrics": [
      {
        "value": "Early",
        "label": "Season committed"
      },
      {
        "value": "Shown",
        "label": "Device in use"
      },
      {
        "value": "Clear",
        "label": "Warranty and safety"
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
    <div className="boo-card-head">
      <span className="boo-tile boo-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="boo-list-card">
      <div className="boo-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BootsSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero boo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Boots Seller Management</Pill>
              <h1>Boots Seller Management for Health and Beauty Brands</h1>
              <p className="lead">Boots is Britain's health and beauty habit: pharmacies and beauty halls on the high street, boots.com in the basket, and an Advantage Card that turns shampoo, vitamins and No7 into points customers actually plan around. Brands arrive as ranged suppliers or, in selected categories, through Boots' curated marketplace and dropship arrangements, where the seller typically fulfils the order. Neither route is an open door, and medicines and pharmacy lines are a regulated world of their own. We prepare brands for the scrutiny — claims, safety, margin and service — and then trade the range. That trust is the asset and the examination: a customer who collects a prescription at the counter expects the serum, the vitamins and the baby product to have been chosen with the same care.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row boo-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boots audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="boo-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bty-hero.webp"
                  alt="Shelves stocked with skincare and cosmetics products"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="boo-hero-stats">
                {heroStats.map((s) => (
                  <div className="boo-hero-stat" key={s.label}>
                    <span className="boo-hero-stat-icon">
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
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>What stops brands getting onto Boots</h2>
            <p className="lead">Boots buyers and marketplace teams are protecting a pharmacy's trust. Unsubstantiated claims and shaky fulfilment end conversations quickly. Social proof helps, but it does not substitute for a claims dossier, stable supply, expiry control or a margin that survives the offers page.</p>
          </div>
          <div className="boo-prob-grid">
            {problems.map((pr) => (
              <article className="boo-prob-card" key={pr.title}>
                <span className="boo-tile boo-tile-orange boo-tile-lg">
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
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Boots service, marketplace and supplier</h2>
            <p className="lead">Eight services across readiness, compliance, content and trading, because in health and beauty those cannot be separated.</p>
          </div>
          <div className="boo-services-grid">
            {services.map((sv) => (
              <article className="boo-service-card" key={sv.num}>
                <p className="boo-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="boo-closing">Considering the wider beauty shelf? See <Link href="/platforms/">Superdrug</Link> in context, or <Link href="/platforms/">all platforms we support</Link>, before fixing your price architecture.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Day-to-day trading on boots.com</h2>
            <p className="lead">Availability, dispatch promises, questions and returns run to the standard a Boots customer assumes, whoever fulfils the parcel.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="boo-closing">The operating model behind our <Link href="/ecommerce-management/">eCommerce management</Link> service, with claims, dispatch and reactions handled to Boots standards.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Listings that pass claims and customers</h2>
            <p className="lead">Ingredients, directions, warnings and shade accuracy: the product page is both sales copy and a compliance document. Formula changes, new warnings and repackaging have to reach the page the week they happen, because an out-of-date ingredient list is a complaint waiting for a customer.</p>
          </div>
          <div className="boo-ops-grid">
            {catalogCards.map((c) => (
              <article className="boo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="boo-closing">INCI lists, directions, warnings and accurate shades are not admin. On boots.com they are compliance, conversion and returns control in one.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Search, categories and Advantage Card habits</h2>
            <p className="lead">Search by concern and ingredient, category browse, offers pages and Advantage Card personalisation decide visibility.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="boo-closing">Concern-led search inside Boots differs from Google. Our website method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>3 for 2, Price Advantage and retail media</h2>
            <p className="lead">3 for 2, Price Advantage, points events and retail media where eligible — mechanics that can build a brand or quietly eat it. Points, Price Advantage and 3 for 2 also change basket behaviour: customers stockpile, mix categories and time purchases, all of which belongs in the forecast.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="boo-closing">3 for 2 and retail media belong in a full paid plan; see our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Beauty content that stays compliant</h2>
            <p className="lead">Texture, shade, routine and results, shown honestly and within what cosmetics and health claims rules allow.</p>
          </div>
          <div className="boo-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="boo-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="boo-bullets-card">
            <div className="boo-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="boo-closing">Texture, shade and routine content standards sit on the <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section boo-page boo-navy">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion in a replenishment category</h2>
            <p className="lead">Replenishment is the prize: the second tube, the monthly vitamins, the shade bought again without a discount. The first order may come from an offer; the business is in the customer who returns at full price because the product, shade and routine were right.</p>
          </div>
          <div className="boo-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="boo-journey-item">
                <h4 className="boo-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right boo-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="boo-conv-grid">
            {conversionCards.map((c) => (
              <article className="boo-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list boo-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="boo-closing boo-closing-navy">Discount-led beauty trains customers to stockpile and wait. Replenishment at a fair price is the healthier Advantage Card habit.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Ratings, safety and account health</h2>
            <p className="lead">Ratings, adverse comments, dispatch performance and content accuracy watched as Boots will watch them.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Hay fever to Christmas: the Boots year</h2>
            <p className="lead">Hay fever, sun care, back to school, flu season, Christmas gifting: Boots demand is seasonal and predictable if you plan. Pollen counts, heatwaves, school illness and Christmas gifting are not surprises. Stock, claims approval and content simply have to be committed before them.</p>
          </div>
          <div className="boo-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="boo-timeline-item">
                <h4 className="boo-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right boo-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="boo-ops-grid">
            {campaignCards.map((c) => (
              <article className="boo-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="boo-closing">Hay fever, sun and flu seasons arrive on schedule. Claims approval and stock should not be the surprise.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>How we work a Boots account</h2>
            <p className="lead">Readiness and claims first, range argument second, trading third — and a straight answer if the route does not exist for your category. Where a category is closed or regulated beyond your route, we will tell you before content is written or stock is promised to anyone.</p>
          </div>
          <div className="boo-steps-grid">
            {steps.map((st) => (
              <article className="boo-step-card" key={st.num}>
                <p className="boo-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="boo-closing">Media spend behind unapproved claims or wrong shades buys returns faster. Compliance and content come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Boots help by category and goal</h2>
            <p className="lead">Skincare, vitamins, baby, electrical beauty and fragrance each face different rules. Start with yours.</p>
          </div>
          <div className="boo-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`boo-compare-row${i % 2 === 1 ? " boo-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why health and beauty brands use us</h2>
            <p className="lead">Compliance-literate, margin-aware and honest about curated access. That combination is the service.</p>
          </div>
          <div className="boo-why-grid">
            {whyUs.map((w) => (
              <article className="boo-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Boots scenarios, illustrative only</h2>
            <p className="lead">Illustrative scenarios, clearly labelled, with no invented sales or guaranteed listings.</p>
          </div>
          <div className="boo-case-grid">
            {cases.map((c) => (
              <article className="boo-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="boo-case-sub">{c.sub}</p>
                <Image className="boo-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="boo-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="boo-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="boo-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="boo-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="boo-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="boo-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="boo-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row boo-case-btns">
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
      <section className="section boo-page">
        <div className="container">
          <div className="boo-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Selling on Boots: your questions</h2>
            <p className="lead">Eight questions that come up in most Boots conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section boo-page final-cta-blue boo-cta">
        <div className="container">
          <h2>Get a Boots readiness review</h2>
          <p className="lead">Send us the range, claims evidence and margins. We will assess supplier versus marketplace fit, compliance gaps and promotional economics, and tell you the first two things to fix. Bring the claims evidence as it stands, not as you hope it will look. Gaps found in a review are cheap; gaps found by Boots are not.</p>
          <div className="btn-row boo-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boots audit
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

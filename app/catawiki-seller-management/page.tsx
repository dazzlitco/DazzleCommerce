import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Catawiki Seller Management Agency | Curated Auction Growth",
  description: "Catawiki seller management for special-object sellers: expert-review readiness, provenance and condition dossiers, auction presentation, reserves and cross-border shipping in Europe.",
  alternates: { canonical: "https://dazzlecommerce.com/catawiki-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/catawiki-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Catawiki Seller Management Agency | Curated Auction Growth",
    description: "Catawiki seller management for special-object sellers: expert-review readiness, provenance and condition dossiers, auction presentation, reserves and cross-border shipping in Europe.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catawiki Seller Management Agency | Curated Auction Growth",
    description: "Catawiki seller management for special-object sellers: expert-review readiness, provenance and condition dossiers, auction presentation, reserves and cross-border shipping in Europe.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on Catawiki?",
    "a": "Anyone can submit, but not everything is accepted. Catawiki's experts review objects for quality, authenticity and auction suitability, and they set estimates with the seller. We prepare submissions that give experts what they need, but acceptance sits with Catawiki."
  },
  {
    "q": "How do Catawiki fees and commission work?",
    "a": "Sellers pay commission on the hammer price, and buyer premiums and shipping arrangements affect what bidders are willing to pay. Exact terms vary and change over time; we model net proceeds per object on current terms before you consign."
  },
  {
    "q": "What objects fit Catawiki best?",
    "a": "Special objects with a story and a market: art, watches, jewellery, classic cars, wine, collectables and design among them. Everyday commodity stock usually belongs elsewhere, and we will tell you before you spend on preparation."
  },
  {
    "q": "Why was our object rejected or estimated low?",
    "a": "Usually evidence: thin provenance, unclear condition, weak photography, or an object that does not fit the auction's collector base. Experts can only value what they can verify."
  },
  {
    "q": "Who handles shipping and returns?",
    "a": "Sellers typically ship to the buyer after payment, often across borders, with packaging and insurance appropriate to fragile or high-value objects. We coordinate packing standards, tracked and insured shipping, and buyer communication."
  },
  {
    "q": "How do reserves and estimates work?",
    "a": "Experts propose an estimate range and, where applicable, a reserve is agreed so an object does not sell below an acceptable level. Setting reserves too high suppresses bidding; we model the trade-off per object."
  },
  {
    "q": "Who owns the Catawiki account and objects?",
    "a": "You do, always. The account, submissions and unsold objects remain yours. We operate with the access you grant, and documentation stays with you if the relationship ends."
  },
  {
    "q": "Can you run Catawiki alongside eBay and our own gallery?",
    "a": "Yes. Curated auctions suit special pieces while other channels suit repeatable stock. We plan which objects go where so channels do not cannibalise each other. See our eBay and platforms pages for the wider picture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-user-check",
    "value": "Expert-reviewed",
    "label": "Curated acceptance"
  },
  {
    "icon": "fa-solid fa-gavel",
    "value": "Auction-led",
    "label": "Competitive bidding"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Cross-border",
    "label": "European buyers"
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "value": "Trust-led",
    "label": "Provenance first"
  }
];

const heroChecks = [
  "Honest model first: Catawiki experts decide what is accepted and how it is estimated — we build the submission dossier, and we cannot guarantee acceptance or a hammer price",
  "Listings written for collectors comparing provenance, condition, authenticity and shipping across borders",
  "Reserves and expectations modelled after commission and shipping costs, so a strong hammer price is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Submissions experts cannot verify",
    "body": "Thin provenance and missing documents, so good objects are rejected or undervalued."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Condition left vague",
    "body": "Wear, restoration and faults undisclosed, suppressing bids and inviting disputes."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Photography below gallery bar",
    "body": "Dark phone snaps beside studio imagery, quietly losing collector confidence."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Reserves set by hope",
    "body": "Reserves above the market, so auctions end unsold and momentum is lost."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Estimates misunderstood",
    "body": "Treating the estimate as a promise rather than a bidding guide."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Shipping costs ignored",
    "body": "Cross-border, insured shipping unpriced, deterring international bidders."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Wrong auction chosen",
    "body": "Objects placed where their collectors are not looking."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Authenticity evidence thin",
    "body": "No certificates, hallmarks or maker detail for experts to rely on."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Seasonality missed",
    "body": "Peak collector seasons arriving with no consignment pipeline ready."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Fragile packing improvised",
    "body": "High-value objects shipped like parcels, with damage and claims to follow."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No sell-through view",
    "body": "Unsold lots never re-presented, repriced or rerouted to another channel."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Story untold",
    "body": "Provenance and rarity left out of the listing, so bidders see a commodity."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Catawiki Account Management",
    "body": "Consignment strategy, submission pipeline and the auction calendar once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Dossier Management",
    "body": "Provenance, condition, authenticity and photography completed to expert standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Catawiki Discovery & SEO",
    "body": "Keyword and category research for how collectors search special objects.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Auction Strategy & Reserves",
    "body": "Estimate and reserve modelling against net proceeds after commission.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Auction Management",
    "body": "Collector seasons and themed auctions planned with consignments ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography & Creative",
    "body": "Gallery-grade imagery that holds its own beside established consignors.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Bidder Optimization",
    "body": "Evidence clarity, shipping transparency and story that completes bidding.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Hammer results by category, plus a route across auction and retail channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable auction results and estimate research",
      "Collector demand analysis by category and country",
      "Expert submission and documentation requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content",
    "items": [
      "Titles with maker, period and key attributes clear",
      "Provenance, authenticity and condition stated with evidence",
      "Dimensions, materials, hallmarks and restoration detail",
      "Copy written for collectors comparing across borders"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Objects grouped into coherent consignments and themes",
      "Auction placement matched to collector audiences",
      "Imagery standards for condition comparison",
      "Hero pieces versus supporting lots separated"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Hammer-versus-estimate tracking by category",
      "Unsold-lot analysis feeding re-presentation decisions",
      "Reserve and estimate refinement cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Account management — consignment pipeline, submission files and brand presentation",
    "Dossier maintenance, condition updates and seasonal refreshes included",
    "Estimate and comparable-result monitoring across auctions"
  ],
  [
    "Buyer communication within platform response standards",
    "Operational monitoring — payment, dispatch and insured delivery",
    "Damage, returns and dispute handling with evidence packs"
  ],
  [
    "Auction scheduling and reserve maintenance",
    "Performance reporting on hammer prices, commission and net proceeds",
    "Ongoing optimization queued weekly and prioritised by value impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from collector search behaviour",
    "Title optimization with maker, period and object terms up front",
    "Attribute completeness, which feeds category filtering"
  ],
  [
    "Auction and theme placement done properly",
    "Imagery quality as a click-through factor in auction grids",
    "Seller history and completed sales as standing trust inputs"
  ],
  [
    "Estimate position against comparable auction results",
    "Seasonal consignments refreshed ahead of collector peaks",
    "Competitor tracking across European auction platforms"
  ]
];

const paidLists: string[][] = [
  [
    "Consignment timing by category season and theme",
    "Hero-piece presentation tested before scaling volume",
    "Collection storytelling that lifts supporting lots"
  ],
  [
    "Campaign timing built around peak collector seasons",
    "Gallery-grade creative and copy for every consignment",
    "Launch support separated from evergreen auction activity"
  ],
  [
    "Reserve depth modelled against commission and shipping",
    "Channel-level split across Catawiki and other routes to market",
    "Promotion measured against net proceeds, not hammer headlines"
  ]
];

const healthLists: string[][] = [
  [
    "Submission acceptance and expert-feedback tracking",
    "Lot status — rejected, unsold or disputed objects",
    "Dispatch time and insured-delivery performance tracking"
  ],
  [
    "Damage and returns tracking with cause analysis",
    "Consignment pipeline and sell-through by category",
    "Comparable-result monitoring across European auctions"
  ],
  [
    "Provenance, authenticity and condition-file maintenance",
    "Themed-auction and collector-season calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/etsy-hero.webp",
    "alt": "Hands shaping wet clay on a pottery wheel",
    "title": "Craft & ceramics"
  },
  {
    "img": "/images/fur-acquisition.webp",
    "alt": "A classical portrait above a sofa and leather chairs in a moody room",
    "title": "Art & interiors"
  },
  {
    "img": "/images/jwl-gifting.webp",
    "alt": "A necklace and rings in a lit glass display case",
    "title": "Jewellery presentation"
  },
  {
    "img": "/images/uk-ind-jewelry.webp",
    "alt": "Gold bracelets and bangles arranged on cushions and stands",
    "title": "Gold & hallmarks"
  },
  {
    "img": "/images/etsy-tile-process.webp",
    "alt": "Hands holding a rough clay vase on a workbench",
    "title": "Maker process"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "Sculptural white chairs and a curved sofa in a bright room",
    "title": "Design furniture"
  },
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "A folded shirt, wallet, glasses, watch and shoe laid flat",
    "title": "Watches & accessories"
  },
  {
    "img": "/images/etsy-tile-scale.webp",
    "alt": "A yellow tape measure extended on a white surface",
    "title": "Dimensions & scale"
  }
];

const creativeLists: string[][] = [
  [
    "Gallery-grade hero imagery, not phone snaps",
    "Condition, hallmark and signature close-ups",
    "Scale and dimension graphics that prevent disputes",
    "Provenance documents photographed legibly"
  ],
  [
    "Colour-accurate imagery across every lot",
    "Seasonal consignment and themed-auction creative",
    "Seller presentation maintained to gallery standard",
    "Short inspection clips for mechanical and high-value pieces"
  ]
];

const journeyLabels = [
  "Submission",
  "Expert review",
  "Auction",
  "Insured delivery"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Estimates grounded in comparable results",
      "Reserves that protect value without killing bidding",
      "Consignments timed to collector seasons"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Imagery that survives grid comparison",
      "Provenance and condition clarity",
      "Shipping cost and insurance kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Expert-reviewed evidence packs",
      "Responsive, knowledgeable buyer communication",
      "Packing standards appropriate to value and fragility"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Themed consignments collectors return for",
      "A pipeline of fresh special objects",
      "Results that earn the next consignment"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Dossiers ready",
  "Expert review",
  "Auction season",
  "Peak sale",
  "Post-sale"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector Calendar",
    "items": [
      "Seasonal and themed auctions planned ahead",
      "Consignments built around category demand",
      "Expert-review lead times built into the plan"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Reserve Mechanics",
    "items": [
      "Reserve construction with modelled net proceeds",
      "Estimate refinement by lot, not blanket optimism",
      "Comparable-result monitoring during sale windows"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Presentation scaled for peak auction windows",
      "Imagery and dossier refresh ahead of sale",
      "Hero pieces supported inside themed traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Sale",
    "items": [
      "Net proceeds after commission and shipping",
      "Hammer-versus-estimate quality by category",
      "Learnings fed into the next consignment plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Consignment readiness, provenance files, condition detail, photography, reserves and shipping. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable auction results, collector demand analysis, plus a net-proceeds model with commission and shipping in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around the collector calendar, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix dossiers, imagery and condition evidence before submitting."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Consignments timed to themed and seasonal auctions, scaled into demand."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Acceptance, hammer results and delivery monitored weekly, then scaling — more categories, or adjacent channels."
  }
];

const fitRows = [
  {
    "goal": "Get accepted and sell",
    "fit": "Submission readiness — provenance dossier, condition evidence and photography."
  },
  {
    "goal": "Fix lots that do not reach estimate",
    "fit": "Dossier management — story, imagery, dimensions and authenticity detail."
  },
  {
    "goal": "Improve auction discovery",
    "fit": "Category and theme placement plus attribute completeness."
  },
  {
    "goal": "Increase hammer prices",
    "fit": "Presentation plus reserves plus timing, in that order."
  },
  {
    "goal": "Win peak collector season",
    "fit": "Consignment pipeline and dossier planning for seasonal sales."
  },
  {
    "goal": "Protect seller standing",
    "fit": "Buyer communication, packing discipline and insured delivery."
  },
  {
    "goal": "Move unsold lots",
    "fit": "Re-presentation, reserve refinement and rerouting to other channels."
  },
  {
    "goal": "Expand across Europe",
    "fit": "Multi-channel strategy across Catawiki, eBay and your own gallery on one consignment plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Curated-Auction Focus",
    "body": "Catawiki collectors compare provenance, condition and shipping, and we build dossiers that win that comparison."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Curation",
    "body": "Acceptance and estimates sit with Catawiki's experts; we prepare you properly and say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Evidence Discipline",
    "body": "Provenance and condition files treated as conversion work, not admin."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Communication, packing and delivery monitored weekly, because trust gates future consignments."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Collector Calendar Discipline",
    "body": "Seasonal and themed auctions planned well ahead rather than reactively."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Hammer-versus-estimate results and acceptance rates drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net proceeds after commission and shipping — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Catawiki alongside eBay and your own gallery, with consignment routing kept in harmony."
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
    "name": "Atelier Noord Ceramics",
    "sub": "Catawiki — studio ceramics",
    "img": "/images/etsy-case-aurelia.webp",
    "alt": "A pottery workbench with tools, bowls and a spinning wheel",
    "gallery": "Maker dossier rebuild",
    "challenge": "Beautiful pieces, thin evidence: no maker history and photography that hid glaze detail.",
    "services": "Dossiers, photography and auction timing.",
    "strategy": "Rebuild submissions with provenance summaries and gallery imagery, then consign into themed sales.",
    "result": "Higher acceptance and hammer results closer to estimate.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Acceptance rate"
      },
      {
        "value": "Closer",
        "label": "To estimate"
      },
      {
        "value": "Fewer",
        "label": "Unsold lots"
      }
    ]
  },
  {
    "name": "Maison Verre Jewellery",
    "sub": "Catawiki — fine jewellery",
    "img": "/images/can-ind-jewelry.webp",
    "alt": "Gold bracelets displayed on cushioned stands in a wooden tray",
    "gallery": "Hallmark and condition sets",
    "challenge": "Strong pieces estimated cautiously because hallmarks and condition were undocumented.",
    "services": "Evidence packs, reserves and shipping.",
    "strategy": "Hallmark close-ups, condition reports and reserve modelling against comparable results.",
    "result": "Firmer estimates and steadier sell-through across seasons.",
    "metrics": [
      {
        "value": "Firmer",
        "label": "Estimates"
      },
      {
        "value": "Steadier",
        "label": "Sell-through"
      },
      {
        "value": "Higher",
        "label": "Net proceeds"
      }
    ]
  },
  {
    "name": "Harbour & Pine Collectables",
    "sub": "Catawiki — design & collectables",
    "img": "/images/etsy-case-harvest.webp",
    "alt": "Hands opening a black presentation box on hessian fabric",
    "gallery": "Packing and presentation standard",
    "challenge": "Good objects, improvised packing and shipping costs that deterred cross-border bidders.",
    "services": "Presentation, insured shipping and consignments.",
    "strategy": "Packing standards by fragility, transparent shipping, and themed consignment planning.",
    "result": "More international bidding and fewer damage disputes.",
    "metrics": [
      {
        "value": "More",
        "label": "Cross-border bids"
      },
      {
        "value": "Fewer",
        "label": "Damage claims"
      },
      {
        "value": "Higher",
        "label": "Hammer prices"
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
    <div className="ctw-card-head">
      <span className="ctw-tile ctw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ctw-list-card">
      <div className="ctw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CatawikiSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ctw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Catawiki Seller Management</Pill>
              <h1>Catawiki Seller Management for Special-Object Auction Sellers</h1>
              <p className="lead">Catawiki is Europe's curated auction platform for special objects — art, watches, jewellery, classic cars, collectables and more — where in-house experts review submissions before they reach auction. Acceptance is earned, presentation decides bidding, and buyers across Europe and beyond compare provenance, condition and shipping before they commit. We prepare sellers for that expert bar and run auctions like a gallery consignment, season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ctw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Catawiki audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ctw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jwl-hero.webp"
                  alt="Gold bracelets and rings displayed on stands in a jewellery boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ctw-hero-stats">
                {heroStats.map((s) => (
                  <div className="ctw-hero-stat" key={s.label}>
                    <span className="ctw-hero-stat-icon">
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
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Catawiki seller challenges we solve</h2>
            <p className="lead">Catawiki rewards objects with verified stories and sellers who present them impeccably. Most stalled consignments have an evidence or presentation problem long before demand is the issue.</p>
          </div>
          <div className="ctw-prob-grid">
            {problems.map((pr) => (
              <article className="ctw-prob-card" key={pr.title}>
                <span className="ctw-tile ctw-tile-orange ctw-tile-lg">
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
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Catawiki services</h2>
            <p className="lead">Eight services covering the whole curated-auction operation. On Catawiki, expert acceptance and evidence quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ctw-services-grid">
            {services.map((sv) => (
              <article className="ctw-service-card" key={sv.num}>
                <p className="ctw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ctw-closing">Selling repeatable stock elsewhere too? See <Link href="/ebay-store-management/">eBay</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Submission quality and shipping reliability are the two things that most often hold a Catawiki seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ctw-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Catawiki.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Dossier work is unusually front-loaded, because experts judge the submission before collectors ever see the object.</p>
          </div>
          <div className="ctw-ops-grid">
            {catalogCards.map((c) => (
              <article className="ctw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctw-closing">On the last few consignors we took on, most submissions had no provenance summary. Adding one is usually a better estimate conversation.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Catawiki search &amp; organic visibility</h2>
            <p className="lead">Catawiki discovery mixes search, category auctions, themed sales and expert curation. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ctw-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Catawiki advertising &amp; paid growth</h2>
            <p className="lead">Promotional levers around Catawiki centre on auction placement, themed sales and presentation quality rather than open ad spend. Timing consignments to collector seasons matters more than budget.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ctw-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the gallery wall in curated auctions. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ctw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ctw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ctw-bullets-card">
            <div className="ctw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ctw-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ctw-page ctw-navy">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control bidding, so optimization means everything upstream — and on Catawiki, evidence, presentation and shipping clarity do much of the selling.</p>
          </div>
          <div className="ctw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ctw-journey-item">
                <h4 className="ctw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctw-conv-grid">
            {conversionCards.map((c) => (
              <article className="ctw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ctw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ctw-closing ctw-closing-navy">A reserve set by hope quietly trains bidders to wait for the relist. Realistic reserves are often worth more than high ones.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Acceptance rates, hammer-versus-estimate results and shipping outcomes affect seller standing and future estimates directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Collector demand concentrates around seasonal auctions, themed sales and gifting peaks. Planning consignments around them decides a large share of the year.</p>
          </div>
          <div className="ctw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ctw-timeline-item">
                <h4 className="ctw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ctw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ctw-ops-grid">
            {campaignCards.map((c) => (
              <article className="ctw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ctw-closing">Peak sales are won on dossier and photography preparation, not last-minute reserve cuts. Treating a themed auction as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Catawiki growth process</h2>
            <p className="lead">Six steps. Evidence quality and expert acceptance sit at the front, because nothing else can start until objects are approved and presentable.</p>
          </div>
          <div className="ctw-steps-grid">
            {steps.map((st) => (
              <article className="ctw-step-card" key={st.num}>
                <p className="ctw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ctw-closing">Promoting a weak listing harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Catawiki services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most consignors need two of these, not eight.</p>
          </div>
          <div className="ctw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ctw-compare-row${i % 2 === 1 ? " ctw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Catawiki</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ctw-why-grid">
            {whyUs.map((w) => (
              <article className="ctw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Catawiki results &amp; case studies</h2>
            <p className="lead">Three special-object sellers with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ctw-case-grid">
            {cases.map((c) => (
              <article className="ctw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ctw-case-sub">{c.sub}</p>
                <Image className="ctw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ctw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ctw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ctw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ctw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ctw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ctw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ctw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ctw-case-btns">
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
      <section className="section ctw-page">
        <div className="container">
          <div className="ctw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Catawiki FAQs</h2>
            <p className="lead">Eight questions that come up in most Catawiki conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ctw-page final-cta-blue ctw-cta">
        <div className="container">
          <h2>Find out what your objects could do on Catawiki</h2>
          <p className="lead">Book a Catawiki audit. We will review consignment readiness, provenance files, condition evidence, photography, reserves and shipping, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ctw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Catawiki audit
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

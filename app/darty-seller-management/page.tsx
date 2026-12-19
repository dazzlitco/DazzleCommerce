import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
  description: "Darty seller management in France: sell on Darty — Fnac Darty marketplace, Darty Max after-sales expectations, kitchens and appliance service.",
  alternates: { canonical: "https://dazzlecommerce.com/darty-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/darty-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
    description: "Darty seller management in France: sell on Darty — Fnac Darty marketplace, Darty Max after-sales expectations, kitchens and appliance service.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Darty Seller Management Agency | France Appliance & Electronics Growth",
    description: "Darty seller management in France: sell on Darty — Fnac Darty marketplace, Darty Max after-sales expectations, kitchens and appliance service.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Darty in France?",
    "a": "As a vendeur partenaire on the Fnac Darty marketplace or through supplier routes, subject to category fit, French requirements and service capability. We prepare the dossier; Darty decides on acceptance."
  },
  {
    "q": "What are Darty seller fees?",
    "a": "Commissions and any logistics or promotional charges vary by category and agreement, and installation, reprise and service provision belong in the margin too. We model actual offered terms, never invented percentages."
  },
  {
    "q": "Who is eligible to sell on Darty?",
    "a": "Businesses that can trade properly for France, meet labelling and safety rules, and service what they sell. For appliances, credible French repair and spare parts are effectively part of eligibility."
  },
  {
    "q": "What is Darty Max and why should sellers care?",
    "a": "Darty’s subscription repair service for household appliances. Subscribers think in years of working machines, so repairability, parts and longevity outsell small discounts."
  },
  {
    "q": "How do soldes and Black Friday work at Darty?",
    "a": "Soldes periods and reference prices are legally framed in France; Black Friday is a separate commercial peak. Both need stock, installers and lawful pricing planned early."
  },
  {
    "q": "Who installs appliances and takes the old one away?",
    "a": "It depends on category and agreement, but livraison, installation and reprise must be answered on the listing. We make the route explicit and track failures."
  },
  {
    "q": "What fits Darty best?",
    "a": "Électroménager, kitchens, televisions, computing and the accessories, parts and care around them — purchases where trust and service decide."
  },
  {
    "q": "Can Darty sit beside Fnac and Amazon.fr?",
    "a": "Yes, with fascia discipline. Darty should carry the service-led expression of the range, priced coherently with Fnac and the generalists."
  },
  {
    "q": "How does Darty Cuisine change appliance selling?",
    "a": "It turns ovens, hobs, refrigeration and dishwashers into kitchen projects with design, fitting and installation attached. Brands that supply exact built-in dimensions, project imagery and installer-friendly documentation fit that world; loose-box listings do not."
  },
  {
    "q": "What happens when a Darty customer needs a spare part in year five?",
    "a": "That moment decides whether the contrat de confiance was real. We check parts availability and repair routes before launch, state them honestly on listings, and track SAV cases so year-five problems are answered rather than discovered in reviews."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Trust",
    "label": "Contrat de confiance"
  },
  {
    "icon": "fa-solid fa-bolt",
    "value": "Darty Max",
    "label": "Repair subscribers"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "SAV",
    "label": "Service after sale"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Cuisine",
    "label": "Kitchen projects"
  }
];

const heroChecks = [
  "French service, spare-parts and guarantee arrangements tested before a single listing promises them",
  "Darty Max-aware pricing: years of use and repairability sold alongside the ticket price",
  "Kitchen, laundry and multimedia content in French, with installation and reprise answered"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Service promise with nobody behind it",
    "body": "Guarantee copy copied from home markets, no French repair route."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Spare parts unmentionable",
    "body": "No parts availability in a country legislating for durability."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Darty Max customers misunderstood",
    "body": "Repair subscribers sold impulse discounts instead of longevity."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Kitchen lines sold as loose boxes",
    "body": "Ovens and hobs with no project, fitting or Darty Cuisine context."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Installation assumed, never arranged",
    "body": "Built-in and heavy appliances delivered to bewildered households."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Breakdown demand out of stock",
    "body": "Refrigerators and washers unavailable precisely when old ones die."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Reviews full of SAV stories",
    "body": "Reliability complaints unanswered while rivals look safer."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Energy and repairability gaps",
    "body": "Mandatory French information missing or stale."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Dimensions that fail French kitchens",
    "body": "Width, depth and door swing wrong for real homes."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Soldes improvisation",
    "body": "Reference prices and periods handled without French law in mind."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Old appliance left behind",
    "body": "Reprise unclear, customers stuck with the dead machine."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Fnac overlap unplanned",
    "body": "Multimedia ranges priced incoherently across the group’s fascias."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Darty Marketplace Onboarding",
    "body": "Vendeur partenaire requirements, tax and category approval.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "French Technical Catalogue",
    "body": "Energy, repairability, dimensions and guarantee data verified."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Darty.com Discovery",
    "body": "Filters, brands and reliability signals matched to shoppers.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Darty Max-Aware Promotion",
    "body": "Longevity, guarantee and lawful soldes mechanics.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Delivery, Installation & Reprise",
    "body": "Heavy-goods logistics with old appliances removed."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Kitchen & Home Creative",
    "body": "Room sets, scale diagrams and connection detail.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Peace-of-Mind Conversion",
    "body": "Parts, repair and service proof on the page.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "After-Sales Analytics",
    "body": "Repair, returns and complaint themes, plus channel advice.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Trust Research",
    "items": [
      "Rival reliability reviews and service offers compared",
      "Parts and repair coverage mapped by region",
      "Kitchen and laundry project demand by season"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Pages SAV Can Keep",
    "items": [
      "Guarantee length and claim route in plain French",
      "Spare-parts availability stated honestly",
      "Dimensions, capacity, noise and energy complete",
      "Installation and reprise terms before checkout"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Architecture",
    "items": [
      "Kitchens grouped as projects, not loose SKUs",
      "Filters fed with capacity, width and energy",
      "Built-in and freestanding never confused",
      "Accessories and care attached to machines"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Longevity Care",
    "items": [
      "Repair themes traced back to listing claims",
      "Label and regulation changes applied promptly",
      "Successor models linked, parts for old ones signposted",
      "Seasonal content refreshed for projects and peaks"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Delivery and installation slots kept truthful",
    "Reprise of old appliances coordinated",
    "Breakdown-season availability protected"
  ],
  [
    "French SAV triage with named owners",
    "Repair and parts cases tracked to closure",
    "Kitchen project orders watched end to end"
  ],
  [
    "Soldes, rentrée and project calendars aligned",
    "Reporting on installed orders and service outcomes",
    "Weekly fixes ranked by trust at risk"
  ]
];

const organicLists: string[][] = [
  [
    "French terms, brands and model references covered",
    "Filter attributes complete for capacity and energy",
    "Reliability and repairability visible where compared"
  ],
  [
    "Room-scale first images for kitchens and laundry",
    "Reviews answered, not merely accumulated",
    "Project, rentrée and breakdown terms in season"
  ],
  [
    "Parts and accessories findable from the machine",
    "Built-in dimensions unambiguous in search",
    "Retired models pointing to successors and parts"
  ]
];

const paidLists: string[][] = [
  [
    "Offers framed in years of use for Darty Max households",
    "Lawful soldes and Black Friday mechanics",
    "Installation, reprise and guarantee bundles"
  ],
  [
    "Kitchen project campaigns in renovation season",
    "Rentrée computing and first-flat lines",
    "Emergency-replacement availability advertised honestly"
  ],
  [
    "Margin after delivery, installation and service provision",
    "Spend balanced across Fnac, Darty and generalists",
    "Judged on kept orders and quiet SAV inboxes"
  ]
];

const healthLists: string[][] = [
  [
    "SAV complaint themes read weekly in French",
    "Repair times and parts delays tracked",
    "Installation failure and damage monitored"
  ],
  [
    "Guarantee case ageing with escalation rules",
    "Stock for breakdown categories protected",
    "Label, index and regulation changes watched"
  ],
  [
    "Kitchen project milestones and delivery dates",
    "Soldes and seasonal calendar awareness",
    "Exceptions owned, dated and closed"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/elc-hero.webp",
    "alt": "A retail display of headphones, audio devices and speakers on shelves",
    "title": "Audio & TV range"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing cameras and electronics in a store aisle",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Home & living imagery"
  },
  {
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Black over-ear headphones against a yellow background",
    "title": "Headphone hero imagery"
  },
  {
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "title": "Home lifestyle imagery"
  },
  {
    "img": "/images/elc-lifecycle.webp",
    "alt": "Cables, chargers and a mouse packed in an organiser case",
    "title": "Cables & accessories"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery truck being unloaded outside a stone building",
    "title": "Large-appliance logistics"
  },
  {
    "img": "/images/elc-insight-conversion.webp",
    "alt": "Shelves of boxed smart plugs and bulbs in an electronics store",
    "title": "Smart-home range"
  }
];

const creativeLists: string[][] = [
  [
    "Kitchen room sets with fitting detail",
    "Laundry scale, connections and door swing",
    "Television viewing distance and mounts",
    "Control panels and interiors in French"
  ],
  [
    "Dimension diagrams for built-in appliances",
    "Repairability and parts graphics where earned",
    "Installation and reprise steps visualised",
    "Care and accessory imagery for long ownership"
  ]
];

const journeyLabels = [
  "Choose the retailer",
  "Compare reliability",
  "Book installation",
  "Repaired for years"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Name Behind It",
    "items": [
      "Darty trust transferred carefully",
      "Reviews that mention service kindly",
      "Guarantee without small-print games"
    ]
  },
  {
    "title": "The Right Fit",
    "items": [
      "Kitchen and laundry dimensions certain",
      "Capacity for the household",
      "Energy and noise for French homes"
    ]
  },
  {
    "title": "Arrival and Removal",
    "items": [
      "Delivery window kept",
      "Installed and connected",
      "Old machine taken away"
    ]
  },
  {
    "title": "Years of Use",
    "items": [
      "Darty Max and repair routes",
      "Spare parts when needed",
      "Next project bought in trust"
    ]
  }
];

const campaignTimeline = [
  "Service audit",
  "Compliance & catalogue",
  "Logistics proof",
  "Launch",
  "Projects / peaks",
  "SAV review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Darty’s Year",
    "items": [
      "Spring kitchen and renovation projects",
      "Rentrée computing and small appliances",
      "Black Friday screens, January soldes"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Trust Mechanics",
    "items": [
      "Longevity and guarantee before blunt discounts",
      "Lawful reference prices in soldes",
      "Installation and reprise bundles"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak and Breakdown Ops",
    "items": [
      "Installers and trucks booked for volume",
      "Emergency categories never left empty",
      "French SAV staffed for the surge after"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After the Peak",
    "items": [
      "Installed orders and repair themes together",
      "Which promises customers believed",
      "Range lessons for Fnac Darty reviews"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Service Verdict",
    "body": "French repair, parts and guarantee capability tested first."
  },
  {
    "num": "02",
    "title": "Compliance & Setup",
    "body": "Vendeur partenaire, tax and labelling requirements."
  },
  {
    "num": "03",
    "title": "Catalogue Build",
    "body": "French pages SAV can keep, model by model."
  },
  {
    "num": "04",
    "title": "Logistics Proof",
    "body": "Delivery, installation and reprise on real orders."
  },
  {
    "num": "05",
    "title": "Trade Projects and Peaks",
    "body": "Kitchens, rentrée, Black Friday and soldes."
  },
  {
    "num": "06",
    "title": "Earn the Trust",
    "body": "Range widened where service outcomes justify it."
  }
];

const fitRows = [
  {
    "goal": "Become a vendeur partenaire",
    "fit": "Service audit, compliance and French catalogue."
  },
  {
    "goal": "Rescue after-sales ratings",
    "fit": "SAV triage, parts clarity and review answers."
  },
  {
    "goal": "Sell kitchen projects",
    "fit": "Room sets, fitting detail and project timing."
  },
  {
    "goal": "Win breakdown demand",
    "fit": "Availability, fast delivery and reprise."
  },
  {
    "goal": "Run lawful soldes",
    "fit": "Reference prices and French promotional rules."
  },
  {
    "goal": "Speak to Darty Max households",
    "fit": "Longevity and repairability-led offers."
  },
  {
    "goal": "Cut installation failures",
    "fit": "Dimensions, built-in clarity and booked installers."
  },
  {
    "goal": "Balance Fnac and Darty",
    "fit": "Group fascias priced and ranged coherently."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Service First, Always",
    "body": "No listing promises repair nobody will perform."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Contrat de Confiance Understood",
    "body": "Trust treated as the product, machines included."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Darty Max Fluency",
    "body": "Years of use sold to subscription households."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Kitchen Project Sense",
    "body": "Appliances merchandised as rooms, not boxes."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French Compliance Care",
    "body": "Labels, indices and soldes law handled properly."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "SAV Data in Reporting",
    "body": "Repair times and complaints beside revenue."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Breakdown Availability",
    "body": "Emergency categories protected all year."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Refusals",
    "body": "Unserviceable ranges flagged before onboarding."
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
    "name": "Illustrative: laundry manufacturer",
    "sub": "Darty — reliability scenario",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "SAV and parts rebuild",
    "challenge": "Good machines with guarantee copy from another market and no visible French repair route.",
    "services": "Service mapping, catalogue and review care.",
    "strategy": "Plain-French guarantee, parts availability, installation and reprise bundles.",
    "result": "The intended direction: ratings that mention service kindly and fewer anxious returns.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Guarantee"
      },
      {
        "value": "Faster",
        "label": "Repair routes"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Illustrative: built-in kitchen brand",
    "sub": "Darty — Cuisine scenario",
    "img": "/images/elc-acquisition-2.webp",
    "alt": "Wireless headphones beside a closed laptop and phone",
    "gallery": "Project merchandising",
    "challenge": "Ovens and hobs listed as loose SKUs, fitting dimensions ambiguous, no room context.",
    "services": "Kitchen architecture, creative and operations.",
    "strategy": "Project groupings, dimension diagrams and installer coordination.",
    "result": "The intended direction: kitchens bought as projects, fitted without rework.",
    "metrics": [
      {
        "value": "Larger",
        "label": "Project baskets"
      },
      {
        "value": "Fewer",
        "label": "Fitting errors"
      },
      {
        "value": "Better",
        "label": "Installation"
      }
    ]
  },
  {
    "name": "Illustrative: refrigeration range",
    "sub": "Darty — breakdown scenario",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Availability and reprise",
    "challenge": "Refrigerators out of stock in summer breakdown season, old-appliance removal unclear.",
    "services": "Stock planning, logistics and content.",
    "strategy": "Protected emergency stock, honest delivery windows and reprise on the page.",
    "result": "The intended direction: the brand households can actually get when the old fridge dies.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Availability"
      },
      {
        "value": "Faster",
        "label": "Replacement"
      },
      {
        "value": "Quieter",
        "label": "SAV inbox"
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
    <div className="dty-card-head">
      <span className="dty-tile dty-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="dty-list-card">
      <div className="dty-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function DartySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero dty-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Darty Seller Management</Pill>
              <h1>Darty Seller Management for Appliance Brands in France</h1>
              <p className="lead">Darty built its name on the contrat de confiance and the red trucks: delivery, installation, reprise and a service après-vente French households actually believe in. Inside Fnac Darty today, with Darty Max subscription repair, Darty Cuisine studios and a marketplace of vendeurs partenaires, that promise has only sharpened. Brands that sell on Darty are not compared with anonymous sellers; they are compared with Darty itself. We manage ranges that can survive that comparison.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row dty-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Darty audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="dty-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lon-case-kitchenary.webp"
                  alt="A bright kitchen with red cookware on a gas hob and open shelves"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="dty-hero-stats">
                {heroStats.map((s) => (
                  <div className="dty-hero-stat" key={s.label}>
                    <span className="dty-hero-stat-icon">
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
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>The contrat de confiance still sets the test at Darty</h2>
            <p className="lead">A Darty customer has often chosen the retailer before the brand. Disappoint the service expectation and the listing, not just the order, is finished.</p>
          </div>
          <div className="dty-prob-grid">
            {problems.map((pr) => (
              <article className="dty-prob-card" key={pr.title}>
                <span className="dty-tile dty-tile-orange dty-tile-lg">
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
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Darty services for brands that can be serviced</h2>
            <p className="lead">Marketplace entry, French technical content, kitchen and appliance merchandising, and above all an after-sales story that holds up when a machine stops in year three.</p>
          </div>
          <div className="dty-services-grid">
            {services.map((sv) => (
              <article className="dty-service-card" key={sv.num}>
                <p className="dty-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="dty-closing">Darty is the trust-led leg of a French mix — see <Link href="/platforms/">all platforms we support</Link> for the others.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Seller operations under Fnac Darty standards</h2>
            <p className="lead">Delivery windows, installation, removal of the old appliance, spare parts and repair routes. Darty operations begin where ordinary eCommerce thinks the job ended.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="dty-closing">Underneath sits our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, extended into after-sales.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Darty product pages that promise only what SAV can keep</h2>
            <p className="lead">Dimensions, capacity, energy, noise, repairability and guarantee — written in French, checked against manufacturer documents, and never promising service nobody will provide.</p>
          </div>
          <div className="dty-ops-grid">
            {catalogCards.map((c) => (
              <article className="dty-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dty-closing">A guarantee claim with no French service route behind it is the fastest way to fail the contrat de confiance.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Finding products on Darty.com</h2>
            <p className="lead">Darty.com shoppers filter by brand, capacity, energy and availability, then read reviews for reliability. Attributes and honest ratings do the discovery work.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="dty-closing">Darty.com reliability reviews and Google France need different work; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Darty Max, guarantees and promotional economics</h2>
            <p className="lead">Darty Max changes the maths: customers subscribed to repair think in years of use, not ticket price. Promotions, soldes and Black Friday offers should speak that language.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="dty-closing">Soldes and Black Friday media still need discipline — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Imagery for kitchens, laundry and living rooms</h2>
            <p className="lead">Kitchens deserve room sets, laundry deserves scale and connections, televisions deserve viewing distance. Every image should reduce a service call.</p>
          </div>
          <div className="dty-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="dty-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="dty-bullets-card">
            <div className="dty-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="dty-closing">Kitchen sets and dimension diagrams come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section dty-page dty-navy">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Why Darty customers pay for peace of mind</h2>
            <p className="lead">Peace of mind closes Darty baskets: the right machine, installed properly, repairable for years, with a known name behind it.</p>
          </div>
          <div className="dty-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="dty-journey-item">
                <h4 className="dty-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dty-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dty-conv-grid">
            {conversionCards.map((c) => (
              <article className="dty-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list dty-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="dty-closing dty-closing-navy">A Darty Max household is buying years of working laundry. Sell longevity, not just a discount.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>After-sales performance, watched like a hawk</h2>
            <p className="lead">Repair times, parts availability, installation failures and complaint themes are seller health here. We watch them before Fnac Darty needs to ask.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Kitchens, rentrée and Black Friday at Darty</h2>
            <p className="lead">Kitchen projects in spring, rentrée computing, autumn cooking, Black Friday screens, January soldes — and breakdowns all year, when availability wins.</p>
          </div>
          <div className="dty-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="dty-timeline-item">
                <h4 className="dty-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right dty-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="dty-ops-grid">
            {campaignCards.map((c) => (
              <article className="dty-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="dty-closing">When a refrigerator dies in August, the brand in stock with fast delivery wins. Availability is a campaign.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Becoming a vendeur partenaire, step by step</h2>
            <p className="lead">Service capability first, compliance and catalogue next, campaigns last. Six stages in Darty’s own order of priorities.</p>
          </div>
          <div className="dty-steps-grid">
            {steps.map((st) => (
              <article className="dty-step-card" key={st.num}>
                <p className="dty-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="dty-closing">Service, parts and honest data first; promotion once the promise is true.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Darty help by brand objective</h2>
            <p className="lead">Entry, after-sales rescue, kitchen growth or a Black Friday — the objective shapes the work.</p>
          </div>
          <div className="dty-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`dty-compare-row${i % 2 === 1 ? " dty-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>We manage Darty as a service company that sells</h2>
            <p className="lead">Fnac Darty sells confidence with products attached. We manage brands accordingly, and flag ranges that cannot be serviced in France.</p>
          </div>
          <div className="dty-why-grid">
            {whyUs.map((w) => (
              <article className="dty-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Darty scenarios, honestly illustrative</h2>
            <p className="lead">Illustrative scenarios, not client claims: typical Darty situations, the intervention needed and the direction it should move. No precise statistics invented.</p>
          </div>
          <div className="dty-case-grid">
            {cases.map((c) => (
              <article className="dty-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="dty-case-sub">{c.sub}</p>
                <Image className="dty-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="dty-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="dty-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="dty-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="dty-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="dty-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="dty-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="dty-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row dty-case-btns">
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
      <section className="section dty-page">
        <div className="container">
          <div className="dty-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Darty questions from appliance brands</h2>
            <p className="lead">Vendeur partenaire eligibility, Darty Max and French rules raise the questions below. General matters live on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section dty-page final-cta-blue dty-cta">
        <div className="container">
          <h2>Earn a place behind the red Darty trucks</h2>
          <p className="lead">To sell on Darty, send your range and, just as importantly, your French service and spare-parts arrangements. We will test the promise before the paperwork.</p>
          <div className="btn-row dty-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Darty audit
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

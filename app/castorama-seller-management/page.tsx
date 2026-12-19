import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Castorama Seller Management | France & Poland DIY Growth",
  description: "Join Castorama in France or Poland the prepared way: French catalogue, ADEME EPR, Triman and marketplace readiness. Request your audit.",
  alternates: { canonical: "https://dazzlecommerce.com/castorama-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/castorama-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Castorama Seller Management | France & Poland DIY Growth",
    description: "Join Castorama in France or Poland the prepared way: French catalogue, ADEME EPR, Triman and marketplace readiness. Request your audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Castorama Seller Management | France & Poland DIY Growth",
    description: "Join Castorama in France or Poland the prepared way: French catalogue, ADEME EPR, Triman and marketplace readiness. Request your audit.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Castorama — marketplace or supplier?",
    "a": "Two doors exist and they suit different brands: supplying Castorama's own range, or selling as a selected third-party vendeur on its online marketplace where your category is open. Either way you apply with a range case, company and tax documents, EPR registrations and a catalogue that can pass publication checks. We assess which door is realistic, prepare the file and fiches, and manage the boutique if accepted. Castorama decides; nobody outside it can promise you a place."
  },
  {
    "q": "Who is eligible to sell on Castorama?",
    "a": "Businesses that can invoice properly, serve French (or Polish) customers in their language, meet dispatch and returns standards, and evidence product compliance and EPR registration for the market. Category fit matters as much as paperwork: the marketplace widens the DIY, jardin, déco and habitat range, it is not a general-merchandise bazaar. Non-EU brands also need GPSR responsible-person arrangements and a credible returns address."
  },
  {
    "q": "What are Castorama seller fees?",
    "a": "Castorama seller fees are set in the seller agreement and generally vary by category, with commission the main element and possible costs around services, promotions or payment handling; supplier terms are different again. We will not invent a percentage for you. Once terms are on the table we model each SKU after commission, livraison, returns under French consumer law and EPR eco-contributions."
  },
  {
    "q": "What French compliance do we need before Castorama?",
    "a": "Commonly: ADEME EPR identifiers (IDU) for packaging and any other streams your products fall into, Triman and Info-tri sorting information, French-language instructions and warnings, GPSR traceability and CE documentation where relevant, energy labels, and clear information on spare-parts availability. Energy-renovation ranges may face extra expectations where customers hope for aid such as MaPrimeRénov' — eligibility rules are specific, so we never promise them in copy."
  },
  {
    "q": "Is Castorama Polska just the French store translated?",
    "a": "No. Polish language, złoty pricing, different housing, climate, competitors and promotional habits make it a separate launch. Product data, compliance registrations, delivery partners and customer service all need Polish versions. Many brands sequence France first, then Poland with the catalogue lessons already learned."
  },
  {
    "q": "Who handles Castorama livraison, retrait and returns?",
    "a": "It depends on your agreement and category. Store collection suits the retail range; marketplace vendeurs typically carry clear dispatch, delivery and returns obligations, and French shoppers expect the legal withdrawal period and garantie légale de conformité to be honoured without argument. Bulky jardin, bathroom and flooring lines need appointment delivery priced in from the start."
  },
  {
    "q": "Which categories perform on Castorama?",
    "a": "Jardin and terrasse, peinture and déco, salle de bain, carrelage and sols, rangement, lighting, tools and rénovation énergétique lines that extend the store range rather than duplicate it cheaply. A clear look, complete caractéristiques and reliable stock matter more than an enormous SKU count."
  },
  {
    "q": "Who owns our Castorama boutique and catalogue?",
    "a": "You do — the seller account, ADEME identifiers, fiches produits, imagery and trading history. We operate with granted access, document everything in a form your team can reuse, and hand it back cleanly if you bring the work in-house."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-screwdriver-wrench",
    "value": "Curated",
    "label": "Vendeur selection"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "En français",
    "label": "Catalogue & service"
  },
  {
    "icon": "fa-solid fa-chart-line",
    "value": "2 markets",
    "label": "France & Poland"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Déco-led",
    "label": "Look plus specification"
  }
];

const heroChecks = [
  "Selected vendeurs, approved categories: we prepare the application and catalogue, Castorama decides — acceptance is never guaranteed",
  "Native-quality French fiches produits with Triman and Info-tri, pièces détachées and ADEME EPR identifiers in place",
  "France and Poland run as two markets — language, złoty pricing, climate and promotions — not one translated feed"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Applying with no category story",
    "body": "A catalogue dump sent to a retailer that selects vendeurs by range fit, then silence."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "No ADEME identifier",
    "body": "EPR registration, Triman and Info-tri discovered mid-onboarding, when fiches should already be publishing."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Machine-translated French",
    "body": "Fiches produits no bricoleur trusts, full of anglicisms and missing the terms people search."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Inches, vague colours",
    "body": "Dimensions, coverage and shades that cannot survive French filters or a déco-led comparison."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pièces détachées unmentioned",
    "body": "Spare-parts and garantie information absent, exactly where French shoppers look for reassurance."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Livraison promises from another country",
    "body": "Parcel assumptions applied to bathroom furniture, flooring and garden buildings."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Printemps missed by a month",
    "body": "Jardin ranges published after the season's visibility has been allocated."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Returns treated as an insult",
    "body": "Withdrawal and conformité obligations unpriced, then resented on every order."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Messages answered slowly, in English",
    "body": "Marketplace service levels slipping while a customer waits mid-renovation."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stock that contradicts the store",
    "body": "Online availability nobody believes because hero lines keep disappearing."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "One feed for France and Poland",
    "body": "Złoty pricing, Polish search terms and climate ignored in a translated copy-paste."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "The look sold without the rest",
    "body": "Paint without preparation, carrelage without colle et joint, lighting without bulbs."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Castorama Account Management",
    "body": "Application, category approval and daily boutique trading in French or Polish.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Fiches Produits & Catalogue",
    "body": "Caractéristiques, safety, pièces détachées and Info-tri completed to publication standard."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Castorama Search & Filters",
    "body": "French DIY vocabulary and attribute completeness; Polish built separately, never translated.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Retail Media, Soldes & Events",
    "body": "Sponsored and promotional visibility where eligible, timed to soldes and seasonal waves.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Printemps-to-Rentrée Planning",
    "body": "Jardin, terrasse, rentrée, Black Friday and chauffage stocked ahead of demand."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Déco-Led Creative",
    "body": "Styled rooms, colour-true swatches and specification graphics in one gallery.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Panier & Conversion Work",
    "body": "Coverage calculators in copy, complete-the-room bundles and honest delivery dates.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Poland Expansion & Analytics",
    "body": "Sell-through by category, then Castorama Polska in złoty when France is stable.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Before the feed",
    "items": [
      "Castorama range and marketplace gaps mapped by category",
      "French search vocabulary gathered from real bricoleur language",
      "ADEME streams, Triman and document needs listed per SKU"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "The fiche produit",
    "items": [
      "Title with product, dimension and material — in French, in centimetres",
      "Caractéristiques complete enough to pass filters and comparison",
      "Pièces détachées, garantie and safety information stated",
      "Coverage, compatibility and what else the job requires"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Range structure",
    "items": [
      "Variants by dimension, colour and finish as filters expect",
      "Category placement matching Castorama's habitat logic",
      "Déco collections kept together, seasonal lines flagged",
      "Accessories linked: colle, joint, bulbs, fixings"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "After publication",
    "items": [
      "Suppressed or incomplete fiches fixed weekly",
      "Return reasons fed back into colour and dimension data",
      "Seasonal refresh before printemps and rentrée",
      "Polish catalogue maintained as its own asset"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Vendeur account, category approvals and range reviews",
    "Fiches, prices and compliance documents kept current",
    "Price checks against Leroy Merlin, Brico Dépôt and ManoMano"
  ],
  [
    "French customer messages answered within service levels",
    "Dispatch, livraison and retrait expectations monitored",
    "Withdrawals and garantie cases handled without friction"
  ],
  [
    "Promotion and event deadlines owned per country",
    "Reporting on sell-through, returns and net margin",
    "Weekly fixes ordered by revenue at risk"
  ]
];

const organicLists: string[][] = [
  [
    "French keywords: perceuse sans fil, meuble vasque, carrelage",
    "Titles led by product, dimension and material",
    "Every filter attribute filled, in metric units"
  ],
  [
    "Category placement inside Castorama's habitat tree",
    "Styled first images that win the grid, specs that win the click",
    "Reviews and service levels protected as ranking inputs"
  ],
  [
    "Delivered price checked against French DIY rivals",
    "Seasonal vocabulary refreshed for jardin and chauffage",
    "Polish search built from Polish terms, not translations"
  ]
];

const paidLists: string[][] = [
  [
    "Offers modelled after commission, livraison and returns",
    "Sponsored placements where the marketplace offers them",
    "Room bundles: paint plus preparation, tile plus colle et joint"
  ],
  [
    "Spend following printemps, rentrée, Black Friday and soldes",
    "Déco creative for seasonal campaigns",
    "New-range launches separated from evergreen trading"
  ],
  [
    "Discount depth checked against French return behaviour",
    "Budgets split so France and Poland do not distort each other",
    "Measured on contribution, not chiffre d'affaires alone"
  ]
];

const healthLists: string[][] = [
  [
    "Service levels: dispatch, messages, cancellations",
    "Unpublished or non-compliant fiches flagged fast",
    "Livraison and bulky-appointment performance"
  ],
  [
    "Returns by cause — colour, dimension, damage, change of mind",
    "Stock cover through printemps and Black Friday",
    "Price drift against French competitors"
  ],
  [
    "ADEME, GPSR and certificate expiry watch",
    "Event cut-offs and seasonal deadlines owned",
    "A short exception list, in plain language"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "A styled living room with a white sofa and armchairs",
    "title": "Salon rénové, styled the French way"
  },
  {
    "img": "/images/case-kitchenary.webp",
    "alt": "Red enamel pots on a gas hob in a bright kitchen",
    "title": "Cuisine finished and lived in"
  },
  {
    "img": "/images/noon-case-kitchenary.webp",
    "alt": "Stainless steel kitchen utensils",
    "title": "Ustensiles and kitchen fittings"
  },
  {
    "img": "/images/b2b-capabilities.webp",
    "alt": "Cardboard boxes and packaging supplies stacked in a warehouse",
    "title": "Entrepôt: marketplace stock packed"
  },
  {
    "img": "/images/squarespace-case-ora.webp",
    "alt": "Living room with wooden shelving, leather chair and house plants",
    "title": "Rangement and déco inspiration"
  },
  {
    "img": "/images/fur-delivery.webp",
    "alt": "A delivery driver unloading furniture from the back of a truck",
    "title": "Livraison of bulky habitat"
  },
  {
    "img": "/images/tvv-warehouse.webp",
    "alt": "Operations worker checking catalogue details against a clipboard beside packed cartons",
    "title": "Stock and fiche control"
  },
  {
    "img": "/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp",
    "alt": "A warehouse of boxes and pallets",
    "title": "Pallets for France and Poland"
  }
];

const creativeLists: string[][] = [
  [
    "Styled room sets, not only packshots",
    "Colour-true swatches for peinture and textiles",
    "Dimension and coverage graphics in metric units",
    "Before-and-after renovation sequences"
  ],
  [
    "Installed bathroom, flooring and terrasse photography",
    "Printemps and rentrée campaign sets",
    "Short pose and installation clips",
    "Packaging shots that set livraison expectations"
  ]
];

const journeyLabels = [
  "Inspiration",
  "Fiche produit",
  "Stock et livraison",
  "Projet suivant"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioned in habitat",
    "items": [
      "Delivered price against French DIY rivals",
      "Déco collections with clear good-better-best tiers",
      "Promotions tied to seasonal waves"
    ]
  },
  {
    "title": "Shown as a look",
    "items": [
      "Styled imagery plus rigorous caractéristiques",
      "Colour, coverage and compatibility up front",
      "Honest stock and delivery dates"
    ]
  },
  {
    "title": "Reassured in French",
    "items": [
      "Garantie and pièces détachées explained",
      "Withdrawal and returns made simple",
      "Messages answered while the project is live"
    ]
  },
  {
    "title": "Invited back",
    "items": [
      "Seasonal déco and jardin drops",
      "Pièces détachées easy to reorder",
      "A boutique worth bookmarking"
    ]
  }
];

const campaignTimeline = [
  "Candidature",
  "Enregistrements",
  "Fiches prêtes",
  "Stock",
  "Saison",
  "Bilan"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "French waves",
    "items": [
      "Printemps jardin, terrasse, rentrée, Black Friday, chauffage",
      "Rénovation énergétique ranges ready before winter bills",
      "Stock committed while fiches can still be fixed"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Offer design",
    "items": [
      "Room and project bundles over blanket cuts",
      "Markdowns by stock age and season",
      "Delivered price watched across French channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Seasonal visibility",
    "items": [
      "Déco content refreshed before each wave",
      "New lines launched into existing traffic",
      "Retail media only where margin survives"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Bilan de saison",
    "items": [
      "Contribution after commission, livraison and returns",
      "Leftover jardin stock dealt with early",
      "Lessons carried into Poland, adapted not copied"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit de préparation",
    "body": "Category fit, ADEME and Triman status, French data, delivery economics and timing."
  },
  {
    "num": "02",
    "title": "French market and margin study",
    "body": "Castorama's range, French rivals and SKU economics after returns and eco-contributions."
  },
  {
    "num": "03",
    "title": "Application and registrations",
    "body": "Vendeur or supplier file built alongside EPR identifiers and documents."
  },
  {
    "num": "04",
    "title": "Catalogue in French",
    "body": "Fiches produits, imagery and attributes completed to publication standard."
  },
  {
    "num": "05",
    "title": "Launch into a wave",
    "body": "Printemps, rentrée or Black Friday — with stock and content ready first."
  },
  {
    "num": "06",
    "title": "Trade, then Poland",
    "body": "Service levels and sell-through reviewed weekly; Polska as a second, separate launch."
  }
];

const fitRows = [
  {
    "goal": "Get accepted in France",
    "fit": "Category case, registrations and fiches prepared as one credible application."
  },
  {
    "goal": "Rescue unpublished fiches",
    "fit": "Attribute, compliance and imagery gaps fixed SKU by SKU."
  },
  {
    "goal": "Be found on Castorama.fr",
    "fit": "French vocabulary, filters and habitat-correct placement."
  },
  {
    "goal": "Sell the look, not the SKU",
    "fit": "Déco creative and complete-the-room bundles."
  },
  {
    "goal": "Win printemps or rentrée",
    "fit": "Stock, content and offers ready before the wave."
  },
  {
    "goal": "Protect service levels",
    "fit": "French messages, dispatch discipline and clean returns."
  },
  {
    "goal": "Clear seasonal stock",
    "fit": "Bundles and timed markdowns before jardin ages."
  },
  {
    "goal": "Launch in Poland",
    "fit": "Polish catalogue, złoty pricing and local delivery, built properly."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "Kingfisher-market fluency",
    "body": "We know Castorama is not B&Q with subtitles — France and Poland get their own plans."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Straight about vendeur selection",
    "body": "Vendeurs are chosen. We prepare you well and never sell a guaranteed place."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "French compliance handled",
    "body": "ADEME IDU, Triman and Info-tri, GPSR, pièces détachées and garanties mapped early."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Native-quality catalogue",
    "body": "Fiches a bricoleur trusts, in centimetres and correct French."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Déco plus rigour",
    "body": "Styled imagery that sells the look, caractéristiques that survive comparison."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Seasonal wave planning",
    "body": "Printemps, rentrée and chauffage prepared in the quiet months."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Contribution, not turnover",
    "body": "Net after commission, livraison, returns and eco-contributions."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "France and Poland, one team",
    "body": "France and Poland coordinated without pretending they are the same market."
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
    "name": "Paint and déco brand",
    "sub": "Illustrative — Castorama France, peinture",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Colour made trustworthy",
    "challenge": "Shades photographed inconsistently, coverage missing, preparation products nowhere near the paint.",
    "services": "Fiches produits, swatches, bundles.",
    "strategy": "Colour-true imagery, coverage per litre by surface, sous-couche and tools attached to every hero shade.",
    "result": "Fewer colour returns and more complete decorating baskets.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Colour returns"
      },
      {
        "value": "Larger",
        "label": "Paniers"
      },
      {
        "value": "Clearer",
        "label": "Coverage"
      }
    ]
  },
  {
    "name": "Garden furniture maker",
    "sub": "Illustrative — jardin et terrasse",
    "img": "/images/etsy-case-grooming.webp",
    "alt": "Black bathroom fittings and a pump bottle against white tiles",
    "gallery": "Printemps, prepared in winter",
    "challenge": "Terrasse ranges published in April with parcel delivery promises on bulky sets.",
    "services": "Seasonal planning, livraison, creative.",
    "strategy": "Fiches and stock ready in January, appointment delivery and assembled dimensions stated plainly.",
    "result": "Earlier sell-through and calmer service levels.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Sell-through"
      },
      {
        "value": "Calmer",
        "label": "Service"
      },
      {
        "value": "Steadier",
        "label": "Ratings"
      }
    ]
  },
  {
    "name": "Bathroom range entering Poland",
    "sub": "Illustrative — Castorama Polska",
    "img": "/images/uk-ind-home.webp",
    "alt": "Bright living room with a grey sofa, shelving and garden views",
    "gallery": "A second launch, not a translation",
    "challenge": "French feed copied into Poland: euro logic, French terms, wrong delivery assumptions.",
    "services": "Polish catalogue, pricing, operations.",
    "strategy": "Polish fiches and search terms, złoty price architecture and local delivery partners.",
    "result": "A boutique Polish shoppers could actually buy from.",
    "metrics": [
      {
        "value": "Local",
        "label": "Catalogue"
      },
      {
        "value": "Correct",
        "label": "Pricing"
      },
      {
        "value": "Fewer",
        "label": "Returns"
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
    <div className="cas-card-head">
      <span className="cas-tile cas-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cas-list-card">
      <div className="cas-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CastoramaSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cas-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Castorama · Kingfisher Group</Pill>
              <h1>Castorama Seller Management for France and Poland</h1>
              <p className="lead">Castorama is Kingfisher's French and Polish home-improvement banner — sister to B&Q and Screwfix, but very much its own retailer. In France it mixes big-box stores, retrait en magasin and an online marketplace that has widened the range beyond what any aisle could hold; in Poland, Castorama Polska serves a different language, currency and housing stock altogether. We prepare brands for that curated, marketplace-style model and run the boutique in French or Polish, not in translated English.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cas-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Castorama audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  View pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cas-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-management-hero.webp"
                  alt="Warehouse aisle stacked with boxes and pallets"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cas-hero-stats">
                {heroStats.map((s) => (
                  <div className="cas-hero-stat" key={s.label}>
                    <span className="cas-hero-stat-icon">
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
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Frictions We Remove
            </Pill>
            <h2>Where foreign brands trip up on Castorama</h2>
            <p className="lead">The failures are rarely about product quality. They are about an ADEME identifier nobody applied for, fiches produits written by machine translation, dimensions in inches, and delivery promises that ignore how France actually receives bulky goods.</p>
          </div>
          <div className="cas-prob-grid">
            {problems.map((pr) => (
              <article className="cas-prob-card" key={pr.title}>
                <span className="cas-tile cas-tile-orange cas-tile-lg">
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
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Our Castorama Work
            </Pill>
            <h2>Castorama services for vendeurs and suppliers</h2>
            <p className="lead">Eight services shaped around a Mirakl-style marketplace inside a traditional retailer: category approval first, catalogue quality second, and only then visibility — because Castorama can simply not publish a sloppy feed.</p>
          </div>
          <div className="cas-services-grid">
            {services.map((sv) => (
              <article className="cas-service-card" key={sv.num}>
                <p className="cas-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cas-closing">Weighing French DIY options? Compare our <Link href="/leroy-merlin-seller-management/">Leroy Merlin</Link> work or browse <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-globe" center>
              Boutique Operations
            </Pill>
            <h2>Running the boutique: orders, messages and retraits</h2>
            <p className="lead">Marketplace orders, customer messages in French, returns under the garantie légale de conformité and stock that must also make sense next to store availability. We run that rhythm daily so your team does not have to.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cas-closing">The operating backbone is our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to vendeur service levels and French consumer law.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalogue en Français
            </Pill>
            <h2>Product sheets a French bricoleur will actually trust</h2>
            <p className="lead">A fiche produit carries legal as well as commercial weight in France: caractéristiques, disponibilité des pièces détachées, safety warnings and Info-tri sorting information all belong there, in correct French.</p>
          </div>
          <div className="cas-ops-grid">
            {catalogCards.map((c) => (
              <article className="cas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cas-closing">A complete fiche produit is the cheapest media you will ever buy on Castorama: it publishes faster, filters better and returns less.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Discovery on Castorama.fr
            </Pill>
            <h2>Search in French, filters in centimetres</h2>
            <p className="lead">Shoppers type perceuse sans fil, meuble vasque, carrelage imitation parquet — and filter hard by dimension, material and colour. We write for that vocabulary in France and start again, properly, in Polish for Castorama Polska.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cas-closing">Google.fr and Castorama.fr reward different French. The web side lives on our <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Retail Media &amp; Events
            </Pill>
            <h2>Promotions around soldes, printemps and Black Friday</h2>
            <p className="lead">France trades in waves: printemps for jardin and terrasse, the rentrée for rangement and small renovation, Black Friday, then winter heating and rénovation énergétique. Promotional spend follows those waves or it is wasted.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cas-closing">Retail media is one instrument; the full paid approach is set out on our <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-camera" center>
              Déco-Led Creative
            </Pill>
            <h2>Imagery with déco sensibility, specs with rigour</h2>
            <p className="lead">French DIY is unusually déco-led. Paint, flooring, lighting and bathroom ranges are bought as a look, then checked as a specification. Creative has to do both jobs in the same gallery.</p>
          </div>
          <div className="cas-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cas-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cas-bullets-card">
            <div className="cas-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cas-closing">Déco-led sets, colour-true swatches and spec graphics come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> studio.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cas-page cas-navy">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              The French DIY Journey
            </Pill>
            <h2>From inspiration to panier: converting Castorama traffic</h2>
            <p className="lead">Inspiration, comparison, a store-stock check, then livraison or retrait. Conversion work means removing doubt at each of those moments — colour accuracy, coverage, compatibility and an honest delivery date.</p>
          </div>
          <div className="cas-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cas-journey-item">
                <h4 className="cas-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cas-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cas-conv-grid">
            {conversionCards.map((c) => (
              <article className="cas-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cas-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cas-closing cas-closing-navy">French shoppers forgive a higher price sooner than a vague delivery date. Certainty converts; discounts merely subsidise doubt.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Account Standing
            </Pill>
            <h2>Service levels, garanties and compliance under watch</h2>
            <p className="lead">Marketplace standing rests on dispatch times, message response, cancellation and return handling. Add French consumer law and EPR registrations to that list and monitoring stops being optional.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-compass" center>
              Printemps to Rentrée
            </Pill>
            <h2>The French and Polish DIY calendar, planned properly</h2>
            <p className="lead">Printemps jardin, summer terrasse and climatisation, rentrée projects, Black Friday, chauffage — and in Poland a calendar shifted by climate and its own promotional habits. One plan per country, never a copy-paste.</p>
          </div>
          <div className="cas-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cas-timeline-item">
                <h4 className="cas-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cas-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cas-ops-grid">
            {campaignCards.map((c) => (
              <article className="cas-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cas-closing">Printemps is won in winter, when ranges, fiches and stock are still fixable. By April you are only choosing markdowns.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Becoming a Vendeur
            </Pill>
            <h2>How to sell on Castorama without the false promises</h2>
            <p className="lead">Sellers are selected, categories are approved and catalogues are checked before publication. Here is the honest sequence, including the registrations that must exist before your first fiche goes live.</p>
          </div>
          <div className="cas-steps-grid">
            {steps.map((st) => (
              <article className="cas-step-card" key={st.num}>
                <p className="cas-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cas-closing">Applying before the ADEME identifier and French fiches exist just earns a slower no. Sequence matters.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Goals, Translated
            </Pill>
            <h2>Castorama help matched to your objective</h2>
            <p className="lead">Whether the goal is a first French listing, a Polish launch in złoty, or rescuing a boutique that publishes but does not sell, start from the row that matches.</p>
          </div>
          <div className="cas-compare-head">
            <h4>Your objective</h4>
            <h4>Our Castorama response</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cas-compare-row${i % 2 === 1 ? " cas-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-award" center>
              Why Work With Us
            </Pill>
            <h2>Kingfisher-market fluency, in two languages</h2>
            <p className="lead">We speak the language of the category team and the customer — ADEME, Triman, pièces détachées, retrait — and we will tell you when Leroy Merlin or an open marketplace should come first.</p>
          </div>
          <div className="cas-why-grid">
            {whyUs.map((w) => (
              <article className="cas-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Illustrative Examples
            </Pill>
            <h2>Illustrative Castorama scenarios, clearly labelled</h2>
            <p className="lead">Illustrative scenarios based on the problems we are asked to fix, with directional outcomes only. They are not named Castorama clients and carry no invented percentages; your forecast comes from your own audit.</p>
          </div>
          <div className="cas-case-grid">
            {cases.map((c) => (
              <article className="cas-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cas-case-sub">{c.sub}</p>
                <Image className="cas-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cas-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cas-case-label">LE PROBLÈME</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cas-case-label">INTERVENTION</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cas-case-label">APPROCHE</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cas-case-label">TENDANCE</p>
                  <p>{c.result}</p>
                </div>
                <div className="cas-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cas-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cas-case-btns">
            <Link className="btn" href="/case-studies/">
              See real case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Open the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section cas-page">
        <div className="container">
          <div className="cas-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Vendeur Questions
            </Pill>
            <h2>Castorama seller fees, eligibility and FAQs</h2>
            <p className="lead">Eligibility, Castorama seller fees, EPR identifiers and the difference between France and Poland, answered straight. Broader questions are covered on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cas-page final-cta-blue cas-cta">
        <div className="container">
          <h2>Ready for Castorama.fr? Find out before you apply</h2>
          <p className="lead">Send us your range and we will audit category fit, French catalogue readiness, ADEME and Triman obligations, delivery economics and seasonal timing — then tell you plainly whether Castorama, Poland or another channel should be first.</p>
          <div className="btn-row cas-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request a Castorama audit
            </Link>
            <Link className="btn" href="/pricing/" style={{ background: "transparent", borderColor: "#fff" }}>
              Compare our packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

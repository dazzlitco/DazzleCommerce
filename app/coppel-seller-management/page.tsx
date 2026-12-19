import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Coppel Seller Management Agency | Mexico Retail Marketplace Growth",
  description: "Coppel seller management in Mexico: sell on Coppel with abonos-aware pricing, Spanish listings, marketplace onboarding and Buen Fin operations.",
  alternates: { canonical: "https://dazzlecommerce.com/coppel-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/coppel-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Coppel Seller Management Agency | Mexico Retail Marketplace Growth",
    description: "Coppel seller management in Mexico: sell on Coppel with abonos-aware pricing, Spanish listings, marketplace onboarding and Buen Fin operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coppel Seller Management Agency | Mexico Retail Marketplace Growth",
    description: "Coppel seller management in Mexico: sell on Coppel with abonos-aware pricing, Spanish listings, marketplace onboarding and Buen Fin operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Coppel in Mexico?",
    "a": "Through Coppel’s marketplace and supplier routes, subject to category fit and Mexican business documentation such as RFC and invoicing readiness. We prepare the paperwork, Spanish catalogue and pricing, while approval remains Coppel’s decision."
  },
  {
    "q": "What are Coppel seller fees?",
    "a": "Commissions and any service or logistics charges vary by category and agreement, and credit-led promotion has its own economics. We never invent a rate card; we model your margin on the terms Coppel actually offers, including freight and returns."
  },
  {
    "q": "Who is eligible to sell on Coppel?",
    "a": "Generally businesses that can invoice in Mexico, meet product and labelling requirements, and service nationwide delivery reliably. Foreign brands usually need a Mexican entity or a local partner structure, which we flag early."
  },
  {
    "q": "Why does the abono matter more than the price on Coppel?",
    "a": "Because many Coppel families buy through Crédito Coppel instalments. A product is judged on the regular payment it adds to the household budget, so pricing and offers must be built from that number."
  },
  {
    "q": "What sells well to Coppel customers?",
    "a": "Practical clothing, furniture, línea blanca, electronics and home lines with clear durability and garantía — products a family is comfortable paying for over time."
  },
  {
    "q": "How important is El Buen Fin on Coppel?",
    "a": "It is the November peak Mexican retail plans around, but quincena, Día de las Madres, regreso a clases and Navidad matter too. Stock and freight decisions belong months before banners."
  },
  {
    "q": "Do listings really need Mexican Spanish?",
    "a": "Yes. Medidas, talla, garantía and local product terms are how shoppers decide and search. Translated generic Spanish quietly loses both."
  },
  {
    "q": "Can Coppel run alongside Mercado Libre and our own store?",
    "a": "Yes, with care. Coppel reaches credit-led households the other channels may not, provided prices and instalment offers are planned so channels stay coherent."
  },
  {
    "q": "Should Coppel sellers plan for store pickup as well as delivery?",
    "a": "Where the programme and category allow it, yes. Coppel's store network is part of why families trust the name, and collection can rescue orders in towns where home delivery is slow or expensive. Availability data must be truthful, though: sending a customer to a store for stock that is not there damages the credit relationship more than a longer delivery promise would have."
  },
  {
    "q": "What language and size systems should Coppel listings use?",
    "a": "Mexican Spanish and the tallas, medidas and units Mexican households use at home. Imported size charts, inches and translated generic Spanish are quiet return generators, especially in clothing, school lines and furniture."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Abonos",
    "label": "Instalment-led buying"
  },
  {
    "icon": "fa-solid fa-credit-card",
    "value": "Nationwide",
    "label": "Towns, not just capitals"
  },
  {
    "icon": "fa-solid fa-language",
    "value": "Quincena",
    "label": "Payday-timed demand"
  },
  {
    "icon": "fa-solid fa-truck",
    "value": "Trusted",
    "label": "Crédito Coppel families"
  }
];

const heroChecks = [
  "Prices translated into the weekly abono a family actually judges, with Crédito Coppel and Coppel Pay behaviour in mind",
  "Mexican Spanish listings — medidas, materiales, garantía — written for phones and practical decisions",
  "RFC, invoicing and NOM-related product requirements checked before onboarding, not discovered during it"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Pricing for cash, not abonos",
    "body": "A ticket price that looks fine and a weekly payment no household will carry."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Premium tone, mass-market shelf",
    "body": "Imported storytelling beside practical ranges families compare on durability."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Mexico City assumptions",
    "body": "Delivery promises written for the capital, broken in smaller cities and towns."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Spanish that is not Mexican",
    "body": "Translated listings using terms Coppel shoppers never type or say."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Sizes without medidas",
    "body": "Furniture and clothing sold without the measurements that prevent returns."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Quincena ignored",
    "body": "Campaigns launched the week before payday, then blamed on the platform."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Buen Fin stock too late",
    "body": "November demand met with October purchase orders and empty listings."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Guarantee left vague",
    "body": "No clear garantía on appliances and electronics families pay for over months."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "RFC and invoicing gaps",
    "body": "Tax registration and factura readiness stalling marketplace onboarding."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Fragile packaging, long roads",
    "body": "Furniture and línea blanca damaged on the way to distant customers."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Children’s sizes guessed",
    "body": "School and clothing ranges with no usable Mexican size guidance."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Credit customers treated as cash buyers",
    "body": "Service and returns handled as if no lending relationship existed."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Coppel Marketplace Onboarding",
    "body": "RFC, documentation, category fit and seller setup handled in order.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Spanish Catalogue Management",
    "body": "Mexican Spanish titles, medidas, materiales and garantía on every line."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Coppel Category & Search Visibility",
    "body": "Placement and terms matched to how families browse Coppel.com.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Abonos-Aware Pricing & Offers",
    "body": "Instalment maths, quincena timing and credit-led promotion design.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Buen Fin & Seasonal Trading",
    "body": "Madres, regreso a clases, Buen Fin and Navidad stocked in time."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Practical Photography",
    "body": "Real homes, real scale, durability shown rather than claimed.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Household Conversion Work",
    "body": "Trust, delivery clarity and bundles for first-home baskets.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Mexican Channel Analytics",
    "body": "Sell-through by region and payday cycle, plus next-channel advice.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Household Research",
    "items": [
      "What families in your category can carry weekly",
      "Regional demand beyond the big metros",
      "Own-brand and incumbent price points at Coppel"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Listing Content in Mexican Spanish",
    "items": [
      "Medidas, material, capacidad and consumo stated",
      "Garantía and service terms in plain language",
      "What is included, what is assembled, what is not",
      "Delivery expectations honest by region"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Clothing by talla and age as parents shop",
      "Furniture and línea blanca by size and capacity",
      "First-home bundles: bed, mattress, bedding",
      "School-season lines separated from core range"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Ongoing Correction",
    "items": [
      "Returns traced to missing medidas or vague materials",
      "Regional sell-through reviewed, not just national totals",
      "Slow lines repriced through the abono, not only the ticket",
      "Seasonal refresh before each Mexican peak"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Stock accuracy across Coppel.com and your warehouse",
    "Dispatch times realistic for distant deliveries",
    "Packaging standards for furniture and appliances"
  ],
  [
    "Spanish customer care that respects the credit relationship",
    "Delivery exceptions chased before customers complain",
    "Returns and garantía cases tracked to closure"
  ],
  [
    "Quincena and campaign calendars on one operating page",
    "Reporting by region, category and instalment uptake",
    "Weekly fixes ranked by household orders at risk"
  ]
];

const organicLists: string[][] = [
  [
    "Mexican product terms, not translated catalogue jargon",
    "Category placement where families actually browse",
    "Attributes completed so filters can find the line"
  ],
  [
    "Mobile-first titles that survive small screens and slow data",
    "Ratings protected through honest medidas and materials",
    "First image showing scale, not just style"
  ],
  [
    "Regreso a clases and Madres terms refreshed in season",
    "Price and abono legible against Coppel own ranges",
    "Out-of-stock lines tidied so trust is not wasted"
  ]
];

const paidLists: string[][] = [
  [
    "Offers designed around the weekly payment, then the discount",
    "Sponsored visibility where Coppel makes it available",
    "Bundles for first homes and school lists"
  ],
  [
    "Quincena timing built into every campaign flight",
    "Buen Fin mechanics separated from everyday credit offers",
    "Coppel Pay and card moments considered, not assumed"
  ],
  [
    "Discount depth tested against returns and freight to distant towns",
    "Budget split across Mexican channels by household fit",
    "Campaigns judged on kept orders, not clicks"
  ]
];

const healthLists: string[][] = [
  [
    "Ratings and complaint themes read in Spanish weekly",
    "Listing flags and documentation requests cleared fast",
    "Dispatch and delivery performance by region"
  ],
  [
    "Damage and returns coded by cause and route",
    "Stock age watched before Buen Fin clears rivals",
    "Instalment uptake and price movement monitored"
  ],
  [
    "RFC, invoicing and product documents kept current",
    "Payday, school and holiday calendar awareness",
    "Exceptions with owners, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Boutique interior with rails of patterned garments",
    "title": "Family clothing range"
  },
  {
    "img": "/images/fur-hero.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Furniture & home imagery"
  },
  {
    "img": "/images/elc-acquisition.webp",
    "alt": "A shopper browsing electronics in a brightly lit store",
    "title": "Electronics retail presentation"
  },
  {
    "img": "/images/aus-ind-home.webp",
    "alt": "A modern living room furnished around a large window",
    "title": "Home essentials imagery"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller laid out as a daily routine",
    "title": "Beauty & personal care"
  },
  {
    "img": "/images/dub-commerce-delivery.webp",
    "alt": "White delivery van parked on a residential street",
    "title": "National delivery operations"
  },
  {
    "img": "/images/uk-ind-electronics.webp",
    "alt": "Headphones and round speakers arranged on slatted wooden shelving",
    "title": "Audio & small electronics"
  },
  {
    "img": "/images/fur-acquisition-2.webp",
    "alt": "A table covered with fabric and material samples",
    "title": "Fabric & finish detail"
  }
];

const creativeLists: string[][] = [
  [
    "Products photographed in believable Mexican homes",
    "Medidas graphics for furniture and línea blanca",
    "Fabric, stitching and material close-ups for clothing",
    "Capacity shown with real family loads"
  ],
  [
    "Size guidance parents can use for children",
    "Madres, school and Navidad campaign versions",
    "Assembly and installation steps where needed",
    "Durability detail instead of lifestyle gloss"
  ]
];

const journeyLabels = [
  "Browse categories",
  "Check the abono",
  "Trust the garantía",
  "Delivery home"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "The Weekly Payment",
    "items": [
      "Abono a household can carry",
      "Quincena timing respected",
      "Bundles that spread sensibly"
    ]
  },
  {
    "title": "Practical Trust",
    "items": [
      "Medidas, material and garantía clear",
      "Reviews from families like theirs",
      "Coppel name behind the purchase"
    ]
  },
  {
    "title": "Arrival Certainty",
    "items": [
      "Delivery times honest by town",
      "Packaging that survives the road",
      "Assembly expectations stated"
    ]
  },
  {
    "title": "Family Loyalty",
    "items": [
      "School, home and appliance needs across years",
      "Credit relationship bringing shoppers back",
      "Quality that survives the instalments"
    ]
  }
];

const campaignTimeline = [
  "RFC & setup",
  "Catalogue in Spanish",
  "Stock positioned",
  "Quincena launch",
  "Buen Fin",
  "Review"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "The Mexican Household Year",
    "items": [
      "Día de las Madres and family gifting",
      "Regreso a clases for clothing and school lines",
      "Navidad planned with Buen Fin, not after it"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Credit Mechanics",
    "items": [
      "Instalment offers modelled before discounts",
      "Quincena flights for big-ticket lines",
      "Price integrity across Mexican channels"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Peak Operations",
    "items": [
      "Freight and packaging ready for November volume",
      "Regional stock, not only capital-city stock",
      "Customer care staffed in Spanish for peak"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "After Buen Fin",
    "items": [
      "Kept orders once returns and damage settle",
      "Which abonos families actually accepted",
      "Range lessons for the next season"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Household Maths",
    "body": "Your prices translated into abonos and tested against Coppel categories."
  },
  {
    "num": "02",
    "title": "Mexican Paperwork",
    "body": "RFC, invoicing, product documents and seller requirements assembled."
  },
  {
    "num": "03",
    "title": "Catalogue in Spanish",
    "body": "Medidas, garantía and practical photography line by line."
  },
  {
    "num": "04",
    "title": "Soft Launch",
    "body": "Core range live, delivery and care proven on real orders."
  },
  {
    "num": "05",
    "title": "Payday Trading",
    "body": "Quincena offers and seasonal campaigns layered in."
  },
  {
    "num": "06",
    "title": "Regional Growth",
    "body": "Regions and categories widened where kept orders justify it."
  }
];

const fitRows = [
  {
    "goal": "Enter the Coppel marketplace",
    "fit": "Documentation, category fit and Spanish catalogue."
  },
  {
    "goal": "Make instalments sell",
    "fit": "Abono-led pricing and quincena campaign timing."
  },
  {
    "goal": "Reduce furniture returns",
    "fit": "Medidas, scale photography and packaging standards."
  },
  {
    "goal": "Reach beyond the metros",
    "fit": "Regional stock and honest delivery promises."
  },
  {
    "goal": "Win El Buen Fin",
    "fit": "Stock, freight and credit offers planned months out."
  },
  {
    "goal": "Sell school season properly",
    "fit": "Tallas, bundles and regreso a clases timing."
  },
  {
    "goal": "Protect family trust",
    "fit": "Garantía clarity and Spanish customer care."
  },
  {
    "goal": "Build a Mexico channel mix",
    "fit": "Coppel beside other platforms, prices kept coherent."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-store",
    "title": "We Price the Abono",
    "body": "Household weekly payments first, ticket price second."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Mexican Spanish, Properly",
    "body": "Terms families use, not translated catalogue copy."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Towns Count Too",
    "body": "Regional delivery and demand beyond Mexico City and Guadalajara."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Credit Relationship Respected",
    "body": "A disappointed Coppel customer is also a borrower; service reflects that."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Payday-Aware Trading",
    "body": "Quincena rhythm built into campaigns and stock."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Practical Creative",
    "body": "Scale, material and durability over gloss."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Kept-Order Reporting",
    "body": "Damage, returns and freight included in the result."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Honest Category Advice",
    "body": "If the household maths fails, we say so before onboarding."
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
    "name": "Illustrative: furniture maker",
    "sub": "Coppel — first-home scenario",
    "img": "/images/fur-acquisition.webp",
    "alt": "A furnished living room with artwork on the wall",
    "gallery": "Medidas and bundle rebuild",
    "challenge": "Beds and wardrobes listed without usable measurements, sold singly to families furnishing whole rooms.",
    "services": "Spanish catalogue, bundles and packaging.",
    "strategy": "Medidas graphics, first-home bundles priced through the abono, and road-worthy packaging.",
    "result": "The intended direction: fewer size returns and baskets that match how homes are actually furnished.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Size returns"
      },
      {
        "value": "Larger",
        "label": "Room baskets"
      },
      {
        "value": "Clearer",
        "label": "Weekly payment"
      }
    ]
  },
  {
    "name": "Illustrative: appliance brand",
    "sub": "Coppel — línea blanca scenario",
    "img": "/images/daraz-case-aurelia.webp",
    "alt": "Womenswear styled for marketplace campaign photography",
    "gallery": "Garantía and quincena offers",
    "challenge": "Refrigerators with vague warranty terms and campaigns launched just before payday.",
    "services": "Pricing, trust content and campaign timing.",
    "strategy": "Garantía stated plainly, capacity shown with family loads, offers timed to quincena and Buen Fin.",
    "result": "The intended direction: big-ticket lines families can commit to with confidence.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Trust"
      },
      {
        "value": "Better",
        "label": "Payday timing"
      },
      {
        "value": "Steadier",
        "label": "Kept orders"
      }
    ]
  },
  {
    "name": "Illustrative: children’s clothing range",
    "sub": "Coppel — regreso a clases scenario",
    "img": "/images/uk-case-kitchenary.webp",
    "alt": "Red cookware on a hob in a bright kitchen with wooden shelves",
    "gallery": "Talla guidance and school bundles",
    "challenge": "Parents guessing sizes from imported charts, school lines arriving after term began.",
    "services": "Size content, seasonal stock and creative.",
    "strategy": "Mexican talla guidance, school-list bundles and stock positioned before regreso a clases.",
    "result": "The intended direction: school season met ready, with fewer exchanges.",
    "metrics": [
      {
        "value": "Fewer",
        "label": "Exchanges"
      },
      {
        "value": "Earlier",
        "label": "Season readiness"
      },
      {
        "value": "Happier",
        "label": "Parents"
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
    <div className="cop-card-head">
      <span className="cop-tile cop-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cop-list-card">
      <div className="cop-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CoppelSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cop-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Coppel Seller Management</Pill>
              <h1>Coppel Seller Management for Brands in Mexico</h1>
              <p className="lead">Coppel was built from Culiacán outward on a simple promise to Mexican families: decent clothing, furniture, appliances and electronics they can take home today and pay for in abonos, small regular instalments, through Crédito Coppel and now Coppel Pay and BanCoppel. Its stores reach towns premium retail never bothered with. To sell on Coppel well, a brand must price for the weekly payment, not just the ticket — and that is how we run it.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cop-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coppel audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cop-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-ind-home.webp"
                  alt="A modern living room furnished around a large window"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cop-hero-stats">
                {heroStats.map((s) => (
                  <div className="cop-hero-stat" key={s.label}>
                    <span className="cop-hero-stat-icon">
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
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where brands misread the Coppel customer</h2>
            <p className="lead">A Coppel shopper is often furnishing a first home, dressing children for school or replacing a refrigerator that finally died. Imported-brand assumptions about cash payment, fast delivery and premium storytelling break quickly here.</p>
          </div>
          <div className="cop-prob-grid">
            {problems.map((pr) => (
              <article className="cop-prob-card" key={pr.title}>
                <span className="cop-tile cop-tile-orange cop-tile-lg">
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
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Coppel marketplace services, built around credit</h2>
            <p className="lead">Everything below starts from the household budget: what the abono looks like, when the quincena lands, and whether the product survives real family use.</p>
          </div>
          <div className="cop-services-grid">
            {services.map((sv) => (
              <article className="cop-service-card" key={sv.num}>
                <p className="cop-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cop-closing">Coppel is one leg of a Mexican channel mix — see <Link href="/platforms/">all platforms we support</Link> before deciding where it sits.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Trading on Coppel.com week by week</h2>
            <p className="lead">Coppel.com orders sit on top of a huge store and credit operation. Dispatch discipline, accurate stock and Spanish customer care matter more than campaign cleverness.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cop-closing">Underneath is our <Link href="/ecommerce-management/">eCommerce management</Link> discipline, adapted to credit-led retail.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Spanish listings a Coppel family can decide from</h2>
            <p className="lead">Listings must answer practical questions in Mexican Spanish: medidas, material, garantía, what arrives, and how long delivery to a smaller city realistically takes.</p>
          </div>
          <div className="cop-ops-grid">
            {catalogCards.map((c) => (
              <article className="cop-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cop-closing">A listing without medidas and garantía in plain Spanish asks a family to commit to months of abonos blind. Most will not.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Discovery inside Coppel: categories before keywords</h2>
            <p className="lead">Many Coppel customers browse categories and offers rather than typing precise searches, and many start on a phone with limited data. Structure and clarity beat keyword stuffing.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cop-closing">Search inside Coppel and search on Google Mexico reward different things; our web method is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Abonos, quincena and Coppel promotional mechanics</h2>
            <p className="lead">Promotion at Coppel is inseparable from credit. A discount that barely moves the weekly abono may do nothing; a well-built instalment offer in quincena week can move a warehouse.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cop-closing">Instalment offers belong in a wider media plan — see <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography for practical Coppel ranges</h2>
            <p className="lead">Show the product in a real Mexican home, at real scale, doing its job. Aspirational studio imagery that hides size and material creates returns and distrust.</p>
          </div>
          <div className="cop-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cop-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cop-bullets-card">
            <div className="cop-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cop-closing">Home-set photography and Spanish graphics come from our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> team.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cop-page cop-navy">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Converting a Coppel shopper who pays in instalments</h2>
            <p className="lead">The decision is rarely “can I afford this price?” It is “can I carry this abono, do I trust the quality, and will it actually arrive?” We optimise for those three questions.</p>
          </div>
          <div className="cop-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cop-journey-item">
                <h4 className="cop-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cop-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cop-conv-grid">
            {conversionCards.map((c) => (
              <article className="cop-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cop-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cop-closing cop-closing-navy">Cutting the ticket price while the weekly abono barely moves is theatre. Build the offer the customer actually feels.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Reliability: the currency Coppel trades in</h2>
            <p className="lead">Coppel lends to its customers, so a seller who disappoints them damages a credit relationship, not just an order. Reliability monitoring is therefore strict, and so is ours.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>El Buen Fin and the rest of the Coppel year</h2>
            <p className="lead">El Buen Fin in November, Día de las Madres, regreso a clases, Navidad and the quincena rhythm underneath everything. We plan stock and credit-led offers around how Mexican households actually get paid.</p>
          </div>
          <div className="cop-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cop-timeline-item">
                <h4 className="cop-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cop-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cop-ops-grid">
            {campaignCards.map((c) => (
              <article className="cop-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cop-closing">El Buen Fin stock decided in October is already late. Mexican peak planning starts with factories and freight, not banners.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From RFC to first Coppel order</h2>
            <p className="lead">Mexican tax and identity paperwork first, catalogue second, promotion last. Six stages with no shortcuts around the RFC.</p>
          </div>
          <div className="cop-steps-grid">
            {steps.map((st) => (
              <article className="cop-step-card" key={st.num}>
                <p className="cop-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cop-closing">Paperwork, household maths and reliable dispatch first. Coppel rewards sellers families can depend on.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What do you need from Coppel this quarter?</h2>
            <p className="lead">Tell us whether the job is entry, conversion or peak volume. The Coppel work differs sharply by goal.</p>
          </div>
          <div className="cop-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cop-compare-row${i % 2 === 1 ? " cop-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>A mass-market lens on Coppel, not a luxury one</h2>
            <p className="lead">We do not dress Coppel up as a premium department store or an open bazaar. It is mass-market, credit-led Mexican retail, and we manage it that way.</p>
          </div>
          <div className="cop-why-grid">
            {whyUs.map((w) => (
              <article className="cop-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Coppel scenarios, honestly labelled</h2>
            <p className="lead">Illustrative scenarios only — typical Coppel situations and the work they call for. No invented clients, no precise statistics dressed up as proof.</p>
          </div>
          <div className="cop-case-grid">
            {cases.map((c) => (
              <article className="cop-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cop-case-sub">{c.sub}</p>
                <Image className="cop-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cop-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cop-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cop-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cop-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cop-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cop-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cop-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cop-case-btns">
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
      <section className="section cop-page">
        <div className="container">
          <div className="cop-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Coppel seller questions, answered straight</h2>
            <p className="lead">Credit, abonos and marketplace eligibility prompt the questions below. General agency questions are on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cop-page final-cta-blue cop-cta">
        <div className="container">
          <h2>Reach the Mexican households Coppel already serves</h2>
          <p className="lead">If you want to sell on Coppel, send us your range and Mexican price points. We will translate them into abonos, check category fit and tell you whether the household maths works.</p>
          <div className="btn-row cop-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Coppel audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Boozt Seller Management | Nordic Fashion Brand Agency",
  description: "Boozt brand management for the Nordics: curated department-store range, Booztlet outlet, Swedish fulfilment, SEK and DKK pricing, and seasonal Nordic trading.",
  alternates: { canonical: "https://dazzlecommerce.com/boozt-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/boozt-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Boozt Seller Management | Nordic Fashion Brand Agency",
    description: "Boozt brand management for the Nordics: curated department-store range, Booztlet outlet, Swedish fulfilment, SEK and DKK pricing, and seasonal Nordic trading.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boozt Seller Management | Nordic Fashion Brand Agency",
    description: "Boozt brand management for the Nordics: curated department-store range, Booztlet outlet, Swedish fulfilment, SEK and DKK pricing, and seasonal Nordic trading.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "How to sell on Boozt?",
    "a": "Approach Boozt as a brand partner or supplier, not through a self-service seller centre. You present the range, wholesale or partner terms, delivery capability and why Nordic shoppers want it; Boozt's buyers decide. We build that case and run the trading if you are accepted."
  },
  {
    "q": "What does Boozt cost a brand?",
    "a": "There is no public commission card. Depending on the model you agree wholesale margin, partner fees, marketing contributions, markdown support and returns handling. Get every line in the agreement, then model net margin after Nordic returns."
  },
  {
    "q": "Who is eligible for Boozt?",
    "a": "Established Scandinavian and international brands in fashion, kids, sport, beauty and home with the quality, sustainability credentials and delivery reliability a curated department store expects. Unbranded marketplace sellers do not fit."
  },
  {
    "q": "What is Booztlet and why does it matter?",
    "a": "Boozt's off-price outlet, online and in Danish stores, selling prior-season stock. Planned well, it clears aged sizes without training Boozt.com shoppers to wait for discounts."
  },
  {
    "q": "Who fulfils Boozt orders?",
    "a": "Boozt runs a highly automated fulfilment centre at Ängelholm in Sweden for much of its range; exactly where your stock sits and who picks it depends on the partner model agreed. Returns grading and resale need agreeing up front."
  },
  {
    "q": "What about Norway, which is outside the EU?",
    "a": "Norwegian orders mean customs, VOEC or importer arrangements and NOK pricing, even though shoppers expect the same smooth delivery as in Sweden. Finland adds EUR and longer distances; Denmark adds DKK and very fast delivery expectations."
  },
  {
    "q": "Which categories does Boozt sell?",
    "a": "Women's, men's and children's fashion first, plus sport, beauty and home — the Nordic department store idea. Technical electronics and general merchandise belong elsewhere."
  },
  {
    "q": "Boozt, Zalando or Nelly in the Nordics?",
    "a": "Zalando is the European giant, Nelly is younger and fashion-led, Miinto connects boutiques. Boozt offers a curated, premium-leaning Nordic customer and an outlet arm; it suits brands protecting price and image."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-store",
    "value": "Malmö",
    "label": "Nordic department store"
  },
  {
    "icon": "fa-solid fa-shirt",
    "value": "Curated",
    "label": "Brand-partner model"
  },
  {
    "icon": "fa-solid fa-globe",
    "value": "Booztlet",
    "label": "Off-price outlet arm"
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "value": "Ängelholm",
    "label": "Automated fulfilment"
  }
];

const heroChecks = [
  "Boozt is not an open marketplace: it is a Malmö department store that buys and partners with selected brands, so the pitch is a range and margin case, not a seller registration",
  "Sweden, Denmark, Norway and Finland priced in SEK, DKK, NOK and EUR, with delivery and returns expectations set by Nordic shoppers, not continental ones",
  "Full-price Boozt and off-price Booztlet planned as one stock story, so last season has somewhere dignified to go"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Treating Boozt like Amazon",
    "body": "Looking for a seller centre that does not exist instead of preparing a buyer-facing range case."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "One price for four currencies",
    "body": "SEK prices converted mechanically into DKK, NOK and EUR, landing at numbers no Nordic shopper trusts."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Continental sizing assumptions",
    "body": "Scandinavian fit, longer legs and children's height sizing ignored in the size curve."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Winter range arriving in October",
    "body": "Nordic outerwear demand starts earlier; late coats meet the first markdown."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "No Booztlet plan",
    "body": "Prior-season sizes clogging the full-price range because outlet was never discussed."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Sustainability file missing",
    "body": "Materials, certifications and supply-chain answers unprepared for a retailer that asks."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Returns treated as a surprise",
    "body": "Nordic fashion returns are structural; grading and resale were never costed."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Danish delivery expectations missed",
    "body": "Copenhagen shoppers compare you with next-day local retailers."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Beauty and home as afterthoughts",
    "body": "Department-store baskets ignored while chasing apparel alone."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Campaigns copied from Germany",
    "body": "Midsummer, Lucia, Black Week and Nordic paydays absent from the calendar."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "EDI and carton rules improvised",
    "body": "Supplier onboarding stalls on labels, barcodes and delivery bookings."
  },
  {
    "icon": "fa-solid fa-globe",
    "title": "Brand page left bare",
    "body": "No story, no fit guidance, no reason to choose you over a Danish label."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Boozt Brand Partner Management",
    "body": "Buyer case, terms negotiation support and the seasonal trading rhythm with Malmö.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Range and Size-Curve Planning",
    "body": "Nordic fit, colour palette and size depth by country, not a continental allocation."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Nordic Content and SEO",
    "body": "Swedish, Danish, Norwegian and Finnish product language written for local search.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Boozt Media and Campaigns",
    "body": "Sponsored and partnership visibility where offered, judged on full-price sell-through.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Booztlet Outlet Strategy",
    "body": "Prior-season stock routed off-price deliberately, protecting the main range."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Photography for Northern Light",
    "body": "Outerwear, knitwear and kids shot the way Scandinavian shoppers expect to see them.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Returns and Conversion Work",
    "body": "Fit notes, model measurements and size guidance that reduce bracketing.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Nordic Channel Planning",
    "body": "Boozt beside Zalando, Nelly, Miinto and your own store without price chaos.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Buyer Case",
    "items": [
      "Where your brand sits against Danish and Swedish labels",
      "Price architecture in SEK, DKK, NOK and EUR",
      "Sustainability and materials evidence"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Data",
    "items": [
      "Composition, care and certification fields",
      "Model height and size worn",
      "Children's height sizing done correctly",
      "EANs and carton data for EDI"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Localisation",
    "items": [
      "Swedish and Danish first, Norwegian and Finnish properly",
      "Colour names Nordic shoppers recognise",
      "Size tables in centimetres",
      "Beauty ingredients and home dimensions where relevant"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Seasonal Maintenance",
    "items": [
      "Outerwear live before the cold",
      "Booztlet transfers timed, not dumped",
      "Sold-out sizes hidden cleanly",
      "Return reasons reviewed by style"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Delivery bookings into Swedish fulfilment",
    "EDI orders, invoices and labels checked",
    "Stock by country and size watched weekly"
  ],
  [
    "Returns grading and resale decisions",
    "Markdown support agreed, not assumed",
    "Customer feedback themes from Boozt shared back"
  ],
  [
    "Currency prices reviewed as SEK moves",
    "Campaign stock ring-fenced",
    "Seasonal review with the buyer prepared"
  ]
];

const organicLists: string[][] = [
  [
    "Swedish and Danish search terms per category",
    "Brand plus product-type titles",
    "Occasion language: midsummer, Lucia, ski week"
  ],
  [
    "Filters completed for material and fit",
    "Department placement checked each season",
    "Kids sizing by height, not age alone"
  ],
  [
    "Brand page kept current",
    "New drops timed to Nordic weather",
    "Zalando and Nelly ranges monitored"
  ]
];

const paidLists: string[][] = [
  [
    "Boozt media placements where they earn it",
    "Black Week depth agreed in advance",
    "Member and campaign offers modelled net"
  ],
  [
    "Midsummer dresses and Lucia whites",
    "Ski and outerwear before sportlov",
    "Beauty gifting before Christmas"
  ],
  [
    "Outlet price ladders on Booztlet",
    "Marketing contributions tracked against sell-through",
    "No discounting that breaks Danish partners"
  ]
];

const healthLists: string[][] = [
  [
    "Sell-through by size, colour and country",
    "Return rate and grading outcomes",
    "Delivery performance into Denmark and Finland"
  ],
  [
    "Stock age before it becomes Booztlet stock",
    "Price position in four currencies",
    "EDI or labelling rejections"
  ],
  [
    "Sustainability documents kept current",
    "Campaign stock versus forecast",
    "A short weekly note, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/fsh-merchandising.webp",
    "alt": "Shirt, wallet, glasses, watch and suede shoe arranged as a flat lay",
    "title": "Nordic outerwear"
  },
  {
    "img": "/images/bty-hero.webp",
    "alt": "Beauty and skincare bottles arranged on white shelves",
    "title": "Knitwear in daylight"
  },
  {
    "img": "/images/fur-merchandising.webp",
    "alt": "White sofa and sculptural chairs in a bright living room",
    "title": "Kids by height"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Clothing rails with patterned garments in a boutique with a staircase",
    "title": "Beauty department"
  },
  {
    "img": "/images/jwl-hero.webp",
    "alt": "Gold bracelets displayed on stands in a jewellery boutique",
    "title": "Home and textiles"
  },
  {
    "img": "/images/fsh-insight-conversion.webp",
    "alt": "Grey trainers, wallet, sunglasses and folded tee on a dark surface",
    "title": "Sport and ski week"
  },
  {
    "img": "/images/can-ind-fashion.webp",
    "alt": "Colourful patterned clothing on rails in a warm boutique",
    "title": "Booztlet outlet rail"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare products and a jade roller arranged on striped fabric",
    "title": "Model size guidance"
  }
];

const creativeLists: string[][] = [
  [
    "Model height and size stated",
    "Outerwear shown in real weather",
    "Knit texture and lining close-ups",
    "Kids fit by centimetre height"
  ],
  [
    "Scandinavian palette, honest colour",
    "Midsummer and Lucia campaign imagery",
    "Beauty texture and shade accuracy",
    "Home products with dimensions visible"
  ]
];

const journeyLabels = [
  "Department browse",
  "Size and fit",
  "Delivery check",
  "Keep or return"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Nordic Fit",
    "items": [
      "Longer lengths and Scandinavian sizing",
      "Model measurements on every style",
      "Between-sizes advice stated plainly"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Materials and certifications visible",
      "Returns explained before checkout",
      "Brand story a Malmö shopper believes"
    ]
  },
  {
    "title": "Basket",
    "items": [
      "Beauty and home attached to fashion",
      "Kids sizes for siblings",
      "Care products for knitwear and leather"
    ]
  },
  {
    "title": "Price",
    "items": [
      "Rounded SEK, DKK, NOK and EUR prices",
      "Full price protected, outlet separate",
      "Black Week planned, not panicked"
    ]
  }
];

const campaignTimeline = [
  "Buyer meeting",
  "Range locked",
  "Autumn drop",
  "Black Week",
  "Lucia and Christmas",
  "Booztlet clearance"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Northern Seasons",
    "items": [
      "Outerwear early, swimware brief and bright",
      "Sportlov ski ranges in February",
      "Midsummer dresses in June"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Black Week",
    "items": [
      "Depth and stock agreed with Boozt",
      "Danish and Swedish demand split",
      "Returns staffing planned after"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Christmas",
    "items": [
      "Lucia, gifting and beauty sets",
      "Delivery cut-offs by country",
      "Kids party and knitwear peaks"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Outlet Rhythm",
    "items": [
      "Prior season to Booztlet on schedule",
      "Danish outlet stores considered",
      "Cash recovered without brand damage"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Fit test",
    "body": "Would Boozt's buyers see a gap your brand fills, at a price Nordic shoppers accept?"
  },
  {
    "num": "02",
    "title": "Economics",
    "body": "Margin, marketing contributions, returns and four currencies modelled before the meeting."
  },
  {
    "num": "03",
    "title": "Buyer case",
    "body": "Range, sustainability file, delivery capability and a Booztlet view of aged stock."
  },
  {
    "num": "04",
    "title": "Onboarding",
    "body": "EDI, labels, product data and fulfilment bookings done to Swedish standards."
  },
  {
    "num": "05",
    "title": "First season",
    "body": "Autumn or spring traded closely, size curves corrected in season."
  },
  {
    "num": "06",
    "title": "Grow departments",
    "body": "Kids, beauty or home added once fashion proves itself."
  }
];

const fitRows = [
  {
    "goal": "Get into Boozt",
    "fit": "A buyer-ready case instead of a marketplace application."
  },
  {
    "goal": "Enter the Nordics premium",
    "fit": "Curated placement without opening stores in Stockholm or Copenhagen."
  },
  {
    "goal": "Clear prior season",
    "fit": "Booztlet routing that protects full price."
  },
  {
    "goal": "Fix Nordic sizing",
    "fit": "Fit and size curves rebuilt for Scandinavian bodies and kids' heights."
  },
  {
    "goal": "Sell outerwear properly",
    "fit": "Earlier drops, weather-proof content, sportlov timing."
  },
  {
    "goal": "Add beauty or home",
    "fit": "Department-store baskets beyond apparel."
  },
  {
    "goal": "Reduce returns",
    "fit": "Model data, fit notes and honest colour."
  },
  {
    "goal": "Balance Zalando exposure",
    "fit": "A curated Nordic partner beside the giant."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-shirt",
    "title": "We Know It Is Not a Marketplace",
    "body": "Buyer relationships and range cases, not seller-centre tactics."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Four Currencies, Four Prices",
    "body": "SEK, DKK, NOK and EUR set deliberately as exchange rates move."
  },
  {
    "icon": "fa-solid fa-ruler",
    "title": "Outlet Without Embarrassment",
    "body": "Booztlet planned as strategy, not confessed as failure."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Nordic Calendar",
    "body": "Midsummer, sportlov, Lucia and Black Week in the plan from January."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Sustainability Files Ready",
    "body": "Materials and certifications prepared before Malmö asks."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "EDI and Fulfilment Detail",
    "body": "Cartons, labels and bookings that Ängelholm accepts first time."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Returns Economics",
    "body": "Grading, resale and write-off costed into every style."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Price Image Protected",
    "body": "Discounts that do not anger your Danish stockists."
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
    "name": "Illustrative: Danish knitwear label",
    "sub": "Boozt scenario — autumn knitwear",
    "img": "/images/dub-ind-fashion.webp",
    "alt": "Rails of rust and orange garments in a boutique with botanical wallpaper",
    "gallery": "Earlier autumn drop",
    "challenge": "A hypothetical Copenhagen knitwear brand delivers coats and knits on a continental timetable.",
    "services": "Range timing, size curves, Swedish copy.",
    "strategy": "Bring outerwear forward, deepen core sizes, state model measurements.",
    "result": "Illustrative outcome: stock meets the cold instead of the markdown; no client figures claimed.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Drop"
      },
      {
        "value": "Deeper",
        "label": "Core sizes"
      },
      {
        "value": "Clearer",
        "label": "Fit"
      }
    ]
  },
  {
    "name": "Illustrative: Kids outerwear brand",
    "sub": "Boozt scenario — height sizing",
    "img": "/images/jwl-gifting.webp",
    "alt": "Rings and a necklace displayed in a lit glass jewellery case",
    "gallery": "Centimetre size guidance",
    "challenge": "An imagined children's brand sizes by age while Nordic parents shop by height.",
    "services": "Data rebuild, parent guidance.",
    "strategy": "Convert to centimetre sizing, show growth room, time snow suits before sportlov.",
    "result": "Illustrative outcome: parents choose correctly first time more often.",
    "metrics": [
      {
        "value": "Height",
        "label": "Sizing"
      },
      {
        "value": "Timed",
        "label": "Sportlov"
      },
      {
        "value": "Fewer",
        "label": "Exchanges"
      }
    ]
  },
  {
    "name": "Illustrative: Prior-season dresses",
    "sub": "Booztlet scenario — outlet routing",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact reflecting an eye",
    "gallery": "Off-price plan",
    "challenge": "A sample dress range sits at full price two seasons on, blocking new styles.",
    "services": "Stock age audit, Booztlet plan.",
    "strategy": "Move aged sizes off-price on schedule, keep the main range current.",
    "result": "Illustrative outcome: cash recovered without training shoppers to wait.",
    "metrics": [
      {
        "value": "Aged",
        "label": "Stock moved"
      },
      {
        "value": "Full price",
        "label": "Protected"
      },
      {
        "value": "Cash",
        "label": "Recovered"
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
    <div className="bzt-card-head">
      <span className="bzt-tile bzt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="bzt-list-card">
      <div className="bzt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BooztSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bzt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Boozt Seller Management</Pill>
              <h1>Boozt Seller Management for Brands Entering the Nordic Department Store</h1>
              <p className="lead">Boozt is the Nordic department store from Malmö: curated fashion, kids, sport, beauty and home, automated fulfilment at Ängelholm, and Booztlet for off-price. There is no open seller centre to game. Brands earn a place with range, margin and reliability, then trade four countries and four currencies properly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bzt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boozt audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bzt-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="Clothing rails with colourful garments in a bright boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bzt-hero-stats">
                {heroStats.map((s) => (
                  <div className="bzt-hero-stat" key={s.label}>
                    <span className="bzt-hero-stat-icon">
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
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Why brands stall with Boozt</h2>
            <p className="lead">Most failures start with a category error — treating a curated retailer as a marketplace — and continue with continental sizing and late winter stock.</p>
          </div>
          <div className="bzt-prob-grid">
            {problems.map((pr) => (
              <article className="bzt-prob-card" key={pr.title}>
                <span className="bzt-tile bzt-tile-orange bzt-tile-lg">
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
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Boozt services for brand partners</h2>
            <p className="lead">Buyer case, range planning, localisation, media and outlet strategy, built around how Boozt actually buys and trades.</p>
          </div>
          <div className="bzt-services-grid">
            {services.map((sv) => (
              <article className="bzt-service-card" key={sv.num}>
                <p className="bzt-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="bzt-closing">Weighing Boozt against Zalando or Nelly? See <Link href="/platforms/">all the platforms we manage</Link> first.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Supplier operations and Swedish fulfilment</h2>
            <p className="lead">EDI, carton labels, delivery bookings and returns grading: the supplier detail that decides whether a season runs smoothly.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="bzt-closing">Supplier discipline comes from our <Link href="/ecommerce-management/">eCommerce management</Link> practice.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Range, data and Nordic localisation</h2>
            <p className="lead">Composition, certifications, model measurements and children's heights, in Swedish and Danish first.</p>
          </div>
          <div className="bzt-ops-grid">
            {catalogCards.map((c) => (
              <article className="bzt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bzt-closing">A children's size table in centimetres will outsell a prettier banner in Sweden every time.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Being found in Swedish and Danish</h2>
            <p className="lead">Nordic shoppers search in their own languages and filter hard on size, material and fit.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="bzt-closing">Local-language research follows our <Link href="/ecommerce-seo/">eCommerce SEO</Link> method.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Boozt media, Black Week and Booztlet</h2>
            <p className="lead">Black Week, midsummer and Lucia on the main store; prior season handled by Booztlet, not by panic.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="bzt-closing">Media spend is judged the way we set out on <Link href="/ecommerce-ppc/">PPC and paid advertising</Link>.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Photography in northern light</h2>
            <p className="lead">Outerwear in weather, knits in daylight, models with their height stated.</p>
          </div>
          <div className="bzt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="bzt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="bzt-bullets-card">
            <div className="bzt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="bzt-closing">Studio approach and portfolio: <Link href="/ecommerce-creative-content/">creative and content</Link>.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section bzt-page bzt-navy">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Fit, trust and the department-store basket</h2>
            <p className="lead">Boozt owns checkout and delivery promise; you own fit confidence, price architecture and the brand page.</p>
          </div>
          <div className="bzt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="bzt-journey-item">
                <h4 className="bzt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bzt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bzt-conv-grid">
            {conversionCards.map((c) => (
              <article className="bzt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list bzt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="bzt-closing bzt-closing-navy">Full price on Boozt and honest outlet on Booztlet beats permanent sale on both.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Sell-through, returns and stock age</h2>
            <p className="lead">Stock age watched before it becomes an outlet problem, returns read by style and size.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Midsummer to Lucia: the Nordic calendar</h2>
            <p className="lead">Sportlov, midsummer, Black Week and Lucia set the rhythm, not a German retail calendar.</p>
          </div>
          <div className="bzt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="bzt-timeline-item">
                <h4 className="bzt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right bzt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="bzt-ops-grid">
            {campaignCards.map((c) => (
              <article className="bzt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="bzt-closing">Nordic winter does not wait for your October delivery slot.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From buyer meeting to first season</h2>
            <p className="lead">Fit test, economics, buyer case, onboarding, first season — in that order.</p>
          </div>
          <div className="bzt-steps-grid">
            {steps.map((st) => (
              <article className="bzt-step-card" key={st.num}>
                <p className="bzt-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="bzt-closing">If the buyer case is weak, we will tell you before Malmö does.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>What Boozt can do for your brand</h2>
            <p className="lead">Entry, premium positioning, outlet or sizing: choose the job this season needs.</p>
          </div>
          <div className="bzt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`bzt-compare-row${i % 2 === 1 ? " bzt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Nordic brands work with us</h2>
            <p className="lead">Curated retail, four currencies and northern seasons, handled without marketplace clichés.</p>
          </div>
          <div className="bzt-why-grid">
            {whyUs.map((w) => (
              <article className="bzt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Boozt scenarios</h2>
            <p className="lead">Worked examples of common Boozt situations. Illustrative scenarios only, not named client results.</p>
          </div>
          <div className="bzt-case-grid">
            {cases.map((c) => (
              <article className="bzt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="bzt-case-sub">{c.sub}</p>
                <Image className="bzt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="bzt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="bzt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bzt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bzt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bzt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bzt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bzt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bzt-case-btns">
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
      <section className="section bzt-page">
        <div className="container">
          <div className="bzt-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Boozt brand FAQs</h2>
            <p className="lead">Partner model, costs, Norway and Booztlet answered. More general questions on <Link href="/faqs/">our FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section bzt-page final-cta-blue bzt-cta">
        <div className="container">
          <h2>Is your brand right for Malmö?</h2>
          <p className="lead">Share your range, price points and current Nordic stockists. We will say honestly whether Boozt's buyers are likely to bite, and what to fix before you approach Malmö.</p>
          <div className="btn-row bzt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Boozt audit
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

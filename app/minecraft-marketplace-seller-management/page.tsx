import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Minecraft Marketplace Seller Management | Partners",
  description: "Minecraft Marketplace seller management for Bedrock partners: application readiness, Minecoins, QA and certification, IP and EULA, worlds, skins and add-ons.",
  alternates: { canonical: "https://dazzlecommerce.com/minecraft-marketplace-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/minecraft-marketplace-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Minecraft Marketplace Seller Management | Partners",
    description: "Minecraft Marketplace seller management for Bedrock partners: application readiness, Minecoins, QA and certification, IP and EULA, worlds, skins and add-ons.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Minecraft Marketplace Seller Management | Partners",
    description: "Minecraft Marketplace seller management for Bedrock partners: application readiness, Minecoins, QA and certification, IP and EULA, worlds, skins and add-ons.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone sell on the Minecraft Marketplace?",
    "a": "No. The Marketplace is for approved partners — generally established creators or studios with a portfolio, a business entity and content that meets Mojang and Microsoft standards. Applications are selective and approval is never guaranteed, by us or anyone."
  },
  {
    "q": "How do Minecoins and revenue share generally work?",
    "a": "Players buy Minecoins with real money, spend them in the Marketplace, and partners receive a share of sales under their partner agreement and current terms, after platform and store layers. We model partner net, never gross Minecoin spend, and exact terms stay in your agreement."
  },
  {
    "q": "Is this the same as Java servers and mods?",
    "a": "No, and the confusion is expensive. The Marketplace is Bedrock, curated and commercial. Java servers, mods and donations live under the EULA and usage guidelines with very different monetisation limits. We keep the two strategies separate and compliant."
  },
  {
    "q": "What does QA and certification involve?",
    "a": "Content is tested for function, performance, safety, IP and policy across Bedrock devices, with fixes and resubmission where needed. Lead times are real; seasonal products are submitted months ahead or not at all."
  },
  {
    "q": "Can we use famous characters, films or brands?",
    "a": "Only with licences Mojang accepts. Borrowed IP is the fastest route to rejection or removal in a brand this protective. Original worlds, documented rights, every time."
  },
  {
    "q": "What sells: worlds, skins, textures or add-ons?",
    "a": "All have buyers, with different costs. Skins are volume and art; worlds are production and QA; add-ons are systems that must survive updates. We choose by team skill and certification risk, not fashion."
  },
  {
    "q": "Can you get us featured?",
    "a": "We can make products feature-ready — quality, art, seasons, reliability — but rows and featuring are Mojang and Microsoft decisions. Anyone selling placement is selling fiction."
  },
  {
    "q": "What happens when Minecraft updates?",
    "a": "Content must keep working. Update testing, fixes and resubmission are part of partner life, and catalogues that rot get noticed by players and the platform alike."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-id-badge",
    "value": "Partners only",
    "label": "Approval selective"
  },
  {
    "icon": "fa-solid fa-coins",
    "value": "Minecoins",
    "label": "Share by agreement"
  },
  {
    "icon": "fa-solid fa-list-check",
    "value": "Certified",
    "label": "QA every product"
  },
  {
    "icon": "fa-solid fa-cube",
    "value": "Bedrock",
    "label": "Not Java servers"
  }
];

const heroChecks = [
  "Partner application readiness built on portfolio, entity and original content — approval selective and never guaranteed, with a proof-building plan if you are not there yet",
  "QA, certification, IP and EULA compliance designed into every world, skin pack and add-on, across Bedrock devices",
  "Minecoin economics and seasonal calendars modelled in partner net, with certification lead times in every date and no featuring promised"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-door-closed",
    "title": "Application without proof",
    "body": "No portfolio, no entity, and surprise at silence."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Java and Bedrock confused",
    "body": "Server monetisation habits brought to a curated store."
  },
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Borrowed IP everywhere",
    "body": "Films and characters one review from rejection."
  },
  {
    "icon": "fa-solid fa-camera",
    "title": "Certification as afterthought",
    "body": "Seasonal worlds finished after submission windows."
  },
  {
    "icon": "fa-solid fa-shield-halved",
    "title": "Art that overpromises",
    "body": "Trailers of films, worlds of villages."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Phone performance ignored",
    "body": "Content tested on a PC, sold to tablets."
  },
  {
    "icon": "fa-solid fa-calendar-xmark",
    "title": "Minecoin prices guessed",
    "body": "Pricing without category or net arithmetic."
  },
  {
    "icon": "fa-solid fa-rotate-left",
    "title": "Updates break the catalogue",
    "body": "Add-ons rotting through Minecraft releases."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Skins without a system",
    "body": "Packs with no theme, art standard or rhythm."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Featuring assumed",
    "body": "Budgets built on rows nobody promised."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "Support unanswered",
    "body": "Young players and parents left in reviews."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "No second channel",
    "body": "A studio waiting on one application for a year."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "Partner Readiness & Application Management",
    "body": "Portfolio, entity, compliance and application preparation — never guaranteed approval.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Catalogue & Product Management",
    "body": "Worlds, skins, textures, mash-ups and add-ons organised and maintained."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "Discovery & Featuring Readiness",
    "body": "Categories, search terms and seasonal quality curators can use.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Minecoin Pricing & Sales Management",
    "body": "Price points, sales and bundles under platform rules and calendars.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Season & Update Timing",
    "body": "Holidays and Minecraft updates planned around certification lead times."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Key Art & Trailer Creative",
    "body": "Art and trailers honest to the content, legible on a console.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Store Page Conversion",
    "body": "First screenshot, description and price tested for young browsers.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Choice",
    "body": "Partner net per product, and honest comparison with Roblox, Steam and direct.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Comparable products, prices and seasons",
      "Partner, QA, IP and EULA requirements",
      "Device and performance realities"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Store Content",
    "items": [
      "Key art that shows the real content",
      "Screenshots from the shipped build",
      "Description a parent can trust",
      "Content type and scope stated plainly"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Worlds, skins and add-ons organised",
      "Themes and seasons cross-linked",
      "Licences and asset rights documented",
      "Retired content handled cleanly"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Certification feedback learned from",
      "Products updated with Minecraft",
      "Weak packs repriced or bundled",
      "Art refreshed where rows allow"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Products, pages and builds kept in sync",
    "Certification and policy notices tracked",
    "Partner and payout records maintained"
  ],
  [
    "Support answered for players and parents",
    "Known issues fixed and resubmitted",
    "Update testing on real Bedrock devices"
  ],
  [
    "Minecoin sales reconciled to partner net",
    "Reporting on catalogue and seasons",
    "Exceptions — rejections, breakages — escalated weekly"
  ]
];

const organicLists: string[][] = [
  [
    "Accurate categories and search terms",
    "Key art that survives console rows",
    "Seasonal products ready early"
  ],
  [
    "Quality and reliability curators notice",
    "Community and video routed in",
    "Catalogue depth in a theme"
  ],
  [
    "Comparable partners tracked honestly",
    "Update moments entered on time",
    "No featuring promised or implied"
  ]
];

const paidLists: string[][] = [
  [
    "Platform sales requested, not assumed",
    "Bundles and seasons before spend",
    "Outside video behind certified products"
  ],
  [
    "Campaigns around holidays and updates",
    "Skin packs promoted by theme",
    "Weak products fixed, not advertised"
  ],
  [
    "Partner share and fees in every model",
    "Budget split across catalogue lines",
    "Measured on partner net, never Minecoins gross"
  ]
];

const healthLists: string[][] = [
  [
    "EULA, usage and partner rules monitored",
    "IP documentation for every asset",
    "Safety and age-appropriateness reviewed"
  ],
  [
    "Certification failures analysed by cause",
    "Broken updates fixed and resubmitted",
    "Child-safety standards in every product"
  ],
  [
    "Tax and payout records kept current",
    "Policy and programme changes reviewed as they land",
    "Operational reporting with an exception list"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-web-design-design-system.webp",
    "alt": "A laptop and phone showing a design system with colour swatches",
    "title": "Key art system"
  },
  {
    "img": "/images/tlm-studio.webp",
    "alt": "A video studio with a green screen, studio lights and a camera track",
    "title": "Trailer production"
  },
  {
    "img": "/images/ecommerce-web-design-clickable-prototype.webp",
    "alt": "Two monitors showing website layouts on a studio desk",
    "title": "World layout reviews"
  },
  {
    "img": "/images/tba-checklist.webp",
    "alt": "A laptop with charts on a desk covered in printed reports and plants",
    "title": "Certification checklists"
  },
  {
    "img": "/images/tlm-dashboard.webp",
    "alt": "A laptop on a desk showing a dark analytics dashboard with a world map and charts",
    "title": "Catalogue analytics"
  },
  {
    "img": "/images/ecommerce-web-design-accessibility-annotations.webp",
    "alt": "Hands typing on a laptop showing an accessibility checklist",
    "title": "Safety & accessibility"
  },
  {
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a small tripod filming a beach and the sea",
    "title": "Short-form clips"
  },
  {
    "img": "/images/ecommerce-web-design-landing-page-kit.webp",
    "alt": "A desktop monitor showing a product landing page on a wooden desk",
    "title": "Seasonal assets"
  }
];

const creativeLists: string[][] = [
  [
    "Key art legible in console rows",
    "Screenshots from the certified build",
    "Skins shown as players wear them",
    "Seasonal art that matches the content"
  ],
  [
    "No borrowed characters or brands",
    "Age-appropriate art and language",
    "Localisation where the store allows",
    "No trailer from a build players cannot buy"
  ]
];

const journeyLabels = [
  "In-game browse",
  "Product page",
  "Minecoins",
  "World played"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price fair for the scope",
      "Theme clear at a glance",
      "Content type stated plainly"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Real screenshots first",
      "Description parents trust",
      "Art honest to the build"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Original IP, documented",
      "Certified on real devices",
      "Support that answers"
    ]
  },
  {
    "title": "Follow-through",
    "items": [
      "Updates kept working",
      "Seasons planned ahead",
      "Catalogue that does not rot"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Partner ready",
  "Certification",
  "Launch",
  "Seasonal peak",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Minecraft Calendar",
    "items": [
      "Game updates, seasons, holidays, platform events",
      "Certification lead times in every date",
      "Support capacity for peaks"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Pricing Mechanics",
    "items": [
      "Minecoin price points by scope",
      "Sales and bundles under platform rules",
      "Catalogue bundles for older content"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Player Traffic",
    "items": [
      "Curated rows earned by quality",
      "Video and community routed in",
      "No implied Mojang endorsement beyond partnership"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Partner net after platform layers",
      "Sales by product and season",
      "Learnings fed into the next submission"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Partner readiness, IP, catalogue and realistic timelines. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Comparable products and partner-net economics, with certification risk in the model."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A seasonal and update calendar, with Marketplace, Roblox and direct decided per team."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Compliance, QA, art and builds fixed before submission."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Certification, seasons and community, in that order."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Certification, updates and partner net monitored weekly, then grow what certifies and sells."
  }
];

const fitRows = [
  {
    "goal": "Apply credibly",
    "fit": "Portfolio, entity and original content prepared — approval never guaranteed."
  },
  {
    "goal": "Build proof first",
    "fit": "Community content and second channels while you qualify."
  },
  {
    "goal": "Certify cleanly",
    "fit": "QA across Bedrock devices, feedback learned from."
  },
  {
    "goal": "Price Minecoins properly",
    "fit": "Price points by scope, modelled in partner net."
  },
  {
    "goal": "Plan seasons a year out",
    "fit": "Certification lead times built into holidays."
  },
  {
    "goal": "Keep IP spotless",
    "fit": "Original worlds and documented rights only."
  },
  {
    "goal": "Survive Minecraft updates",
    "fit": "Testing, fixes and resubmission as routine."
  },
  {
    "goal": "Choose the right platform",
    "fit": "Marketplace for partners, Roblox for open audience, Java within the EULA."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-gamepad",
    "title": "Partner-First Thinking",
    "body": "We run the Marketplace as a curated in-game store, not an open upload."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Approval",
    "body": "No guaranteed partnership, featuring or sales; we build readiness."
  },
  {
    "icon": "fa-solid fa-list-check",
    "title": "Compliance Discipline",
    "body": "EULA, IP and child safety treated as the product."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "We Protect Standing",
    "body": "Rejections, breakages and notices monitored weekly."
  },
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Calendar Discipline",
    "body": "Seasons planned while certification is still possible."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Partner net and certification history drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Proceeds after platform layers — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "Marketplace, Roblox, Steam and direct, each used for what it is good at."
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
    "name": "Aspiring partner studio",
    "sub": "Minecraft Marketplace — readiness",
    "img": "/images/trk-team.webp",
    "alt": "A team discussing diagrams on a whiteboard in an office",
    "gallery": "Proof before application",
    "challenge": "An application sent with enthusiasm and no portfolio.",
    "services": "Portfolio plan, entity and original content proof.",
    "strategy": "Community releases, documented IP, Bedrock QA habits, second channel income meanwhile.",
    "result": "A credible application instead of a hopeful one.",
    "metrics": [
      {
        "value": "Stronger",
        "label": "Portfolio"
      },
      {
        "value": "Cleaner",
        "label": "IP"
      },
      {
        "value": "Calmer",
        "label": "Timeline"
      }
    ]
  },
  {
    "name": "World studio",
    "sub": "Minecraft Marketplace — worlds & seasons",
    "img": "/images/ecommerce-web-design-hero.webp",
    "alt": "Developers working at monitors in a bright studio office",
    "gallery": "Certified on time",
    "challenge": "Holiday worlds finished after submission windows.",
    "services": "Seasonal calendar, QA and certification management.",
    "strategy": "Lead times in every date, device testing, art honest to builds.",
    "result": "Seasons met instead of missed.",
    "metrics": [
      {
        "value": "Earlier",
        "label": "Submissions"
      },
      {
        "value": "Fewer",
        "label": "Rejections"
      },
      {
        "value": "Steadier",
        "label": "Seasons"
      }
    ]
  },
  {
    "name": "Skin and add-on creator",
    "sub": "Minecraft Marketplace — catalogue",
    "img": "/images/ecommerce-web-design-category-template.webp",
    "alt": "A laptop showing an online store category grid",
    "gallery": "Catalogue kept working",
    "challenge": "Packs without themes and add-ons broken by updates.",
    "services": "Catalogue system, pricing and update testing.",
    "strategy": "Themed packs, Minecoin prices by scope, fixes resubmitted promptly.",
    "result": "A catalogue players and curators could trust.",
    "metrics": [
      {
        "value": "Clearer",
        "label": "Catalogue"
      },
      {
        "value": "Firmer",
        "label": "Pricing"
      },
      {
        "value": "Fewer",
        "label": "Breakages"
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
    <div className="mcm-card-head">
      <span className="mcm-tile mcm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="mcm-list-card">
      <div className="mcm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function MinecraftMarketplaceSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mcm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Minecraft Marketplace Seller Management</Pill>
              <h1>Minecraft Marketplace Seller Management for Bedrock Partners</h1>
              <p className="lead">The Minecraft Marketplace is the curated, in-game store for Bedrock — worlds, skin packs, texture packs, mash-ups and add-ons sold for Minecoins by approved partners only. That approval is the whole game: applications are selective, never guaranteed, and every product then faces QA, certification, IP and EULA rules inside one of the most protective brands in gaming. It is also not the Java world of servers, mods and donations, and confusing the two wastes months. We manage partner readiness, catalogue, certification and sales on the Marketplace's actual terms.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mcm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Minecraft Marketplace audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mcm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-web-design-wireframes.webp"
                  alt="A desktop monitor showing a website wireframe on a desk with a keyboard and notes"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mcm-hero-stats">
                {heroStats.map((s) => (
                  <div className="mcm-hero-stat" key={s.label}>
                    <span className="mcm-hero-stat-icon">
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
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Minecraft Marketplace challenges we solve</h2>
            <p className="lead">Most teams fail before they sell anything: an application without a portfolio, content built on borrowed IP, or a world that cannot survive certification on every Bedrock device.</p>
          </div>
          <div className="mcm-prob-grid">
            {problems.map((pr) => (
              <article className="mcm-prob-card" key={pr.title}>
                <span className="mcm-tile mcm-tile-orange mcm-tile-lg">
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
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Minecraft Marketplace services</h2>
            <p className="lead">Eight services in the order this store demands: partner readiness and compliance first, then products, discovery, Minecoin pricing and seasonal rhythm.</p>
          </div>
          <div className="mcm-services-grid">
            {services.map((sv) => (
              <article className="mcm-service-card" key={sv.num}>
                <p className="mcm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="mcm-closing">Building across game platforms? Compare our <Link href="/roblox-seller-management/">Roblox</Link>, <Link href="/steam-seller-management/">Steam</Link>, <Link href="/itch-io-seller-management/">itch.io</Link> and <Link href="/unity-asset-store-seller-management/">Unity Asset Store</Link> services, or see <Link href="/platforms/">all 484 platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Partner catalogue and release management</h2>
            <p className="lead">Daily operations for a partner catalogue — products maintained across Bedrock updates, certification tracked, support answered, and nothing shipped that the EULA would regret.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="mcm-closing">The same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, with partner compliance and certification in front of it.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product page, content &amp; catalogue optimization</h2>
            <p className="lead">Key art, screenshots, description and content type are the listing, inside a store children browse on consoles, phones and tablets.</p>
          </div>
          <div className="mcm-ops-grid">
            {catalogCards.map((c) => (
              <article className="mcm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mcm-closing">On many catalogues we review, the art promises a film and the world delivers a village. Closing that gap certifies better and refunds less.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Marketplace discovery &amp; featuring</h2>
            <p className="lead">Discovery is curated and categorical: search, rows, seasons and featuring that Mojang and Microsoft control. We optimise readiness; nobody buys the front row.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="mcm-closing">In-game rows and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>; here, curation decides.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Minecoin pricing, sales &amp; promotion</h2>
            <p className="lead">Minecoin pricing, sales and bundles follow platform rules and calendars. Discounting is a lever you request, not a button you own.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="mcm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page; here, platform sales and seasons are the levers.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Key art, trailers &amp; creative</h2>
            <p className="lead">Key art carries a Marketplace product. Eight asset types below — illustrative studio and desk photography from our pool, not game screenshots or platform captures — in the order they usually matter.</p>
          </div>
          <div className="mcm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="mcm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="mcm-bullets-card">
            <div className="mcm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="mcm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section mcm-page mcm-navy">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion from browse to world</h2>
            <p className="lead">Conversion is a player, often young and often on a console, trusting the art and description enough to spend Minecoins a parent bought.</p>
          </div>
          <div className="mcm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="mcm-journey-item">
                <h4 className="mcm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mcm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mcm-conv-grid">
            {conversionCards.map((c) => (
              <article className="mcm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list mcm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mcm-closing mcm-closing-navy">A world that works on a phone and a console is worth more than a trailer. Certification quietly out-earns hype here.</p>
        </div>
      </section>

      {/* 10. Trust and Safety */}
      <section className="section  mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Trust &amp; Safety
            </Pill>
            <h2>QA, certification, IP &amp; account health</h2>
            <p className="lead">The monitoring layer. Certification failures, IP complaints, EULA breaches and broken updates can pause a catalogue faster than competitors can.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Updates, seasons &amp; event peaks</h2>
            <p className="lead">The calendar runs on Minecraft updates, seasons, holidays and platform events — with certification lead times built into every date.</p>
          </div>
          <div className="mcm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="mcm-timeline-item">
                <h4 className="mcm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right mcm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="mcm-ops-grid">
            {campaignCards.map((c) => (
              <article className="mcm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="mcm-closing">Seasonal peaks are won on certification submitted months earlier, not on worlds finished during the holiday.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Minecraft Marketplace growth process</h2>
            <p className="lead">Six steps, with eligibility and compliance deliberately first. Building a catalogue before partner approval is speculation, and we will label it so.</p>
          </div>
          <div className="mcm-steps-grid">
            {steps.map((st) => (
              <article className="mcm-step-card" key={st.num}>
                <p className="mcm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="mcm-closing">Promoting content that has not certified only disappoints players faster. Approval and QA come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Minecraft Marketplace services by business goal</h2>
            <p className="lead">Start from the outcome: a credible partner application, a catalogue that certifies cleanly, or seasonal products planned a year ahead.</p>
          </div>
          <div className="mcm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`mcm-compare-row${i % 2 === 1 ? " mcm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for the Minecraft Marketplace</h2>
            <p className="lead">Eight reasons you can check. Ask us what we cannot promise about approval or featuring — that answer tells you more than a portfolio.</p>
          </div>
          <div className="mcm-why-grid">
            {whyUs.map((w) => (
              <article className="mcm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Minecraft Marketplace results &amp; case studies</h2>
            <p className="lead">Three illustrative engagement patterns for aspiring partners, world studios and skin creators — directional outcomes only, never guaranteed approval, featuring or Minecoin sales. Full write-ups on the case studies page.</p>
          </div>
          <div className="mcm-case-grid">
            {cases.map((c) => (
              <article className="mcm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="mcm-case-sub">{c.sub}</p>
                <Image className="mcm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="mcm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="mcm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mcm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mcm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mcm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mcm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mcm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mcm-case-btns">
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
      <section className="section mcm-page">
        <div className="container">
          <div className="mcm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Minecraft Marketplace FAQs</h2>
            <p className="lead">Eight questions that come up in most Minecraft Marketplace conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section mcm-page final-cta-blue mcm-cta">
        <div className="container">
          <h2>Earn the partner badge, then keep it</h2>
          <p className="lead">Book a Minecraft Marketplace audit. We will review partner readiness, portfolio, IP and EULA exposure, certification history, Minecoin pricing and seasonal planning, and tell you whether to apply, build proof first, or sell elsewhere meanwhile — whether or not you hire us.</p>
          <div className="btn-row mcm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Minecraft Marketplace audit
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

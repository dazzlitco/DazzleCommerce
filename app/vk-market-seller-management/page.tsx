import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "VK Market Seller Management Agency | Social Commerce Growth Inside VK",
  description: "VK Market seller management for brands in Russia: community shop setup, Russian-language catalogue content, VK Clips and community-driven discovery, targeted advertising and delivery-ready operations.",
  alternates: { canonical: "https://dazzlecommerce.com/vk-market-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vk-market-seller-management/",
    siteName: "Dazzle Commerce",
    title: "VK Market Seller Management Agency | Social Commerce Growth Inside VK",
    description: "VK Market seller management for brands in Russia: community shop setup, Russian-language catalogue content, VK Clips and community-driven discovery, targeted advertising and delivery-ready operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VK Market Seller Management Agency | Social Commerce Growth Inside VK",
    description: "VK Market seller management for brands in Russia: community shop setup, Russian-language catalogue content, VK Clips and community-driven discovery, targeted advertising and delivery-ready operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    "q": "Can anyone start selling on VK Market?",
    "a": "You generally need a VK community with a shop, a workable legal entity, tax and payment setup for trading in Russia, and products that pass platform and advertising moderation. Some categories are restricted. We prepare the shop, catalogue and documents so you present credibly, but approval and moderation decisions sit with VK and acceptance is never guaranteed."
  },
  {
    "q": "How do VK Market fees and ad costs work?",
    "a": "Costs depend on your model — platform or transaction terms where they apply, payment and delivery costs, and targeted advertising bought through VK's ad tools. We model cost per order and repeat-purchase value on your actual categories before scaling spend, rather than quoting generic rates."
  },
  {
    "q": "What categories fit VK Market best?",
    "a": "Products people discover socially and buy on impulse or recommendation — fashion, beauty, home, gadgets, gifts and hobby lines among them — with content that shows the product in use. If your product needs long specification comparison, we will say where VK fits in the mix rather than overselling it."
  },
  {
    "q": "Do listings and content need to be in Russian?",
    "a": "Yes. VK users browse, watch, comment and message in Russian, and translated catalogue copy loses both reach and trust. We write product cards, posts and clip scripts natively, in the tone your community expects."
  },
  {
    "q": "How is VK Market different from a marketplace?",
    "a": "Discovery starts with people, not search: communities, clips, recommendations and shares bring buyers to product cards. That means content cadence and community management are sales work here, and a silent shop with a perfect catalogue still underperforms."
  },
  {
    "q": "How do sanctions, payments and shipping affect selling?",
    "a": "They can be decisive for foreign sellers. Banking, payment settlement, cross-border shipping and brand-authorisation restrictions change, and some routes no longer work. We check entity, payment and logistics feasibility for your situation first, and say plainly if a compliant route is not currently workable."
  },
  {
    "q": "Why does our community see posts but not buy?",
    "a": "Usually the handover: content that entertains without a clear product path, bare product cards, unclear delivery terms, or slow message replies. VK buyers purchase inside the flow they are already in — friction at any step loses them."
  },
  {
    "q": "Who owns the VK community, shop and catalogue?",
    "a": "You do, always. The community, shop, catalogue, reviews and audience sit with your business. We operate as your partner with the access you grant, and documentation stays with you if the relationship ends."
  }
];

const heroStats = [
  {
    "icon": "fa-solid fa-users",
    "value": "Community",
    "label": "Built-in audience"
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "value": "Clips-led",
    "label": "Product discovery"
  },
  {
    "icon": "fa-solid fa-bullseye",
    "value": "Targeted",
    "label": "VK advertising"
  },
  {
    "icon": "fa-solid fa-star",
    "value": "Steadier",
    "label": "Reviews & trust"
  }
];

const heroChecks = [
  "Honest model first: a workable Russian entity, tax, payment and shipping setup is a prerequisite under current sanctions and banking restrictions — we test feasibility first, and shop approval or ad moderation outcomes are never guaranteed",
  "Russian-language product cards and community content written for how VK users browse, watch and message, not copied from a marketplace feed",
  "Advertising modelled against margin and repeat purchase, so community growth is bought where it pays back"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  {
    "icon": "fa-solid fa-users-slash",
    "title": "No community behind the shop",
    "body": "A product catalogue attached to a silent page nobody follows, trusts or revisits."
  },
  {
    "icon": "fa-solid fa-file-circle-exclamation",
    "title": "Moderation rejections",
    "body": "Products or ads bounced for category, document or content issues nobody mapped in advance."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Content not in Russian",
    "body": "Translated posts and product cards that read as foreign in a Russian feed."
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "title": "No video presence",
    "body": "Static packshots in a feed where clips earn the attention and the clicks."
  },
  {
    "icon": "fa-solid fa-bullseye",
    "title": "Ads without targeting logic",
    "body": "Budget spread across broad audiences instead of communities already buying the category."
  },
  {
    "icon": "fa-solid fa-rectangle-ad",
    "title": "Promotion without economics",
    "body": "Boosting posts that entertain but never convert to orders or followers who buy."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Slow message responses",
    "body": "Buyer questions answered hours later, after the impulse has passed."
  },
  {
    "icon": "fa-solid fa-truck",
    "title": "Unclear delivery offer",
    "body": "Delivery cost and timing hidden until checkout, killing social impulse purchases."
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Discount-only posting",
    "body": "A feed of sale announcements training followers to wait for the next cut."
  },
  {
    "icon": "fa-solid fa-box-open",
    "title": "Stale catalogue",
    "body": "Sold-out heroes still promoted while fresh stock never reaches the shop."
  },
  {
    "icon": "fa-solid fa-star",
    "title": "Reviews unmanaged",
    "body": "Questions and complaints left public and unanswered under product cards."
  },
  {
    "icon": "fa-solid fa-chart-pie",
    "title": "No order view",
    "body": "Reach and likes counted, orders and repeat buyers not, so budget follows vanity metrics."
  }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  {
    "num": "01",
    "icon": "fa-solid fa-gears",
    "title": "VK Market Account Management",
    "body": "Community shop setup, trust presentation and the weekly trading rhythm once you are live.",
    "href": "/ecommerce-management/"
  },
  {
    "num": "02",
    "icon": "fa-solid fa-boxes-stacked",
    "title": "Listing & Catalog Management",
    "body": "Russian product cards, parameters and imagery completed for social discovery."
  },
  {
    "num": "03",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "title": "VK Search & Discovery",
    "body": "Keyword and community research for how users find products inside VK.",
    "href": "/ecommerce-seo/"
  },
  {
    "num": "04",
    "icon": "fa-solid fa-rectangle-ad",
    "title": "VK Advertising & Paid Growth",
    "body": "Targeted ads and promoted content where eligible, modelled per order.",
    "href": "/ecommerce-ppc/"
  },
  {
    "num": "05",
    "icon": "fa-solid fa-calendar-days",
    "title": "Seasonal Campaign Management",
    "body": "Gifting, seasonal and sale-event campaigns planned with stock ready."
  },
  {
    "num": "06",
    "icon": "fa-solid fa-camera",
    "title": "Content & Creative",
    "body": "Clips, community posts and product imagery that earn attention and clicks.",
    "href": "/ecommerce-creative-content/"
  },
  {
    "num": "07",
    "icon": "fa-solid fa-arrow-up-right-dots",
    "title": "Conversion & Basket Optimization",
    "body": "Product-card clarity, delivery terms and message routines that close sales.",
    "href": "/conversion-rate-optimization/"
  },
  {
    "num": "08",
    "icon": "fa-solid fa-chart-column",
    "title": "Analytics & Channel Expansion",
    "body": "Orders by content, audience and product, plus a route across Russian channels.",
    "href": "/ecommerce-marketing/"
  }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-magnifying-glass",
    "title": "Research",
    "items": [
      "Keyword and community research from Russian user behaviour",
      "Competitor shop and price analysis in your category",
      "Category, moderation and document requirement mapping"
    ]
  },
  {
    "icon": "fa-solid fa-align-left",
    "title": "Product Cards",
    "items": [
      "Russian titles with product and key benefit clear",
      "Use cases, sizing and compatibility stated plainly",
      "Delivery, payment and returns options explained up front",
      "Copy written for buyers arriving from a feed, not search"
    ]
  },
  {
    "icon": "fa-solid fa-sitemap",
    "title": "Catalogue Structure",
    "items": [
      "Collections grouped the way followers browse — occasion, price, line",
      "Category placement matched to VK Market architecture",
      "Imagery and video standards for feed comparison",
      "Core range versus seasonal and gift collections"
    ]
  },
  {
    "icon": "fa-solid fa-wand-magic-sparkles",
    "title": "Optimization",
    "items": [
      "Order tracking by product, post and audience",
      "Review and question analysis feeding card fixes",
      "Stale product refresh and re-presentation cycle",
      "Continuous updates on a documented cycle"
    ]
  }
];

const operationsLists: string[][] = [
  [
    "Shop management — community presentation, verification and trust signals",
    "Catalogue maintenance, product cards and seasonal refreshes included",
    "Pricing and competitor monitoring across Russian social commerce"
  ],
  [
    "Buyer message coordination in Russian within response-time targets",
    "Operational monitoring — dispatch, delivery performance and reviews",
    "Returns handling and root-cause tracking by product"
  ],
  [
    "Content calendar and promotion maintenance",
    "Performance reporting on orders, repeat buyers and net margin",
    "Ongoing optimization queued weekly and prioritised by revenue impact"
  ]
];

const organicLists: string[][] = [
  [
    "Keyword research from Russian VK search behaviour",
    "Product-card titles with category and benefit terms up front",
    "Parameter completeness, which feeds Market filtering"
  ],
  [
    "Community and collection placement done properly",
    "Clip and photo quality as click-through factors in feeds",
    "Reviews and follower activity as standing visibility inputs"
  ],
  [
    "Price position against comparable Russian offers",
    "Seasonal content refreshed ahead of gifting peaks",
    "Competitor tracking across Russian marketplaces and communities"
  ]
];

const paidLists: string[][] = [
  [
    "Audience selection by community, interest and buyer behaviour",
    "Promoted posts and product ads tested by category",
    "Retargeting of shop and product-card viewers where eligible"
  ],
  [
    "Campaign timing built around gifting and seasonal peaks",
    "Native Russian creative for every placement",
    "Launch support separated from evergreen community activity"
  ],
  [
    "Ad depth modelled against returns and repeat purchase",
    "Budget split across VK and other Russian channels",
    "Advertising measured against orders, not headline reach"
  ]
];

const healthLists: string[][] = [
  [
    "Reviews, questions and response-time monitoring",
    "Product status — rejected, flagged or moderated cards and ads",
    "Dispatch time and delivery performance tracking"
  ],
  [
    "Returns tracking with cause analysis by product",
    "Stock and order monitoring by collection and season",
    "Pricing monitoring across Russian competitors"
  ],
  [
    "Document, category and product-data maintenance",
    "Sale-event and gifting calendar awareness",
    "Operational reporting with an exception list, not a data dump"
  ]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  {
    "img": "/images/ecommerce-app-development-browse-and-buy.webp",
    "alt": "A hand holding a phone showing a red top in a shopping app",
    "title": "In-feed product discovery"
  },
  {
    "img": "/images/ecommerce-creative-content-grooming-brand-video.webp",
    "alt": "Beard oil, balm and pomade arranged on a wooden surface",
    "title": "Product-in-use content"
  },
  {
    "img": "/images/bty-socialproof.webp",
    "alt": "A creator applying makeup in front of a ring light",
    "title": "Creator-led beauty content"
  },
  {
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "A phone on a tripod filming waves on a beach",
    "title": "Short-form clips"
  },
  {
    "img": "/images/uk-ind-fashion.webp",
    "alt": "Rails of patterned clothing inside a fashion boutique",
    "title": "Fashion collections"
  },
  {
    "img": "/images/bty-merchandising.webp",
    "alt": "Skincare tubes, jars and a perfume bottle laid out on striped fabric",
    "title": "Beauty flat lays"
  },
  {
    "img": "/images/ecommerce-app-development-one-tap-reorder.webp",
    "alt": "Hands holding a phone showing a shop product list",
    "title": "Repeat-order experience"
  },
  {
    "img": "/images/uk-journey-deliver.webp",
    "alt": "A courier handing a parcel to a customer beside a delivery van",
    "title": "Delivery handover"
  }
];

const creativeLists: string[][] = [
  [
    "Native clips showing the product in use, not packshots",
    "Community posts that teach, compare and answer questions",
    "Product-card imagery that survives feed comparison",
    "Russian captions, hooks and calls to action"
  ],
  [
    "Consistent visual identity across shop and feed",
    "Seasonal campaign and gifting creative",
    "Review and user-content reposting with permission",
    "Live and story formats for drops and sale events"
  ]
];

const journeyLabels = [
  "Feed or clip",
  "Community",
  "Product card",
  "Repeat purchase"
];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  {
    "title": "Positioning",
    "items": [
      "Price against comparable Russian offers",
      "Collections built for occasions followers recognise",
      "Promotion depth planned, not panicked"
    ]
  },
  {
    "title": "Presentation",
    "items": [
      "Clips and imagery that survive feed comparison",
      "Benefit, sizing and compatibility clarity",
      "Stock availability kept honest"
    ]
  },
  {
    "title": "Trust",
    "items": [
      "Reviews, community activity and fast Russian replies",
      "Delivery and returns terms stated before checkout",
      "Real product proof over polished claims"
    ]
  },
  {
    "title": "Retention",
    "items": [
      "Content followers save, share and return for",
      "Repeat-buyer collections and replenishment",
      "Service that earns the second purchase"
    ]
  }
];

const campaignTimeline = [
  "Plan",
  "Shop & documents",
  "Catalogue ready",
  "Content launch",
  "Peak event",
  "Post-peak"
];

const campaignCards: OpsCard[] = [
  {
    "icon": "fa-solid fa-calendar-days",
    "title": "Social Calendar",
    "items": [
      "New Year gifting, seasons and sale events planned ahead",
      "Collections built around seasonal demand",
      "Stock and dispatch planning against peak demand"
    ]
  },
  {
    "icon": "fa-solid fa-tags",
    "title": "Promotion Mechanics",
    "items": [
      "Offer construction with modelled net margin",
      "Markdown cadence by collection, not blanket cuts",
      "Price monitoring across Russian channels during events"
    ]
  },
  {
    "icon": "fa-solid fa-bullhorn",
    "title": "Campaign Traffic",
    "items": [
      "Ads and content scaled for peak windows",
      "Clip and card refresh ahead of season",
      "New-line support inside event traffic"
    ]
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Post-Peak",
    "items": [
      "Net margin after fees, ads and delivery",
      "Repeat-purchase quality from peak buyers",
      "Learnings fed into the next campaign plan"
    ]
  }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  {
    "num": "01",
    "title": "Audit",
    "body": "Community and shop setup, entity and payment feasibility, catalogue quality, content cadence, ad economics and delivery readiness. You keep the document either way."
  },
  {
    "num": "02",
    "title": "Research",
    "body": "Russian keyword and community research, competitor shop analysis, plus a margin model with advertising and delivery in it."
  },
  {
    "num": "03",
    "title": "Build the Strategy",
    "body": "A twelve-month plan around gifting and seasonal peaks, with named owners and target metrics."
  },
  {
    "num": "04",
    "title": "Optimize & Implement",
    "body": "Fix product cards, content and delivery terms before scaling ads."
  },
  {
    "num": "05",
    "title": "Promote & Grow",
    "body": "Targeted advertising and clips timed to demand, scaled into audiences that convert."
  },
  {
    "num": "06",
    "title": "Monitor & Scale",
    "body": "Reviews, response times and repeat purchase monitored weekly, then scaling — more collections or adjacent Russian channels."
  }
];

const fitRows = [
  {
    "goal": "Launch a community shop",
    "fit": "Shop readiness — community presentation, documents, catalogue and delivery setup."
  },
  {
    "goal": "Fix product cards that do not convert",
    "fit": "Catalogue management — Russian copy, imagery, video and parameters."
  },
  {
    "goal": "Improve in-VK discovery",
    "fit": "VK search, collections and community content working together."
  },
  {
    "goal": "Advertise profitably",
    "fit": "Catalogue and content optimization plus targeted ads, in that order."
  },
  {
    "goal": "Win a gifting peak",
    "fit": "Collections, content and ad planning for New Year and seasonal events."
  },
  {
    "goal": "Protect reviews",
    "fit": "Fast Russian replies, dispatch discipline and honest product claims."
  },
  {
    "goal": "Grow repeat buyers",
    "fit": "Community content, collections and replenishment offers for followers."
  },
  {
    "goal": "Expand across Russia",
    "fit": "Multi-channel strategy across VK Market, Avito and Lamoda on one catalogue plan."
  }
];

const whyUs = [
  {
    "icon": "fa-solid fa-users",
    "title": "Social Commerce Focus",
    "body": "VK buyers discover through people and content, and we build shops that win that flow."
  },
  {
    "icon": "fa-solid fa-handshake",
    "title": "Honest About Feasibility",
    "body": "Entity, payment and moderation realities checked first; we say so before you spend anything."
  },
  {
    "icon": "fa-solid fa-language",
    "title": "Native Russian Content",
    "body": "Cards, posts and clips written for Russian feeds, not translated."
  },
  {
    "icon": "fa-solid fa-clapperboard",
    "title": "Video-First Creative",
    "body": "Clips treated as sales work, not decoration."
  },
  {
    "icon": "fa-solid fa-comments",
    "title": "Community Discipline",
    "body": "Messages and comments answered fast in Russian, because trust closes social sales."
  },
  {
    "icon": "fa-solid fa-chart-line",
    "title": "Data-Driven Optimization",
    "body": "Orders, repeat purchase and content performance drive decisions."
  },
  {
    "icon": "fa-solid fa-file-invoice",
    "title": "Transparent Reporting",
    "body": "Net margin after fees, ads and delivery — less flattering, more useful."
  },
  {
    "icon": "fa-solid fa-layer-group",
    "title": "Multi-Channel Capability",
    "body": "VK Market alongside Avito and Lamoda, with catalogue and pricing kept in harmony."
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
    "name": "GroomLab",
    "sub": "VK Market — men's grooming",
    "img": "/images/ecommerce-creative-content-grooming-brand-social.webp",
    "alt": "A shaving brush, razor and grooming products on dark tiles",
    "gallery": "GroomLab community rebuild",
    "challenge": "Good products, silent community: bare product cards and discount-only posts that followers ignored.",
    "services": "Community, catalogue and targeted advertising.",
    "strategy": "Rebuild product cards in Russian, publish routine-led clips weekly, and target communities already buying grooming.",
    "result": "Orders and repeat purchase up, with steadier full-price sales.",
    "metrics": [
      {
        "value": "More",
        "label": "Orders"
      },
      {
        "value": "Higher",
        "label": "Repeat rate"
      },
      {
        "value": "Steadier",
        "label": "Full-price mix"
      }
    ]
  },
  {
    "name": "Luna Beauty Box",
    "sub": "VK Market — beauty & gifting",
    "img": "/images/bty-acquisition.webp",
    "alt": "Hands holding an open powder compact with a mirror",
    "gallery": "Luna gifting collection",
    "challenge": "Gifting peaks missed because collections and content were never ready in time.",
    "services": "Collections, campaigns and analytics.",
    "strategy": "Gift collections planned a season ahead, creator-style clips, and ad timing matched to New Year demand.",
    "result": "Peak sell-through improved and aged stock cleared faster.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Peak sell-through"
      },
      {
        "value": "Lower",
        "label": "Stock age"
      },
      {
        "value": "More",
        "label": "Repeat buyers"
      }
    ]
  },
  {
    "name": "Atelier Mira",
    "sub": "VK Market — fashion",
    "img": "/images/fsh-acquisition.webp",
    "alt": "A smiling creator sitting in front of a camera on a tripod at home",
    "gallery": "Atelier Mira clip series",
    "challenge": "Followers watched styling content but rarely reached a product card that converted.",
    "services": "Content, product cards and conversion.",
    "strategy": "Link every clip to a rewritten Russian product card with sizing and delivery terms stated up front.",
    "result": "Clip-to-order conversion up and message response times down.",
    "metrics": [
      {
        "value": "Higher",
        "label": "Clip conversion"
      },
      {
        "value": "Faster",
        "label": "Responses"
      },
      {
        "value": "Larger",
        "label": "Basket size"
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
    <div className="vkm-card-head">
      <span className="vkm-tile vkm-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vkm-list-card">
      <div className="vkm-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VkMarketSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vkm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-users">VK Market Seller Management</Pill>
              <h1>VK Market Seller Management for Social Commerce Inside VK</h1>
              <p className="lead">VK Market puts your shop inside the social network Russians already open every day — products surface in communities, clips, recommendations and search without the buyer ever leaving VK. That makes it a social commerce channel first and a catalogue second: content earns attention, the community earns trust, and the product card has to close the sale. We build and run that whole loop, from community shop to targeted ads to delivery.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vkm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VK Market audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vkm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-app-development-hero.webp"
                  alt="A shopper browsing clothing products on a smartphone"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="vkm-hero-stats">
                {heroStats.map((s) => (
                  <div className="vkm-hero-stat" key={s.label}>
                    <span className="vkm-hero-stat-icon">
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
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>VK Market seller challenges we solve</h2>
            <p className="lead">VK Market rewards brands that behave like a community, not a warehouse. Most stalled shops have a content, trust or targeting problem long before price is the issue.</p>
          </div>
          <div className="vkm-prob-grid">
            {problems.map((pr) => (
              <article className="vkm-prob-card" key={pr.title}>
                <span className="vkm-tile vkm-tile-orange vkm-tile-lg">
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
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our VK Market services</h2>
            <p className="lead">Eight services covering the whole social commerce operation. On VK Market, community, content and product-card quality gate everything else, so that is where the work starts.</p>
          </div>
          <div className="vkm-services-grid">
            {services.map((sv) => (
              <article className="vkm-service-card" key={sv.num}>
                <p className="vkm-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="vkm-closing">Selling in Russia elsewhere too? See <Link href="/avito-seller-management/">Avito</Link>, <Link href="/lamoda-seller-management/">Lamoda</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Community response speed and content cadence are the two things that most often hold a VK shop back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vkm-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to VK Market.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because recommendations, clips and community posts all point back to the product card that has to convert.</p>
          </div>
          <div className="vkm-ops-grid">
            {catalogCards.map((c) => (
              <article className="vkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vkm-closing">On the last few shops we reviewed, most product cards were bare marketplace imports with no Russian selling copy. Rewriting them is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>VK Market search &amp; organic visibility</h2>
            <p className="lead">VK discovery mixes Market search, community feeds, clips, recommendations and shares. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vkm-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>VK Market advertising &amp; paid growth</h2>
            <p className="lead">Paid levers centre on VK targeted advertising, promoted posts and product promotion where eligible. Audience quality matters more than total budget.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vkm-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Content is the storefront in social commerce. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="vkm-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vkm-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vkm-bullets-card">
            <div className="vkm-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vkm-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vkm-page vkm-navy">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control the feed, so optimization means everything upstream — and on VK Market, community trust, video proof and delivery clarity do much of the selling.</p>
          </div>
          <div className="vkm-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vkm-journey-item">
                <h4 className="vkm-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vkm-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vkm-conv-grid">
            {conversionCards.map((c) => (
              <article className="vkm-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vkm-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vkm-closing vkm-closing-navy">A shop that only posts discounts quietly trains followers to wait. Building content people save and share is often worth more than deeper cuts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Reviews, message response times and delivery outcomes affect buyer trust and shop standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">Demand concentrates around New Year gifting, spring and autumn seasons, back-to-school and platform sale events. Planning content, stock and ads around them decides a large share of the year.</p>
          </div>
          <div className="vkm-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vkm-timeline-item">
                <h4 className="vkm-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vkm-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vkm-ops-grid">
            {campaignCards.map((c) => (
              <article className="vkm-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vkm-closing">Peak moments are won on content and catalogue preparation, not last-minute ad spend. Treating a sale event as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our VK Market growth process</h2>
            <p className="lead">Six steps. Community, catalogue quality and delivery readiness sit at the front, because nothing else can start until followers trust the shop.</p>
          </div>
          <div className="vkm-steps-grid">
            {steps.map((st) => (
              <article className="vkm-step-card" key={st.num}>
                <p className="vkm-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="vkm-closing">Advertising a bare catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>VK Market services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="vkm-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vkm-compare-row${i % 2 === 1 ? " vkm-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for VK Market</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vkm-why-grid">
            {whyUs.map((w) => (
              <article className="vkm-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>VK Market results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vkm-case-grid">
            {cases.map((c) => (
              <article className="vkm-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vkm-case-sub">{c.sub}</p>
                <Image className="vkm-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vkm-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vkm-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vkm-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vkm-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vkm-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vkm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vkm-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vkm-case-btns">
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
      <section className="section vkm-page">
        <div className="container">
          <div className="vkm-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>VK Market FAQs</h2>
            <p className="lead">Eight questions that come up in most VK Market conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vkm-page final-cta-blue vkm-cta">
        <div className="container">
          <h2>Find out what your brand could do on VK Market</h2>
          <p className="lead">Book a VK Market audit. We will review community and shop setup, Russian-language product cards, content cadence, advertising economics, delivery readiness and reviews, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vkm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a VK Market audit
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

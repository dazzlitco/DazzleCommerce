import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kuaishou Seller Management Agency | China Live Commerce Growth",
  description: "Kuaishou seller management for brands entering China live and social commerce: Kuaishou Shop setup, short-video and livestream selling, creator partnerships, Mandarin content and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/kuaishou-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kuaishou-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kuaishou Seller Management Agency | China Live Commerce Growth",
    description: "Kuaishou seller management for brands entering China live and social commerce: Kuaishou Shop setup, short-video and livestream selling, creator partnerships, Mandarin content and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuaishou Seller Management Agency | China Live Commerce Growth",
    description: "Kuaishou seller management for brands entering China live and social commerce: Kuaishou Shop setup, short-video and livestream selling, creator partnerships, Mandarin content and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can a foreign brand sell on Kuaishou?", "a": "Routes exist, but they depend on your entity, category and licensing position in China — some brands sell through a local entity or partner, others through cross-border arrangements where eligible. We map the compliant route for your range first and will not promise a launch date until eligibility is confirmed." },
  { "q": "How do Kuaishou fees and creator costs work?", "a": "Expect platform commission on shop sales, payment and technical service charges, plus creator or host commission and paid traffic costs where used — rates vary by category and agreement. We model net margin per product with all of those lines included before a livestream calendar is committed." },
  { "q": "Do we need our own livestream host?", "a": "Not necessarily at the start. Many brands begin with creator partnerships and short video, then build an in-house host once demand is proven. We advise on the sequence, recruit and brief hosts, and script sessions either way." },
  { "q": "Why is our content getting views but no sales?", "a": "Usually the offer and the shop, not the video: weak product cards, no clear price anchor, slow replies in comments, or a host viewers do not yet trust. Kuaishou buying is relationship-led, so credibility work precedes hard selling." },
  { "q": "What language and content standards apply?", "a": "Mandarin-first content, Chinese product labelling and advertising-law compliance — superlatives, health claims and comparative claims are tightly policed. We review scripts and listings against those rules before anything is published." },
  { "q": "Who handles fulfilment and returns in China?", "a": "That depends on your route, but delivery speed and returns handling inside China decide ratings and repeat buying. We coordinate local warehousing or partner fulfilment, dispatch standards and returns root-cause tracking." },
  { "q": "Who owns the Kuaishou shop and audience?", "a": "Your business does, through the entity or partner structure agreed. The shop, followers and trading history are documented as yours, and we operate with the access you grant." },
  { "q": "Can Kuaishou run alongside Douyin and Tmall?", "a": "Yes, and usually should: the same catalogue and content library can serve several China channels, with hosts, offers and pricing planned so channels reinforce rather than undercut each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-video", "value": "Live-first", "label": "Livestream selling" },
  { "icon": "fa-solid fa-users", "value": "Loyal", "label": "Community audience" },
  { "icon": "fa-solid fa-chart-line", "value": "Faster", "label": "Trust-led conversion" },
  { "icon": "fa-solid fa-rotate", "value": "Repeat", "label": "Viewer buying" }
];

const heroChecks = [
  "Honest route first: entity, licensing and category eligibility in China checked before any shop or content spend is committed",
  "Mandarin-native short video and livestream formats built for Kuaishou's community, not translated Western ads",
  "Pricing modelled after platform commission, creator fees, discounts and returns, so a busy livestream is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No compliant route in", "body": "Trying to open a shop without entity, licensing or category eligibility sorted first." },
  { "icon": "fa-solid fa-language", "title": "Translated, not native", "body": "Western ads dubbed into Mandarin that Kuaishou's community scrolls straight past." },
  { "icon": "fa-solid fa-video", "title": "No host viewers trust", "body": "Livestreams fronted by whoever was available, with no credibility built over time." },
  { "icon": "fa-solid fa-cart-shopping", "title": "Weak product cards", "body": "Videos that entertain but link to thin listings with no price anchor or proof." },
  { "icon": "fa-solid fa-comments", "title": "Comments left unanswered", "body": "Questions in the livestream ignored while viewers are ready to buy." },
  { "icon": "fa-solid fa-tags", "title": "Discount-only selling", "body": "Margin given away in every session because trust and value were never established." },
  { "icon": "fa-solid fa-truck", "title": "Slow domestic delivery", "body": "Cross-border dispatch times that lose against local sellers shipping in days." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns unplanned", "body": "Livestream impulse buys returning at rates never built into pricing." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Festival peaks missed", "body": "618, Double 11 and Chinese New Year arriving with no host, stock or offer plan." },
  { "icon": "fa-solid fa-shield-halved", "title": "Advertising claims flagged", "body": "Superlatives and health claims that breach Chinese advertising rules and stall content." },
  { "icon": "fa-solid fa-chart-pie", "title": "No session-level data", "body": "Livestreams judged on views while conversion, basket and repeat rate go unmeasured." },
  { "icon": "fa-solid fa-layer-group", "title": "One channel, no ecosystem", "body": "Kuaishou run in isolation from Douyin, Tmall and WeChat instead of as one China plan." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Kuaishou Account Management", "body": "Route-to-market, shop setup and the weekly content and livestream rhythm once live.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Kuaishou Shop & Catalog Management", "body": "Product cards, specifications and Mandarin listings built to convert from video." },
  { "num": "03", "icon": "fa-solid fa-video", "title": "Livestream Selling & Hosts", "body": "Host recruitment, scripting, session planning and in-stream offer mechanics." },
  { "num": "04", "icon": "fa-solid fa-clapperboard", "title": "Short-Video Content Engine", "body": "Daily Mandarin short video that builds the audience livestreams convert." },
  { "num": "05", "icon": "fa-solid fa-handshake", "title": "Creator & KOL Partnerships", "body": "Creator selection, commission negotiation and campaign management.", "href": "/ecommerce-ppc/" },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Product imagery, demo formats and campaign creative for China shoppers.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Offer construction, bundles and comment-to-checkout flow.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & China Expansion", "body": "Session economics, repeat rates and the route across China channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword and search-term research in Mandarin", "Competitor shops, hosts and price anchors in your category", "Category eligibility, licensing and labelling requirements"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Product cards written for viewers arriving from video", "Specifications, usage and what's-in-the-box in plain Mandarin", "Price anchor, promotion and guarantee terms stated clearly", "Claims reviewed against Chinese advertising law"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Hero products for livestreams beside evergreen shop lines", "Variants grouped the way Chinese shoppers filter", "Bundles built for basket size, not just unit price", "Seasonal range architecture for festival peaks"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Conversion tracked by video, host and session", "Returns-reason analysis feeding listing and script fixes", "Slow lines re-presented or retired on a cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Shop management — setup, product cards and campaign enrolment", "Content calendar for short video and livestreams", "Pricing and competitor monitoring across China channels"],
  ["Comment and customer-service coverage in Mandarin, in and out of stream", "Dispatch, delivery and rating monitoring", "Returns handling and root-cause tracking by product"],
  ["Creator and host session maintenance", "Reporting on conversion, basket, repeat rate and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Mandarin keyword research for Kuaishou search", "Titles and captions written for how viewers actually search", "Product-card completeness feeding in-app discovery"],
  ["Short-video hooks tested against watch time and clicks", "Host credibility and follower growth as visibility inputs", "Ratings and review volume in the shop"],
  ["Price position against comparable China listings", "Festival content refreshed ahead of peak events", "Competitor host and creator tracking"]
];

const paidLists: string[][] = [
  ["Paid traffic into livestreams and product cards, tested by audience", "Creator commission structures modelled against net margin", "Offer and bundle construction for session selling"],
  ["Campaign timing around 618, Double 11 and Chinese New Year", "Mandarin creative made for the feed, not adapted to it", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against returns rate", "Budget split across Kuaishou, Douyin and Tmall", "Spend measured on net margin and repeat buyers, not views"]
];

const healthLists: string[][] = [
  ["Shop ratings, reviews and service-score monitoring", "Listing and content status — flagged or restricted products", "Dispatch time and delivery performance tracking"],
  ["Returns tracking with cause analysis by product and host", "Stock monitoring ahead of livestream sessions", "Pricing monitoring across China competitors"],
  ["Licensing, labelling and claims compliance maintenance", "Festival and campaign calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/tiktok-tile-live.webp", "alt": "A host presenting products during a livestream", "title": "Livestream selling" },
  { "img": "/images/tiktok-tile-demo.webp", "alt": "A product demonstration filmed on a phone", "title": "Live product demos" },
  { "img": "/images/tiktok-tile-hook.webp", "alt": "A creator filming a short-form video hook", "title": "Short-video hooks" },
  { "img": "/images/tiktok-tile-ugc.webp", "alt": "A customer recording an unscripted product review", "title": "Creator & UGC content" },
  { "img": "/images/tiktok-tile-unboxing.webp", "alt": "Hands unboxing a product on camera", "title": "Unboxing formats" },
  { "img": "/images/tiktok-tile-offer.webp", "alt": "A promotional offer graphic for a live session", "title": "Session offers" },
  { "img": "/images/tiktok-tile-card.webp", "alt": "A product card shown beside a video", "title": "Product cards" },
  { "img": "/images/tiktok-tile-beforeafter.webp", "alt": "A before-and-after product comparison", "title": "Before & after proof" }
];

const creativeLists: string[][] = [
  ["Mandarin-native short video, filmed for the feed", "Livestream set, lighting and product presentation standards", "Demo and before-and-after formats that prove claims safely", "Product-card imagery that matches the video promise"],
  ["Host scripts with compliant claims built in", "Festival campaign creative for 618 and Double 11", "Creator briefing packs and content approval flow", "Repurposing winners across Douyin and WeChat"]
];

const journeyLabels = ["Short video", "Livestream", "Product card", "Repeat viewer"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price anchor against comparable China listings", "Hero lines for streams beside evergreen shop range", "Promotion depth planned, not panicked"] },
  { "title": "Presentation", "items": ["Host demonstration that answers objections live", "Product cards that match the on-camera promise", "Stock availability kept honest during sessions"] },
  { "title": "Trust", "items": ["A host viewers return to week after week", "Comments answered in Mandarin, in real time", "Delivery and returns promises kept"] },
  { "title": "Retention", "items": ["Follower community nurtured between sessions", "Replenishment and bundle offers for repeat viewers", "Quality that earns the second purchase"] }
];

const campaignTimeline = ["Plan", "Route & compliance", "Shop ready", "Content launch", "Festival peak", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "China Retail Calendar", "items": ["618, Double 11, Double 12 and Chinese New Year planned ahead", "Ranges and hosts built around seasonal demand", "Stock and fulfilment planned against session spikes"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Session offers with modelled net margin", "Creator commission tied to profitable sales", "Price monitoring across China channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Paid traffic scaled into livestream windows", "Short-video warm-up ahead of every peak", "New-line support inside festival traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net margin after commission, creators and returns", "Repeat rate from festival buyers", "Learnings fed into the next peak plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Route eligibility, shop readiness, catalogue, pricing, content capability and fulfilment. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "Mandarin keyword and competitor research, plus a margin model with commission, creators and returns in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the China festival calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix shop, product cards and content formats before scaling livestreams." },
  { "num": "05", "title": "Promote & Grow", "body": "Hosts, creators and paid traffic timed to demand and festivals." },
  { "num": "06", "title": "Monitor & Scale", "body": "Ratings, delivery and returns weekly, then scaling — more categories, or adjacent China channels." }
];

const fitRows = [
  { "goal": "Enter China via live commerce", "fit": "Route-to-market, eligibility check and shop setup." },
  { "goal": "Launch livestream selling", "fit": "Host recruitment, scripting and session operations." },
  { "goal": "Fix content that does not convert", "fit": "Short-video formats, product cards and offer construction." },
  { "goal": "Build a trusted audience", "fit": "Community content rhythm and creator partnerships." },
  { "goal": "Win festival peaks", "fit": "Stock, hosts and offers planned for 618 and Double 11." },
  { "goal": "Protect shop ratings", "fit": "Mandarin service, dispatch discipline and returns control." },
  { "goal": "Reduce discount dependence", "fit": "Trust, bundles and value storytelling over price cuts." },
  { "goal": "Expand across China channels", "fit": "Kuaishou alongside Douyin, Tmall and WeChat on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-video", "title": "Live Commerce Focus", "body": "Kuaishou sells through people on camera; we build hosts, scripts and sessions around that." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Eligibility", "body": "Entity and category rules decide the route; we check them before you spend." },
  { "icon": "fa-solid fa-language", "title": "Mandarin-Native Content", "body": "Content made in Mandarin for Kuaishou's community, never translated ads." },
  { "icon": "fa-solid fa-users", "title": "Community Before Selling", "body": "Follower trust built between sessions is what makes sessions convert." },
  { "icon": "fa-solid fa-calendar-days", "title": "Festival Calendar Discipline", "body": "618 and Double 11 planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Session-Level Data", "body": "Conversion, basket and repeat rate by host and session drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after commission, creators and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Kuaishou alongside Douyin, Tmall and WeChat, with pricing kept in harmony." }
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
  { "name": "Aurelia Skin China", "sub": "Kuaishou — beauty & skincare", "img": "/images/tiktok-case-aurelia.webp", "alt": "Skincare products arranged for a livestream demonstration", "gallery": "Aurelia livestream set design", "challenge": "Good product, no audience: translated ads, no host, and product cards that gave viewers no reason to buy.", "services": "Shop setup, hosts and short-video engine.", "strategy": "Build a Mandarin content rhythm with a consistent host, then layer creator sessions onto proven offers.", "result": "Steadier session conversion and a follower base that buys between livestreams.", "metrics": [{ "value": "Higher", "label": "Session conversion" }, { "value": "More", "label": "Repeat viewers" }, { "value": "Steadier", "label": "Full-price mix" }] },
  { "name": "Northline Grooming", "sub": "Kuaishou — men's grooming", "img": "/images/tiktok-case-grooming.webp", "alt": "Grooming products being demonstrated on camera", "gallery": "Northline demo format rebuild", "challenge": "Views without sales: entertaining videos linked to thin listings with no price anchor.", "services": "Catalogue, offer construction and creators.", "strategy": "Rebuild product cards, anchor pricing against local competitors, and brief creators on compliant claims.", "result": "Click-to-buy rate up and returns down on hero lines.", "metrics": [{ "value": "Higher", "label": "Click-to-buy" }, { "value": "Fewer", "label": "Returns" }, { "value": "Larger", "label": "Basket size" }] },
  { "name": "NutriBlend China", "sub": "Kuaishou — nutrition & wellness", "img": "/images/tiktok-case-nutriblend.webp", "alt": "Nutrition products prepared in a bright kitchen", "gallery": "NutriBlend festival session plan", "challenge": "Festival peaks missed entirely, with discount-only selling the rest of the year.", "services": "Campaigns, hosts and analytics.", "strategy": "Plan 618 and Double 11 sessions a quarter out, with bundles replacing blanket discounts.", "result": "Festival revenue concentrated profitably, with repeat buyers carrying evergreen months.", "metrics": [{ "value": "Higher", "label": "Festival sell-through" }, { "value": "More", "label": "Repeat buyers" }, { "value": "Higher", "label": "Margin/session" }] }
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
    <div className="ksh-card-head">
      <span className="ksh-tile ksh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="ksh-list-card">
      <div className="ksh-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KuaishouSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ksh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kuaishou Seller Management</Pill>
              <h1>Kuaishou Seller Management for China Live Commerce</h1>
              <p className="lead">Kuaishou is one of China's defining short-video and livestream platforms, with a vast, loyal audience beyond the biggest tier-one cities and a commerce engine built on trust between hosts and viewers. Selling there is not listing products and waiting — it is showing up on camera, in Mandarin, with a shop, a host and an offer viewers believe. We build and run that operation for brands: Kuaishou Shop, content, livestreams, creators and the fulfilment behind them.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ksh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kuaishou audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ksh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-hero.webp"
                  alt="A creator filming a product livestream with a phone on a tripod"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ksh-hero-stats">
                {heroStats.map((s) => (
                  <div className="ksh-hero-stat" key={s.label}>
                    <span className="ksh-hero-stat-icon">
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
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kuaishou seller challenges we solve</h2>
            <p className="lead">Kuaishou rewards brands that show up natively — Mandarin content, a trusted host and a shop that converts. Most stalled sellers have a route, content or trust problem long before price is the issue.</p>
          </div>
          <div className="ksh-prob-grid">
            {problems.map((pr) => (
              <article className="ksh-prob-card" key={pr.title}>
                <span className="ksh-tile ksh-tile-orange ksh-tile-lg">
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
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kuaishou services</h2>
            <p className="lead">Eight services covering the whole live-commerce operation. On Kuaishou, eligibility, content and host trust gate everything else, so that is where the work starts.</p>
          </div>
          <div className="ksh-services-grid">
            {services.map((sv) => (
              <article className="ksh-service-card" key={sv.num}>
                <p className="ksh-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="ksh-closing">Selling in China elsewhere too? See <Link href="/douyin-seller-management/">Douyin</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Session readiness and Mandarin service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="ksh-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kuaishou.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because viewers arriving from a livestream decide in seconds whether the product card matches what the host promised.</p>
          </div>
          <div className="ksh-ops-grid">
            {catalogCards.map((c) => (
              <article className="ksh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ksh-closing">On the last few brands we took on, product cards had no price anchor against local competitors. Adding one is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kuaishou search &amp; organic visibility</h2>
            <p className="lead">Kuaishou discovery mixes the recommendation feed, search, livestream rooms and follower community. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="ksh-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kuaishou advertising &amp; paid growth</h2>
            <p className="lead">Paid levers on Kuaishou centre on traffic into livestreams and product cards, plus creator commission. Timing them to sessions and festivals matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="ksh-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in live commerce. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="ksh-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="ksh-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="ksh-bullets-card">
            <div className="ksh-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="ksh-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section ksh-page ksh-navy">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kuaishou, host trust, offer clarity and comment handling do much of the selling.</p>
          </div>
          <div className="ksh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ksh-journey-item">
                <h4 className="ksh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ksh-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ksh-conv-grid">
            {conversionCards.map((c) => (
              <article className="ksh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ksh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ksh-closing ksh-closing-navy">A brand that only sells on deep livestream discounts trains viewers to wait. Building trust and full-price demand is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Shop ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The China calendar concentrates around 618, Double 11, Double 12 and Chinese New Year. Planning hosts, range and stock around them decides a large share of the year.</p>
          </div>
          <div className="ksh-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="ksh-timeline-item">
                <h4 className="ksh-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right ksh-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ksh-ops-grid">
            {campaignCards.map((c) => (
              <article className="ksh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ksh-closing">Festival moments are won on content and stock preparation, not last-minute price cuts. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kuaishou growth process</h2>
            <p className="lead">Six steps. Eligibility, shop readiness and content formats sit at the front, because nothing else can start until the route is compliant and products are shoppable.</p>
          </div>
          <div className="ksh-steps-grid">
            {steps.map((st) => (
              <article className="ksh-step-card" key={st.num}>
                <p className="ksh-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="ksh-closing">Scaling livestreams on a thin shop is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kuaishou services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="ksh-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`ksh-compare-row${i % 2 === 1 ? " ksh-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kuaishou</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="ksh-why-grid">
            {whyUs.map((w) => (
              <article className="ksh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kuaishou results &amp; case studies</h2>
            <p className="lead">Three brands selling into China with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="ksh-case-grid">
            {cases.map((c) => (
              <article className="ksh-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="ksh-case-sub">{c.sub}</p>
                <Image className="ksh-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="ksh-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="ksh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ksh-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ksh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ksh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ksh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ksh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ksh-case-btns">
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
      <section className="section ksh-page">
        <div className="container">
          <div className="ksh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kuaishou FAQs</h2>
            <p className="lead">Eight questions that come up in most Kuaishou conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section ksh-page final-cta-blue ksh-cta">
        <div className="container">
          <h2>Find out what your brand could do on Kuaishou</h2>
          <p className="lead">Book a Kuaishou audit. We will review route eligibility, shop readiness, catalogue, pricing, content capability and fulfilment, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ksh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kuaishou audit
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

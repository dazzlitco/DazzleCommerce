import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "WeChat Mini Programs Management Agency | China Social Commerce",
  description: "WeChat Mini Programs management for brands in China: Mini Program store build and operations, Official Account and Channels integration, private-domain CRM, payments and fulfilment.",
  alternates: { canonical: "https://dazzlecommerce.com/wechat-mini-programs-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wechat-mini-programs-management/",
    siteName: "Dazzle Commerce",
    title: "WeChat Mini Programs Management Agency | China Social Commerce",
    description: "WeChat Mini Programs management for brands in China: Mini Program store build and operations, Official Account and Channels integration, private-domain CRM, payments and fulfilment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeChat Mini Programs Management Agency | China Social Commerce",
    description: "WeChat Mini Programs management for brands in China: Mini Program store build and operations, Official Account and Channels integration, private-domain CRM, payments and fulfilment.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can a foreign brand run a WeChat Mini Program store?", "a": "Usually through a China entity or a qualified local partner, with business licensing, ICP filing and category approvals that vary by what you sell. Cross-border routes exist for eligible categories. We map the compliant structure first and will not promise a launch date until it is confirmed." },
  { "q": "What does a Mini Program store cost to run?", "a": "Build or platform fees, WeChat Pay transaction charges, hosting and maintenance, plus content, CRM and fulfilment costs. There is no marketplace commission in the usual sense, which is the point — we model total cost per repeat order against your marketplace channels." },
  { "q": "Mini Program or Tmall — which first?", "a": "They do different jobs. Marketplaces rent you traffic; a Mini Program owns the relationship. Many brands launch where demand already is, then move repeat buyers into WeChat. We sequence it based on your category and existing China presence." },
  { "q": "How do customers find the Mini Program?", "a": "Through your Official Account, Channels content and livestreams, QR codes on packaging and in stores, search inside WeChat, sharing in chats and groups, and paid Moments or Channels placements. We build those entry points as part of the launch, not as an afterthought." },
  { "q": "What compliance applies to content and claims?", "a": "Chinese advertising law, product labelling in Mandarin, and category-specific rules — health, beauty and food claims are policed closely, and Mini Programs are reviewed by WeChat before and after launch. We review copy and claims before submission." },
  { "q": "Who handles payments, fulfilment and returns?", "a": "WeChat Pay for checkout, with fulfilment from local warehousing or partners depending on your structure. Delivery speed and returns handling inside China decide repeat buying, so we coordinate dispatch standards and returns tracking." },
  { "q": "Who owns the Mini Program and customer data?", "a": "Your business, through the entity or partner structure agreed. The Mini Program, Official Account, followers and customer data are documented as yours — that ownership is the core reason to build here." },
  { "q": "Can WeChat run alongside Kuaishou and Douyin?", "a": "Yes. Livestream and short-video channels create demand; WeChat captures and repeats it. One catalogue and content library can serve all three with pricing planned so channels reinforce each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-mobile-screen", "value": "In-app", "label": "Store inside WeChat" },
  { "icon": "fa-solid fa-users", "value": "Private", "label": "Domain audience" },
  { "icon": "fa-solid fa-chart-line", "value": "Higher", "label": "Repeat revenue" },
  { "icon": "fa-solid fa-credit-card", "value": "Seamless", "label": "WeChat Pay checkout" }
];

const heroChecks = [
  "Honest setup first: entity, ICP and category licensing for a Mini Program in China checked before build spend is committed",
  "Store, Official Account, Channels and CRM planned as one private-domain system, not four disconnected projects",
  "Economics modelled after development, payment fees, fulfilment and returns, with repeat rate — not first orders — as the prize"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No compliant structure", "body": "Building a Mini Program before entity, ICP or category licensing is sorted." },
  { "icon": "fa-solid fa-mobile-screen", "title": "A store nobody enters", "body": "A polished Mini Program with no Official Account, QR or Channels entry points." },
  { "icon": "fa-solid fa-language", "title": "Translated, not native", "body": "Western store copy in Mandarin that Chinese shoppers do not trust or share." },
  { "icon": "fa-solid fa-users", "title": "Followers never converted", "body": "An Official Account audience that reads posts but never reaches the store." },
  { "icon": "fa-solid fa-comments", "title": "Groups left unmanaged", "body": "Customer groups and service chats answered slowly or not at all." },
  { "icon": "fa-solid fa-tags", "title": "Discount-only retention", "body": "Repeat buying bought with coupons because CRM and membership were never built." },
  { "icon": "fa-solid fa-truck", "title": "Slow domestic delivery", "body": "Fulfilment that loses against local sellers shipping in days." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns eroding trust", "body": "Returns handled case-by-case with no root-cause fixes to listings." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Festival peaks missed", "body": "618, Double 11 and Chinese New Year passing with no campaign or stock plan." },
  { "icon": "fa-solid fa-shield-halved", "title": "Review rejections", "body": "Mini Program submissions bounced for claims, labelling or category issues." },
  { "icon": "fa-solid fa-chart-pie", "title": "No repeat-rate view", "body": "Success judged on first orders while private-domain economics go unmeasured." },
  { "icon": "fa-solid fa-layer-group", "title": "Channels disconnected", "body": "WeChat, Kuaishou and Tmall run as silos instead of one China system." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "WeChat Account Management", "body": "Structure, setup and the weekly trading rhythm across store, account and Channels.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-mobile-screen", "title": "Mini Program Store Build & Operations", "body": "Store design, catalogue, checkout and day-to-day operations inside WeChat." },
  { "num": "03", "icon": "fa-solid fa-boxes-stacked", "title": "Catalog & Listing Management", "body": "Mandarin product pages, specifications and bundles built for mobile." },
  { "num": "04", "icon": "fa-solid fa-bullhorn", "title": "Official Account & Channels Content", "body": "Posts, short video and livestreams that feed the store." },
  { "num": "05", "icon": "fa-solid fa-users", "title": "Private-Domain CRM & Membership", "body": "Groups, membership, coupons and repeat-purchase journeys.", "href": "/ecommerce-ppc/" },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Mobile-first imagery and campaign creative for China shoppers.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Entry points, checkout flow and bundle construction.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & China Expansion", "body": "Repeat rate, lifetime value and the route across China channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Mandarin keyword research for WeChat search", "Competitor Mini Programs and price anchors in your category", "Category licensing, labelling and review requirements"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Product pages written for mobile shoppers in Mandarin", "Specifications, usage and what's-in-the-box stated plainly", "Price, promotion and guarantee terms made clear", "Claims reviewed against Chinese advertising law"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Hero products for campaigns beside evergreen lines", "Variants grouped the way Chinese shoppers filter", "Bundles and membership pricing built for repeat orders", "Seasonal range architecture for festival peaks"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Conversion tracked by entry point — account, Channels, QR", "Returns-reason analysis feeding listing fixes", "Slow lines re-presented or retired on a cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Store management — catalogue, campaigns and Mini Program updates", "Official Account and Channels content calendar", "Pricing and competitor monitoring across China channels"],
  ["Customer service in Mandarin across chats and groups", "Dispatch, delivery and satisfaction monitoring", "Returns handling and root-cause tracking by product"],
  ["CRM, membership and coupon maintenance", "Reporting on repeat rate, lifetime value and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Mandarin keyword research for WeChat search", "Mini Program naming and page titles shoppers actually search", "Official Account content that ranks and gets shared"],
  ["Channels short video and livestreams feeding the store", "QR entry points on packaging, inserts and in store", "Sharing mechanics inside chats and groups"],
  ["Price position against comparable China listings", "Festival content refreshed ahead of peak events", "Competitor Mini Program tracking"]
];

const paidLists: string[][] = [
  ["Moments and Channels placements tested by audience", "Livestream traffic into the Mini Program store", "Coupon and membership offers modelled against repeat value"],
  ["Campaign timing around 618, Double 11 and Chinese New Year", "Mandarin creative made for WeChat, not adapted to it", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against returns and repeat rate", "Budget split across WeChat, Kuaishou and Tmall", "Spend measured on lifetime value, not first orders"]
];

const healthLists: string[][] = [
  ["Store ratings, reviews and service response monitoring", "Mini Program review status and compliance flags", "Dispatch time and delivery performance tracking"],
  ["Returns tracking with cause analysis by product", "Stock monitoring ahead of campaigns and livestreams", "Pricing monitoring across China competitors"],
  ["Licensing, labelling and claims compliance maintenance", "Festival and campaign calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/ecommerce-development-kitchenary-mobile.webp", "alt": "A mobile storefront shown on a smartphone", "title": "Mini Program storefront" },
  { "img": "/images/bty-socialproof.webp", "alt": "Customers sharing beauty product reviews on social media", "title": "Social proof & sharing" },
  { "img": "/images/ecommerce-development-luxury-comforts-mobile.webp", "alt": "A premium mobile shopping experience on a phone", "title": "Mobile product pages" },
  { "img": "/images/bty-merchandising.webp", "alt": "Beauty products merchandised in a bright display", "title": "In-store merchandising" },
  { "img": "/images/shopee-tile-live.webp", "alt": "A livestream shopping session on a mobile phone", "title": "Channels livestreams" },
  { "img": "/images/ecommerce-development-northline-mobile.webp", "alt": "A fashion store interface on a smartphone", "title": "Membership & CRM" },
  { "img": "/images/aus-market-mobile.webp", "alt": "A shopper paying with a mobile phone", "title": "WeChat Pay checkout" },
  { "img": "/images/lazada-tile-decoration.webp", "alt": "A decorated online storefront banner", "title": "Campaign decoration" }
];

const creativeLists: string[][] = [
  ["Mobile-first product imagery, sized for the Mini Program", "Short video for Channels that leads into the store", "Official Account visuals shoppers actually share", "QR and packaging inserts that bring buyers back"],
  ["Festival campaign creative for 618 and Double 11", "Membership and coupon creative with compliant claims", "Livestream set and product presentation standards", "Repurposing winners across Kuaishou and Douyin"]
];

const journeyLabels = ["Official Account", "Mini Program", "WeChat Pay", "Repeat member"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price against comparable China listings", "Hero lines for campaigns beside evergreen range", "Membership value planned, not panicked discounts"] },
  { "title": "Presentation", "items": ["Mobile product pages that load fast and read clearly", "Imagery and video that match the delivered product", "Stock availability kept honest in campaigns"] },
  { "title": "Trust", "items": ["Mandarin service answered inside WeChat, fast", "Delivery and returns promises kept", "Reviews and social proof surfaced in store"] },
  { "title": "Retention", "items": ["Membership, groups and replenishment reminders", "Content between purchases, not only offers", "Quality that earns the second order"] }
];

const campaignTimeline = ["Plan", "Structure & licensing", "Store ready", "Content launch", "Festival peak", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "China Retail Calendar", "items": ["618, Double 11, Double 12 and Chinese New Year planned ahead", "Ranges and content built around seasonal demand", "Stock and fulfilment planned against campaign spikes"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Member offers with modelled net margin", "Coupon depth tied to repeat value", "Price monitoring across China channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Channels livestreams scaled for event windows", "Official Account warm-up ahead of every peak", "New-line support inside festival traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net margin after payment fees, fulfilment and returns", "Repeat rate from festival buyers", "Learnings fed into the next peak plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Structure eligibility, existing WeChat assets, catalogue, pricing and fulfilment. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "Mandarin keyword and competitor research, plus a private-domain economics model with repeat rate in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the China festival calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Build the store and entry points before pushing paid traffic." },
  { "num": "05", "title": "Promote & Grow", "body": "Content, livestreams and CRM timed to demand and festivals." },
  { "num": "06", "title": "Monitor & Scale", "body": "Repeat rate, delivery and returns weekly, then scaling — more categories, or adjacent China channels." }
];

const fitRows = [
  { "goal": "Launch a Mini Program store", "fit": "Structure, licensing, build and entry points." },
  { "goal": "Convert followers into buyers", "fit": "Official Account and Channels content feeding the store." },
  { "goal": "Build repeat revenue", "fit": "Membership, groups and private-domain CRM." },
  { "goal": "Fix a store that does not convert", "fit": "Product pages, checkout flow and offer construction." },
  { "goal": "Win festival peaks", "fit": "Stock, content and member offers for 618 and Double 11." },
  { "goal": "Protect trust and ratings", "fit": "Mandarin service, dispatch discipline and returns control." },
  { "goal": "Reduce marketplace dependence", "fit": "Move repeat buyers into a channel you own." },
  { "goal": "Expand across China channels", "fit": "WeChat alongside Kuaishou, Douyin and Tmall on one plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-mobile-screen", "title": "Private-Domain Focus", "body": "A Mini Program is the channel you own; we build it as a repeat-revenue system." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Structure", "body": "Entity and licensing rules decide the route; we check them before you spend." },
  { "icon": "fa-solid fa-language", "title": "Mandarin-Native Content", "body": "Store, posts and service in Mandarin made for WeChat, never translated." },
  { "icon": "fa-solid fa-users", "title": "CRM Before Discounts", "body": "Membership and groups that retain buyers without buying every order." },
  { "icon": "fa-solid fa-calendar-days", "title": "Festival Calendar Discipline", "body": "618 and Double 11 planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Repeat-Rate Data", "body": "Lifetime value and repeat rate by entry point drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after fees, fulfilment and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "WeChat alongside Kuaishou, Douyin and Tmall, with pricing kept in harmony." }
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
  { "name": "Sabaa Beauty China", "sub": "WeChat — beauty & skincare", "img": "/images/case-studies-sabaa-beauty.webp", "alt": "Beauty products arranged in a bright, minimal display", "gallery": "Sabaa Mini Program storefront", "challenge": "A loyal Official Account following with nowhere to buy: posts linked out to a marketplace and repeat buyers were rented back every time.", "services": "Mini Program build, CRM and content.", "strategy": "Launch the store with QR entry points on packaging, membership pricing and a Channels livestream rhythm.", "result": "Repeat orders moved into WeChat and coupon dependence fell.", "metrics": [{ "value": "Higher", "label": "Repeat rate" }, { "value": "More", "label": "Member orders" }, { "value": "Lower", "label": "Coupon dependence" }] },
  { "name": "Aurelia Studio China", "sub": "WeChat — fashion accessories", "img": "/images/shopee-case-aurelia.webp", "alt": "Fashion accessories styled for a mobile storefront", "gallery": "Aurelia membership launch", "challenge": "Festival sales spiked then vanished; no groups, no membership, no reason to return between peaks.", "services": "CRM, campaigns and analytics.", "strategy": "Build member tiers and customer groups, with content between festivals instead of silence.", "result": "Steadier evergreen revenue and larger member baskets.", "metrics": [{ "value": "Steadier", "label": "Evergreen sales" }, { "value": "Larger", "label": "Member basket" }, { "value": "More", "label": "Group engagement" }] },
  { "name": "NutriBlend China", "sub": "WeChat — nutrition & wellness", "img": "/images/shopee-case-nutriblend.webp", "alt": "Nutrition products prepared in a bright kitchen", "gallery": "NutriBlend replenishment journey", "challenge": "Replenishment products sold once on marketplaces, with claims copy that kept failing review.", "services": "Store operations, compliance and CRM.", "strategy": "Rewrite claims compliantly, add replenishment reminders and subscription-style bundles in the Mini Program.", "result": "Second and third orders became the norm rather than the exception.", "metrics": [{ "value": "Higher", "label": "Second-order rate" }, { "value": "Fewer", "label": "Review rejections" }, { "value": "Higher", "label": "Lifetime value" }] }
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
    <div className="wct-card-head">
      <span className="wct-tile wct-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="wct-list-card">
      <div className="wct-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WeChatMiniProgramsManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero wct-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">WeChat Mini Programs Management</Pill>
              <h1>WeChat Mini Programs Management for China Brands</h1>
              <p className="lead">WeChat is where China messages, pays and increasingly shops — and a Mini Program is your store inside that ecosystem, one tap from a chat, an Official Account post or a Channels livestream. Done well, it is private-domain commerce you control: your customers, your data, your repeat revenue, without renting every sale from a marketplace. We design, build and operate Mini Program stores, and connect them to the content and CRM that feed them.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row wct-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your WeChat audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="wct-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mobile.webp"
                  alt="A shopper browsing a mobile store on a smartphone"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="wct-hero-stats">
                {heroStats.map((s) => (
                  <div className="wct-hero-stat" key={s.label}>
                    <span className="wct-hero-stat-icon">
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
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>WeChat Mini Programs challenges we solve</h2>
            <p className="lead">WeChat rewards brands that build a private-domain system — store, content, groups and CRM working together. Most stalled stores have a structure, entry-point or retention problem long before price is the issue.</p>
          </div>
          <div className="wct-prob-grid">
            {problems.map((pr) => (
              <article className="wct-prob-card" key={pr.title}>
                <span className="wct-tile wct-tile-orange wct-tile-lg">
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
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our WeChat Mini Programs services</h2>
            <p className="lead">Eight services covering the whole private-domain operation. Structure, entry points and retention gate everything else, so that is where the work starts.</p>
          </div>
          <div className="wct-services-grid">
            {services.map((sv) => (
              <article className="wct-service-card" key={sv.num}>
                <p className="wct-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="wct-closing">Selling in China elsewhere too? See <Link href="/kuaishou-seller-management/">Kuaishou</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Content rhythm and Mandarin service speed are the two things that most often hold a store back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="wct-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to WeChat.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because WeChat review and mobile shoppers both judge the product page before anyone buys.</p>
          </div>
          <div className="wct-ops-grid">
            {catalogCards.map((c) => (
              <article className="wct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wct-closing">On the last few stores we took on, product pages had no membership or bundle pricing. Adding it is usually free repeat revenue.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>WeChat search &amp; organic visibility</h2>
            <p className="lead">WeChat discovery mixes Official Account content, Channels video, in-app search and sharing in chats. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="wct-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>WeChat advertising &amp; paid growth</h2>
            <p className="lead">Paid levers in WeChat centre on Moments and Channels placements driving into your own store. Timing them to content and festivals matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="wct-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront on mobile. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="wct-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="wct-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="wct-bullets-card">
            <div className="wct-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="wct-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section wct-page wct-navy">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You control the store here, so optimization covers everything — and on WeChat, entry points, trust and retention do much of the selling.</p>
          </div>
          <div className="wct-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="wct-journey-item">
                <h4 className="wct-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wct-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wct-conv-grid">
            {conversionCards.map((c) => (
              <article className="wct-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list wct-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="wct-closing wct-closing-navy">A store that only sells on coupons trains members to wait. Building content and membership value is often worth more.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Review status, delivery performance and returns outcomes affect buyer trust and store standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The China calendar concentrates around 618, Double 11, Double 12 and Chinese New Year. Planning range, content and stock around them decides a large share of the year.</p>
          </div>
          <div className="wct-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="wct-timeline-item">
                <h4 className="wct-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right wct-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="wct-ops-grid">
            {campaignCards.map((c) => (
              <article className="wct-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="wct-closing">Festival moments are won on content and stock preparation, not last-minute coupons. Treating Double 11 as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our WeChat Mini Programs growth process</h2>
            <p className="lead">Six steps. Structure, store readiness and entry points sit at the front, because nothing else can start until the route is compliant and shoppers can reach the store.</p>
          </div>
          <div className="wct-steps-grid">
            {steps.map((st) => (
              <article className="wct-step-card" key={st.num}>
                <p className="wct-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="wct-closing">Driving paid traffic to a store with no retention system is the most common wasted effort here. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>WeChat Mini Programs services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="wct-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`wct-compare-row${i % 2 === 1 ? " wct-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for WeChat Mini Programs</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="wct-why-grid">
            {whyUs.map((w) => (
              <article className="wct-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>WeChat Mini Programs results &amp; case studies</h2>
            <p className="lead">Three brands building private-domain commerce in China, with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="wct-case-grid">
            {cases.map((c) => (
              <article className="wct-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="wct-case-sub">{c.sub}</p>
                <Image className="wct-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="wct-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="wct-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="wct-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="wct-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="wct-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="wct-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="wct-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row wct-case-btns">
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
      <section className="section wct-page">
        <div className="container">
          <div className="wct-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>WeChat Mini Programs FAQs</h2>
            <p className="lead">Eight questions that come up in most WeChat conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section wct-page final-cta-blue wct-cta">
        <div className="container">
          <h2>Find out what your brand could do on WeChat</h2>
          <p className="lead">Book a WeChat audit. We will review structure eligibility, store readiness, catalogue, pricing, content and CRM, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row wct-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your WeChat audit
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

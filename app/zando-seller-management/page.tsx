import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Zando Seller Management Agency | South Africa Fashion Marketplace",
  description: "Zando seller management for fashion brands in South Africa: marketplace onboarding readiness, catalogue and sizing content, search visibility, promotions, delivery and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/zando-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/zando-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Zando Seller Management Agency | South Africa Fashion Marketplace",
    description: "Zando seller management for fashion brands in South Africa: marketplace onboarding readiness, catalogue and sizing content, search visibility, promotions, delivery and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zando Seller Management Agency | South Africa Fashion Marketplace",
    description: "Zando seller management for fashion brands in South Africa: marketplace onboarding readiness, catalogue and sizing content, search visibility, promotions, delivery and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can anyone start selling on Zando?", "a": "No. Zando curates its brand mix for South African fashion shoppers, and acceptance, category access and range fit sit with Zando. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date." },
  { "q": "How do Zando fees and terms work?", "a": "Terms vary by category and agreement — commission, fulfilment and returns costs differ by model. We model net margin per product on the actual terms offered, with realistic fashion return rates, before any range is committed." },
  { "q": "What categories fit Zando best?", "a": "Fashion first — clothing, shoes, accessories, beauty and lifestyle lines with a clear size, fabric and price story for South African shoppers. If your range does not fit the architecture, we will tell you before onboarding spend." },
  { "q": "Why are our products visible but not selling?", "a": "Usually fit confidence: missing size guidance, imagery that hides drape and detail, or price and delivery that lose against established brands. Fashion shoppers skip listings they cannot judge." },
  { "q": "Who handles fulfilment, returns and customer care?", "a": "That depends on the model agreed with Zando, but South African delivery and returns expectations are retail-grade either way. We coordinate dispatch, delivery performance, returns and customer care monitoring." },
  { "q": "What compliance do we need ready?", "a": "Expect South African business, tax and product requirements — labelling, textile and consumer-protection rules among them — evidenced during onboarding, plus accurate product data. We map them for your range before applying." },
  { "q": "Who owns the Zando account and catalogue?", "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you." },
  { "q": "Can Zando run alongside your own store and other channels?", "a": "Yes. One catalogue and stock pool can serve Zando, your own store and other South African channels, with pricing and promotions planned so channels do not undercut each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-shirt", "value": "Fashion-first", "label": "SA shoppers" },
  { "icon": "fa-solid fa-ruler", "value": "Clear", "label": "Sizing & fit" },
  { "icon": "fa-solid fa-chart-line", "value": "Higher", "label": "Season sell-through" },
  { "icon": "fa-solid fa-star", "value": "Steadier", "label": "Ratings & service" }
];

const heroChecks = [
  "Honest model first: brand routes onto Zando are curated — we build the range case and catalogue, and Zando decides who is accepted",
  "Catalogue written for South African shoppers comparing on fit, fabric, price and delivery, with returns expectations kept honest",
  "Pricing modelled after commission, fulfilment and fashion return rates, so a busy season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No onboarding strategy", "body": "Approaching Zando with a generic deck and no South African range-fit case." },
  { "icon": "fa-solid fa-ruler", "title": "Sizing and fit unclear", "body": "No size guidance for SA shoppers, driving avoidable fashion returns." },
  { "icon": "fa-solid fa-magnifying-glass", "title": "Titles buyers cannot search", "body": "Brand jargon instead of the style and product terms shoppers type." },
  { "icon": "fa-solid fa-camera", "title": "Imagery below fashion bar", "body": "Flat packshots beside on-model editorial imagery, losing every comparison." },
  { "icon": "fa-solid fa-tags", "title": "Sale dependence", "body": "Sales only on markdown events because full-price listings never earned visibility." },
  { "icon": "fa-solid fa-truck", "title": "Delivery promises broken", "body": "Dispatch times that miss what listings promised South African shoppers." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Season missed", "body": "Summer, winter and festive ranges landing after demand has peaked." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns eating margin", "body": "Fashion return rates unplanned in pricing, turning season into a loss." },
  { "icon": "fa-solid fa-comments", "title": "Slow customer care", "body": "Size and delivery questions answered late, denting ratings." },
  { "icon": "fa-solid fa-box-open", "title": "Availability gaps", "body": "Hero sizes out of stock in season while slow variants tie up cash." },
  { "icon": "fa-solid fa-chart-pie", "title": "No sell-through view", "body": "Slow styles never marked down or re-presented, cash stuck in stock." },
  { "icon": "fa-solid fa-layer-group", "title": "Channels undercutting", "body": "Zando and your own store priced against each other." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Zando Account Management", "body": "Onboarding case, range planning and the weekly trading rhythm once live.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Listing & Catalog Management", "body": "Titles, sizing, fabric detail, attributes and imagery to fashion standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Zando SEO & Discovery", "body": "Keyword research for how South African shoppers search styles and brands.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-rectangle-ad", "title": "Promotions & Retail Media", "body": "Sale events and sponsored visibility where eligible, modelled on net margin.", "href": "/ecommerce-ppc/" },
  { "num": "05", "icon": "fa-solid fa-calendar-days", "title": "Season Management", "body": "Summer, winter, festive and sale periods planned with stock ready." },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "On-model and editorial imagery that holds its own beside top brands.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Fit clarity, outfit cross-sell and availability that complete baskets.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Channel Expansion", "body": "Sell-through by style and season, plus a route across SA channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword research from South African shopper search behaviour", "Competitor range and price analysis in your category", "Labelling and attribute requirement mapping"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Titles with brand, style and key detail clear", "Size charts, fit notes, fabric and care information", "Model sizing references stated plainly", "Copy written for shoppers comparing across SA fashion retail"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Variants grouped the way shoppers filter — size, colour, fit", "Category placement matched to Zando range architecture", "Imagery standards for fashion comparison", "Seasonal range architecture, core versus promotional lines"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Sell-through tracking by style, size and price band", "Returns-reason analysis feeding sizing and listing fixes", "Slow-style markdown and re-presentation cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Account management — onboarding file, range and brand presentation", "Catalogue maintenance and seasonal refreshes included", "Pricing and competitor monitoring across SA fashion retail"],
  ["Customer-service coordination within response standards", "Operational monitoring — dispatch, delivery and ratings", "Returns handling and root-cause tracking by style"],
  ["Promotion and sale-event maintenance", "Reporting on sell-through, returns and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Keyword research from South African shopper search behaviour", "Title optimization with style and product terms up front", "Attribute completeness feeding search filtering"],
  ["Category placement and variant structure done properly", "Imagery quality as a click-through factor in grids", "Ratings and review volume as visibility inputs"],
  ["Price position against comparable SA fashion ranges", "Seasonal content refreshed ahead of drops", "Competitor tracking across SA marketplaces and retailers"]
];

const paidLists: string[][] = [
  ["Sale-event offer construction by margin and stock position", "Sponsored placements where eligible, tested by category", "Outfit bundle pricing that lifts basket size"],
  ["Campaign timing around festive, sale and season launches", "Fashion-grade creative and copy for every event", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against fashion return rates", "Budget split across Zando and other SA channels", "Promotion measured on net margin, not headline revenue"]
];

const healthLists: string[][] = [
  ["Ratings, reviews and customer-service monitoring", "Listing status — rejected or non-compliant products", "Dispatch time and delivery performance tracking"],
  ["Returns tracking with cause analysis by style and size", "Stock and sell-through monitoring by line and season", "Pricing monitoring across SA fashion competitors"],
  ["Labelling and product-data maintenance", "Sale-event and season calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/fsh-acquisition.webp", "alt": "A model wearing a seasonal fashion collection", "title": "On-model fashion imagery" },
  { "img": "/images/fsh-merchandising.webp", "alt": "Clothing merchandised on rails in a bright store", "title": "Range merchandising" },
  { "img": "/images/can-ind-fashion.webp", "alt": "Folded garments and accessories on display", "title": "Seasonal fashion edit" },
  { "img": "/images/ind-ind-fashion.webp", "alt": "Colourful fashion garments on a rail", "title": "Colour & fabric detail" },
  { "img": "/images/usa-ind-fashion.webp", "alt": "A curated clothing rail in a boutique", "title": "Boutique presentation" },
  { "img": "/images/fsh-returns.webp", "alt": "A customer preparing a fashion return parcel", "title": "Easy returns experience" },
  { "img": "/images/bty-merchandising.webp", "alt": "Beauty products merchandised in a bright display", "title": "Beauty & accessories" },
  { "img": "/images/fsh-conversion.webp", "alt": "A shopper browsing fashion on a mobile phone", "title": "Mobile fashion shopping" }
];

const creativeLists: string[][] = [
  ["On-model hero imagery, not just packshots", "Fit, fabric and detail close-ups that prevent returns", "Size-chart and model-reference graphics", "Lifestyle context for seasonal ranges"],
  ["Colour-accurate imagery across every variant", "Season-launch and sale-event creative", "Brand presentation maintained to fashion standard", "Short styling clips for hero pieces"]
];

const journeyLabels = ["Search", "Product page", "Size check", "Repeat purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price against comparable SA fashion ranges", "Range architecture, core styles beside seasonal heroes", "Markdown depth planned, not panicked"] },
  { "title": "Presentation", "items": ["Imagery that survives grid comparison", "Size, fit and fabric clarity", "Hero-size availability kept honest in season"] },
  { "title": "Trust", "items": ["Ratings and responsive customer care", "Delivery and returns promises kept", "Returns process explained before purchase"] },
  { "title": "Retention", "items": ["Seasonal drops shoppers return for", "Outfit and accessory cross-sell", "Quality that earns the second purchase"] }
];

const campaignTimeline = ["Plan", "Range & compliance", "Catalogue ready", "Season launch", "Peak event", "Post-season"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "SA Fashion Calendar", "items": ["Festive, summer, winter and sale periods planned ahead", "Ranges built around seasonal demand", "Stock and fulfilment planned against peak demand"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Sale construction with modelled net margin", "Markdown cadence by style, not blanket cuts", "Price monitoring across SA channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Visibility scaled for event windows", "Imagery and title refresh ahead of season", "New-style support inside event traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Season", "items": ["Net margin after commission, fulfilment and returns", "Sell-through quality from event buyers", "Learnings fed into the next season plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "South African keyword research and competitor range analysis, plus a margin model with returns in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the SA fashion calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix catalogue, imagery and sizing detail before pushing promotions." },
  { "num": "05", "title": "Promote & Grow", "body": "Sale events and visibility timed to season, scaled into demand." },
  { "num": "06", "title": "Monitor & Scale", "body": "Ratings, delivery and returns weekly, then scaling — more categories, or adjacent SA channels." }
];

const fitRows = [
  { "goal": "Get accepted and launch", "fit": "Onboarding readiness — range-fit case, catalogue and compliance file." },
  { "goal": "Fix listings that do not convert", "fit": "Catalogue management — sizing, imagery, titles and variants." },
  { "goal": "Improve site discovery", "fit": "Zando SEO plus category placement and attribute completeness." },
  { "goal": "Increase full-price sales", "fit": "Catalogue optimization plus presentation plus promotions, in that order." },
  { "goal": "Win the season", "fit": "Stock, content and sale planning for festive and seasonal peaks." },
  { "goal": "Protect ratings", "fit": "Customer care, dispatch discipline and delivery promises kept." },
  { "goal": "Clear slow styles", "fit": "Markdown cadence, re-presentation and bundles for aged stock." },
  { "goal": "Expand across SA retail", "fit": "Zando alongside your own store and other channels on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-shirt", "title": "SA Fashion Focus", "body": "Zando shoppers compare on fit, fabric, price and delivery; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Curation", "body": "Acceptance sits with Zando; we prepare you properly and say so before you spend." },
  { "icon": "fa-solid fa-ruler", "title": "Fit-Confidence Discipline", "body": "Sizing and fabric detail treated as conversion work, not admin." },
  { "icon": "fa-solid fa-star", "title": "We Protect Ratings", "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying." },
  { "icon": "fa-solid fa-calendar-days", "title": "Season Calendar Discipline", "body": "Festive and seasonal peaks planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Data-Driven Optimization", "body": "Sell-through, returns reasons and stock age drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after commission and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Zando alongside your own store and other SA channels, with pricing kept in harmony." }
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
  { "name": "Aurelia Studio ZA", "sub": "Zando — women's fashion", "img": "/images/marketplace-management-marketing-aurelia-studio.webp", "alt": "A fashion studio rail with seasonal garments", "gallery": "Aurelia fit-guidance rebuild", "challenge": "Strong styles, weak confidence: no size charts and packshots that hid drape, driving returns.", "services": "Catalogue, imagery and returns analysis.", "strategy": "Add size guidance, on-model imagery and fabric close-ups, feeding returns reasons back monthly.", "result": "Return rate down and full-price sell-through up on core styles.", "metrics": [{ "value": "Fewer", "label": "Returns" }, { "value": "Higher", "label": "Full-price sales" }, { "value": "Steadier", "label": "Ratings" }] },
  { "name": "Lumen Atelier ZA", "sub": "Zando — premium fashion", "img": "/images/daraz-case-aurelia.webp", "alt": "Premium garments styled in a bright atelier", "gallery": "Lumen seasonal range edit", "challenge": "Slow variants tying up cash and festive moments missed because drops were never ready.", "services": "Range operations, campaigns and analytics.", "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and outfit bundles on aged stock.", "result": "Aged stock cleared faster and margin per season improved on the same range.", "metrics": [{ "value": "Lower", "label": "Stock age" }, { "value": "Higher", "label": "Margin/season" }, { "value": "More", "label": "Repeat buyers" }] },
  { "name": "Sabaa Beauty ZA", "sub": "Zando — beauty & accessories", "img": "/images/case-studies-sabaa-beauty.webp", "alt": "Beauty products arranged in a minimal display", "gallery": "Sabaa sale-event creative", "challenge": "Sales only on sale events, with accessories unattached and hero lines out of stock in festive peak.", "services": "Merchandising, availability and promotions.", "strategy": "Accessory attachment, peak availability planning and promotion timing matched to the SA calendar.", "result": "Steadier full-price sales and larger baskets through peak.", "metrics": [{ "value": "Larger", "label": "Basket size" }, { "value": "Steadier", "label": "Full-price mix" }, { "value": "Higher", "label": "Peak availability" }] }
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
    <div className="zan-card-head">
      <span className="zan-tile zan-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="zan-list-card">
      <div className="zan-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ZandoSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero zan-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Zando Seller Management</Pill>
              <h1>Zando Seller Management for South Africa Fashion Brands</h1>
              <p className="lead">Zando is South Africa's dedicated online fashion destination — local and international brands across clothing, shoes, accessories and beauty, shopped by style-conscious South Africans who expect clear sizing, honest imagery and easy returns. Fashion marketplaces are won on fit confidence and seasonal timing as much as price. We prepare brands for Zando's bar and run the catalogue like a South African fashion concession, season after season.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row zan-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Zando audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="zan-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-ind-fashion.webp"
                  alt="A fashion collection on rails in a bright studio"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="zan-hero-stats">
                {heroStats.map((s) => (
                  <div className="zan-hero-stat" key={s.label}>
                    <span className="zan-hero-stat-icon">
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
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Zando seller challenges we solve</h2>
            <p className="lead">Zando rewards brands that fit its fashion range and give South African shoppers fit confidence. Most stalled sellers have an onboarding, sizing or imagery problem long before price is the issue.</p>
          </div>
          <div className="zan-prob-grid">
            {problems.map((pr) => (
              <article className="zan-prob-card" key={pr.title}>
                <span className="zan-tile zan-tile-orange zan-tile-lg">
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
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Zando services</h2>
            <p className="lead">Eight services covering the whole South African fashion operation. Acceptance, range fit and fit-confidence content gate everything else, so that is where the work starts.</p>
          </div>
          <div className="zan-services-grid">
            {services.map((sv) => (
              <article className="zan-service-card" key={sv.num}>
                <p className="zan-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="zan-closing">Selling fashion elsewhere too? See <Link href="/asos-marketplace-seller-management/">ASOS Marketplace</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Hero-size availability in season and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="zan-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Zando.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and fit-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="zan-ops-grid">
            {catalogCards.map((c) => (
              <article className="zan-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zan-closing">On the last few brands we took on, most listings had no size chart. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Zando search &amp; organic visibility</h2>
            <p className="lead">Zando discovery mixes site search, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="zan-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Zando advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Zando centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the SA fashion calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="zan-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in fashion comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="zan-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="zan-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="zan-bullets-card">
            <div className="zan-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="zan-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section zan-page zan-navy">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Zando, fit clarity, imagery and price do much of the selling.</p>
          </div>
          <div className="zan-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="zan-journey-item">
                <h4 className="zan-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zan-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zan-conv-grid">
            {conversionCards.map((c) => (
              <article className="zan-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list zan-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="zan-closing zan-closing-navy">A brand that only trades on sale events trains shoppers to wait. Building full-price visibility is often worth more than deeper markdowns.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and seller standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The South African fashion calendar concentrates around festive, summer, winter and sale periods. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="zan-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="zan-timeline-item">
                <h4 className="zan-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right zan-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="zan-ops-grid">
            {campaignCards.map((c) => (
              <article className="zan-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="zan-closing">Seasonal moments are won on catalogue and stock preparation, not last-minute markdowns. Treating festive as a normal month is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Zando growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="zan-steps-grid">
            {steps.map((st) => (
              <article className="zan-step-card" key={st.num}>
                <p className="zan-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="zan-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Zando services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="zan-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`zan-compare-row${i % 2 === 1 ? " zan-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Zando</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="zan-why-grid">
            {whyUs.map((w) => (
              <article className="zan-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Zando results &amp; case studies</h2>
            <p className="lead">Three fashion brands selling in South Africa with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="zan-case-grid">
            {cases.map((c) => (
              <article className="zan-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="zan-case-sub">{c.sub}</p>
                <Image className="zan-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="zan-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="zan-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="zan-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="zan-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="zan-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="zan-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="zan-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row zan-case-btns">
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
      <section className="section zan-page">
        <div className="container">
          <div className="zan-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Zando FAQs</h2>
            <p className="lead">Eight questions that come up in most Zando conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section zan-page final-cta-blue zan-cta">
        <div className="container">
          <h2>Find out what your brand could do on Zando</h2>
          <p className="lead">Book a Zando audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row zan-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Zando audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Currys Seller Management Agency | UK Electronics Retail Growth",
  description: "Currys seller management for UK electronics brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment operations.",
  alternates: { canonical: "https://dazzlecommerce.com/currys-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/currys-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Currys Seller Management Agency | UK Electronics Retail Growth",
    description: "Currys seller management for UK electronics brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Currys Seller Management Agency | UK Electronics Retail Growth",
    description: "Currys seller management for UK electronics brands: curated supplier and marketplace onboarding readiness, catalogue content, search visibility, promotions and fulfilment operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can anyone start selling on Currys?", "a": "No. Currys is a curated UK electricals retailer, and supplier or marketplace acceptance, category access and range fit sit with Currys. We prepare the range case, catalogue and compliance file so you present credibly, but we cannot guarantee acceptance or a start date." },
  { "q": "How do Currys fees and terms work?", "a": "Terms depend on the route — supplier arrangements and marketplace models differ, and commission, fulfilment, installation and returns costs vary by category and agreement. We model net margin per product on the actual terms offered before any range is committed." },
  { "q": "What categories fit Currys best?", "a": "Electricals UK shoppers already buy there — TVs, computing, major and small appliances, mobile, gaming and accessories — with a clear specification and price story. If your range does not fit the architecture, we will tell you before onboarding spend." },
  { "q": "Why are our products visible but not selling?", "a": "Usually content and comparison: thin specifications, weak imagery, or price and availability that lose against established brands. Currys shoppers compare quickly, and listings that withhold detail get skipped." },
  { "q": "Who handles fulfilment, installation and returns?", "a": "That depends on the model agreed with Currys, but service standards are retail-grade either way, and big-ticket delivery, installation and recycling expectations are high. We coordinate dispatch, delivery performance, returns and customer care monitoring." },
  { "q": "What compliance do we need ready?", "a": "Expect UK product safety, energy labelling and category-specific requirements for electricals to be evidenced during onboarding, alongside accurate product data. We map them for your range before applying." },
  { "q": "Who owns the Currys account and catalogue?", "a": "You do, always. The account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you." },
  { "q": "Can Currys run alongside Argos and our own store?", "a": "Yes. One catalogue and stock pool can serve several UK channels, with pricing and promotions planned so channels do not undercut each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-plug", "value": "Curated", "label": "Supplier onboarding" },
  { "icon": "fa-solid fa-truck-fast", "value": "Fast", "label": "Delivery & install" },
  { "icon": "fa-solid fa-chart-line", "value": "Higher", "label": "Peak sell-through" },
  { "icon": "fa-solid fa-star", "value": "Steadier", "label": "Ratings & service" }
];

const heroChecks = [
  "Honest model first: routes onto Currys are curated — we build the supplier or marketplace case and range plan, and Currys decides who is accepted",
  "Catalogue written for UK shoppers comparing on specification, price and availability, with delivery and installation promises kept honest",
  "Pricing modelled after fees, fulfilment, installation and returns, so a busy peak season is also a profitable one"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No onboarding strategy", "body": "Approaching Currys with a generic deck and no electricals range-fit case." },
  { "icon": "fa-solid fa-file-circle-exclamation", "title": "Compliance gaps", "body": "Missing safety, energy-labelling or product-data detail stalling setup." },
  { "icon": "fa-solid fa-magnifying-glass", "title": "Titles buyers cannot search", "body": "Brand jargon instead of the model and specification terms UK shoppers type." },
  { "icon": "fa-solid fa-camera", "title": "Imagery below retail bar", "body": "Thin image sets beside rich retail content, losing every comparison." },
  { "icon": "fa-solid fa-tags", "title": "Promotion dependence", "body": "Sales only on deal events because full-price listings never earned visibility." },
  { "icon": "fa-solid fa-truck", "title": "Delivery promises broken", "body": "Dispatch, delivery and installation times that miss listing promises." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Peak season missed", "body": "Black Friday and Christmas arriving with no stock or promotion plan." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns eating margin", "body": "Electronics returns and faulty-unit handling unplanned in pricing." },
  { "icon": "fa-solid fa-comments", "title": "Slow customer care", "body": "Technical questions answered late, denting ratings with retail shoppers." },
  { "icon": "fa-solid fa-box-open", "title": "Availability gaps", "body": "Hero models out of stock in peak while slow variants tie up cash." },
  { "icon": "fa-solid fa-chart-pie", "title": "No sell-through view", "body": "Slow lines never marked down or re-presented as models age." },
  { "icon": "fa-solid fa-layer-group", "title": "Accessories unattached", "body": "Cases, cables, warranties and consumables never merchandised with the product." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Currys Account Management", "body": "Onboarding case, range planning and the weekly trading rhythm once live.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Listing & Catalog Management", "body": "Titles, specifications, attributes and imagery to retail standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Currys SEO & Discovery", "body": "Keyword research for how UK shoppers search models and specifications.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-rectangle-ad", "title": "Promotions & Retail Media", "body": "Deal events and sponsored visibility where eligible, modelled on net margin.", "href": "/ecommerce-ppc/" },
  { "num": "05", "icon": "fa-solid fa-calendar-days", "title": "Peak Season Management", "body": "Black Friday, Christmas, January sales and product-launch peaks planned ahead." },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Retail-grade imagery that holds its own beside established brands.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Specification clarity, accessory attachment and availability that complete baskets.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Channel Expansion", "body": "Sell-through by model and season, plus a route across UK retail channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword research from UK shopper search behaviour", "Competitor range and price analysis in your category", "Safety, energy-labelling and attribute requirement mapping"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Titles with brand, model and key specification clear", "Full specifications, compatibility and what's-in-the-box detail", "Warranty, installation and recycling information stated plainly", "Copy written for shoppers comparing across UK electricals retail"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Variants grouped the way shoppers filter — size, capacity, spec", "Category placement matched to Currys range architecture", "Imagery and content standards for retail comparison", "Model lifecycle architecture, current versus clearance lines"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Sell-through tracking by model, variant and price band", "Returns-reason analysis feeding listing fixes", "Ageing-model markdown and re-presentation cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Account management — onboarding file, range and brand presentation", "Catalogue maintenance, specifications and seasonal refreshes included", "Pricing and competitor monitoring across UK electricals retail"],
  ["Customer-service coordination within retail response standards", "Operational monitoring — dispatch, delivery, installation and ratings", "Returns handling and root-cause tracking by product"],
  ["Promotion and deal-event maintenance", "Reporting on sell-through, returns and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Keyword research from UK shopper search behaviour", "Title optimization with model and specification terms up front", "Attribute completeness feeding search filtering"],
  ["Category placement and variant structure done properly", "Imagery quality as a click-through factor in grids", "Ratings and review volume as visibility inputs"],
  ["Price position against comparable UK electricals ranges", "Seasonal content refreshed ahead of peak events", "Competitor tracking across UK marketplaces and retailers"]
];

const paidLists: string[][] = [
  ["Deal-event offer construction by margin and stock position", "Sponsored placements where eligible, tested by category", "Bundle pricing that attaches accessories, warranties and consumables"],
  ["Campaign timing around Black Friday, Christmas and January sales", "Retail-grade creative and copy for every event", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against returns rate", "Budget split across Currys and other UK channels", "Promotion measured on net margin, not headline revenue"]
];

const healthLists: string[][] = [
  ["Ratings, reviews and customer-service monitoring", "Listing status — rejected or non-compliant products", "Dispatch, delivery and installation performance tracking"],
  ["Returns tracking with cause analysis by product", "Stock and sell-through monitoring by model and season", "Pricing monitoring across UK electricals competitors"],
  ["Safety, energy-labelling and product-data maintenance", "Deal-event and peak calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/elc-acquisition.webp", "alt": "A shopper browsing electronics in a brightly lit store", "title": "Electronics retail presentation" },
  { "img": "/images/elc-specification.webp", "alt": "A laptop, mouse and phone laid out for comparison", "title": "Specification comparison" },
  { "img": "/images/elc-lifecycle.webp", "alt": "Electronics products across their lifecycle stages", "title": "Model lifecycle planning" },
  { "img": "/images/elc-insight-conversion.webp", "alt": "Analytics charts for electronics conversion", "title": "Conversion insight" },
  { "img": "/images/uk-ind-electronics.webp", "alt": "Headphones and speakers on slatted wooden shelving", "title": "Audio category edit" },
  { "img": "/images/case-vac-vacuums.webp", "alt": "Vacuum cleaners arranged in a retail display", "title": "Appliance range imagery" },
  { "img": "/images/uk-journey-deliver.webp", "alt": "A courier handing a parcel to a customer beside a van", "title": "Fast home delivery" },
  { "img": "/images/lon-channel-store.webp", "alt": "A seller packing online orders among stacked boxes", "title": "UK retail operations" }
];

const creativeLists: string[][] = [
  ["Retail-grade hero imagery, not just packshots", "Specification and scale graphics that prevent returns", "What's-in-the-box and compatibility visuals", "Lifestyle context for home and tech lines"],
  ["Colour-accurate imagery across every variant", "Peak-season campaign and deal-event creative", "Brand presentation maintained to retail standard", "Short product clips for feature-led lines"]
];

const journeyLabels = ["Search", "Product page", "Availability check", "Repeat purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price against comparable UK electricals ranges", "Range architecture, core models beside promotional heroes", "Promotion depth planned, not panicked"] },
  { "title": "Presentation", "items": ["Imagery that survives grid comparison", "Specification and compatibility clarity", "Stock availability kept honest in peak"] },
  { "title": "Trust", "items": ["Ratings and responsive customer care", "Delivery and installation promises kept", "Returns process explained before purchase"] },
  { "title": "Retention", "items": ["New-model drops shoppers return for", "Accessory and consumable replenishment", "Quality that earns the second purchase"] }
];

const campaignTimeline = ["Plan", "Range & compliance", "Catalogue ready", "Season launch", "Peak event", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "UK Retail Calendar", "items": ["Black Friday, Christmas and January sales planned ahead", "Ranges built around seasonal and launch demand", "Stock and fulfilment planned against peak demand"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Deal construction with modelled net margin", "Markdown cadence by model age, not blanket cuts", "Price monitoring across UK channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Visibility scaled for event windows", "Imagery and title refresh ahead of peak", "New-model support inside event traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net margin after fees, fulfilment and returns", "Sell-through quality from event buyers", "Learnings fed into the next peak plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "UK keyword research and competitor range analysis, plus a margin model with fees and returns in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the UK retail calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix catalogue, imagery and specification detail before pushing promotions." },
  { "num": "05", "title": "Promote & Grow", "body": "Deal events and visibility timed to peak, scaled into demand." },
  { "num": "06", "title": "Monitor & Scale", "body": "Ratings, delivery and returns weekly, then scaling — more categories, or adjacent UK channels." }
];

const fitRows = [
  { "goal": "Get accepted and launch", "fit": "Onboarding readiness — range-fit case, catalogue and compliance file." },
  { "goal": "Fix listings that do not convert", "fit": "Catalogue management — specifications, imagery, titles and variants." },
  { "goal": "Improve site discovery", "fit": "Currys SEO plus category placement and attribute completeness." },
  { "goal": "Increase full-price sales", "fit": "Catalogue optimization plus presentation plus promotions, in that order." },
  { "goal": "Win peak season", "fit": "Stock, content and deal planning for Black Friday and Christmas." },
  { "goal": "Protect ratings", "fit": "Customer care, dispatch discipline and delivery promises kept." },
  { "goal": "Clear ageing models", "fit": "Markdown cadence, re-presentation and bundles for end-of-line stock." },
  { "goal": "Expand across UK retail", "fit": "Currys alongside Argos and your own store on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-plug", "title": "UK Electricals Focus", "body": "Currys shoppers compare on specification, price and availability; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Curation", "body": "Acceptance sits with Currys; we prepare you properly and say so before you spend." },
  { "icon": "fa-solid fa-list-check", "title": "Specification Discipline", "body": "Product data treated as conversion work, not admin." },
  { "icon": "fa-solid fa-star", "title": "We Protect Ratings", "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying." },
  { "icon": "fa-solid fa-calendar-days", "title": "Peak Calendar Discipline", "body": "Black Friday and Christmas planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Data-Driven Optimization", "body": "Sell-through, returns reasons and model age drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after fees and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Currys alongside Argos and your own store, with pricing kept in harmony." }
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
  { "name": "Cadence Audio UK", "sub": "Currys — headphones & audio", "img": "/images/elc-acquisition-2.webp", "alt": "Wireless headphones beside a closed laptop", "gallery": "Cadence specification rebuild", "challenge": "Strong product, thin content: no specification tables and imagery that lost every grid comparison.", "services": "Catalogue, imagery and peak planning.", "strategy": "Rebuild listings with full specifications and retail-grade imagery, then plan Black Friday stock a quarter out.", "result": "Conversion and peak sell-through up, with returns down on core lines.", "metrics": [{ "value": "Higher", "label": "Conversion" }, { "value": "Fewer", "label": "Returns" }, { "value": "Steadier", "label": "Full-price sales" }] },
  { "name": "VacPro Home UK", "sub": "Currys — floorcare & appliances", "img": "/images/uk-case-vac.webp", "alt": "Vacuum cleaners displayed in a bright retail space", "gallery": "VacPro model lifecycle plan", "challenge": "Ageing models tying up cash while new launches landed with no content ready.", "services": "Range operations, campaigns and analytics.", "strategy": "Model-age markdown cadence, launch content prepared ahead, and bundle offers on end-of-line stock.", "result": "Aged stock cleared faster and margin per season improved on the same range.", "metrics": [{ "value": "Lower", "label": "Stock age" }, { "value": "Higher", "label": "Margin/season" }, { "value": "More", "label": "Repeat buyers" }] },
  { "name": "Brightpath Kitchen Co.", "sub": "Currys — small appliances", "img": "/images/uk-case-kitchenary.webp", "alt": "Red cookware on a hob in a bright kitchen", "gallery": "Brightpath deal-event creative", "challenge": "Sales only on deal events, with accessories unattached and hero lines out of stock in peak.", "services": "Merchandising, availability and promotions.", "strategy": "Accessory attachment, peak availability planning and promotion timing matched to the retail calendar.", "result": "Steadier full-price sales and larger baskets through peak.", "metrics": [{ "value": "Larger", "label": "Basket size" }, { "value": "Steadier", "label": "Full-price mix" }, { "value": "Higher", "label": "Peak availability" }] }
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
    <div className="cur-card-head">
      <span className="cur-tile cur-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="cur-list-card">
      <div className="cur-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function CurrysSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cur-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Currys Seller Management</Pill>
              <h1>Currys Seller Management for UK Electronics Brands</h1>
              <p className="lead">Currys is the UK's best-known electricals retailer — TVs, computing, appliances, mobile and gaming, sold online and through a national store estate, with services like installation, recycling and repair wrapped around the product. Third-party routes onto Currys are curated, and shoppers compare specifications, price and availability with intent. We prepare electronics brands for that bar and run the catalogue like a UK retail concession, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row cur-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Currys audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cur-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/uk-ind-electronics.webp"
                  alt="Headphones and speakers arranged on wooden shelving"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cur-hero-stats">
                {heroStats.map((s) => (
                  <div className="cur-hero-stat" key={s.label}>
                    <span className="cur-hero-stat-icon">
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
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Currys seller challenges we solve</h2>
            <p className="lead">Currys rewards brands that fit its electricals range and can service UK shoppers at retail speed. Most stalled sellers have an onboarding, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="cur-prob-grid">
            {problems.map((pr) => (
              <article className="cur-prob-card" key={pr.title}>
                <span className="cur-tile cur-tile-orange cur-tile-lg">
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
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Currys services</h2>
            <p className="lead">Eight services covering the whole UK electricals operation. Acceptance, range fit and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="cur-services-grid">
            {services.map((sv) => (
              <article className="cur-service-card" key={sv.num}>
                <p className="cur-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="cur-closing">Selling in UK retail elsewhere too? See <Link href="/argos-seller-management/">Argos</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in peak and service speed are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="cur-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Currys.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and specification-led comparison both judge the listing before the shopper does.</p>
          </div>
          <div className="cur-ops-grid">
            {catalogCards.map((c) => (
              <article className="cur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cur-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Currys search &amp; organic visibility</h2>
            <p className="lead">Currys discovery mixes site search, category browsing, deal events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="cur-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Currys advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Currys centre on deal events, seasonal campaigns and sponsored visibility where eligible. Timing them to the UK retail calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="cur-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in UK electricals comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="cur-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="cur-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="cur-bullets-card">
            <div className="cur-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="cur-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section cur-page cur-navy">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Currys, specification clarity, price and availability do much of the selling.</p>
          </div>
          <div className="cur-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="cur-journey-item">
                <h4 className="cur-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cur-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cur-conv-grid">
            {conversionCards.map((c) => (
              <article className="cur-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list cur-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cur-closing cur-closing-navy">A brand that only trades on deal events trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  cur-page">
        <div className="container">
          <div className="cur-head">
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
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The UK retail calendar concentrates around Black Friday, Christmas, January sales and major product launches. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="cur-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="cur-timeline-item">
                <h4 className="cur-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right cur-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="cur-ops-grid">
            {campaignCards.map((c) => (
              <article className="cur-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="cur-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Currys growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="cur-steps-grid">
            {steps.map((st) => (
              <article className="cur-step-card" key={st.num}>
                <p className="cur-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="cur-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Currys services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="cur-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`cur-compare-row${i % 2 === 1 ? " cur-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Currys</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="cur-why-grid">
            {whyUs.map((w) => (
              <article className="cur-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Currys results &amp; case studies</h2>
            <p className="lead">Three UK electronics brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="cur-case-grid">
            {cases.map((c) => (
              <article className="cur-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="cur-case-sub">{c.sub}</p>
                <Image className="cur-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="cur-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="cur-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="cur-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="cur-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="cur-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="cur-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="cur-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row cur-case-btns">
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
      <section className="section cur-page">
        <div className="container">
          <div className="cur-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Currys FAQs</h2>
            <p className="lead">Eight questions that come up in most Currys conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section cur-page final-cta-blue cur-cta">
        <div className="container">
          <h2>Find out what your brand could do on Currys</h2>
          <p className="lead">Book a Currys audit. We will review onboarding readiness, range fit, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row cur-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Currys audit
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

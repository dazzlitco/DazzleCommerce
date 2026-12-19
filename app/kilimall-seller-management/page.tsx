import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Kilimall Seller Management Agency | Kenya & Africa Marketplace Growth",
  description: "Kilimall seller management for brands selling in Kenya and East Africa: seller onboarding, catalogue content, campaign promotions, M-Pesa-era pricing, fulfilment and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/kilimall-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/kilimall-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Kilimall Seller Management Agency | Kenya & Africa Marketplace Growth",
    description: "Kilimall seller management for brands selling in Kenya and East Africa: seller onboarding, catalogue content, campaign promotions, M-Pesa-era pricing, fulfilment and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kilimall Seller Management Agency | Kenya & Africa Marketplace Growth",
    description: "Kilimall seller management for brands selling in Kenya and East Africa: seller onboarding, catalogue content, campaign promotions, M-Pesa-era pricing, fulfilment and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can international brands sell on Kilimall?", "a": "Yes, typically through a Kenyan entity, distributor or fulfilment partner, since stock, delivery and returns need a local operation. We map the compliant route for your range and will not promise a launch date until the local structure is confirmed." },
  { "q": "How do Kilimall fees work?", "a": "Expect category-based commission, plus delivery, fulfilment and campaign participation costs that vary by model and agreement. We model net margin per product on the actual terms, including returns, before any range is committed." },
  { "q": "What categories sell best on Kilimall?", "a": "Phones and electronics, home appliances, fashion and everyday essentials lead, bought by mobile-first shoppers who compare specifications and price hard. If your range cannot land at a competitive Kenyan price, we will tell you before onboarding spend." },
  { "q": "Why are our products visible but not selling?", "a": "Usually price position, thin specifications, weak imagery, or delivery options that lose against local sellers. Kilimall shoppers compare quickly on a phone, and listings that withhold detail get skipped." },
  { "q": "How do delivery and pickup points work?", "a": "Orders move through Kilimall logistics, partner couriers and pickup stations across Kenya, with cash-on-delivery and M-Pesa habits shaping buyer behaviour. We coordinate dispatch standards, delivery performance and returns so listing promises are kept." },
  { "q": "What compliance do we need ready?", "a": "Expect Kenyan business registration, tax and product-standard requirements — electronics and regulated categories especially — evidenced during onboarding. We map them for your range before applying." },
  { "q": "Who owns the Kilimall shop and catalogue?", "a": "You do, always. The seller account, catalogue, ratings and trading history sit with your business or agreed local entity. We operate with the access you grant." },
  { "q": "Can Kilimall run alongside Jumia and our own store?", "a": "Yes. One catalogue and stock pool can serve several African channels, with pricing and campaigns planned so channels do not undercut each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-mobile-screen", "value": "Mobile-first", "label": "Kenyan shoppers" },
  { "icon": "fa-solid fa-money-bill-wave", "value": "M-Pesa", "label": "Ready pricing" },
  { "icon": "fa-solid fa-chart-line", "value": "Higher", "label": "Campaign sell-through" },
  { "icon": "fa-solid fa-star", "value": "Steadier", "label": "Seller ratings" }
];

const heroChecks = [
  "Honest model first: Kilimall rewards price, availability and delivery reliability — we build the catalogue and operations to that standard before campaign spend",
  "Listings written for mobile shoppers comparing on price, specification and delivery to Nairobi and upcountry alike",
  "Pricing modelled after commission, delivery, pickup-point logistics and returns, so campaign volume is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No local structure", "body": "Trying to sell into Kenya with no entity, distributor or fulfilment partner." },
  { "icon": "fa-solid fa-file-circle-exclamation", "title": "Compliance gaps", "body": "Missing registration, tax or product-standard detail stalling onboarding." },
  { "icon": "fa-solid fa-magnifying-glass", "title": "Titles buyers cannot search", "body": "Brand jargon instead of the product and specification terms Kenyans type." },
  { "icon": "fa-solid fa-camera", "title": "Imagery below marketplace bar", "body": "Thin image sets beside rich listings, losing every mobile comparison." },
  { "icon": "fa-solid fa-tags", "title": "Campaign dependence", "body": "Sales only on sale events because full-price listings never earned visibility." },
  { "icon": "fa-solid fa-truck", "title": "Delivery promises broken", "body": "Dispatch and upcountry delivery times that miss what listings promised." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Peak season missed", "body": "Black Friday and Christmas arriving with no stock or campaign plan." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns eating margin", "body": "Electronics returns and failed deliveries unplanned in pricing." },
  { "icon": "fa-solid fa-comments", "title": "Slow customer care", "body": "Questions answered late for shoppers used to fast mobile service." },
  { "icon": "fa-solid fa-box-open", "title": "Availability gaps", "body": "Hero lines out of stock in campaigns while slow variants tie up cash." },
  { "icon": "fa-solid fa-chart-pie", "title": "No sell-through view", "body": "Slow lines never marked down or re-presented for the Kenyan market." },
  { "icon": "fa-solid fa-layer-group", "title": "Channels undercutting", "body": "Kilimall, Jumia and your own store priced against each other." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Kilimall Account Management", "body": "Onboarding, shop setup and the weekly trading rhythm once live.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Listing & Catalog Management", "body": "Titles, specifications, attributes and imagery to marketplace standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Kilimall SEO & Discovery", "body": "Keyword research for how Kenyan shoppers search products and brands.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-rectangle-ad", "title": "Campaigns & Paid Visibility", "body": "Sale events and sponsored visibility where eligible, modelled on net margin.", "href": "/ecommerce-ppc/" },
  { "num": "05", "icon": "fa-solid fa-calendar-days", "title": "Peak Season Management", "body": "Black Friday, Christmas, back-to-school and payday cycles planned ahead." },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Mobile-first imagery that holds its own beside local sellers.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Specification clarity, bundles and availability that complete baskets.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Africa Expansion", "body": "Sell-through by line and region, plus a route across African channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword research from Kenyan shopper search behaviour", "Competitor range and price analysis in your category", "Registration, tax and product-standard requirement mapping"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Titles with brand, product and key specification clear", "Full specifications, compatibility and what's-in-the-box detail", "Warranty and service information stated plainly", "Copy written for mobile shoppers comparing on price"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Variants grouped the way shoppers filter — size, colour, capacity", "Category placement matched to Kilimall architecture", "Imagery standards for fast-loading mobile comparison", "Seasonal range architecture, core versus campaign lines"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Sell-through tracking by line, variant and price band", "Returns and failed-delivery analysis feeding listing fixes", "Slow-line markdown and re-presentation cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Account management — onboarding file, shop and brand presentation", "Catalogue maintenance and seasonal refreshes included", "Pricing and competitor monitoring across Kenyan marketplaces"],
  ["Customer-service coordination within response standards", "Operational monitoring — dispatch, delivery and ratings", "Returns handling and root-cause tracking by product"],
  ["Campaign and sale-event maintenance", "Reporting on sell-through, returns and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Keyword research from Kenyan shopper search behaviour", "Title optimization with product and specification terms up front", "Attribute completeness feeding search filtering"],
  ["Category placement and variant structure done properly", "Imagery quality as a click-through factor on mobile grids", "Ratings and review volume as visibility inputs"],
  ["Price position against comparable Kenyan listings", "Seasonal content refreshed ahead of peak events", "Competitor tracking across African marketplaces"]
];

const paidLists: string[][] = [
  ["Campaign offer construction by margin and stock position", "Sponsored placements where eligible, tested by category", "Bundle pricing that lifts basket size"],
  ["Campaign timing around Black Friday, Christmas and payday", "Mobile-first creative and copy for every event", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against returns and failed deliveries", "Budget split across Kilimall and other African channels", "Promotion measured on net margin, not headline revenue"]
];

const healthLists: string[][] = [
  ["Ratings, reviews and customer-service monitoring", "Listing status — rejected or non-compliant products", "Dispatch time and delivery performance tracking"],
  ["Returns and failed-delivery tracking with cause analysis", "Stock and sell-through monitoring by line and region", "Pricing monitoring across Kenyan competitors"],
  ["Registration, tax and product-data maintenance", "Campaign and peak calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/jumia-tile-main.webp", "alt": "A product hero image for a mobile marketplace listing", "title": "Mobile hero imagery" },
  { "img": "/images/jumia-tile-spec.webp", "alt": "A specification graphic for an electronics product", "title": "Specification graphics" },
  { "img": "/images/jumia-tile-lifestyle.webp", "alt": "A lifestyle photograph of home products in use", "title": "Lifestyle imagery" },
  { "img": "/images/jumia-tile-campaign.webp", "alt": "A sale campaign banner for an online marketplace", "title": "Campaign banners" },
  { "img": "/images/jumia-tile-size.webp", "alt": "A size comparison graphic for shoppers", "title": "Size & scale guides" },
  { "img": "/images/jumia-tile-store.webp", "alt": "An online storefront on a smartphone", "title": "Shop presentation" },
  { "img": "/images/jumia-tile-thumbs.webp", "alt": "Thumbnail images in a mobile product grid", "title": "Grid thumbnails" },
  { "img": "/images/jumia-tile-variation.webp", "alt": "Colour variations of a product arranged in a row", "title": "Variant imagery" }
];

const creativeLists: string[][] = [
  ["Mobile-first hero imagery that loads fast", "Specification and scale graphics that prevent returns", "What's-in-the-box and compatibility visuals", "Lifestyle context for home and electronics lines"],
  ["Colour-accurate imagery across every variant", "Peak-season campaign and sale-event creative", "Brand presentation maintained to marketplace standard", "Short product clips for feature-led lines"]
];

const journeyLabels = ["Search", "Product page", "Delivery or pickup", "Repeat purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price against comparable Kenyan listings", "Range architecture, core lines beside campaign heroes", "Promotion depth planned, not panicked"] },
  { "title": "Presentation", "items": ["Imagery that survives mobile grid comparison", "Specification and compatibility clarity", "Stock availability kept honest in campaigns"] },
  { "title": "Trust", "items": ["Ratings and responsive customer care", "Delivery and pickup promises kept", "Returns process explained before purchase"] },
  { "title": "Retention", "items": ["Seasonal drops shoppers return for", "Accessory and consumable replenishment", "Quality that earns the second purchase"] }
];

const campaignTimeline = ["Plan", "Structure & compliance", "Catalogue ready", "Season launch", "Peak event", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "Kenyan Retail Calendar", "items": ["Black Friday, Christmas and back-to-school planned ahead", "Ranges built around seasonal and payday demand", "Stock and fulfilment planned against peak demand"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Campaign construction with modelled net margin", "Markdown cadence by line, not blanket cuts", "Price monitoring across Kenyan channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Visibility scaled for event windows", "Imagery and title refresh ahead of peak", "New-line support inside event traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net margin after commission, delivery and returns", "Sell-through quality from event buyers", "Learnings fed into the next peak plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Local structure, onboarding readiness, catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "Kenyan keyword research and competitor analysis, plus a margin model with delivery and returns in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the Kenyan retail calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix catalogue, imagery and specification detail before pushing campaigns." },
  { "num": "05", "title": "Promote & Grow", "body": "Sale events and visibility timed to peak and payday, scaled into demand." },
  { "num": "06", "title": "Monitor & Scale", "body": "Ratings, delivery and returns weekly, then scaling — more categories, or adjacent African channels." }
];

const fitRows = [
  { "goal": "Enter Kenya and launch", "fit": "Local structure, onboarding readiness and catalogue build." },
  { "goal": "Fix listings that do not convert", "fit": "Catalogue management — specifications, imagery, titles and variants." },
  { "goal": "Improve marketplace discovery", "fit": "Kilimall SEO plus category placement and attribute completeness." },
  { "goal": "Increase full-price sales", "fit": "Catalogue optimization plus presentation plus campaigns, in that order." },
  { "goal": "Win peak season", "fit": "Stock, content and campaign planning for Black Friday and Christmas." },
  { "goal": "Protect seller ratings", "fit": "Customer care, dispatch discipline and delivery promises kept." },
  { "goal": "Clear slow lines", "fit": "Markdown cadence, re-presentation and bundles for aged stock." },
  { "goal": "Expand across Africa", "fit": "Kilimall alongside Jumia and your own store on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-mobile-screen", "title": "Kenya Market Focus", "body": "Kilimall shoppers compare on price, specification and delivery; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Structure", "body": "Local entity and fulfilment decide the route; we map them before you spend." },
  { "icon": "fa-solid fa-list-check", "title": "Specification Discipline", "body": "Product data treated as conversion work, not admin." },
  { "icon": "fa-solid fa-star", "title": "We Protect Ratings", "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying." },
  { "icon": "fa-solid fa-calendar-days", "title": "Peak Calendar Discipline", "body": "Black Friday and Christmas planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Data-Driven Optimization", "body": "Sell-through, returns reasons and stock age drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after commission, delivery and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Kilimall alongside Jumia and your own store, with pricing kept in harmony." }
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
  { "name": "Voltway Electronics KE", "sub": "Kilimall — phones & electronics", "img": "/images/jumia-case-voltway.webp", "alt": "Smartphones and accessories arranged for sale", "gallery": "Voltway specification rebuild", "challenge": "Strong range, thin listings: no specification tables and imagery that lost every mobile comparison.", "services": "Catalogue, imagery and campaign planning.", "strategy": "Rebuild listings with full specifications and mobile-first imagery, then plan Black Friday stock a quarter out.", "result": "Conversion and campaign sell-through up, with returns down on core lines.", "metrics": [{ "value": "Higher", "label": "Conversion" }, { "value": "Fewer", "label": "Returns" }, { "value": "Steadier", "label": "Full-price sales" }] },
  { "name": "Kanto Home Kenya", "sub": "Kilimall — home & appliances", "img": "/images/jumia-case-kanto.webp", "alt": "Home appliances displayed in a bright room", "gallery": "Kanto seasonal range edit", "challenge": "Slow variants tying up cash and back-to-school moments missed because drops were never ready.", "services": "Range operations, campaigns and analytics.", "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundles on aged stock.", "result": "Aged stock cleared faster and margin per season improved on the same range.", "metrics": [{ "value": "Lower", "label": "Stock age" }, { "value": "Higher", "label": "Margin/season" }, { "value": "More", "label": "Repeat buyers" }] },
  { "name": "Lumea Beauty KE", "sub": "Kilimall — beauty & personal care", "img": "/images/jumia-case-lumea.webp", "alt": "Beauty products arranged on a vanity", "gallery": "Lumea campaign creative", "challenge": "Sales only on sale events, with hero lines out of stock through Christmas.", "services": "Merchandising, availability and promotions.", "strategy": "Bundle attachment, peak availability planning and campaign timing matched to payday cycles.", "result": "Steadier full-price sales and larger baskets through peak.", "metrics": [{ "value": "Larger", "label": "Basket size" }, { "value": "Steadier", "label": "Full-price mix" }, { "value": "Higher", "label": "Peak availability" }] }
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
    <div className="kil-card-head">
      <span className="kil-tile kil-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="kil-list-card">
      <div className="kil-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function KilimallSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kil-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Kilimall Seller Management</Pill>
              <h1>Kilimall Seller Management for Kenya & East Africa</h1>
              <p className="lead">Kilimall is one of East Africa's best-known online marketplaces, built in Kenya for shoppers buying phones, electronics, home goods and everyday essentials on mobile, often paying with M-Pesa and collecting from pickup points as much as receiving home delivery. Winning there means sharp pricing, listings that load fast and read clearly on a phone, and fulfilment that survives real Kenyan logistics. We build and run that operation for local and international brands alike.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kil-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kilimall audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kil-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/jumia-hero.webp"
                  alt="A shopper receiving a marketplace parcel delivery"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kil-hero-stats">
                {heroStats.map((s) => (
                  <div className="kil-hero-stat" key={s.label}>
                    <span className="kil-hero-stat-icon">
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
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Kilimall seller challenges we solve</h2>
            <p className="lead">Kilimall rewards sellers who price sharply, present clearly on mobile and deliver reliably across Kenya. Most stalled sellers have a structure, content or fulfilment problem long before price is the issue.</p>
          </div>
          <div className="kil-prob-grid">
            {problems.map((pr) => (
              <article className="kil-prob-card" key={pr.title}>
                <span className="kil-tile kil-tile-orange kil-tile-lg">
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
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Kilimall services</h2>
            <p className="lead">Eight services covering the whole Kenyan marketplace operation. Local structure, catalogue quality and delivery capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="kil-services-grid">
            {services.map((sv) => (
              <article className="kil-service-card" key={sv.num}>
                <p className="kil-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="kil-closing">Selling in Africa elsewhere too? See <Link href="/jumia-seller-management/">Jumia</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in campaigns and delivery reliability are the two things that most often hold a seller back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="kil-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Kilimall.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because mobile comparison shopping judges the listing in seconds before the shopper commits.</p>
          </div>
          <div className="kil-ops-grid">
            {catalogCards.map((c) => (
              <article className="kil-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kil-closing">On the last few brands we took on, most listings had no proper specification table. Adding one is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Kilimall search &amp; organic visibility</h2>
            <p className="lead">Kilimall discovery mixes site search, category browsing, campaigns and seasonal promotions. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="kil-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Kilimall advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers on Kilimall centre on sale events, campaigns and sponsored visibility where eligible. Timing them to peak and payday matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="kil-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in mobile comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="kil-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="kil-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="kil-bullets-card">
            <div className="kil-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="kil-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section kil-page kil-navy">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Kilimall, price, specification clarity and delivery do much of the selling.</p>
          </div>
          <div className="kil-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kil-journey-item">
                <h4 className="kil-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kil-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kil-conv-grid">
            {conversionCards.map((c) => (
              <article className="kil-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kil-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kil-closing kil-closing-navy">A brand that only trades on sale events trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  kil-page">
        <div className="container">
          <div className="kil-head">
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
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Kenyan retail calendar concentrates around Black Friday, Christmas, back-to-school and payday cycles. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="kil-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="kil-timeline-item">
                <h4 className="kil-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right kil-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kil-ops-grid">
            {campaignCards.map((c) => (
              <article className="kil-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kil-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Black Friday as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Kilimall growth process</h2>
            <p className="lead">Six steps. Local structure and catalogue quality sit at the front, because nothing else can start until the operation is compliant and products are shoppable.</p>
          </div>
          <div className="kil-steps-grid">
            {steps.map((st) => (
              <article className="kil-step-card" key={st.num}>
                <p className="kil-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="kil-closing">Promoting a thin catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Kilimall services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="kil-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`kil-compare-row${i % 2 === 1 ? " kil-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Kilimall</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="kil-why-grid">
            {whyUs.map((w) => (
              <article className="kil-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Kilimall results &amp; case studies</h2>
            <p className="lead">Three brands selling in Kenya with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="kil-case-grid">
            {cases.map((c) => (
              <article className="kil-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="kil-case-sub">{c.sub}</p>
                <Image className="kil-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="kil-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="kil-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kil-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kil-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kil-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kil-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kil-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kil-case-btns">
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
      <section className="section kil-page">
        <div className="container">
          <div className="kil-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Kilimall FAQs</h2>
            <p className="lead">Eight questions that come up in most Kilimall conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section kil-page final-cta-blue kil-cta">
        <div className="container">
          <h2>Find out what your brand could do on Kilimall</h2>
          <p className="lead">Book a Kilimall audit. We will review local structure, onboarding readiness, catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kil-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Kilimall audit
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

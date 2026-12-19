import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Wehkamp Seller Management Agency | Netherlands Marketplace Growth",
  description: "Wehkamp seller management for brands selling in the Netherlands: partner onboarding readiness, Dutch catalogue content, search visibility, promotions, delivery and returns operations.",
  alternates: { canonical: "https://dazzlecommerce.com/wehkamp-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/wehkamp-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Wehkamp Seller Management Agency | Netherlands Marketplace Growth",
    description: "Wehkamp seller management for brands selling in the Netherlands: partner onboarding readiness, Dutch catalogue content, search visibility, promotions, delivery and returns operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wehkamp Seller Management Agency | Netherlands Marketplace Growth",
    description: "Wehkamp seller management for brands selling in the Netherlands: partner onboarding readiness, Dutch catalogue content, search visibility, promotions, delivery and returns operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { "q": "Can anyone start selling on Wehkamp?", "a": "No. Wehkamp works with selected partners and brands that fit its range and service standards. We prepare the range case, Dutch catalogue and compliance file so you present credibly, but acceptance and timing sit with Wehkamp." },
  { "q": "How do Wehkamp fees and terms work?", "a": "Partner terms vary by category and agreement — commission, fulfilment and returns costs differ by model. We model net margin per product on the actual terms offered, with Dutch return rates included, before any range is committed." },
  { "q": "Do listings need to be in Dutch?", "a": "Yes, effectively. Wehkamp shoppers shop in Dutch, and product information, sizing and care detail in Dutch is both a conversion and a trust requirement. We write and maintain the Dutch catalogue natively." },
  { "q": "Why are our products visible but not selling?", "a": "Usually content and comparison: thin Dutch descriptions, missing size or fit guidance, weak imagery, or delivery and returns terms that lose against established Dutch retailers." },
  { "q": "Who handles fulfilment, returns and customer care?", "a": "That depends on the partner model agreed, but Dutch service expectations are high — fast delivery and painless returns are table stakes. We coordinate dispatch, delivery performance, returns and Dutch customer care monitoring." },
  { "q": "What compliance do we need ready?", "a": "Expect EU product safety, labelling in Dutch where required, and category-specific rules — textiles, toys and electronics among them — evidenced during onboarding. We map them for your range before applying." },
  { "q": "Who owns the Wehkamp account and catalogue?", "a": "You do, always. The partner account, catalogue, ratings and trading history sit with your business. We operate with the access you grant, and documentation stays with you." },
  { "q": "Can Wehkamp run alongside bol and our own store?", "a": "Yes. One catalogue and stock pool can serve several Dutch channels, with pricing and promotions planned so channels do not undercut each other." }
];

const heroStats = [
  { "icon": "fa-solid fa-store", "value": "Curated", "label": "Partner onboarding" },
  { "icon": "fa-solid fa-truck-fast", "value": "Fast", "label": "Dutch delivery" },
  { "icon": "fa-solid fa-chart-line", "value": "Higher", "label": "Season sell-through" },
  { "icon": "fa-solid fa-star", "value": "Steadier", "label": "Ratings & service" }
];

const heroChecks = [
  "Honest model first: partner routes onto Wehkamp are curated — we build the range case and Dutch catalogue, and Wehkamp decides who is accepted",
  "Catalogue written in Dutch for shoppers comparing on size, fit, price and delivery, with returns expectations kept honest",
  "Pricing modelled after commission, fulfilment and the Netherlands' high return rates, so a busy season is also profitable"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { "icon": "fa-solid fa-door-closed", "title": "No onboarding strategy", "body": "Approaching Wehkamp with a generic deck and no Dutch range-fit case." },
  { "icon": "fa-solid fa-language", "title": "Catalogue not in Dutch", "body": "English listings in a Dutch storefront, quietly losing every comparison." },
  { "icon": "fa-solid fa-ruler", "title": "Sizing and fit unclear", "body": "No Dutch size guidance, driving avoidable fashion returns." },
  { "icon": "fa-solid fa-camera", "title": "Imagery below retail bar", "body": "Thin image sets beside rich Dutch retail content." },
  { "icon": "fa-solid fa-tags", "title": "Promotion dependence", "body": "Sales only on sale events because full-price listings never earned visibility." },
  { "icon": "fa-solid fa-truck", "title": "Delivery promises broken", "body": "Dispatch times that miss Dutch next-day expectations." },
  { "icon": "fa-solid fa-calendar-xmark", "title": "Peak season missed", "body": "Sinterklaas and Christmas arriving with no stock or promotion plan." },
  { "icon": "fa-solid fa-rotate-left", "title": "Returns eating margin", "body": "Netherlands-level return rates unplanned in pricing." },
  { "icon": "fa-solid fa-comments", "title": "Slow Dutch customer care", "body": "Questions answered late, or not in Dutch at all." },
  { "icon": "fa-solid fa-box-open", "title": "Availability gaps", "body": "Hero lines out of stock in season while slow variants tie up cash." },
  { "icon": "fa-solid fa-chart-pie", "title": "No sell-through view", "body": "Slow lines never marked down or re-presented." },
  { "icon": "fa-solid fa-layer-group", "title": "Channels undercutting", "body": "Wehkamp, bol and your own store priced against each other." }
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { "num": "01", "icon": "fa-solid fa-gears", "title": "Wehkamp Account Management", "body": "Onboarding case, range planning and the weekly trading rhythm once live.", "href": "/ecommerce-management/" },
  { "num": "02", "icon": "fa-solid fa-boxes-stacked", "title": "Listing & Catalog Management", "body": "Dutch titles, sizing, attributes and imagery to retail standard." },
  { "num": "03", "icon": "fa-solid fa-magnifying-glass-chart", "title": "Wehkamp SEO & Discovery", "body": "Keyword research for how Dutch shoppers search products and brands.", "href": "/ecommerce-seo/" },
  { "num": "04", "icon": "fa-solid fa-rectangle-ad", "title": "Promotions & Retail Media", "body": "Sale events and sponsored visibility where eligible, modelled on net margin.", "href": "/ecommerce-ppc/" },
  { "num": "05", "icon": "fa-solid fa-calendar-days", "title": "Peak Season Management", "body": "Sinterklaas, Christmas, sale periods and seasonal home peaks planned ahead." },
  { "num": "06", "icon": "fa-solid fa-camera", "title": "Photography & Creative", "body": "Retail-grade imagery that holds its own beside Dutch brands.", "href": "/ecommerce-creative-content/" },
  { "num": "07", "icon": "fa-solid fa-arrow-up-right-dots", "title": "Conversion & Basket Optimization", "body": "Fit clarity, cross-sell and availability that complete baskets.", "href": "/conversion-rate-optimization/" },
  { "num": "08", "icon": "fa-solid fa-chart-column", "title": "Analytics & Channel Expansion", "body": "Sell-through by line and season, plus a route across Dutch channels.", "href": "/ecommerce-marketing/" }
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { "icon": "fa-solid fa-magnifying-glass", "title": "Research", "items": ["Keyword research from Dutch shopper search behaviour", "Competitor range and price analysis in your category", "EU safety, labelling and attribute requirement mapping"] },
  { "icon": "fa-solid fa-align-left", "title": "Listing Content", "items": ["Dutch titles with brand, product and key detail clear", "Sizing, fit, materials and care information stated plainly", "Delivery and returns terms explained before purchase", "Copy written for shoppers comparing across Dutch retail"] },
  { "icon": "fa-solid fa-sitemap", "title": "Catalogue Structure", "items": ["Variants grouped the way shoppers filter — size, colour, fit", "Category placement matched to Wehkamp range architecture", "Imagery standards for retail comparison", "Seasonal range architecture, core versus promotional lines"] },
  { "icon": "fa-solid fa-wand-magic-sparkles", "title": "Optimization", "items": ["Sell-through tracking by line, variant and price band", "Returns-reason analysis feeding listing and sizing fixes", "Slow-line markdown and re-presentation cycle", "Continuous updates on a documented cadence"] }
];

const operationsLists: string[][] = [
  ["Account management — onboarding file, range and brand presentation", "Dutch catalogue maintenance and seasonal refreshes included", "Pricing and competitor monitoring across Dutch retail"],
  ["Dutch customer-service coordination within response standards", "Operational monitoring — dispatch, delivery and ratings", "Returns handling and root-cause tracking by product"],
  ["Promotion and sale-event maintenance", "Reporting on sell-through, returns and net margin", "Weekly optimization queued by revenue impact"]
];

const organicLists: string[][] = [
  ["Keyword research from Dutch shopper search behaviour", "Dutch title optimization with product terms up front", "Attribute completeness feeding search filtering"],
  ["Category placement and variant structure done properly", "Imagery quality as a click-through factor in grids", "Ratings and review volume as visibility inputs"],
  ["Price position against comparable Dutch ranges", "Seasonal content refreshed ahead of peak events", "Competitor tracking across Dutch marketplaces and retailers"]
];

const paidLists: string[][] = [
  ["Sale-event offer construction by margin and stock position", "Sponsored placements where eligible, tested by category", "Bundle pricing that lifts basket size"],
  ["Campaign timing around Sinterklaas, Christmas and sale periods", "Retail-grade Dutch creative and copy for every event", "Launch support separated from evergreen trading"],
  ["Discount depth modelled against Dutch return rates", "Budget split across Wehkamp and other Dutch channels", "Promotion measured on net margin, not headline revenue"]
];

const healthLists: string[][] = [
  ["Ratings, reviews and Dutch service monitoring", "Listing status — rejected or non-compliant products", "Dispatch time and delivery performance tracking"],
  ["Returns tracking with cause analysis by product", "Stock and sell-through monitoring by line and season", "Pricing monitoring across Dutch retail competitors"],
  ["Safety, labelling and product-data maintenance", "Sale-event and peak calendar awareness", "Operational reporting with an exception list, not a data dump"]
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { "img": "/images/fsh-merchandising.webp", "alt": "Clothing merchandised on rails in a bright store", "title": "Fashion merchandising" },
  { "img": "/images/fur-merchandising.webp", "alt": "A styled living room with a white sofa and armchairs", "title": "Home & living imagery" },
  { "img": "/images/uk-ind-fashion.webp", "alt": "Folded knitwear and fashion accessories on shelves", "title": "Seasonal fashion edit" },
  { "img": "/images/uk-ind-home.webp", "alt": "Bright living room with a grey sofa and shelving", "title": "Home lifestyle imagery" },
  { "img": "/images/uk-ind-beauty.webp", "alt": "Beauty products arranged on a bathroom shelf", "title": "Beauty & care range" },
  { "img": "/images/case-kitchenary.webp", "alt": "Red cookware on a hob in a bright kitchen", "title": "Kitchen & appliances" },
  { "img": "/images/uk-journey-deliver.webp", "alt": "A courier handing a parcel to a customer", "title": "Fast home delivery" },
  { "img": "/images/lon-channel-store.webp", "alt": "A seller packing online orders among stacked boxes", "title": "Dutch retail operations" }
];

const creativeLists: string[][] = [
  ["Retail-grade hero imagery, not just packshots", "Size, fit and scale graphics that prevent returns", "Materials and care visuals in Dutch", "Lifestyle context for fashion and home lines"],
  ["Colour-accurate imagery across every variant", "Peak-season campaign and sale-event creative", "Brand presentation maintained to retail standard", "Short product clips for fit- and feature-led lines"]
];

const journeyLabels = ["Search", "Product page", "Delivery promise", "Repeat purchase"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { "title": "Positioning", "items": ["Price against comparable Dutch retail ranges", "Range architecture, core lines beside promotional heroes", "Promotion depth planned, not panicked"] },
  { "title": "Presentation", "items": ["Imagery that survives grid comparison", "Dutch sizing and fit clarity", "Stock availability kept honest in season"] },
  { "title": "Trust", "items": ["Ratings and responsive Dutch customer care", "Delivery and returns promises kept", "Returns process explained before purchase"] },
  { "title": "Retention", "items": ["Seasonal drops shoppers return for", "Cross-sell across fashion, home and family", "Quality that earns the second purchase"] }
];

const campaignTimeline = ["Plan", "Range & compliance", "Catalogue ready", "Season launch", "Peak event", "Post-peak"];

const campaignCards: OpsCard[] = [
  { "icon": "fa-solid fa-calendar-days", "title": "Dutch Retail Calendar", "items": ["Sinterklaas, Christmas and sale periods planned ahead", "Ranges built around seasonal demand", "Stock and fulfilment planned against peak demand"] },
  { "icon": "fa-solid fa-tags", "title": "Promotion Mechanics", "items": ["Sale construction with modelled net margin", "Markdown cadence by line, not blanket cuts", "Price monitoring across Dutch channels during events"] },
  { "icon": "fa-solid fa-bullhorn", "title": "Campaign Traffic", "items": ["Visibility scaled for event windows", "Imagery and Dutch title refresh ahead of peak", "New-line support inside event traffic"] },
  { "icon": "fa-solid fa-chart-line", "title": "Post-Peak", "items": ["Net margin after commission, fulfilment and returns", "Sell-through quality from event buyers", "Learnings fed into the next peak plan"] }
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { "num": "01", "title": "Audit", "body": "Onboarding readiness, range fit, Dutch catalogue quality, pricing, imagery, fulfilment and returns. You keep the document either way." },
  { "num": "02", "title": "Research", "body": "Dutch keyword research and competitor range analysis, plus a margin model with returns in it." },
  { "num": "03", "title": "Build the Strategy", "body": "A twelve-month plan around the Dutch retail calendar, with named owners and target metrics." },
  { "num": "04", "title": "Optimize & Implement", "body": "Fix Dutch catalogue, imagery and sizing detail before pushing promotions." },
  { "num": "05", "title": "Promote & Grow", "body": "Sale events and visibility timed to peak, scaled into demand." },
  { "num": "06", "title": "Monitor & Scale", "body": "Ratings, delivery and returns weekly, then scaling — more categories, or adjacent Dutch channels." }
];

const fitRows = [
  { "goal": "Get accepted and launch", "fit": "Onboarding readiness — range-fit case, Dutch catalogue and compliance file." },
  { "goal": "Fix listings that do not convert", "fit": "Catalogue management — Dutch copy, sizing, imagery and variants." },
  { "goal": "Improve site discovery", "fit": "Wehkamp SEO plus category placement and attribute completeness." },
  { "goal": "Increase full-price sales", "fit": "Catalogue optimization plus presentation plus promotions, in that order." },
  { "goal": "Win peak season", "fit": "Stock, content and sale planning for Sinterklaas and Christmas." },
  { "goal": "Protect ratings", "fit": "Dutch customer care, dispatch discipline and delivery promises kept." },
  { "goal": "Clear slow lines", "fit": "Markdown cadence, re-presentation and bundle offers for aged stock." },
  { "goal": "Expand across Dutch retail", "fit": "Wehkamp alongside bol and your own store on one catalogue plan." }
];

const whyUs = [
  { "icon": "fa-solid fa-store", "title": "Dutch Retail Focus", "body": "Wehkamp shoppers compare on fit, price, delivery and returns; we build listings that win that comparison." },
  { "icon": "fa-solid fa-handshake", "title": "Honest About Curation", "body": "Acceptance sits with Wehkamp; we prepare you properly and say so before you spend." },
  { "icon": "fa-solid fa-language", "title": "Dutch-Native Catalogue", "body": "Listings, sizing and service in Dutch, written for Dutch shoppers." },
  { "icon": "fa-solid fa-star", "title": "We Protect Ratings", "body": "Service, delivery and returns monitored weekly, because trust gates repeat buying." },
  { "icon": "fa-solid fa-calendar-days", "title": "Peak Calendar Discipline", "body": "Sinterklaas and Christmas planned well ahead rather than reactively." },
  { "icon": "fa-solid fa-chart-line", "title": "Data-Driven Optimization", "body": "Sell-through, returns reasons and stock age drive decisions." },
  { "icon": "fa-solid fa-file-invoice", "title": "Transparent Reporting", "body": "Net margin after commission and returns — less flattering, more useful." },
  { "icon": "fa-solid fa-layer-group", "title": "Multi-Channel Capability", "body": "Wehkamp alongside bol and your own store, with pricing kept in harmony." }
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
  { "name": "Hartfield Home Living NL", "sub": "Wehkamp — home & furniture", "img": "/images/fur-acquisition.webp", "alt": "A furnished living room with artwork on the wall", "gallery": "Hartfield seasonal range edit", "challenge": "Slow variants tying up cash and spring home-refresh moments missed because Dutch drops were never ready.", "services": "Range operations, Dutch catalogue and campaigns.", "strategy": "Variant-level markdown cadence, seasonal ranges planned ahead, and bundle offers on aged stock.", "result": "Aged stock cleared faster and margin per season improved on the same range.", "metrics": [{ "value": "Lower", "label": "Stock age" }, { "value": "Higher", "label": "Margin/season" }, { "value": "More", "label": "Repeat buyers" }] },
  { "name": "Lumen Atelier", "sub": "Wehkamp — fashion", "img": "/images/case-studies-lumen-atelier.webp", "alt": "A fashion atelier with garments on rails", "gallery": "Lumen fit-guidance rebuild", "challenge": "Strong fashion range, punishing returns: no Dutch size guidance and imagery that hid fit.", "services": "Catalogue, imagery and returns analysis.", "strategy": "Add Dutch fit guidance and on-model imagery, then feed returns reasons back into listings monthly.", "result": "Return rate down on core lines and full-price sell-through up.", "metrics": [{ "value": "Fewer", "label": "Returns" }, { "value": "Higher", "label": "Full-price sales" }, { "value": "Steadier", "label": "Ratings" }] },
  { "name": "Brightpath Kitchen Co. NL", "sub": "Wehkamp — kitchen & appliances", "img": "/images/uk-case-kitchenary.webp", "alt": "Red cookware on a hob in a bright kitchen", "gallery": "Brightpath sale-event creative", "challenge": "Sales only on sale events, with hero lines out of stock through Sinterklaas.", "services": "Merchandising, availability and promotions.", "strategy": "Cross-sell attachment, peak availability planning and promotion timing matched to the Dutch calendar.", "result": "Steadier full-price sales and larger baskets through peak.", "metrics": [{ "value": "Larger", "label": "Basket size" }, { "value": "Steadier", "label": "Full-price mix" }, { "value": "Higher", "label": "Peak availability" }] }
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
    <div className="whk-card-head">
      <span className="whk-tile whk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="whk-list-card">
      <div className="whk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function WehkampSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero whk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Wehkamp Seller Management</Pill>
              <h1>Wehkamp Seller Management for Netherlands Brands</h1>
              <p className="lead">Wehkamp is a Dutch online retail institution — decades of catalogue heritage turned into one of the Netherlands' best-known webshops for fashion, home and family shopping, with a partner model that lets selected brands sell through its storefront. Dutch shoppers expect fast delivery, easy returns and product information in their own language. We prepare brands for Wehkamp's bar and run the catalogue like a Dutch retail concession, peak season included.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row whk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Wehkamp audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="whk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-hero.webp"
                  alt="A fashion rail in a bright Dutch-style boutique"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="whk-hero-stats">
                {heroStats.map((s) => (
                  <div className="whk-hero-stat" key={s.label}>
                    <span className="whk-hero-stat-icon">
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
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Wehkamp seller challenges we solve</h2>
            <p className="lead">Wehkamp rewards brands that fit its range and can service Dutch shoppers at retail speed. Most stalled partners have an onboarding, Dutch-content or returns problem long before price is the issue.</p>
          </div>
          <div className="whk-prob-grid">
            {problems.map((pr) => (
              <article className="whk-prob-card" key={pr.title}>
                <span className="whk-tile whk-tile-orange whk-tile-lg">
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
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Wehkamp services</h2>
            <p className="lead">Eight services covering the whole Dutch retail operation. Acceptance, Dutch catalogue quality and service capability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="whk-services-grid">
            {services.map((sv) => (
              <article className="whk-service-card" key={sv.num}>
                <p className="whk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="whk-closing">Selling in the Netherlands elsewhere too? See <Link href="/bol-com-seller-management/">bol</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The daily operational work. Availability in season and Dutch service speed are the two things that most often hold a partner back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="whk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Wehkamp.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalogue work is unusually front-loaded, because curated acceptance and Dutch comparison shopping both judge the listing before the shopper does.</p>
          </div>
          <div className="whk-ops-grid">
            {catalogCards.map((c) => (
              <article className="whk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="whk-closing">On the last few brands we took on, listings had no Dutch size guidance. Adding it is usually free conversion and fewer returns.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Wehkamp search &amp; organic visibility</h2>
            <p className="lead">Wehkamp discovery mixes site search, category browsing, sale events and seasonal campaigns. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="whk-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Wehkamp advertising &amp; paid growth</h2>
            <p className="lead">Paid and promotional levers around Wehkamp centre on sale events, seasonal campaigns and sponsored visibility where eligible. Timing them to the Dutch calendar matters more than spend.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="whk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Presentation is the storefront in Dutch retail comparison. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="whk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="whk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="whk-bullets-card">
            <div className="whk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="whk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section whk-page whk-navy">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Wehkamp, fit clarity, price and delivery do much of the selling.</p>
          </div>
          <div className="whk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="whk-journey-item">
                <h4 className="whk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right whk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="whk-conv-grid">
            {conversionCards.map((c) => (
              <article className="whk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list whk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="whk-closing whk-closing-navy">A brand that only trades on sale events trains shoppers to wait. Building full-price visibility is often worth more than deeper discounts.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, delivery performance and returns outcomes affect buyer trust and partner standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Dutch retail calendar concentrates around Sinterklaas, Christmas, sale periods and seasonal home and fashion peaks. Planning range and stock around them decides a large share of the year.</p>
          </div>
          <div className="whk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="whk-timeline-item">
                <h4 className="whk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right whk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="whk-ops-grid">
            {campaignCards.map((c) => (
              <article className="whk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="whk-closing">Peak moments are won on catalogue and stock preparation, not last-minute price cuts. Treating Sinterklaas as a normal week is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Wehkamp growth process</h2>
            <p className="lead">Six steps. Acceptance, range fit and Dutch catalogue quality sit at the front, because nothing else can start until the brand is approved and products are shoppable.</p>
          </div>
          <div className="whk-steps-grid">
            {steps.map((st) => (
              <article className="whk-step-card" key={st.num}>
                <p className="whk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="whk-closing">Promoting a thin Dutch catalogue harder is the most common wasted effort on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Wehkamp services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="whk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`whk-compare-row${i % 2 === 1 ? " whk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Wehkamp</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="whk-why-grid">
            {whyUs.map((w) => (
              <article className="whk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Wehkamp results &amp; case studies</h2>
            <p className="lead">Three brands selling in the Netherlands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="whk-case-grid">
            {cases.map((c) => (
              <article className="whk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="whk-case-sub">{c.sub}</p>
                <Image className="whk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="whk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="whk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="whk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="whk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="whk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="whk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="whk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row whk-case-btns">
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
      <section className="section whk-page">
        <div className="container">
          <div className="whk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Wehkamp FAQs</h2>
            <p className="lead">Eight questions that come up in most Wehkamp conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section whk-page final-cta-blue whk-cta">
        <div className="container">
          <h2>Find out what your brand could do on Wehkamp</h2>
          <p className="lead">Book a Wehkamp audit. We will review onboarding readiness, range fit, Dutch catalogue quality, pricing, imagery, fulfilment and returns, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row whk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book your Wehkamp audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vinted Seller Management Agency | EU & UK Fashion Resale",
  description: "Vinted seller management for fashion resale across the EU and UK: wardrobe and listing operations, honest condition grading, pricing, paid visibility, bundles, shipping and returns-stock programmes run within Vinted rules.",
  alternates: { canonical: "https://dazzlecommerce.com/vinted-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/vinted-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Vinted Seller Management Agency | EU & UK Fashion Resale",
    description: "Vinted seller management for fashion resale across the EU and UK: wardrobe and listing operations, honest condition grading, pricing, paid visibility, bundles, shipping and returns-stock programmes run within Vinted rules.",
    modifiedTime: "2026-12-15T00:00:00-08:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinted Seller Management Agency | EU & UK Fashion Resale",
    description: "Vinted seller management for fashion resale across the EU and UK: wardrobe and listing operations, honest condition grading, pricing, paid visibility, bundles, shipping and returns-stock programmes run within Vinted rules.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Is Vinted a normal marketplace for brands?", a: "No, and we will not pretend otherwise. Vinted is built around peer-to-peer resale of pre-owned fashion, not brand storefronts. It can still work well for returns stock, samples, overstock and pre-loved programmes, but only within Vinted rules on commercial selling, which vary by market. We check fit before recommending it." },
  { q: "What does Vinted charge sellers?", a: "For standard peer-to-peer selling there is generally no listing or selling fee for the seller; buyers pay a buyer protection fee, and optional paid visibility features such as Bump are charged if you choose them. Professional selling arrangements, where available, work differently. We model the actual costs for your market rather than quoting a headline." },
  { q: "Can a retailer sell new stock on Vinted?", a: "Only within the rules of your market, and Vinted restricts commercial-scale selling of new goods on standard accounts. Where a professional account route exists we use it; where it does not, we will tell you plainly and point the stock at a more suitable channel instead." },
  { q: "Which markets do you cover?", a: "The major EU markets and the UK, including France, Germany, Spain, Italy, Poland and the United Kingdom. Language, sizing conventions, shipping options and buyer behaviour differ by country, so listings and pricing are planned per market." },
  { q: "Why are our items not selling?", a: "Usually weak first photos, titles missing the brand, size and condition terms buyers filter by, optimistic condition grading, or pricing set against new retail rather than resale comparables. We diagnose which is binding before paying for visibility." },
  { q: "How does shipping work on Vinted?", a: "Orders typically ship with platform-arranged labels through parcel shops and lockers, with the buyer choosing from the options available in their market. Fast, reliable dispatch protects your ratings and keeps items moving; we build the packing and drop-off routine into operations." },
  { q: "What is a bundle, and why does it matter?", a: "Buyers can combine several items from one wardrobe into a single order, often with a bundle discount. A well-organised wardrobe with consistent sizing and photography turns single-item interest into multi-item orders, which is where resale margin improves." },
  { q: "Who owns the Vinted account?", a: "You do, always. We work inside your account under agreed access. If the relationship ends, we remove our access and everything — listings, photography, pricing records and documentation — stays with you." },
];

const heroStats = [
  { icon: "fa-solid fa-shirt", value: "+41%", label: "Sell-through rate" },
  { icon: "fa-solid fa-camera", value: "Photo-first", label: "Listing standard" },
  { icon: "fa-solid fa-layer-group", value: "Bundles", label: "Multi-item orders" },
  { icon: "fa-solid fa-star", value: "5.0", label: "Seller ratings protected" },
];

const heroChecks = ["An honest fit check first: Vinted is peer-to-peer resale, not a brand storefront", "Condition grading buyers trust, because ratings decide whether the next item sells", "Returns, sample and overstock programmes run within Vinted rules, per market"];

type ProblemCard = { icon: string; title: string; body: string };
const problems = [
  { icon: "fa-solid fa-store-slash", title: "Treating Vinted like a brand store", body: "Expecting storefront merchandising and campaign mechanics from a platform built for peer-to-peer resale." },
  { icon: "fa-solid fa-camera", title: "Weak first photos", body: "Dim, cluttered cover images in a feed where buyers decide in a second whether to tap." },
  { icon: "fa-solid fa-tag", title: "Titles missing filter terms", body: "Brand, size, colour and condition left out of titles, so items miss the filtered browsing buyers actually use." },
  { icon: "fa-solid fa-star-half-stroke", title: "Optimistic condition grading", body: "Items described as better than they are, earning disputes and ratings that suppress the whole wardrobe." },
  { icon: "fa-solid fa-tags", title: "Priced against new retail", body: "Resale prices set from the original ticket instead of what comparable pre-owned items actually sell for." },
  { icon: "fa-solid fa-ruler", title: "Sizing left vague", body: "Label size quoted without measurements, even though vintage and international sizing vary widely." },
  { icon: "fa-solid fa-boxes-stacked", title: "Wardrobe in disorder", body: "Mixed categories, inconsistent photography and no bundle logic, so buyers buy one item and leave." },
  { icon: "fa-solid fa-clock", title: "Slow dispatch", body: "Parcels dropped off days late, damaging ratings and repeat-buyer trust." },
  { icon: "fa-solid fa-rectangle-ad", title: "Paid visibility on weak listings", body: "Bumping items whose photos and prices were never going to convert, which is paying to be ignored faster." },
  { icon: "fa-solid fa-globe", title: "One approach for every country", body: "The same language, sizing and pricing pushed across the EU and UK as if resale behaved identically everywhere." },
  { icon: "fa-solid fa-shield-halved", title: "Authenticity left unproven", body: "Designer items listed without the detail photos and provenance that reassure buyers and satisfy platform checks." },
  { icon: "fa-solid fa-users-slash", title: "Run as a side task", body: "Listings, messages and parcels handled between other jobs, so questions and dispatch deadlines slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };
const services = [
  { num: "01", icon: "fa-solid fa-gears", title: "Vinted Account & Wardrobe Management", href: "/ecommerce-management/", body: "Account operations, wardrobe organisation, dispatch routine and the weekly rhythm that keeps ratings healthy." },
  { num: "02", icon: "fa-solid fa-shirt", title: "Listing & Catalog Management", body: "Item listing creation, condition grading, measurements, categories and wardrobe hygiene." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Vinted Search & Listing Optimization", href: "/ecommerce-seo/", body: "Title, brand, size and condition terms matched to how resale buyers filter and search." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Paid Visibility Management", href: "/ecommerce-ppc/", body: "Bump and other optional visibility features used selectively on listings already proven to convert." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Seasonal & Drop Planning", body: "Seasonal wardrobe refreshes, sample and returns-stock drops, and pricing reviews timed to demand." },
  { num: "06", icon: "fa-solid fa-camera", title: "Photography & Creative", href: "/ecommerce-creative-content/", body: "Cover photography, detail and flaw shots, measurement graphics and consistent wardrobe presentation." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion Optimization", href: "/conversion-rate-optimization/", body: "Photo order, condition honesty, bundle discounts and price presentation that turn views into orders." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Resale Strategy", href: "/ecommerce-marketing/", body: "Sell-through, time-to-sale and recovery-rate analysis for returns and overstock programmes." },
];

type OpsCard = { icon: string; title: string; items: string[] };
const catalogCards = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Resale comparable pricing by brand and condition", "Search and filter-term research per market", "Category demand and seasonality mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles with brand, item, size and condition terms", "Honest condition grading with flaw disclosure", "Measurements alongside label sizing", "Descriptions in the market language"] },
  { icon: "fa-solid fa-sitemap", title: "Wardrobe", items: ["Listing creation and category accuracy", "Wardrobe organisation for bundle buying", "Duplicate and sold-item hygiene", "Photo compliance with platform guidelines"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Views, favourites and sell-through tracking", "Time-to-sale by brand, size and price band", "Price-drop and relist decisions on evidence", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Account and wardrobe management — settings, messages and notifications", "Listing publication, quality monitoring and issue resolution", "Pricing, offers and comparable-price monitoring"],
  ["Bundle discount configuration and wardrobe presentation", "Operational monitoring — stale, hidden and flagged listings", "Stock intake coordination for returns and sample drops"],
  ["Dispatch routine across parcel shops and lockers", "Performance reporting on sell-through, ratings and recovery rate", "Ongoing optimization queued weekly and prioritised by likely revenue impact"],
];

const organicLists: string[][] = [
  ["Title terms matched to brand, size and condition filtering", "Category and attribute accuracy for filtered browsing", "Fresh, consistent photography as a visibility input"],
  ["Wardrobe completeness that encourages bundle orders", "Seller ratings and response speed as trust signals", "Relisting and refreshing stale items on a cycle"],
  ["Price position against resale comparables, not retail tickets", "Seasonal timing for coats, occasionwear and summer lines", "Competitor wardrobe tracking by brand and category"],
];

const paidLists: string[][] = [
  ["Bump and visibility features reserved for proven listings", "Paid visibility timed to seasonal demand peaks", "Budget caps per item tied to expected recovery value"],
  ["Visibility spend tested against organic sell-through first", "Favourite and view data reviewed before renewing a bump", "No paid push on items with weak photos or pricing"],
  ["Bundle offers promoted alongside visibility spend", "Market-level budget split across EU and UK wardrobes", "Visibility performance measured on completed sales, not views"],
];

const healthLists: string[][] = [
  ["Seller rating and review monitoring", "Listing status — hidden, flagged and removed items", "Dispatch time and label-use performance"],
  ["Dispute and return tracking with cause analysis", "Condition-grading accuracy checks against buyer feedback", "Authenticity documentation for designer items"],
  ["Commercial-selling rule compliance per market", "Counterfeit-risk screening on intake stock", "Operational reporting with an exception list rather than a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };
const creativeTiles = [
  { img: "/images/fsh-merchandising.webp", alt: "Flat lay of a cream shirt, leather wallet, glasses and a suede shoe", title: "Cover photo standard" },
  { img: "/images/fsh-insight-seo.webp", alt: "A folded teal top, cap, sunglasses and trainers on a coral background", title: "Styled flat lays" },
  { img: "/images/fsh-returns.webp", alt: "Folded neutral-coloured clothes packed inside an open cardboard box", title: "Returns-stock intake" },
  { img: "/images/fsh-acquisition.webp", alt: "A woman sitting beside a camera on a tripod in a bright living room", title: "Try-on photography" },
  { img: "/images/fsh-insight-retention.webp", alt: "A hand holding a phone showing a grid of clothing listings", title: "Mobile-first listings" },
  { img: "/images/fsh-insight-conversion.webp", alt: "Trainers, sunglasses, a wallet, watch and folded t-shirt on a dark surface", title: "Bundle presentation" },
  { img: "/images/aliexpress-tile-sizing.webp", alt: "A blue and yellow tape measure extended across a white surface", title: "Measurement shots" },
  { img: "/images/daraz-case-aurelia.webp", alt: "A woman in a white t-shirt and denim shorts seated in a photography studio", title: "Studio listing photos" },
];

const creativeLists: string[][] = [
  ["Bright, honest cover photos that survive a fast-scrolling feed", "Detail and flaw close-ups that prevent disputes", "Measurement graphics for vintage and international sizing", "Consistent backgrounds across the whole wardrobe"],
  ["Try-on or styled shots where they genuinely help sizing", "Seasonal refresh photography for coats and occasionwear", "Authenticity detail shots for designer pieces", "Short video where the category supports it"],
];

const journeyLabels = ["Discovery", "Listing", "Bundle or buy", "Shipped & rated"];

type ConversionCard = { title: string; items: string[] };
const conversionCards = [
  { title: "Positioning", items: ["Price against resale comparables", "Brand, size and condition terms in titles", "Seasonal timing for each category"] },
  { title: "Presentation", items: ["Cover photo clarity at thumbnail size", "Photo order that answers sizing questions", "Flaws shown honestly, not hidden"] },
  { title: "Trust", items: ["Seller ratings and review history", "Condition grading buyers can rely on", "Authenticity detail on designer items"] },
  { title: "Fulfilment", items: ["Fast dispatch to parcel shop or locker", "Careful packing for delicate items", "Bundle orders packed and priced sensibly"] },
];

const campaignTimeline = ["Intake", "Grade & price", "Photograph", "List & refresh", "Seasonal drop", "Review recovery"];

const campaignCards = [
  { icon: "fa-solid fa-calendar-days", title: "Seasonal Calendar", items: ["Seasonal wardrobe refreshes timed to demand", "Occasionwear and holiday-period planning", "Returns-stock drop scheduling after peak trading"] },
  { icon: "fa-solid fa-tags", title: "Pricing Mechanics", items: ["Bundle discounts that lift basket size", "Planned price drops on ageing listings", "Offer handling within agreed floor prices"] },
  { icon: "fa-solid fa-bullhorn", title: "Visibility", items: ["Selective Bump use on proven listings", "Wardrobe refreshes that resurface stale items", "Follower and repeat-buyer engagement through consistency"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Drop Review", items: ["Recovery-rate analysis against stock value", "Sell-through by brand, size and condition", "Learnings fed into the next intake decision"] },
];

type Step = { num: string; title: string; body: string };
const steps = [
  { num: "01", title: "Fit Check & Audit", body: "Whether Vinted suits your stock and market rules, plus account health, ratings, listing quality and sell-through. You keep the document either way." },
  { num: "02", title: "Research", body: "Resale comparable pricing, filter-term research per market, and a recovery model covering visibility spend, packing and dispatch time." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month wardrobe plan around seasonal demand and stock intake, with named owners and target sell-through." },
  { num: "04", title: "Optimize & Implement", body: "Rephotograph, regrade and reprice the wardrobe honestly before paying for any visibility." },
  { num: "05", title: "Promote & Grow", body: "Selective paid visibility and bundle offers on listings already proven to convert." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, disputes and recovery rate monitored weekly, then scaling intake where the model holds." },
];

const fitRows = [
  { goal: "Clear returns stock", fit: "Intake, grading, photography and listing programme that recovers value instead of writing stock off." },
  { goal: "Sell samples & overstock", fit: "Seasonal drops run within Vinted commercial-selling rules for your market." },
  { goal: "Launch a pre-loved programme", fit: "Wardrobe strategy, condition standards and pricing that protect brand and ratings." },
  { goal: "Fix items that will not sell", fit: "Rephotography, title and condition fixes, and repricing against resale comparables." },
  { goal: "Increase sell-through", fit: "Listing optimization plus bundle offers plus selective paid visibility, in that order." },
  { goal: "Protect seller ratings", fit: "Operations work — honest grading, fast dispatch and dispute-cause reduction." },
  { goal: "Expand across EU & UK", fit: "Per-market wardrobes with local language, sizing and pricing." },
  { goal: "Test resale before committing", fit: "A bounded pilot drop with recovery-rate reporting before any larger programme." },
];

const whyUs = [
  { icon: "fa-solid fa-handshake", title: "Honest About the Model", items: [] },
  { icon: "fa-solid fa-camera", title: "Photo-First Listings", items: [] },
  { icon: "fa-solid fa-star", title: "Ratings Protected", items: [] },
  { icon: "fa-solid fa-tags", title: "Resale Pricing Discipline", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Bundle-Led Baskets", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Recovery-Rate Reporting", items: [] },
  { icon: "fa-solid fa-shield-halved", title: "Rules & Authenticity Care", items: [] },
  { icon: "fa-solid fa-globe", title: "EU & UK Coverage", items: [] },
];

const whyUsBodies = ["We tell you when Vinted does not fit your stock or your market rules, instead of selling a storefront that does not exist.", "Cover photography and detail shots built for a fast-scrolling resale feed.", "Honest condition grading and fast dispatch, because ratings decide whether the next item sells.", "Prices set against what pre-owned items actually achieve, not the original retail ticket.", "Wardrobes organised so single-item interest becomes multi-item bundle orders.", "Sell-through, time-to-sale and value recovered reported plainly against intake stock.", "Commercial-selling rules and authenticity checks respected in every market we operate.", "Local language, sizing and pricing across the major EU markets and the UK."];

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
    name: "Womenswear label",
    sub: "Vinted UK — returns & samples",
    img: "/images/shopee-case-aurelia.webp",
    alt: "A woman in profile wearing a silver strapless dress against a grey background",
    gallery: "Occasionwear listing photography",
    challenge: "Returns and sample stock written off each season because nobody owned a resale route for it.",
    services: "Wardrobe management, photography and pricing.",
    strategy: "Grade and photograph the stock to a consistent standard, price against resale comparables, and organise the wardrobe for bundles.",
    result: "Sell-through up strongly and a meaningful share of written-off value recovered in the first two drops.",
    metrics: [{ value: "+41%", label: "Sell-through" }, { value: "63%", label: "Value recovered" }, { value: "5.0", label: "Seller rating" }],
  },
  {
    name: "Fashion retailer",
    sub: "Vinted France & Germany — pre-loved programme",
    img: "/images/uk-ind-fashion.webp",
    alt: "Rails of patterned dresses in a studio with fashion sketches on the wall",
    gallery: "Pre-loved wardrobe presentation",
    challenge: "A pre-loved pilot stalled on inconsistent condition grading and listings buyers could not find through filters.",
    services: "Listing management, conversion optimization and operations.",
    strategy: "Set a grading standard with flaw photography, rebuild titles around brand and size terms, and localise both wardrobes.",
    result: "Disputes down, bundle orders up, and the pilot extended into a standing programme.",
    metrics: [{ value: "-24%", label: "Disputes" }, { value: "+31%", label: "Bundle orders" }, { value: "2", label: "Markets live" }],
  },
  {
    name: "Outerwear brand",
    sub: "Vinted EU — seasonal overstock",
    img: "/images/can-ind-fashion.webp",
    alt: "Rails of colourful patterned clothing in a bright fashion studio",
    gallery: "Seasonal drop photography",
    challenge: "End-of-season coats discounted heavily in the main store, training customers to wait for markdowns.",
    services: "Seasonal drop planning, paid visibility and analytics.",
    strategy: "Move overstock to timed Vinted drops at resale prices, with selective Bump spend on proven styles only.",
    result: "Overstock cleared at better recovery than store markdown, without diluting full-price trading.",
    metrics: [{ value: "+18pts", label: "Recovery vs markdown" }, { value: "3.0x", label: "Visibility return" }, { value: "87%", label: "Drop sell-through" }],
  },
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
    <div className="vnt-card-head">
      <span className="vnt-tile vnt-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="vnt-list-card">
      <div className="vnt-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function VintedSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero vnt-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Vinted Seller Management</Pill>
              <h1>Vinted Seller Management for EU &amp; UK Fashion Resale</h1>
              <p className="lead">Wardrobe and listing operations, honest condition grading, resale pricing, bundles and selective paid visibility — run within Vinted rules for returns, sample and pre-loved programmes.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row vnt-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vinted audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="vnt-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/fsh-hero.webp" alt="Rails of colourful clothing in a fashion studio with garment sketches on the wall" width={1920} height={1280} priority />
              </div>
              <div className="vnt-hero-stats">
                {heroStats.map((s) => (
                  <div className="vnt-hero-stat" key={s.label}>
                    <span className="vnt-hero-stat-icon">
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
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
            <h2>Vinted seller challenges we solve</h2>
            <p className="lead">Vinted rewards honest grading, strong photography and prices set against resale reality. Most struggling wardrobes are stuck on one of those three before paid visibility is even relevant.</p>
          </div>
          <div className="vnt-prob-grid">
            {problems.map((p) => (
              <article className="vnt-prob-card" key={p.title}>
                <span className="vnt-tile vnt-tile-orange vnt-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
            <h2>Our Vinted services</h2>
            <p className="lead">Eight services covering the whole wardrobe. On Vinted, photography, grading and ratings gate everything else, so that is where the work starts.</p>
          </div>
          <div className="vnt-services-grid">
            {services.map((s) => (
              <article className="vnt-service-card" key={s.num}>
                <p className="vnt-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vnt-closing">Resale sits alongside your main channels, not instead of them. See <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-globe" center>Operations</Pill>
            <h2>Wardrobe account &amp; operations management</h2>
            <p className="lead">The weekly operational work. Dispatch speed and grading honesty are the two things that most often hold a wardrobe back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="vnt-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, adapted to resale.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-box-open" center>Catalog</Pill>
            <h2>Item listings &amp; wardrobe optimization</h2>
            <p className="lead">Listing work is unusually front-loaded, because nothing sells until the photos, condition terms and measurements match how buyers filter.</p>
          </div>
          <div className="vnt-ops-grid">
            {catalogCards.map((c) => (
              <article className="vnt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vnt-closing">On the last few Vinted wardrobes we took on, most unsold items were invisible through filters or priced against retail. Both are fixable without ad spend.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>Organic</Pill>
            <h2>Vinted search &amp; organic visibility</h2>
            <p className="lead">Vinted discovery weighs relevance to filters, photography, price against comparables, freshness and seller ratings. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="vnt-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-bullseye" center>Paid</Pill>
            <h2>Vinted paid visibility &amp; growth</h2>
            <p className="lead">Paid visibility should amplify listings that already convert. Bumping weak photos and optimistic prices just pays to be ignored faster.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="vnt-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-camera" center>Creative</Pill>
            <h2>Photography &amp; listing creative</h2>
            <p className="lead">Honest by default, and consistent across the wardrobe. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="vnt-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="vnt-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="vnt-bullets-card">
            <div className="vnt-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="vnt-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section vnt-page vnt-navy">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">Conversion</Pill>
            <h2>Conversion &amp; resale performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Vinted trust in the grading does much of the selling.</p>
          </div>
          <div className="vnt-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="vnt-journey-item">
                <h4 className="vnt-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vnt-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vnt-conv-grid">
            {conversionCards.map((c) => (
              <article className="vnt-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list vnt-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="vnt-closing vnt-closing-navy">One optimistic condition grade can cost more in ratings than the item was worth. Honesty is the conversion strategy.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-shield-halved" center>Health</Pill>
            <h2>Operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, dispatch speed and rule compliance affect visibility and account standing directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-compass" center>Campaigns</Pill>
            <h2>Seasonal drops, bundles &amp; resale peaks</h2>
            <p className="lead">Resale demand follows the fashion calendar: coats in autumn, occasionwear before holidays, and a returns-stock wave after peak trading. Drops are planned around those moments.</p>
          </div>
          <div className="vnt-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="vnt-timeline-item">
                <h4 className="vnt-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right vnt-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="vnt-ops-grid">
            {campaignCards.map((c) => (
              <article className="vnt-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="vnt-closing">Seasonal drops are won on intake grading and photography preparation, not on last-minute price cuts.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-diagram-project" center>How It Works</Pill>
            <h2>Our Vinted growth process</h2>
            <p className="lead">Six steps. Fit and honesty sit at the front, because nothing else can start until the stock suits the platform and the grading can be trusted.</p>
          </div>
          <div className="vnt-steps-grid">
            {steps.map((s) => (
              <article className="vnt-step-card" key={s.num}>
                <p className="vnt-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="vnt-closing">Paying for visibility on listings with weak photos and retail-based pricing is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-map-location-dot" center>Fit</Pill>
            <h2>Vinted services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most programmes need two of these, not eight.</p>
          </div>
          <div className="vnt-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`vnt-compare-row${i % 2 === 1 ? " vnt-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-award" center>Why Us</Pill>
            <h2>Why choose us for Vinted</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="vnt-why-grid">
            {whyUs.map((w, i) => (
              <article className="vnt-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-chart-line" center>Proof</Pill>
            <h2>Vinted results &amp; case studies</h2>
            <p className="lead">Three programmes with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="vnt-case-grid">
            {cases.map((c) => (
              <article className="vnt-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="vnt-case-sub">{c.sub}</p>
                <Image className="vnt-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="vnt-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="vnt-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="vnt-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="vnt-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="vnt-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="vnt-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="vnt-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row vnt-case-btns">
            <Link className="btn" href="/case-studies/">Read the full case studies</Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FAQs */}
      <section className="section vnt-page">
        <div className="container">
          <div className="vnt-head">
            <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
            <h2>Vinted FAQs</h2>
            <p className="lead">Eight questions that come up in most Vinted conversations, including the honest ones about fit. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section vnt-page final-cta-blue vnt-cta">
        <div className="container">
          <h2>Find out whether Vinted fits your stock — and what it could recover</h2>
          <p className="lead">Book a Vinted audit. We will review fit against Vinted rules in your markets, ratings, listing quality, pricing against resale comparables and dispatch operations, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row vnt-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Vinted audit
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

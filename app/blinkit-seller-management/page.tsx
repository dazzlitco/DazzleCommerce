import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Blinkit Seller Management Agency | Quick Commerce Growth in India",
  description: "Blinkit seller management for brands in India: retailer onboarding support, dark-store assortment and availability, listing content, in-app advertising, promotions and repeat-purchase operations.",
  alternates: { canonical: "https://dazzlecommerce.com/blinkit-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blinkit-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Blinkit Seller Management Agency | Quick Commerce Growth in India",
    description: "Blinkit seller management for brands in India: retailer onboarding support, dark-store assortment and availability, listing content, in-app advertising, promotions and repeat-purchase operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blinkit Seller Management Agency | Quick Commerce Growth in India",
    description: "Blinkit seller management for brands in India: retailer onboarding support, dark-store assortment and availability, listing content, in-app advertising, promotions and repeat-purchase operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Can anyone open a Blinkit seller account and start listing?", a: "Not in the open-marketplace sense. Blinkit is a quick-commerce retailer: brands and distributors are onboarded through its category and supply teams, stock is placed in dark stores, and Blinkit controls the storefront, delivery promise and much of the assortment decision. Onboarding depends on category fit, margins, supply reliability and city-level demand. We prepare the pitch, catalog and supply readiness — but acceptance cannot be guaranteed, and anyone promising instant listing is misrepresenting the model." },
  { q: "How do Blinkit fees and margins work?", a: "There is no simple published referral-fee table to quote. Economics are commercial: the price Blinkit buys or settles at, trade margins, promotional funding, advertising spend and any warehousing or fulfilment charges in your agreement. Terms vary by category and negotiation, so we model contribution per SKU and per city with your actual terms rather than a headline rate." },
  { q: "Why does availability matter more than advertising on Blinkit?", a: "Because the promise is delivery in minutes from a nearby dark store. If your SKU is out of stock in that store, it effectively does not exist for that customer, whatever you spend on ads. Fill rate by dark store, replenishment lead time and expiry management decide visibility before media does." },
  { q: "Which products sell well on Blinkit?", a: "Everyday, repeat-purchase and occasion-led categories: groceries, snacks, beverages, personal care, household essentials, and increasingly electronics accessories, gifts and seasonal items. Small pack sizes, clear use occasions and price points that fit a top-up basket tend to outperform slow, considered purchases." },
  { q: "Does Blinkit offer advertising to brands?", a: "Yes, brands can run in-app sponsored placements and banner-style visibility, alongside sampling and promotion mechanics where eligible. We structure spend by city, SKU margin and stock cover, and judge it on incremental orders and repeat rate — not clicks, which are cheap to buy and easy to waste." },
  { q: "How important are ratings and reviews on Blinkit?", a: "Less central than on Amazon, because baskets are habitual and speed-led — but product quality complaints, damaged or expired stock and poor pack information still hurt repeat purchase and category-team confidence. We monitor complaints and fix causes at pack and content level." },
  { q: "Who owns the Blinkit relationship and data?", a: "You do. The supply agreement, brand assets, catalog content and performance history belong to your business. We operate as your partner with the access you grant, and everything — content, creative, campaign history and documentation — stays with you if the relationship ends." },
  { q: "Can you manage Blinkit alongside Zepto, Instamart and Amazon?", a: "Yes, and most Indian consumer brands need exactly that: assortment, pack sizes, pricing and promotions planned across quick commerce and marketplaces so channels complement rather than undercut each other. See our platforms page for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-bolt", value: "+38%", label: "Repeat orders" },
  { icon: "fa-solid fa-boxes-stacked", value: "96%", label: "Dark-store fill rate" },
  { icon: "fa-solid fa-chart-line", value: "3.1x", label: "Ads ROAS" },
  { icon: "fa-solid fa-city", value: "40+", label: "Cities covered" },
];

const heroChecks = [
  "Honest model first: Blinkit onboarding is retailer-led through category teams — there is no self-serve listing or guaranteed acceptance",
  "Dark-store availability treated as the ranking factor it is, city by city",
  "Pack sizes, pricing and promotions built for the minutes-long top-up basket",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-door-closed", title: "Assuming open signup", body: "Planning a Blinkit launch like Amazon, then discovering onboarding is category-team led and assortment is curated." },
  { icon: "fa-solid fa-file-lines", title: "Weak category pitch", body: "Approaching Blinkit without margin, supply or demand proof a category manager can say yes to." },
  { icon: "fa-solid fa-boxes-stacked", title: "Dark-store stock-outs", body: "Hero SKUs missing in the stores that matter, so the product vanishes for nearby customers." },
  { icon: "fa-solid fa-box-open", title: "Wrong pack architecture", body: "Family packs where the basket wants singles, or trial sizes with no repeat path." },
  { icon: "fa-solid fa-tags", title: "Price conflict across apps", body: "The same SKU cheaper on Zepto, Instamart or Amazon, quietly killing conversion and trust." },
  { icon: "fa-solid fa-image", title: "Unreadable pack imagery", body: "Thumbnails that cannot be read at phone size, in a feed decided in seconds." },
  { icon: "fa-solid fa-magnifying-glass", title: "Search terms ignored", body: "Titles written for the brand team instead of how shoppers search for the occasion." },
  { icon: "fa-solid fa-rectangle-ad", title: "Advertising without stock cover", body: "Sponsored placements pushing SKUs that are out of stock in half the target stores." },
  { icon: "fa-solid fa-calendar-xmark", title: "Festivals unplanned", body: "Diwali, Rakhi and cricket-season demand missed because stock and funding were not prepared." },
  { icon: "fa-solid fa-hourglass-half", title: "Expiry and damage losses", body: "Short shelf life unmanaged in dark stores, turning margin into write-offs." },
  { icon: "fa-solid fa-chart-pie", title: "No repeat-purchase view", body: "First orders reported with no cohort view of whether shoppers come back weekly." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person running Blinkit alongside everything else, so fill rate and promotions slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Blinkit Account Management", href: "/ecommerce-management/", body: "Onboarding support, assortment, availability and the weekly rhythm with category teams." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Listing Management", body: "Product pages, pack variants, attributes and imagery built for a seconds-long decision." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Blinkit SEO & Visibility", href: "/ecommerce-seo/", body: "Keyword and category research for how Indian shoppers search in the app." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Blinkit Advertising Management", href: "/ecommerce-ppc/", body: "Sponsored placements structured by city, margin and stock cover, not clicks alone." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Promotion & Festival Management", body: "Offers, sampling and seasonal events planned with dark-store stock cover." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Pack imagery, benefit graphics, brand storefront and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion & Repeat Optimization", href: "/conversion-rate-optimization/", body: "Pricing, pack sizes and content that turn a trial order into a weekly habit." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "SKU contribution, city-level fill rate and channel-harmony planning across quick commerce." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research from in-app shopper behaviour", "Competitor pack, price and promotion analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles with product, variant and pack size clear", "Usage, ingredients or specifications in full", "Attributes completed for filtering and search", "Copy written for a top-up basket, not a brochure"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Product setup and pack-variant structure", "Category placement and attribute completeness", "Image compliance with Blinkit guidelines", "New SKU launch readiness with the category team"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Conversion and repeat rate tracked by SKU", "Search visibility by keyword and city", "Complaint themes fed back into pack content", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [["Account management — users, settings and category-team deadlines", "Catalog publication, content monitoring and issue resolution", "Pricing and cross-app price-parity monitoring"], ["Brand storefront and presence management where eligible", "Availability monitoring — dark-store fill rate by city", "Replenishment coordination including festival stock planning"], ["Expiry, damage and returns monitoring", "Performance reporting on sales, ads, fill rate and repeat rate", "Ongoing optimization queued weekly, prioritised by revenue impact"]];

const organicLists: string[][] = [["Keyword research from real in-app search behaviour", "Title optimization with variant and pack size up front", "Attribute completeness, which feeds relevance and filtering"], ["Category placement and browse structure", "Content quality — imagery, specifications, pack clarity", "Ratings and complaint levels as visibility inputs"], ["Price position and promotion effects on placement", "Dark-store availability as a ranking factor", "Competitor visibility tracking by keyword and city"]];

const paidLists: string[][] = [["Sponsored placement structure by SKU, city and margin", "Targeting aligned to occasion, time of day and intent", "Budget management by placement and competitive position"], ["Budget pacing built around festivals and pay-day cycles", "Search-term and placement analysis reviewed weekly", "New SKU launch support separated from evergreen spend"], ["Promotion and advertising interaction modelled together", "Budget split across Blinkit, Zepto, Instamart and marketplaces", "Advertising measured against contribution and repeat value"]];

const healthLists: string[][] = [["Fill rate and out-of-stock monitoring by dark store", "Catalog status — suppressed, incomplete or non-compliant listings", "Expiry, damage and quality complaint tracking"], ["Return and refund tracking with cause analysis", "Inventory cover monitoring ahead of demand peaks", "Pricing and promotion monitoring across competing apps"], ["Label, claim and FSSAI compliance maintenance where relevant", "Category-team scorecard and deadline awareness", "Operational reporting with an exception list, not a data dump"]];

const creativeLists: string[][] = [["Pack imagery legible at thumbnail size on a phone", "Benefit graphics that answer comparison questions fast", "Usage and serving visuals that prevent misuse and returns", "Lifestyle imagery in real Indian home contexts"], ["Pack-size and quantity references shoppers can trust", "Festival creative produced ahead of Blinkit deadlines", "Brand storefront creative maintained across peak windows", "Short product video where the category supports it"]];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/daraz-tile-main.webp", alt: "Eyeglasses arranged on a lit retail display", title: "Main pack image" },
  { img: "/images/daraz-tile-spec.webp", alt: "A designer reviewing brand guidelines on a desktop monitor", title: "Label & specifications" },
  { img: "/images/daraz-tile-lifestyle.webp", alt: "Bath products styled on a wooden stool", title: "Lifestyle images" },
  { img: "/images/daraz-tile-scale.webp", alt: "An assortment of tape measures", title: "Pack size reference" },
  { img: "/images/lazada-tile-variation.webp", alt: "Colour variants arranged on a wooden table", title: "Flavour & size variants" },
  { img: "/images/daraz-tile-voucher.webp", alt: "Two people reviewing a design on a desktop screen", title: "Campaign creative" },
  { img: "/images/daraz-tile-store.webp", alt: "A flat screen monitor in a design workspace", title: "Brand storefront design" },
  { img: "/images/daraz-tile-video.webp", alt: "A smartphone set up to film", title: "Product video" },
];

const journeyLabels = ["Found in app", "Pack page", "First order", "Weekly repeat"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness against competing brands", "Titles and attributes aligned to shopper intent", "Pack-size and bundle presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Specification and quantity clarity", "Offer and savings presentation"] },
  { title: "Trust", items: ["Ratings and answered quality concerns", "Brand storefront and story presentation", "Freshness, sourcing and quality assurances where true"] },
  { title: "Retention", items: ["Repeat prompts matched to consumption cycles", "Replenishment offers and win-back mechanics", "Complaint causes fixed at pack level"] },
];

const campaignTimeline = ["Plan", "Price & stock", "Assets due", "Traffic push", "Festival peak", "Post-campaign"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Retail Calendar", items: ["Festivals, cricket season and pay-day peaks planned ahead", "Category promotion participation with the Blinkit team", "Dark-store stock planning against forecast peak volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Discount and bundle construction with modelled margin", "Sampling and trial-pack mechanics where eligible", "Price-parity monitoring across apps during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Advertising budget scaling for peak windows", "Brand storefront and campaign asset refresh", "New SKU launch support inside event traffic"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution after discount, ads and write-offs", "Repeat quality of festival-acquired buyers", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Onboarding status or readiness, catalog content, search visibility, fill rate, advertising and repeat purchase. You keep the document either way." },
  { num: "02", title: "Research", body: "In-app keyword research, competitor and price-position analysis, plus a contribution model with trade margins and promo funding in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around the festival calendar and city expansion, with named owners and target metrics." },
  { num: "04", title: "Optimize & Implement", body: "Fix content, pack architecture and availability before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Sponsored placements structured by city and stock cover, scaled into peaks and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Fill rate, expiry and repeat cohorts monitored weekly, then scaling — more cities, more SKUs, or adjacent apps." },
];

const fitRows = [
  { goal: "Get onboarded on Blinkit", fit: "Readiness work — category pitch, catalog, margin and supply proof." },
  { goal: "Fix underperforming listings", fit: "Content management — pack imagery, attributes and specifications." },
  { goal: "Improve in-app visibility", fit: "Blinkit SEO — shopper keyword research and content quality work." },
  { goal: "Increase sales", fit: "Availability first, then content, advertising and promotions in that order." },
  { goal: "Grow repeat orders", fit: "Pack architecture, pricing and replenishment mechanics." },
  { goal: "Reduce stock-outs & write-offs", fit: "Dark-store fill-rate monitoring, replenishment and expiry management." },
  { goal: "Improve ad efficiency", fit: "Advertising restructure — city targeting, budgets and stock-aware pacing." },
  { goal: "Expand across quick commerce", fit: "Multi-app strategy across Blinkit, Zepto, Instamart and Amazon on one pricing plan." },
];

const whyUs = [
  { icon: "fa-solid fa-bolt", title: "Quick-Commerce Focus", body: "Minutes-long baskets behave nothing like marketplaces, and we manage pack, price and availability accordingly." },
  { icon: "fa-solid fa-handshake", title: "Honest About Onboarding", body: "Retailer-led acceptance cannot be guaranteed, and we say so before you spend anything." },
  { icon: "fa-solid fa-boxes-stacked", title: "Availability as the Engine", body: "Dark-store fill rate modelled and monitored as the main event, not a footnote." },
  { icon: "fa-solid fa-city", title: "City-Level Thinking", body: "Assortment and advertising planned city by city, because demand and stock differ by store." },
  { icon: "fa-solid fa-calendar-days", title: "Festival Calendar Discipline", body: "Diwali, Rakhi and seasonal peaks planned well ahead rather than reactively." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Search terms, fill rate and SKU-level repeat rate drive decisions." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Contribution after trade margin, promo funding, ads and write-offs — less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Channel Capability", body: "Blinkit alongside Zepto, Instamart, Amazon and your own store, with pricing kept in harmony." },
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
    name: "Nutriblend Foods",
    sub: "Blinkit — packaged snacks",
    img: "/images/daraz-case-nutriblend.webp",
    alt: "A black jar with a plain white label",
    gallery: "Nutriblend Blinkit pack content",
    challenge: "Strong product, weak presence: unreadable thumbnails, one pack size, and hero SKUs out of stock in key cities.",
    services: "Catalog content, availability management and promotions.",
    strategy: "Rebuild pack imagery for thumbnail legibility, add trial and family packs, and monitor dark-store fill rate weekly.",
    result: "Repeat orders and conversion up across the core range, with fill rate held near 96%.",
    metrics: [{ value: "+38%", label: "Repeat orders" }, { value: "+24%", label: "Conversion" }, { value: "96%", label: "Fill rate" }],
  },
  {
    name: "Kitchenary Home",
    sub: "Blinkit — household essentials",
    img: "/images/daraz-case-kitchenary.webp",
    alt: "Cast-iron cookware with tomatoes, pasta and herbs on a blue surface",
    gallery: "Kitchenary festival campaign creative",
    challenge: "Price conflict with other quick-commerce apps and festival demand repeatedly missed for lack of stock planning.",
    services: "Account management, pricing and analytics.",
    strategy: "Cross-app price-parity rules, festival stock planning by city, and promotion funding modelled per SKU.",
    result: "Festival revenue up strongly with margin per order improved on the same range.",
    metrics: [{ value: "+52%", label: "Festival revenue" }, { value: "+15%", label: "Margin/order" }, { value: "-30%", label: "Stock-outs" }],
  },
  {
    name: "Aurelia Personal Care",
    sub: "Blinkit — personal care",
    img: "/images/daraz-case-aurelia.webp",
    alt: "A woman in a white t-shirt and denim shorts seated in a photography studio",
    gallery: "Aurelia sponsored placement creative",
    challenge: "Advertising pushed SKUs that were out of stock in half the target stores, burning budget on unavailable products.",
    services: "Blinkit advertising, promotions and analytics.",
    strategy: "Rebuild campaigns by city, margin and live stock cover, and pace spend around pay-day and festival peaks.",
    result: "Advertising return up on similar spend once availability gated every campaign.",
    metrics: [{ value: "3.1x", label: "Ads ROAS" }, { value: "61%", label: "Spend in peaks" }, { value: "+29%", label: "Repeat revenue" }],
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
    <div className="blk-card-head">
      <span className="blk-tile blk-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="blk-list-card">
      <div className="blk-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function BlinkitSellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero blk-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Blinkit Seller Management</Pill>
              <h1>Blinkit Seller Management for Quick-Commerce Brands in India</h1>
              <p className="lead">Blinkit is India’s quick-commerce shelf: a curated retailer delivering from dark stores in minutes, where brands win on availability, pack architecture and repeat purchase. We manage that relationship end to end.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row blk-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blinkit audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="blk-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/daraz-hero.webp"
                  alt="Colourful Indian market street with stalls and shoppers"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="blk-hero-stats">
                {heroStats.map((s) => (
                  <div className="blk-hero-stat" key={s.label}>
                    <span className="blk-hero-stat-icon">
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
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Blinkit seller challenges we solve</h2>
            <p className="lead">Blinkit rewards in-stock hero SKUs, readable packs and prices that fit a top-up basket. Most struggling brands are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="blk-prob-grid">
            {problems.map((pr) => (
              <article className="blk-prob-card" key={pr.title}>
                <span className="blk-tile blk-tile-orange blk-tile-lg">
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
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Blinkit services</h2>
            <p className="lead">Eight services covering the whole retailer relationship. On Blinkit, availability and pack clarity gate everything else, so that is where the work starts.</p>
          </div>
          <div className="blk-services-grid">
            {services.map((sv) => (
              <article className="blk-service-card" key={sv.num}>
                <p className="blk-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="blk-closing">Selling on Amazon or other quick-commerce apps too? Most Indian brands do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Dark-store fill rate and catalog completeness are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="blk-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Blinkit.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing converts until pack sizes, attributes and imagery are complete and legible at thumbnail size.</p>
          </div>
          <div className="blk-ops-grid">
            {catalogCards.map((c) => (
              <article className="blk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blk-closing">On the last few Blinkit catalogs we took on, most packs were unreadable at thumbnail size. Fixing that is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Blinkit search &amp; organic visibility</h2>
            <p className="lead">Blinkit search weighs relevance, content quality, price competitiveness and — decisively — whether the SKU is in stock near the shopper. Keywords alone address one of four.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="blk-closing">In-app search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Blinkit advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with the festival and pay-day calendar and never push out-of-stock SKUs. A flat budget under-funds the moments that matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="blk-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Thumbnail-first by default, and campaign-heavy around festivals. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="blk-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="blk-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="blk-bullets-card">
            <div className="blk-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="blk-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section blk-page blk-navy">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Blinkit, availability and pack clarity do much of the selling.</p>
          </div>
          <div className="blk-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="blk-journey-item">
                <h4 className="blk-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blk-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blk-conv-grid">
            {conversionCards.map((c) => (
              <article className="blk-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list blk-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="blk-closing blk-closing-navy">A hero SKU out of stock in the nearest dark store quietly caps sales no matter how good the listing is. Fixing availability is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Fill rate, expiry and category-team confidence affect placement and assortment decisions directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The Indian retail calendar concentrates around festivals, cricket season and pay-day cycles. Planning stock, funding and creative months ahead decides a large share of the year.</p>
          </div>
          <div className="blk-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="blk-timeline-item">
                <h4 className="blk-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right blk-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="blk-ops-grid">
            {campaignCards.map((c) => (
              <article className="blk-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="blk-closing">Festival peaks are won on dark-store stock preparation, not last-minute discounts. Planning them as normal weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Blinkit growth process</h2>
            <p className="lead">Six steps. Availability and pack architecture sit at the front, because nothing else can start until product is in the dark store and readable in the feed.</p>
          </div>
          <div className="blk-steps-grid">
            {steps.map((st) => (
              <article className="blk-step-card" key={st.num}>
                <p className="blk-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="blk-closing">Advertising unavailable SKUs is the most common wasted spend on this platform. Availability comes first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Blinkit services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="blk-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`blk-compare-row${i % 2 === 1 ? " blk-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Blinkit</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="blk-why-grid">
            {whyUs.map((w) => (
              <article className="blk-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Blinkit results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="blk-case-grid">
            {cases.map((c) => (
              <article className="blk-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="blk-case-sub">{c.sub}</p>
                <Image className="blk-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="blk-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="blk-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="blk-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="blk-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="blk-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="blk-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="blk-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row blk-case-btns">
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
      <section className="section blk-page">
        <div className="container">
          <div className="blk-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Blinkit FAQs</h2>
            <p className="lead">Eight questions that come up in most Blinkit conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section blk-page final-cta-blue blk-cta">
        <div className="container">
          <h2>Find out what your Blinkit presence is actually capable of</h2>
          <p className="lead">Book a Blinkit audit. We will review onboarding readiness or status, catalog content, search visibility, dark-store availability, advertising and repeat purchase, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row blk-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Blinkit audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Chewy Seller Management Agency | Pet Brand Growth",
  description: "Chewy seller management for pet brands: curated vendor onboarding support, catalog and content, Autoship and repeat-purchase strategy, Chewy advertising, promotions and retail operations.",
  alternates: { canonical: "https://dazzlecommerce.com/chewy-seller-management/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/chewy-seller-management/",
    siteName: "Dazzle Commerce",
    title: "Chewy Seller Management Agency | Pet Brand Growth",
    description: "Chewy seller management for pet brands: curated vendor onboarding support, catalog and content, Autoship and repeat-purchase strategy, Chewy advertising, promotions and retail operations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chewy Seller Management Agency | Pet Brand Growth",
    description: "Chewy seller management for pet brands: curated vendor onboarding support, catalog and content, Autoship and repeat-purchase strategy, Chewy advertising, promotions and retail operations.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  { q: "Can anyone open a Chewy seller account?", a: "No. Chewy is a curated retailer, not an open marketplace like Amazon or eBay. Brands typically become vendors through Chewy\u2019s merchandising and category teams, supply product wholesale, and Chewy retails it. Acceptance depends on category fit, differentiation, supply reliability and commercial terms. We prepare the pitch, catalog and operational readiness \u2014 but we cannot guarantee acceptance, and anyone who does is misrepresenting the model." },
  { q: "How do Chewy fees and margins work?", a: "There is generally no marketplace-style referral fee schedule, because Chewy buys and retails product as a vendor relationship: your economics are wholesale price, promotional funding, advertising and fulfilment or dropship terms negotiated with the category team. Exact terms are commercial and confidential, so we model contribution per SKU with your actual terms rather than quoting a headline rate." },
  { q: "What is Autoship and why does it matter so much?", a: "Autoship is Chewy\u2019s subscription programme: pet parents schedule repeat deliveries, usually at a discount. For consumables \u2014 food, treats, litter, supplements \u2014 it is where lifetime value lives. We optimise Autoship pricing, first-order incentives and content that sets the right replenishment interval, then track repeat rate by SKU." },
  { q: "Why are our Chewy product pages not converting?", a: "Usually thin content: missing feeding or usage guidance, weak imagery, few or unmanaged reviews, or pricing that loses to the same product on Amazon. Chewy shoppers research ingredients and reviews heavily, so the page has to answer like a specialist, not a generalist listing." },
  { q: "Does Chewy run advertising for brands?", a: "Yes, Chewy offers sponsored placements and brand advertising to vendor partners, alongside promotional events. We structure spend by SKU margin and Autoship potential, and measure it against contribution and repeat purchase \u2014 not first-order ROAS alone, which undervalues consumables." },
  { q: "How important are reviews and Q&A on Chewy?", a: "Very. Pet parents trust other pet parents, and ratings influence both conversion and placement. We manage review generation within Chewy\u2019s rules, answer questions accurately, and feed recurring complaints back into content and product decisions." },
  { q: "Who owns the Chewy vendor relationship?", a: "You do, always. The vendor agreement, catalog, content and performance history sit with your brand. We work as your operating partner with the access you grant, and if the relationship ends everything \u2014 content, creative, campaign history and documentation \u2014 stays with you." },
  { q: "Can you manage Chewy alongside Amazon and Petco?", a: "Yes, and most pet brands need channel harmony: pricing, promotions and content planned together so channels do not undercut each other. See our Amazon and platforms pages for the wider picture." },
];

const heroStats = [
  { icon: "fa-solid fa-rotate", value: "+41%", label: "Autoship revenue" },
  { icon: "fa-solid fa-star", value: "4.8", label: "Average rating held" },
  { icon: "fa-solid fa-chart-line", value: "3.4x", label: "Ads ROAS" },
  { icon: "fa-solid fa-boxes-stacked", value: "98%", label: "In-stock rate" },
];

const heroChecks = [
  "Honest model first: Chewy onboarding is curated and vendor-led \u2014 there is no self-serve seller signup or guaranteed acceptance",
  "Content built for pet parents: feeding guidance, ingredients and reviews doing the selling",
  "Autoship and replenishment treated as the growth engine, not an afterthought"
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-door-closed", title: "Assuming open signup", body: "Planning a Chewy launch like Amazon, then discovering onboarding is curated and category-team led." },
  { icon: "fa-solid fa-file-lines", title: "Weak vendor pitch", body: "Approaching Chewy without differentiation, supply proof or a category story merchandisers can say yes to." },
  { icon: "fa-solid fa-box-open", title: "Thin product content", body: "Missing feeding guidance, ingredients, sizing or usage detail that pet parents need before buying." },
  { icon: "fa-solid fa-star-half-stroke", title: "Reviews unmanaged", body: "Ratings drifting, questions unanswered, and recurring complaints never fed back into content." },
  { icon: "fa-solid fa-rotate", title: "Autoship ignored", body: "Treating consumables as one-off sales while competitors lock in scheduled repeat deliveries." },
  { icon: "fa-solid fa-tags", title: "Price conflict across channels", body: "The same SKU cheaper on Amazon or your own site, quietly killing Chewy conversion and trust." },
  { icon: "fa-solid fa-boxes-stacked", title: "Availability gaps", body: "Stock-outs and slow replenishment on hero SKUs, losing placement that took months to earn." },
  { icon: "fa-solid fa-rectangle-ad", title: "Advertising on first-order ROAS", body: "Killing campaigns that look average on order one and excellent once Autoship repeats land." },
  { icon: "fa-solid fa-image", title: "Generic product imagery", body: "Pack shots only, with no lifestyle, scale, ingredient or benefit graphics for comparison shoppers." },
  { icon: "fa-solid fa-calendar-xmark", title: "Promotions unplanned", body: "Chewy sale events and seasonal pet moments missed because funding and stock were not prepared." },
  { icon: "fa-solid fa-chart-pie", title: "No repeat-purchase view", body: "Reporting first orders with no cohort view of Autoship retention or lifetime value." },
  { icon: "fa-solid fa-users-slash", title: "Managed as a side channel", body: "One person handling Chewy alongside Amazon, so content, reviews and vendor deadlines slip." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Chewy Vendor Account Management", href: "/ecommerce-management/", body: "Vendor operations, catalog settings, availability and the weekly rhythm with your category team." },
  { num: "02", icon: "fa-solid fa-boxes-stacked", title: "Catalog & Product Content Management", body: "Product pages with feeding guidance, ingredients, attributes and imagery pet parents trust." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Chewy SEO & Listing Optimization", href: "/ecommerce-seo/", body: "Keyword and attribute research for how pet parents search on Chewy." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Chewy Advertising Management", href: "/ecommerce-ppc/", body: "Sponsored placements structured by margin and Autoship potential, not clicks alone." },
  { num: "05", icon: "fa-solid fa-calendar-days", title: "Promotion & Event Management", body: "Sale events, seasonal moments and promotional funding planned with stock cover." },
  { num: "06", icon: "fa-solid fa-camera", title: "Content & Creative", href: "/ecommerce-creative-content/", body: "Lifestyle imagery, benefit graphics, brand storefront and campaign assets." },
  { num: "07", icon: "fa-solid fa-arrow-up-right-dots", title: "Conversion & Autoship Optimization", href: "/conversion-rate-optimization/", body: "Page content, reviews, pricing and subscription mechanics that lift repeat purchase." },
  { num: "08", icon: "fa-solid fa-chart-column", title: "Analytics & Growth Strategy", href: "/ecommerce-marketing/", body: "SKU contribution, Autoship cohorts and channel-harmony planning across pet retail." },
];

type OpsCard = { icon: string; title: string; items: string[] };

const catalogCards: OpsCard[] = [
  { icon: "fa-solid fa-magnifying-glass", title: "Research", items: ["Keyword research from pet-parent search behaviour", "Competitor content, price and review analysis", "Category and attribute requirement mapping"] },
  { icon: "fa-solid fa-align-left", title: "Listing Content", items: ["Titles with species, life stage and key benefit clear", "Feeding, dosage and usage guidance in full", "Ingredients, guaranteed analysis and attributes completed", "Copy written for pet parents, not procurement"] },
  { icon: "fa-solid fa-sitemap", title: "Catalog", items: ["Product setup and variation structure", "Category placement and attribute completeness", "Image compliance with Chewy guidelines", "New SKU launch readiness with the category team"] },
  { icon: "fa-solid fa-wand-magic-sparkles", title: "Optimization", items: ["Content quality and conversion tracking by SKU", "Search visibility by keyword and product", "Review themes fed back into page content", "Continuous updates on a documented cycle"] },
];

const operationsLists: string[][] = [
  ["Vendor account management \u2014 users, settings and deadlines", "Catalog publication, content monitoring and issue resolution", "Pricing and cross-channel price-parity monitoring"],
  ["Brand storefront and presence management where eligible", "Operational monitoring \u2014 availability, lead times and fill rate", "Inventory coordination including promotion stock planning"],
  ["Autoship programme monitoring and interval tuning", "Performance reporting on sales, ads, ratings and repeat rate", "Ongoing optimization queued weekly and prioritised by revenue impact"],
];

const organicLists: string[][] = [
  ["Keyword research from pet-parent search behaviour", "Title optimization with species and benefit up front", "Attribute completeness, which feeds relevance and filtering"],
  ["Category placement and browse structure", "Content quality \u2014 guidance, ingredients, imagery depth", "Ratings and review volume as visibility inputs"],
  ["Price position and Autoship discount effects on placement", "Availability and fulfilment reliability as ranking factors", "Competitor visibility tracking by keyword and category"],
];

const paidLists: string[][] = [
  ["Sponsored placement structure by SKU, margin and intent", "Targeting aligned to species, life stage and need state", "Budget management by placement and competitive position"],
  ["Budget pacing built around Chewy sale events and seasons", "Search-term and placement analysis reviewed weekly", "New SKU launch support separated from evergreen spend"],
  ["Promotion and Autoship interaction modelled together", "Channel-level budget split across Chewy, Amazon and DTC", "Advertising measured against contribution and repeat value"],
];

const healthLists: string[][] = [
  ["Ratings, reviews and Q&A monitoring against thresholds", "Catalog status \u2014 suppressed, incomplete or non-compliant pages", "Availability, fill rate and lead-time performance"],
  ["Return and complaint tracking with cause analysis", "Inventory and Autoship stock-cover monitoring", "Pricing and promotion monitoring across competing brands"],
  ["Brand, label and claim compliance maintenance", "Vendor scorecard and category-team deadline awareness", "Operational reporting with an exception list, not a data dump"],
];

type CreativeTile = { img: string; alt: string; title: string };

const creativeTiles: CreativeTile[] = [
  { img: "/images/daraz-tile-main.webp", alt: "Eyeglasses arranged on a lit retail display", title: "Main product image" },
  { img: "/images/jumia-tile-main.webp", alt: "A labelled bottle photographed against a plain backdrop", title: "Label & ingredients" },
  { img: "/images/daraz-tile-lifestyle.webp", alt: "Bath products styled on a wooden stool", title: "Lifestyle images" },
  { img: "/images/daraz-tile-scale.webp", alt: "An assortment of tape measures", title: "Size & scale reference" },
  { img: "/images/lazada-tile-variation.webp", alt: "Colour variants arranged on a wooden table", title: "Flavour & size variants" },
  { img: "/images/daraz-tile-voucher.webp", alt: "Two people reviewing a design on a desktop screen", title: "Campaign creative" },
  { img: "/images/daraz-tile-store.webp", alt: "A flat screen monitor in a design workspace", title: "Brand storefront design" },
  { img: "/images/daraz-tile-video.webp", alt: "A smartphone set up to film", title: "Product video" },
];

const creativeLists: string[][] = [
  ["Product imagery meeting Chewy size and background guidelines", "Ingredient and benefit graphics that answer comparison questions", "Feeding and dosage visuals that prevent misuse and returns", "Lifestyle imagery with pets in real home contexts"],
  ["Size and scale references for food, litter and accessories", "Sale-event creative produced ahead of Chewy deadlines", "Brand storefront creative maintained across peak windows", "Short product video where the category supports it"],
];

const journeyLabels = ["Visibility", "Product page", "First order", "Autoship repeat"];

type ConversionCard = { title: string; items: string[] };

const conversionCards: ConversionCard[] = [
  { title: "Positioning", items: ["Price competitiveness against competing brands", "Titles and attributes aligned to pet-parent intent", "Size, flavour and bundle presentation"] },
  { title: "Presentation", items: ["Image sequence and thumbnail legibility", "Guidance and ingredient clarity", "Autoship savings presentation"] },
  { title: "Trust", items: ["Ratings, reviews and answered questions", "Brand storefront and story presentation", "Vet, quality and sourcing assurances where true"] },
  { title: "Retention", items: ["Autoship interval matched to real usage", "Replenishment reminders and win-back offers", "Complaint causes fixed at content level"] },
];

const campaignTimeline = ["Plan", "Price & stock", "Assets due", "Traffic push", "Peak event", "Post-campaign"];

const campaignCards: OpsCard[] = [
  { icon: "fa-solid fa-calendar-days", title: "Retail Calendar", items: ["Chewy sale events and seasonal pet moments planned ahead", "Category promotion participation with the vendor team", "Stock and funding planning against forecast peak volume"] },
  { icon: "fa-solid fa-tags", title: "Promotion Mechanics", items: ["Discount and bundle construction with modelled margin", "Autoship first-order incentive design", "Price-parity monitoring across channels during events"] },
  { icon: "fa-solid fa-bullhorn", title: "Campaign Traffic", items: ["Advertising budget scaling for peak windows", "Brand storefront and campaign asset refresh", "New SKU launch support inside event traffic"] },
  { icon: "fa-solid fa-chart-line", title: "Post-Campaign", items: ["Contribution after discount, ads and returns", "Autoship cohort quality from event buyers", "Learnings fed into the next event cycle"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Vendor status or readiness, catalog content, search visibility, reviews, advertising, Autoship and availability. You keep the document either way." },
  { num: "02", title: "Research", body: "Pet-parent keyword research, competitor and price-position analysis, plus a contribution model with wholesale terms and promo funding in it." },
  { num: "03", title: "Build the Strategy", body: "A twelve-month plan around Chewy\u2019s event calendar and your replenishment cycles, with named owners and target metrics." },
  { num: "04", title: "Optimize & Implement", body: "Fix content, guidance and reviews before spending on traffic." },
  { num: "05", title: "Advertise & Grow", body: "Sponsored placements structured and paced to events, scaled into peaks and pulled back between them." },
  { num: "06", title: "Monitor & Scale", body: "Ratings, availability and Autoship cohorts monitored weekly, then scaling \u2014 more SKUs, new categories, or adjacent channels." },
];

const fitRows = [
  { goal: "Get accepted by Chewy", fit: "Vendor readiness \u2014 pitch, catalog, supply proof and category-team preparation." },
  { goal: "Fix underperforming pages", fit: "Content management \u2014 guidance, ingredients, attributes and imagery." },
  { goal: "Improve product visibility", fit: "Chewy SEO \u2014 pet-parent keyword research and content quality work." },
  { goal: "Increase sales", fit: "Content optimization plus advertising plus promotions, in that order." },
  { goal: "Grow Autoship revenue", fit: "Subscription mechanics, interval tuning and repeat-cohort analysis." },
  { goal: "Protect ratings & reviews", fit: "Review and Q&A management with complaint-cause fixes." },
  { goal: "Improve ad efficiency", fit: "Advertising restructure \u2014 targeting, budgets and event-aware pacing." },
  { goal: "Expand across pet retail", fit: "Multi-channel strategy across Chewy, Amazon, Petco and DTC on one pricing plan." },
];

const whyUs = [
  { icon: "fa-solid fa-paw", title: "Pet-Category Focus", body: "Chewy shoppers research like specialists, and we write and optimise pages that answer like one." },
  { icon: "fa-solid fa-handshake", title: "Honest About Onboarding", body: "Curated vendor acceptance cannot be guaranteed, and we say so before you spend anything." },
  { icon: "fa-solid fa-rotate", title: "Autoship as the Engine", body: "Repeat purchase modelled and optimised as the main event, not a reporting footnote." },
  { icon: "fa-solid fa-star", title: "We Protect Ratings", body: "Reviews and questions monitored weekly, because trust gates conversion on Chewy." },
  { icon: "fa-solid fa-calendar-days", title: "Event Calendar Discipline", body: "Sale events and seasonal moments planned well ahead rather than reactively." },
  { icon: "fa-solid fa-chart-line", title: "Data-Driven Optimization", body: "Search terms, content quality and SKU-level repeat rate drive decisions." },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", body: "Contribution after wholesale terms, promo funding and ads \u2014 less flattering, more useful." },
  { icon: "fa-solid fa-layer-group", title: "Multi-Channel Capability", body: "Chewy alongside Amazon, Petco and your own store, with pricing kept in harmony." },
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
    name: "Nutriblend Pet",
    sub: "Chewy \u2014 pet supplements",
    img: "/images/daraz-case-nutriblend.webp",
    alt: "A black jar with a plain white label",
    gallery: "Nutriblend Chewy product content",
    challenge: "Strong product, thin pages: no dosage guidance, few reviews, and Autoship treated as a checkbox.",
    services: "Catalog content, Autoship optimization and reviews.",
    strategy: "Rebuild pages around pet-parent questions, set replenishment intervals to real usage, and manage review generation within the rules.",
    result: "Conversion and Autoship revenue up across the core range, with ratings held above 4.8.",
    metrics: [{ value: "+41%", label: "Autoship revenue" }, { value: "+26%", label: "Conversion" }, { value: "4.8", label: "Avg. rating" }],
  },
  {
    name: "Harvest Bowl",
    sub: "Chewy \u2014 pet food",
    img: "/images/lazada-case-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    gallery: "Harvest Bowl feeding-guidance graphics",
    challenge: "Price conflict with Amazon and recurring stock-outs on the hero SKU, eroding placement.",
    services: "Vendor operations, pricing and analytics.",
    strategy: "Channel price-parity rules, availability planning with the category team, and promotion funding modelled per SKU.",
    result: "In-stock rate near 98% and margin per order improved on the same range.",
    metrics: [{ value: "98%", label: "In-stock rate" }, { value: "+18%", label: "Margin/order" }, { value: "-22%", label: "Stock-outs" }],
  },
  {
    name: "Aurelia Pet Care",
    sub: "Chewy \u2014 grooming & care",
    img: "/images/shopee-case-nutriblend.webp",
    alt: "A supplement container photographed with water splashes",
    gallery: "Aurelia campaign creative",
    challenge: "Advertising judged on first-order ROAS, so the best repeat-purchase SKUs were starved of budget.",
    services: "Chewy advertising, promotions and analytics.",
    strategy: "Rebuild campaigns by margin and Autoship potential, and pace spend around Chewy sale events.",
    result: "Advertising return up on similar spend once repeat value was counted properly.",
    metrics: [{ value: "3.4x", label: "Ads ROAS" }, { value: "57%", label: "Spend in peaks" }, { value: "+33%", label: "Repeat revenue" }],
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
    <div className="chw-card-head">
      <span className="chw-tile chw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

function ListCard({ lists }: { lists: string[][] }) {
  return (
    <div className="chw-list-card">
      <div className="chw-list-grid">
        {lists.map((items, i) => (
          <CheckList key={i} items={items} />
        ))}
      </div>
    </div>
  );
}

export default function ChewySellerManagementPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero chw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Chewy Seller Management</Pill>
              <h1>Chewy Seller Management for Pet Brands</h1>
              <p className="lead">Chewy is a curated pet retailer, not an open marketplace: brands are accepted as vendors, sell wholesale into Chewy’s retail operation, and win on content, availability and repeat purchase. We manage that relationship end to end.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row chw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chewy audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="chw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/portfolio-petzz.webp"
                  alt="A printed product box for a pet consumables brand"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="chw-hero-stats">
                {heroStats.map((s) => (
                  <div className="chw-hero-stat" key={s.label}>
                    <span className="chw-hero-stat-icon">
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
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Chewy seller challenges we solve</h2>
            <p className="lead">Chewy rewards specialist content, reliable availability and repeat purchase. Most struggling brands are stuck on one of those three before advertising is even relevant.</p>
          </div>
          <div className="chw-prob-grid">
            {problems.map((pr) => (
              <article className="chw-prob-card" key={pr.title}>
                <span className="chw-tile chw-tile-orange chw-tile-lg">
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
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Chewy services</h2>
            <p className="lead">Eight services covering the whole vendor relationship. On Chewy, content quality and availability gate everything else, so that is where the work starts.</p>
          </div>
          <div className="chw-services-grid">
            {services.map((sv) => (
              <article className="chw-service-card" key={sv.num}>
                <p className="chw-service-num">{sv.num}</p>
                <CardHead icon={sv.icon} title={sv.title} href={sv.href} />
                <p>{sv.body}</p>
              </article>
            ))}
          </div>
          <p className="chw-closing">Selling on Amazon too? Most pet brands do. See <Link href="/amazon-agency/">Amazon</Link> or <Link href="/platforms/">all platforms we support</Link>.</p>
        </div>
      </section>

      {/* 4. Operations */}
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-globe" center>
              Operations
            </Pill>
            <h2>Marketplace account &amp; store management</h2>
            <p className="lead">The weekly operational work. Content completeness and in-stock rate are the two things that most often hold a brand back.</p>
          </div>
          <ListCard lists={operationsLists} />
          <p className="chw-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to Chewy.</p>
        </div>
      </section>

      {/* 5. Catalog */}
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-box-open" center>
              Catalog
            </Pill>
            <h2>Product listings &amp; catalog optimization</h2>
            <p className="lead">Catalog work is unusually front-loaded, because nothing converts until guidance, ingredients and attributes are complete.</p>
          </div>
          <div className="chw-ops-grid">
            {catalogCards.map((c) => (
              <article className="chw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="chw-closing">On the last few Chewy catalogs we took on, most pages lacked feeding or usage guidance. Completing it is usually free conversion.</p>
        </div>
      </section>

      {/* 6. Organic */}
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-magnifying-glass" center>
              Organic
            </Pill>
            <h2>Chewy search &amp; organic visibility</h2>
            <p className="lead">Chewy search weighs relevance, content quality, ratings, price competitiveness and availability. Keywords alone address one of five.</p>
          </div>
          <ListCard lists={organicLists} />
          <p className="chw-closing">Marketplace search and web search are different disciplines. Our web methodology is on the <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.</p>
        </div>
      </section>

      {/* 7. Paid */}
      <section className="section  chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Paid
            </Pill>
            <h2>Chewy advertising &amp; paid growth</h2>
            <p className="lead">Advertising budget should breathe with Chewy’s event calendar and be judged on repeat value. A flat budget under-funds the moments that matter.</p>
          </div>
          <ListCard lists={paidLists} />
          <p className="chw-closing">Our wider paid media methodology sits on the <Link href="/ecommerce-ppc/">PPC &amp; paid advertising</Link> page.</p>
        </div>
      </section>

      {/* 8. Creative */}
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-camera" center>
              Creative
            </Pill>
            <h2>Product content &amp; marketplace creative</h2>
            <p className="lead">Specialist by default, and campaign-heavy around sale events. Eight asset types below, in the order they usually matter.</p>
          </div>
          <div className="chw-tiles-grid">
            {creativeTiles.map((t) => (
              <div className="chw-tile-card" key={t.title}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.title}</h4>
              </div>
            ))}
          </div>
          <div className="chw-bullets-card">
            <div className="chw-bullets-grid">
              {creativeLists.map((items, i) => (
                <CheckList key={i} items={items} />
              ))}
            </div>
          </div>
          <p className="chw-closing">Full creative process and portfolio on our <Link href="/ecommerce-creative-content/">creative &amp; content</Link> page.</p>
        </div>
      </section>

      {/* 9. Conversion — navy */}
      <section className="section chw-page chw-navy">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion &amp; marketplace performance optimization</h2>
            <p className="lead">You do not control checkout, so optimization means everything upstream — and on Chewy, reviews and Autoship do much of the selling.</p>
          </div>
          <div className="chw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="chw-journey-item">
                <h4 className="chw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i className="fa-solid fa-arrow-right chw-journey-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="chw-conv-grid">
            {conversionCards.map((c) => (
              <article className="chw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list chw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="chw-closing chw-closing-navy">A weak Autoship offer quietly caps lifetime value no matter how good the page is. Fixing replenishment is often worth more than extra traffic.</p>
        </div>
      </section>

      {/* 10. Health */}
      <section className="section  chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-shield-halved" center>
              Health
            </Pill>
            <h2>Marketplace operations &amp; seller performance</h2>
            <p className="lead">The monitoring layer. Ratings, availability and vendor scorecard performance affect placement and category-team confidence directly.</p>
          </div>
          <ListCard lists={healthLists} />
        </div>
      </section>

      {/* 11. Campaigns */}
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-compass" center>
              Campaigns
            </Pill>
            <h2>Campaigns, promotions &amp; regional peaks</h2>
            <p className="lead">The pet retail calendar concentrates around Chewy sale events and seasonal moments. Planning funding, stock and creative months ahead decides a large share of the year.</p>
          </div>
          <div className="chw-timeline" aria-label="Campaign timeline">
            {campaignTimeline.map((label, i) => (
              <span key={label} className="chw-timeline-item">
                <h4 className="chw-timeline-chip">{label}</h4>
                {i < campaignTimeline.length - 1 ? (
                  <i className="fa-solid fa-arrow-right chw-timeline-arrow" aria-hidden="true" />
                ) : null}
              </span>
            ))}
          </div>
          <div className="chw-ops-grid">
            {campaignCards.map((c) => (
              <article className="chw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="chw-closing">Peak events are won on stock and funding preparation, not last-minute discounts. Planning them as normal sale weeks is the common mistake.</p>
        </div>
      </section>

      {/* 12. How It Works — Process */}
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Chewy growth process</h2>
            <p className="lead">Six steps. Content quality and availability sit at the front, because nothing else can start until pages are complete and product is in stock.</p>
          </div>
          <div className="chw-steps-grid">
            {steps.map((st) => (
              <article className="chw-step-card" key={st.num}>
                <p className="chw-step-num">{st.num}</p>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </article>
            ))}
          </div>
          <p className="chw-closing">Advertising thin pages with patchy availability is the most common wasted spend on this platform. The foundations come first.</p>
        </div>
      </section>

      {/* 13. Fit — Services by Business Goal */}
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              Fit
            </Pill>
            <h2>Chewy services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter. Most brands need two of these, not eight.</p>
          </div>
          <div className="chw-compare-head">
            <h4>Business goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div className={`chw-compare-row${i % 2 === 1 ? " chw-compare-row-alt" : ""}`} key={r.goal}>
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 14. Why Us */}
      <section className="section section-soft chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us for Chewy</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="chw-why-grid">
            {whyUs.map((w) => (
              <article className="chw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Proof — Results / Case Studies */}
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Chewy results &amp; case studies</h2>
            <p className="lead">Three brands with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="chw-case-grid">
            {cases.map((c) => (
              <article className="chw-case-card" key={c.name}>
                <h3>{c.href ? <Link href={c.href}>{c.name}</Link> : c.name}</h3>
                <p className="chw-case-sub">{c.sub}</p>
                <Image className="chw-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4 className="chw-case-gallery">{c.gallery}</h4>
                <div>
                  <p className="chw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="chw-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="chw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="chw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="chw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="chw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row chw-case-btns">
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
      <section className="section chw-page">
        <div className="container">
          <div className="chw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Chewy FAQs</h2>
            <p className="lead">Eight questions that come up in most Chewy conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="section chw-page final-cta-blue chw-cta">
        <div className="container">
          <h2>Find out what your Chewy presence is actually capable of</h2>
          <p className="lead">Book a Chewy audit. We will review vendor readiness or status, catalog content, search visibility, reviews, advertising, Autoship and availability, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row chw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Chewy audit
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

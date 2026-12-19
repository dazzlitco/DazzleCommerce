import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import PlatformLogo, { type PlatformLogoKey } from "../../components/PlatformLogo";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Industries We Serve | eCommerce Agency by Category",
  description:
    "eCommerce agency work by industry: fashion, beauty, wellness, home, electronics, food, sports, jewelry, automotive and B2B. Ten categories, ten playbooks.",
  alternates: { canonical: "https://dazzlecommerce.com/industries/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/industries/",
    siteName: "Dazzle Commerce",
    title: "Industries We Serve | eCommerce Agency by Category",
    description:
      "eCommerce agency work by industry: fashion, beauty, wellness, home, electronics, food, sports, jewelry, automotive and B2B. Ten categories, ten playbooks.",
    modifiedTime: "2026-09-04T06:21:23-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries We Serve | eCommerce Agency by Category",
    description:
      "eCommerce agency work by industry: fashion, beauty, wellness, home, electronics, food, sports, jewelry, automotive and B2B. Ten categories, ten playbooks.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Do you only work with the industries listed here?",
    a: "These are where our experience is deepest, but the list is descriptive rather than exclusive. What we will not do is take on a regulated or highly technical category where we cannot get to competence quickly enough to justify the fee — we have turned down medical devices and firearms for exactly that reason.",
  },
  {
    q: "How does industry experience actually change what you do?",
    a: "Mainly in what we do first and what we refuse to do. In apparel we will push size and fit content before touching ad spend because returns dominate contribution margin. In electronics we will fix Buy Box and pricing before optimising creative. Generic agencies run the same sequence regardless, which is why the first ninety days so often disappoint.",
  },
  {
    q: "We are in a niche category. Is that a problem?",
    a: "Usually the opposite. Niche categories tend to have less sophisticated competition and clearer search intent. What we will do is spend longer in discovery talking to your customers and your sales team, because we will not have category benchmarks to lean on.",
  },
  {
    q: "Do you work with B2B as well as consumer brands?",
    a: "Yes, and B2B eCommerce is one of our faster-growing areas. Quote flows, tiered and customer-specific pricing, net terms, punch-out catalogs and multi-stakeholder buying cycles need genuinely different handling from D2C, and most consumer agencies are out of their depth with it.",
  },
  {
    q: "Can you share references in our specific industry?",
    a: "After the audit call, yes. We will introduce you to a client in your category at a comparable stage and we do not screen the conversation beforehand.",
  },
  {
    q: "What if we sell across several categories?",
    a: "Common for marketplace sellers and distributors. We segment by margin band and repeat behaviour rather than by category label, then build the channel plan around those segments. The catalog structure work usually pays for itself before the marketing does.",
  },
  {
    q: "What does a fashion and apparel eCommerce agency do differently?",
    a: "Returns are the whole game. Apparel eCommerce marketing that ignores a 30–40% return rate is optimising a number that does not reach the bank. We start with size and fit content, model diversity and per-SKU return reporting, then move to acquisition once contribution margin per order is actually known. After that it is creative volume for paid social and a markdown calendar built around season exit rather than panic.",
  },
  {
    q: "How is beauty and cosmetics eCommerce marketing different?",
    a: "Two constraints shape everything. Claims are regulated, so copy and creator briefs go through compliance before they go live — that is non-negotiable in cosmetics eCommerce marketing. And demand is ingredient-led and shade-specific, so search work targets formulation and concern terms rather than brand, and the on-site job is shade and skin-type matching. Replenishment cycles are predictable, which makes retention the highest-return channel in most beauty accounts.",
  },
  {
    q: "Do you handle high-consideration categories like jewelry and furniture?",
    a: "Yes, and they behave alike despite looking nothing alike. Jewelry and furniture eCommerce marketing both run on long consideration windows, high AOV and trust. That means retargeting measured in weeks rather than days, review and warranty signals placed where hesitation actually happens, financing presented early rather than at checkout, and — for furniture — freight, white-glove delivery and returns modelled into the margin before any spend decision.",
  },
  {
    q: "What about health supplements, food and beverage, and sports brands?",
    a: "All three are repeat-purchase categories, so we report on repeat rate and subscription economics ahead of first-order ROAS. Health eCommerce marketing carries claim compliance and, for supplements, subscription adherence work. Food eCommerce marketing adds perishability, batch and expiry handling, and shipping cost as a live constraint on basket design. Sports is the outlier of the three — demand is community and creator-led, so the creative engine matters more than the bidding strategy.",
  },
];

const heroStats = [
  { value: "10", label: "Core industries", sub: "Where our experience runs deepest" },
  { value: "100+", label: "Brands served", sub: "Across D2C and B2B" },
  { value: "12", label: "Marketplaces", sub: "Managed across categories" },
  { value: "$48M+", label: "GMV managed", sub: "Annualized across all verticals" },
];

type IndustryCard = {
  icon: string;
  tile: string;
  name: string;
  href: string;
  body: string;
  bullets: string[];
  see: string;
};

const industries: IndustryCard[] = [
  {
    icon: "fa-solid fa-shirt",
    tile: "indx-tile-blue",
    name: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Built around the two things that decide profitability: size confidence and return rates. Fit guidance, merchandising by silhouette and season, and creative that refreshes fast enough to keep up with drops.",
    bullets: [
      "Size and fit content that measurably cuts returns",
      "Seasonal collection architecture for SEO",
      "Creator and UGC creative pipelines",
      "Full-price versus markdown margin modelling",
    ],
    see: "See our fashion & apparel work",
  },
  {
    icon: "fa-solid fa-pump-soap",
    tile: "indx-tile-purple",
    name: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Where claims are regulated and replenishment is everything. Shade and skin-type finders, ingredient-led content, and subscription mechanics that survive a crowded inbox.",
    bullets: [
      "Compliant claim and ingredient copy",
      "Shade, tone and concern-based finders",
      "Replenishment timing and subscription flows",
      "Sampling and bundle economics",
    ],
    see: "See our beauty & cosmetics work",
  },
  {
    icon: "fa-solid fa-heart-pulse",
    tile: "indx-tile-green",
    name: "Health & Supplements",
    href: "/health-wellness-ecommerce-agency/",
    body: "Supplement brands live or die on repeat rate and compliance. Subscription-first funnels, adherence education, and advertising that stays inside platform policy.",
    bullets: [
      "Subscription offer design and pricing",
      "Adherence and replenishment email flows",
      "Platform-compliant ad copy and claims",
      "Cohort LTV and payback modelling",
    ],
    see: "See our health & wellness work",
  },
  {
    icon: "fa-solid fa-tv",
    tile: "indx-tile-orange",
    name: "Consumer Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "A marketplace-dominated, price-transparent category. Buy Box defence, spec-led content and comparison-intent search are where the margin is won.",
    bullets: [
      "Amazon Buy Box and pricing strategy",
      "Spec comparison and buying-guide content",
      "Warranty and bundle attach rates",
      "Marketplace and D2C price harmonisation",
    ],
    see: "See our electronics work",
  },
  {
    icon: "fa-solid fa-couch",
    tile: "indx-tile-blue",
    name: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "High AOV, long consideration and freight that can erase your margin. Room-scene merchandising, financing messaging and landed-cost-aware pricing.",
    bullets: [
      "High-AOV consideration nurture sequences",
      "Room and style collection architecture",
      "Freight, white-glove and returns modelling",
      "Financing and payment-plan conversion lift",
    ],
    see: "See our home & furniture work",
  },
  {
    icon: "fa-solid fa-gem",
    tile: "indx-tile-purple",
    name: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Built on trust signals and gifting cycles. Certification content, sizing confidence and a promotional calendar that respects how people actually buy gifts.",
    bullets: [
      "Trust, certification and provenance content",
      "Gifting calendar and occasion campaigns",
      "Ring and chain sizing tools",
      "High-consideration retargeting sequences",
    ],
    see: "See our jewelry work",
  },
  {
    icon: "fa-solid fa-dumbbell",
    tile: "indx-tile-green",
    name: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Driven by community and creator demand. Athlete and affiliate programmes, seasonal training cycles and durable content that ranks year after year.",
    bullets: [
      "Creator, athlete and affiliate programmes",
      "Training-cycle seasonal campaigns",
      "Technical product education content",
      "Community and loyalty mechanics",
    ],
    see: "See our sports & fitness work",
  },
  {
    icon: "fa-solid fa-utensils",
    tile: "indx-tile-orange",
    name: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Constrained by shelf life, cold chain and shipping cost. Bundle economics, subscription cadence and geographic targeting that keeps delivery viable.",
    bullets: [
      "Bundle and basket-size economics",
      "Subscription cadence and pause management",
      "Cold-chain and shipping-zone targeting",
      "Regulatory and labelling compliance",
    ],
    see: "See our food & beverage work",
  },
  {
    icon: "fa-solid fa-industry",
    tile: "indx-tile-blue",
    name: "B2B eCommerce",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "For manufacturers, distributors and wholesalers: quote flows, tiered pricing, net terms, account-level catalogs and long multi-stakeholder buying cycles.",
    bullets: [
      "Quote request and RFQ workflows",
      "Customer-specific pricing and catalogs",
      "Net terms and purchase-order handling",
      "ABM-style demand generation",
    ],
    see: "See our B2B & wholesale work",
  },
  {
    icon: "fa-solid fa-car",
    tile: "indx-tile-blue",
    name: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data, enormous catalogs and wrong-part returns. The most data-dependent category in eCommerce, handled as a data problem first.",
    bullets: [
      "Year, make, model and engine fitment data",
      "Catalogs of several hundred thousand SKUs",
      "Wrong-part returns attacked at the page level",
    ],
    see: "See our automotive work",
  },
];

const challenges = [
  {
    icon: "fa-solid fa-scale-balanced",
    tile: "indx-tile-blue",
    title: "Margin structures differ wildly",
    body: "A 78%-margin supplement and an 18%-margin electronics SKU cannot be advertised the same way. Bidding, discounting and free-shipping thresholds all have to be rebuilt around actual contribution per unit.",
  },
  {
    icon: "fa-solid fa-repeat",
    tile: "indx-tile-purple",
    title: "Repeat behaviour is category-specific",
    body: "Coffee reorders in five weeks, mattresses in eight years. Retention strategy that ignores natural repurchase intervals just annoys people into unsubscribing.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    tile: "indx-tile-orange",
    title: "Returns and logistics vary enormously",
    body: "Apparel returns at 25–40%, furniture carries freight and white-glove costs, food has a cold chain. Each changes what a profitable order looks like.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    tile: "indx-tile-green",
    title: "Compliance is not optional",
    body: "Supplement claims, cosmetic ingredient rules, food labelling and B2B tax handling constrain what you can say and automate. Getting it wrong costs accounts, not just conversions.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    tile: "indx-tile-blue",
    title: "Search intent looks different by category",
    body: "Electronics buyers compare specs, fashion buyers browse by occasion, B2B buyers search part numbers. The same keyword tool gives three different content strategies.",
  },
  {
    icon: "fa-solid fa-calendar-days",
    tile: "indx-tile-purple",
    title: "Seasonality is not one calendar",
    body: "Fitness peaks in January, jewelry in December, garden furniture in spring, B2B in fiscal quarters. Budget phasing has to follow your demand curve.",
  },
];

const steps = [
  {
    num: "01",
    title: "Category baseline",
    body: "We start from category benchmarks — conversion rate, AOV, return rate, repeat interval and typical CAC — so we know whether your numbers are a problem or just normal for your vertical.",
  },
  {
    num: "02",
    title: "Constraint mapping",
    body: "Margin, logistics, compliance and seasonality get mapped before any channel work. These constraints decide what is possible, so they shape the plan rather than surprise it.",
  },
  {
    num: "03",
    title: "Channel weighting",
    body: "Marketplace-heavy categories get different budget splits than brand-led ones. We weight channels to where your category’s demand actually lives.",
  },
  {
    num: "04",
    title: "Category-specific testing",
    body: "The test backlog is drawn from what moves the needle in your vertical — fit guidance in apparel, spec comparison in electronics, quote friction in B2B.",
  },
];

type PlatformTile = { brand: PlatformLogoKey; tile: string; name: string; sub: string };

const platformTiles: PlatformTile[] = [
  { brand: "shopify", tile: "indx-plat-shopify", name: "Shopify", sub: "Plus & standard" },
  { brand: "amazon", tile: "indx-plat-amazon", name: "Amazon", sub: "Seller & Vendor" },
  { brand: "woocommerce", tile: "indx-plat-woo", name: "WooCommerce", sub: "WordPress" },
  { brand: "walmart", tile: "indx-plat-walmart", name: "Walmart", sub: "Marketplace" },
  { brand: "ebay", tile: "indx-plat-ebay", name: "eBay", sub: "Stores & listings" },
  { brand: "etsy", tile: "indx-plat-etsy", name: "Etsy", sub: "Handmade & craft" },
];

const storyLines = [
  "Supplements: subscription-first funnel rebuild and a nine-email adherence flow lifted subscription rate 46% and cut blended CAC by 31%.",
  "Electronics: Buy Box recovery on 18 hero ASINs plus a portfolio bidding restructure grew Amazon sales 186% and cut TACoS 42%.",
  "Home & kitchen: a Magento to Shopify replatform with 4,100 tested redirects delivered 97% organic growth and zero rankings lost.",
];

const ctaNotes = ["Free 30-minute call", "No long-term contracts", "Actionable audit you keep"];

export default function IndustriesPage() {
  return (
    <>
      {/* 1. Hero (text-only) */}
      <section className="hero indx-page">
        <div className="container">
          <div className="indx-hero-inner">
            <h1>Category Strategy, Not a Recycled Playbook</h1>
            <p className="lead">
              A 78%-margin supplement brand and an 18%-margin electronics seller need genuinely
              different plans. We build around the constraints of your industry — margin,
              returns, compliance and seasonality — before we touch a single channel.
            </p>
            <div className="btn-row indx-hero-btns">
              <Link className="btn" href="/book-a-strategy-call/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get Free Strategy
                Call
              </Link>
              <Link className="btn btn-outline" href="/contact/">
                Talk to a Specialist{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1b. Hero stats */}
      <section className="section indx-page indx-stats">
        <div className="container">
          <div className="indx-stats-grid">
            {heroStats.map((s) => (
              <div className="indx-stat-card" key={s.label}>
                <strong>{s.value}</strong>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Industries grid */}
      <section className="section section-soft indx-page">
        <div className="container">
          <div className="indx-head">
            <Pill icon="fa-solid fa-layer-group" center>
              Industries We Serve
            </Pill>
            <h2>Ten categories we know properly</h2>
            <p className="lead">
              Each with its own constraints, benchmarks and list of things to fix first.
            </p>
          </div>
          <div className="indx-grid">
            {industries.map((c) => (
              <article className="indx-card" key={c.name}>
                <Link href={c.href} aria-label={c.name} tabIndex={-1}>
                  <span className={`indx-tile ${c.tile}`}>
                    <i className={c.icon} aria-hidden="true" />
                  </span>
                </Link>
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p>{c.body}</p>
                <ul className="check-list">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="indx-see">
                  <Link href={c.href}>{c.see}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Challenges */}
      <section className="section indx-page">
        <div className="container">
          <div className="indx-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              Industry-Specific eCommerce Challenges
            </Pill>
            <h2>Why generic strategies underperform</h2>
            <p className="lead">
              Six structural differences that make a one-size playbook expensive.
            </p>
          </div>
          <div className="indx-grid">
            {challenges.map((c) => (
              <article className="indx-card" key={c.title}>
                <span className={`indx-tile indx-tile-sm ${c.tile}`}>
                  <i className={c.icon} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we adapt */}
      <section className="section section-soft indx-page">
        <div className="container">
          <div className="indx-head">
            <Pill icon="fa-solid fa-sliders" center>
              How We Adapt Our Strategy
            </Pill>
            <h2>The same system, tuned to your category</h2>
            <p className="lead">Four adjustments we make before any channel work begins.</p>
          </div>
          <div className="indx-steps-grid">
            {steps.map((s) => (
              <article className="indx-step-card" key={s.num}>
                <span className="indx-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Platforms & channels */}
      <section className="section indx-page">
        <div className="container">
          <div className="indx-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              Platforms &amp; Channels We Work With
            </Pill>
            <h2>Wherever your category’s demand actually lives</h2>
            <p className="lead">
              Some categories are marketplace-dominated, others are brand-led. The channel mix
              should follow the demand, not the agency’s preference.
            </p>
          </div>
          <div className="indx-plat-grid">
            {platformTiles.map((t) => (
              <div className="indx-plat-tile" key={t.name}>
                <span className={`indx-plat-logo ${t.tile}`}>
                  <PlatformLogo brand={t.brand} size={40} />
                </span>
                <h3>{t.name}</h3>
                <p>{t.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Success stories */}
      <section className="section section-soft indx-page indx-stories">
        <div className="container">
          <div className="indx-stories-grid">
            <div>
              <div className="indx-stories-head">
                <Pill icon="fa-solid fa-award">Industry Success Stories</Pill>
                <h2>Category constraints, solved</h2>
                <p className="lead">
                  Three examples of what industry-specific work looks like in practice.
                </p>
              </div>
              <ul className="check-list">
                {storyLines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="btn-row indx-stories-btns">
                <Link className="btn" href="/case-studies/">
                  Read the full case studies{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link className="btn btn-outline" href="/contact/">
                  Talk about your category{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="indx-stories-img">
              <Image
                src="/images/indx-stories.webp"
                alt="Retail products merchandised across multiple eCommerce categories"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="section indx-page">
        <div className="container">
          <div className="indx-head">
            <Pill icon="fa-solid fa-circle-question" center>
              Industries FAQs
            </Pill>
            <h2>Category questions we get asked most</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="section indx-page final-cta-blue indx-cta">
        <div className="container">
          <h2>Tell us about your category</h2>
          <p className="lead">
            Book a free strategy call and we will benchmark you against your vertical —
            conversion rate, AOV, return rate, repeat interval and CAC — then tell you which
            numbers are genuinely a problem.
          </p>
          <div className="btn-row indx-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book Your Free
              Strategy Call
            </Link>
            <Link
              className="btn"
              href="/services/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              Explore Our Services{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <ul className="indx-cta-notes">
            {ctaNotes.map((n) => (
              <li key={n}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" /> {n}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Agency Australia | Dazzle Commerce",
  description:
    "eCommerce agency for Australian brands - the national picture on marketplaces, freight and demand. City-level work starts with our Sydney page.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-australia/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-australia/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Agency Australia | Dazzle Commerce",
    description:
      "eCommerce agency for Australian brands - the national picture on marketplaces, freight and demand. City-level work starts with our Sydney page.",
    modifiedTime: "2026-09-04T13:17:19-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Agency Australia | Dazzle Commerce",
    description:
      "eCommerce agency for Australian brands - the national picture on marketplaces, freight and demand. City-level work starts with our Sydney page.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const heroChecks = [
  "One team across store, marketplaces, paid media and retention",
  "Delivery experience treated as a growth channel, not a cost line",
  "Mobile-first buying behaviour built into merchandising and checkout",
  "Reporting tied to contribution margin after freight and returns",
];

const heroStats = [
  { value: "5", label: "Metro markets", icon: "fa-solid fa-globe" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const journeySteps = [
  "Discover",
  "Research",
  "Compare",
  "Purchase",
  "Delivery",
  "Experience",
  "Repeat",
];

const journeyCards = [
  {
    img: "/images/aus-journey-discover.webp",
    alt: "Shopper using a smartphone while holding a payment card",
    eyebrow: "DISCOVER",
    title: "Discovery is overwhelmingly mobile",
    body: "Social feeds, creators and search seed demand, almost entirely on phones. We plan discovery on incrementality rather than last-click credit, and we design for the small screen first.",
  },
  {
    img: "/images/aus-journey-research.webp",
    alt: "Shopper comparing products on a laptop with a payment card at home",
    eyebrow: "RESEARCH & COMPARE",
    title: "Delivery time enters the comparison early",
    body: "Australian shoppers check whether a parcel arrives in days or weeks before they check the price twice. Being specific about transit time by state converts better than a vague national promise.",
  },
  {
    img: "/images/aus-journey-delivery.webp",
    alt: "Courier delivering a parcel to a customer at home",
    eyebrow: "DELIVERY & REPEAT",
    title: "The delivery decides the second order",
    body: "Tracking quality, packaging and a painless return are what turn a first purchase into a habit. We treat post-purchase as a retention channel with its own targets.",
  },
];

const marketCards: {
  img: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: ReactNode;
}[] = [
  {
    img: "/images/aus-market-sydney.webp",
    alt: "Aerial cityscape of Sydney where Australian demand is concentrated",
    eyebrow: "GEOGRAPHIC DISTRIBUTION",
    title: "Demand is metro-concentrated",
    body: (
      <>
        A large majority of orders come from a handful of metropolitan areas.
        Targeting, delivery promises and inventory placement should all
        reflect that rather than spreading evenly across the continent. Our{" "}
        <Link href="/ecommerce-agency-sydney/">Sydney eCommerce agency</Link>{" "}
        page covers the largest of them in detail.
      </>
    ),
  },
  {
    img: "/images/aus-market-distance.webp",
    alt: "Freight truck crossing a vast landscape under a dramatic sky",
    eyebrow: "DISTANCE",
    title: "Regional and remote costs real money",
    body: "Serving regional and remote addresses on the same flat rate as metro is the most common margin leak we find. We build zone logic that keeps the promise honest and the economics intact.",
  },
  {
    img: "/images/aus-market-mobile.webp",
    alt: "Smartphone resting on a miniature shopping trolley",
    eyebrow: "MOBILE COMMERCE",
    title: "Mobile is the primary store",
    body: "Most Australian sessions and a majority of orders happen on a phone. Merchandising, imagery, filters and checkout are designed for that screen first, not adapted to it afterwards.",
  },
  {
    img: "/images/aus-market-channel.webp",
    alt: "Outdoor retail display of fashion clothing",
    eyebrow: "CHANNEL MIX",
    title: "DTC versus marketplaces",
    body: "Marketplaces buy you reach and speed; your own store buys you margin and data. Which should lead depends on your category and your freight profile, and we model both before recommending one.",
  },
  {
    img: "/images/aus-market-expectations.webp",
    alt: "Parcels stacked at a residential front door",
    eyebrow: "EXPECTATIONS",
    title: "Customer expectations keep rising",
    body: "Free shipping thresholds, tracking quality and return ease are all compared against the largest players. We set a promise you can hold rather than one you have to apologise for.",
  },
  {
    img: "/images/aus-market-acquisition.webp",
    alt: "Marketer reviewing a performance bar chart on a tablet",
    eyebrow: "ACQUISITION ECONOMICS",
    title: "Acquisition economics in a smaller pool",
    body: "A smaller audience means frequency builds faster and creative fatigues sooner. Budget is set against contribution margin and refreshed on a creative cadence rather than left to run.",
  },
];

const industries = [
  {
    img: "/images/aus-ind-fashion.webp",
    alt: "Rails of colourful garments in a fashion boutique",
    title: "Fashion & Apparel",
    href: "/fashion-ecommerce-agency/",
    body: "Fit, returns and seasonal merchandising.",
  },
  {
    img: "/images/aus-ind-beauty.webp",
    alt: "Shelves stocked with skincare and cosmetics products",
    title: "Beauty & Cosmetics",
    href: "/beauty-ecommerce-agency/",
    body: "Shade matching, routines and replenishment.",
  },
  {
    img: "/images/aus-ind-health.webp",
    alt: "A row of supplement and vitamin bottles on a shelf",
    title: "Health & Wellness",
    href: "/health-wellness-ecommerce-agency/",
    body: "Subscriptions, trust and claim compliance.",
  },
  {
    img: "/images/aus-ind-home.webp",
    alt: "A modern living room furnished around a large window",
    title: "Home & Furniture",
    href: "/home-furniture-ecommerce-agency/",
    body: "Considered purchases and bulky delivery.",
  },
  {
    img: "/images/aus-ind-electronics.webp",
    alt: "A retail display of headphones, audio devices and a speaker",
    title: "Electronics",
    href: "/electronics-ecommerce-agency/",
    body: "Specifications, comparison and warranty.",
  },
  {
    img: "/images/aus-ind-food.webp",
    alt: "Bags of roasted coffee lined up on a shelf",
    title: "Food & Beverage",
    href: "/food-beverage-ecommerce-agency/",
    body: "Freshness, shipping constraints and repeat.",
  },
  {
    img: "/images/aus-ind-sports.webp",
    alt: "A group training together in a gym",
    title: "Sports & Fitness",
    href: "/sports-fitness-ecommerce-agency/",
    body: "Goal-led discovery and community.",
  },
  {
    img: "/images/aus-ind-jewelry.webp",
    alt: "A jewellery display case filled with rings and necklaces",
    title: "Jewelry & Accessories",
    href: "/jewelry-ecommerce-agency/",
    body: "Gifting peaks and craftsmanship storytelling.",
  },
  {
    img: "/images/aus-ind-auto.webp",
    alt: "A mechanic inspecting a car engine in a workshop",
    title: "Automotive & Parts",
    href: "/automotive-ecommerce-agency/",
    body: "Fitment data and catalogue accuracy.",
  },
  {
    img: "/images/aus-ind-b2b.webp",
    alt: "A forklift moving pallets through a distribution warehouse",
    title: "B2B & Wholesale",
    href: "/b2b-wholesale-ecommerce-agency/",
    body: "Account pricing and reorder workflows.",
  },
];

const expansionCards = [
  {
    img: "/images/aus-exp-inbound.webp",
    alt: "Urban harbour with cargo ships at berth",
    eyebrow: "INBOUND",
    title: "Entering the Australian market",
    body: "For overseas brands, Australia is an English-language market with high online adoption and less category saturation than the US or UK. The friction is freight: whether stock sits locally decides whether the promise is competitive.",
    bullets: [
      "Australian 3PL versus shipping cross-border per order",
      "GST treatment and duty-inclusive pricing at checkout",
      "Marketplace account structure alongside a local storefront",
    ],
    links: [
      { label: "Marketplace management", href: "/marketplace-management-marketing/" },
      { label: "eCommerce management", href: "/ecommerce-management/" },
    ],
  },
  {
    img: "/images/aus-exp-outbound.webp",
    alt: "Cargo ship in a port harbour ready for export",
    eyebrow: "OUTBOUND",
    title: "Growing beyond Australia",
    body: "For Australian brands with proven domestic demand, the next market should be chosen on landed cost and channel fit rather than on familiarity. We size the opportunity before you commit inventory.",
    bullets: [
      "The United States and United Kingdom where language and category fit are strong",
      "New Zealand and Asia Pacific where freight lanes are shorter",
      "The Gulf and wider Europe where marketplaces can lead the entry",
    ],
    links: [
      { label: "eCommerce agency USA", href: "/ecommerce-agency-usa/" },
      { label: "eCommerce agency UK", href: "/ecommerce-agency-uk/" },
      { label: "Southeast Asia", href: "/international-ecommerce-expansion/" },
      { label: "Asia Pacific", href: "/international-ecommerce-expansion/" },
      { label: "All markets we serve", href: "/locations-we-serve/" },
    ],
  },
];

const insights = [
  {
    img: "/images/aus-insight-conversion.webp",
    alt: "Close-up of a shopper typing on a laptop holding a payment card",
    eyebrow: "CONVERSION",
    title: "An honest delivery window beats a fast one",
    body: "Quoting three to five days and hitting it outperforms quoting two and missing. Accuracy converts, and it removes the support load that a missed promise creates.",
  },
  {
    img: "/images/aus-insight-retention.webp",
    alt: "Customer unpacking an online order in an apartment",
    eyebrow: "RETENTION",
    title: "Post-delivery is the cheapest retention channel",
    body: "The window right after a parcel lands is the highest-intent moment a customer will give you. Most brands spend it sending a review request and nothing else.",
  },
  {
    img: "/images/aus-insight-strategy.webp",
    alt: "Team reviewing eCommerce performance in an office meeting",
    eyebrow: "STRATEGY",
    title: "Creative fatigues faster in a small market",
    body: "Frequency builds quickly against an audience this size. Production cadence ends up mattering more than production budget.",
  },
];

export default function AustraliaAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero aus-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Australia</Pill>
              <h1>eCommerce Agency for Brands Selling Across Australia</h1>
              <p className="lead">
                We run eCommerce management and marketing for Australian
                brands — your own storefront, Amazon, eBay and the
                marketplace stack. This page is the national picture: see{" "}
                <Link href="/services/">all nine service lines</Link> for
                the full method, or go straight to the city pages for{" "}
                <Link href="/ecommerce-agency-sydney/">Sydney</Link>,{" "}
                <Link href="/ecommerce-agency-melbourne/">Melbourne</Link>{" "}
                and{" "}
                <Link href="/ecommerce-agency-brisbane/">Brisbane</Link>.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row aus-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book an Australia growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="aus-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/aus-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="aus-hero-stats">
                {heroStats.map((s) => (
                  <div className="aus-hero-stat" key={s.label}>
                    <span className="aus-hero-stat-icon">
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

      {/* 2. Buying Journey */}
      <section className="section section-soft aus-page">
        <div className="container">
          <div className="aus-head">
            <Pill icon="fa-solid fa-store" center>
              Buying journey
            </Pill>
            <h2>How Australian shoppers actually decide</h2>
            <p className="lead">
              Delivery time is checked earlier here than in most markets, and
              it is checked on a phone.
            </p>
          </div>
          <div className="aus-flow">
            {journeySteps.map((s) => (
              <h4 className="aus-flow-step" key={s}>
                {s}
              </h4>
            ))}
          </div>
          <div className="aus-journey-grid">
            {journeyCards.map((c) => (
              <article className="aus-card" key={c.title}>
                <Image
                  className="aus-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aus-card-eyebrow">{c.eyebrow}</h4>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Australian Market */}
      <section className="section aus-page">
        <div className="container">
          <div className="aus-head">
            <Pill icon="fa-solid fa-map-location-dot" center>
              The Australian market
            </Pill>
            <h2>Growing across the Australian eCommerce market</h2>
            <p className="lead">
              Six things a plan built for Australia has to get right that a
              generic international plan will not.
            </p>
          </div>
          <div className="aus-market-grid">
            {marketCards.map((c) => (
              <article className="aus-card" key={c.title}>
                <Image
                  className="aus-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aus-card-eyebrow">{c.eyebrow}</h4>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries */}
      <section className="section aus-page">
        <div className="container">
          <div className="aus-head">
            <Pill icon="fa-solid fa-headset" center>
              Industries
            </Pill>
            <h2>Categories we help grow in Australia</h2>
            <p className="lead">
              Category economics differ more than channel tactics do. Each of
              these has a dedicated practice page with the full method.
            </p>
          </div>
          <div className="aus-industry-grid">
            {industries.map((i) => (
              <article className="aus-industry-card" key={i.title}>
                <Image
                  className="aus-industry-img"
                  src={i.img}
                  alt={i.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={i.href}>{i.title}</Link>
                </h3>
                <p>{i.body}</p>
              </article>
            ))}
          </div>
          <p className="aus-closing">
            Not listed? The framework still applies — see all{" "}
            <Link href="/industries/">industries we work with</Link>.
          </p>
        </div>
      </section>

      {/* 5. Market Expansion */}
      <section className="section aus-page">
        <div className="container">
          <div className="aus-head">
            <Pill icon="fa-solid fa-cubes-stacked" center>
              Market expansion
            </Pill>
            <h2>Entering Australia, or growing out of it</h2>
            <p className="lead">
              Cross-border works in both directions. The constraint is almost
              always freight economics and transit time rather than demand.
            </p>
          </div>
          <div className="aus-exp-grid">
            {expansionCards.map((c) => (
              <article className="aus-card" key={c.title}>
                <Image
                  className="aus-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aus-card-eyebrow">{c.eyebrow}</h4>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="check-list check-list-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="aus-exp-links">
                  {c.links.map((l) => (
                    <p key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Market Insights */}
      <section className="section aus-page">
        <div className="container">
          <div className="aus-head">
            <Pill icon="fa-solid fa-book-open" center>
              Market insights
            </Pill>
            <h2>What we are seeing in Australia right now</h2>
            <p className="lead">
              Short reads from the accounts we run, updated as the market
              moves.
            </p>
          </div>
          <div className="aus-insight-grid">
            {insights.map((c) => (
              <article className="aus-insight-card" key={c.title}>
                <Image
                  className="aus-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="aus-card-eyebrow">{c.eyebrow}</h4>
                <h3>
                  <Link href="/blog/">{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="btn-row aus-insight-btns">
            <Link className="btn btn-white" href="/blog/">
              Read the blog{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="section aus-page final-cta-blue aus-cta">
        <div className="container">
          <h2>Ready to grow properly in Australia?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and what your
            freight profile looks like. We will come back with an honest read
            on what is fixable first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book an Australia growth call
            </Link>
            <Link className="btn" href="/pricing/">
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

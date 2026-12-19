import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce SEO London | eCommerce Agency | Dazzle Commerce",
  description:
    "eCommerce SEO agency in London running search, Shopify development, marketplaces, PPC, CRO and retention for established UK brands. Book a growth call.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-london/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-london/",
    siteName: "Dazzle Commerce",
    title: "eCommerce SEO London | eCommerce Agency | Dazzle Commerce",
    description:
      "eCommerce SEO agency in London running search, Shopify development, marketplaces, PPC, CRO and retention for established UK brands. Book a growth call.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce SEO London | eCommerce Agency | Dazzle Commerce",
    description:
      "eCommerce SEO agency in London running search, Shopify development, marketplaces, PPC, CRO and retention for established UK brands. Book a growth call.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "Why invest in eCommerce SEO when paid search works?",
    a: (
      <>
        Because London is the most expensive auction in the country and paid
        cost only goes up. Earned search is the one channel where the cost per
        order falls as the asset matures. We run both — paid as the floor,
        earned as the ceiling — and report them against one blended target.
        The method is on the{" "}
        <Link href="/ecommerce-seo/">eCommerce SEO page</Link>.
      </>
    ),
  },
  {
    q: "Should we lead with our own store or with marketplaces?",
    a: (
      <>
        It depends on your category and margin profile. Marketplaces buy reach
        and speed; your own store buys margin and data. We model both before
        recommending one — see{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "Do you work with overseas brands entering the UK through London?",
    a: "Yes. The first decision is whether stock sits in the UK, because that single choice usually decides whether your delivery promise is competitive. Everything else follows from it.",
  },
  {
    q: "Is Amazon worth it for a London brand?",
    a: (
      <>
        For most categories yes, and eBay still outperforms it in a few. It
        depends on your catalogue and margins. See the{" "}
        <Link href="/amazon-agency/">Amazon</Link> and{" "}
        <Link href="/ebay-store-management/">eBay</Link> pages for how each
        engagement is scoped.
      </>
    ),
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        on the store side, and the major marketplaces on the channel side.
        Each has its own <Link href="/platforms/">platform page</Link> with
        the detail.
      </>
    ),
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Most of our London clients are established brands doing meaningful volume who have outgrown a single-channel setup. We are a poor fit for pre-launch brands with no demand signal yet.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainer-based, scoped to the channels and service lines in play, with
        a clear list of what is included. Indicative ranges are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Conversion, listing and merchandising fixes usually move within weeks. Earned search in a market as contested as London builds over two to three quarters, and retention compounds behind it. We set a timeline per workstream rather than promising one blended date.",
  },
];

const heroChecks = [
  "One team across search, store, marketplaces, paid media and retention",
  "Delivery and returns treated as growth channels, not cost lines",
  "Same-day and locker collection used as the advantage London actually gives you",
  "Reporting tied to contribution margin after delivery and returns",
];

const heroStats = [
  { value: "27%", label: "UK retail online", icon: "fa-solid fa-globe" },
  { value: "9", label: "Service lines", icon: "fa-solid fa-store" },
  {
    value: "10",
    label: "Industry practices",
    icon: "fa-solid fa-chart-column",
  },
];

const marketStats = [
  {
    value: "27.3%",
    label: "Online retail share",
    sub: "UK, April 2026, ONS",
  },
  {
    value: "1 in 3",
    label: "Orders returned",
    sub: "Against roughly 9% in store",
  },
  {
    value: "77%",
    label: "Check returns first",
    sub: "Before they buy at all",
  },
  {
    value: "Oct-Dec",
    label: "Peak trading",
    sub: "Black Friday decides the year",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "Online is 27.3% of all UK retail as at April 2026, against 19.2% in 2019",
      "Roughly £2.8 billion of online retail spend a week, on ONS figures",
      "Delivery density that makes same-day and next-day realistic rather than aspirational",
      "Out-of-home collection growing fast, with locker volumes up 39% year on year",
      "A marketplace layer that gives new brands early distribution",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "The highest acquisition costs in the country, in the most contested auctions",
      "Around one in three online orders returned, against roughly 9% in store",
      "Fashion return rates running between 25% and 40% depending on category",
      "Failed first-attempt deliveries, which cost UK retailers an estimated £1.6 billion a year",
      "Expectations set by Amazon and the largest national retailers, not by your peers",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "Someone owning the catalogue, price architecture, promotional calendar and stock signals every week, across the storefront and every marketplace account you hold in the UK.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "One demand plan covering organic search, paid, marketplaces and lifecycle, with the budget set against contribution per order rather than channel-level ROAS.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Category, collection and product-page visibility for high-intent UK search, plus the technical work that keeps large catalogues indexable. This is where most London brands have the furthest to go and the most to gain.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost — in the most expensive auctions in the country, which is why we treat paid as the floor and earned as the ceiling.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue: PDP, cart, checkout, delivery choice and returns policy — which 77% of shoppers read before they buy at all.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Welcome, replenishment, winback and post-returns flows built around how often your category is actually re-bought — the metric that decides whether London acquisition costs are survivable.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Shopify, WooCommerce, BigCommerce and Adobe Commerce design and development — theme and template builds, integrations, Core Web Vitals and accessibility. Shopify development is the bulk of what London brands come to us for.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built so the product arrives looking like the listing — the cheapest returns reduction available to a UK brand.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across Amazon.co.uk, eBay and the marketplaces UK shoppers actually use.",
  },
];

const channels = [
  {
    img: "/images/lon-channel-store.webp",
    alt: "Business owner packing footwear for an online order",
    title: "Your own storefront",
    body: "Where the margin is, and the only channel whose customer data you own. We handle the platform, the merchandising, the checkout and the build work behind all three.",
    links: [
      { label: "Shopify", href: "/shopify-agency/" },
      { label: "WooCommerce", href: "/woocommerce-agency/" },
      { label: "BigCommerce", href: "/bigcommerce-agency/" },
      { label: "Adobe Commerce", href: "/adobe-commerce-agency/" },
      { label: "Wix", href: "/wix-agency/" },
      { label: "Squarespace", href: "/squarespace-agency/" },
    ],
  },
  {
    img: "/images/lon-channel-market.webp",
    alt: "Storage shelves full of boxes ready for marketplace fulfilment",
    title: "Marketplaces UK shoppers use",
    body: "Where a growing share of discovery and comparison happens, and where Amazon sets the delivery expectation your own store is judged against. Listing quality, buy-box health, retail media and account operations, run as an owned channel.",
    links: [
      { label: "Amazon.co.uk", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/lon-channel-acq.webp",
    alt: "Tablet showing an eCommerce web analytics dashboard",
    title: "Acquisition and retention",
    body: "What feeds the other two layers. In London the honest framing is that paid buys you volume at a known cost and earned search lowers that cost over time, so we fund both from one target.",
    links: [
      { label: "eCommerce SEO", href: "/ecommerce-seo/" },
      { label: "eCommerce PPC", href: "/ecommerce-ppc/" },
      { label: "CRO", href: "/conversion-rate-optimization/" },
      { label: "Email & retention", href: "/email-retention-marketing/" },
    ],
  },
];

const deliveryGroups = [
  {
    img: "/images/lon-delivery-promise.webp",
    alt: "Driver arranging parcels inside a delivery van",
    eyebrow: "THE PROMISE",
    title: "Setting a promise you can hold",
    body: "Carrier mix, dispatch cut-offs, zone-based thresholds and honest transit windows. An accurate two-to-three day promise outperforms an optimistic next-day one that fails, and failed first attempts cost UK retailers an estimated £1.6 billion a year.",
    bullets: [
      "Zone and weight-based thresholds instead of one flat national rate",
      "Realistic transit windows quoted by region rather than one UK-wide figure",
      "Locker and parcel-shop collection offered where the shopper prefers it",
      "Express and same-day options priced so they carry their own cost",
    ],
    links: [
      { label: "eCommerce management", href: "/ecommerce-management/" },
      { label: "CRO", href: "/conversion-rate-optimization/" },
    ],
  },
  {
    img: "/images/lon-delivery-experience.webp",
    alt: "Parcel left at a doorway marked fragile",
    eyebrow: "THE EXPERIENCE",
    title: "What happens after dispatch",
    body: "Tracking communication, packaging quality and how simple a return is are all measurable, all fixable, and all strongly correlated with whether a customer orders again. Two thirds of UK shoppers say they will not buy from a brand again after a bad return.",
    bullets: [
      "Proactive tracking updates rather than a bare carrier link",
      "Packaging that protects the product without inflating freight weight",
      "A returns policy priced deliberately — a third of the top 100 UK fashion retailers now charge",
      "Post-delivery flows that convert a good experience into a second order",
    ],
    links: [
      { label: "Email & retention", href: "/email-retention-marketing/" },
      { label: "Creative & content", href: "/ecommerce-creative-content/" },
    ],
  },
];

const steps: { num: string; title: string; body: ReactNode }[] = [
  {
    num: "01",
    title: "Understand",
    body: "We start with your margin structure after delivery and returns, your inventory reality and your current channel mix — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read of the store, the listings, the ad accounts, the lifecycle programme and the analytics — including whether Search Console and GA4 are telling you the truth. We report what is broken, what is wasted and what already works better than you think.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A ranked plan with an owner, a budget and an expected outcome against each line, ordered so the fastest margin recovery lands first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team working to a single calendar across store, marketplaces, media, creative and lifecycle — not five channel plans stapled together at the monthly meeting.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Weekly reallocation against contribution margin, with a monthly deep review that looks at cohorts rather than last month’s revenue line.",
  },
  {
    num: "06",
    title: "Scale",
    body: (
      <>
        The rest of the UK, then new channels and categories, added only once
        the London core is profitable and the operation can absorb them. Our
        wider{" "}
        <Link href="/ecommerce-agency-uk/">
          eCommerce agency work across the UK
        </Link>{" "}
        covers the national picture.
      </>
    ),
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-circle-check",
    title: "One accountable team",
    body: "Search, store, marketplaces, media, creative and lifecycle under one plan with one owner and one number.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-circle-check",
    title: "Delivery treated as strategy",
    body: "We plan carriers, thresholds, collection options and the post-purchase experience as growth levers, not as an operations afterthought.",
    bullets: [
      "Zone logic instead of one flat national rate",
      "Transit windows quoted honestly by region",
      "Post-delivery flows that earn the second order",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Margin-first reporting",
    body: "We report contribution margin after delivery and returns, not just revenue and ROAS.",
    bullets: [
      "Delivery and returns cost inside the numbers",
      "Cohort value by channel, region and first product",
      "Budget decisions defended with evidence",
    ],
  },
];

const cases = [
  {
    img: "/images/lon-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, United States, DTC plus marketplace",
    challenge:
      "One flat free-shipping threshold across the whole country. Long-haul orders on bulky products were losing money on exactly the range the ads pushed hardest.",
    strategy:
      "Rebuilt thresholds by zone and product weight, quoted realistic transit windows by region, then re-weighted paid spend toward the lanes where freight cost supported the promise.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Contribution margin recovered without losing volume, and delivery complaints fell once the promise matched what the carrier could do.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/lon-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, United Kingdom, subscription-led",
    challenge:
      "Acquisition cost rising faster than lifetime value, with churn concentrated in the second and third months of the subscription.",
    strategy:
      "Reworked onboarding and replenishment timing around actual consumption intervals, then rebuilt win-back around the real churn window.",
    services: "Email and retention marketing, CRO, creative, eCommerce marketing.",
    result:
      "Longer subscriber life meant acquisition budget could be raised rather than cut, and paid media stopped being the only growth lever.",
    metrics: [
      { value: "+29%", label: "Subscriber LTV" },
      { value: "-34%", label: "Month-3 churn" },
      { value: "+18%", label: "Revenue per email" },
    ],
  },
  {
    img: "/images/lon-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, Europe, marketplace-heavy",
    challenge:
      "Listings competing against the brand’s own resellers, with buy-box share falling and returns creeping up on one core model.",
    strategy:
      "Cleaned up catalogue and variation structure, enforced pricing policy, and rewrote listing content around the specification questions driving returns.",
    services: "Marketplace management, creative and content, eCommerce SEO.",
    result:
      "Buy-box share and organic marketplace rank both recovered, and the return rate on the problem model fell within a quarter.",
    metrics: [
      { value: "+44%", label: "Buy-box share" },
      { value: "-17%", label: "Return rate" },
      { value: "+26%", label: "Marketplace revenue" },
    ],
  },
];

export default function LondonAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero lon-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">
                London &amp; South East
              </Pill>
              <h1>eCommerce SEO London, Built to Earn Revenue</h1>
              <p className="lead">
                We are an eCommerce SEO agency in London running search, store
                and marketplace growth for brands based here — your own
                storefront first, then Amazon.co.uk, eBay and the marketplace
                layer around it. London is the most expensive place in the UK
                to buy traffic, which is exactly why earned search matters
                more here than anywhere else in the country.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row lon-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a London growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lon-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/lon-hero.webp"
                  alt="London skyline across the City financial district"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="lon-hero-stats">
                {heroStats.map((s) => (
                  <div className="lon-hero-stat" key={s.label}>
                    <span className="lon-hero-stat-icon">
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

      {/* 2. Market Opportunity */}
      <section className="section lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>The most expensive traffic in the UK, and the fastest delivery</h2>
            <p className="lead">
              A London base is an advantage most brands never actually use.
              You sit inside the densest buyer population in the UK, the only
              market where same-day and locker collection genuinely work at
              scale, and a media auction that prices accordingly. The brands
              that stall treat London as a postcode rather than a plan.
            </p>
          </div>
          <div className="lon-market-split">
            <div className="lon-market-lists">
              {oppGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="check-list check-list-blue">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="lon-market-img">
              <Image
                src="/images/lon-tower-bridge.webp"
                alt="Tower Bridge over the River Thames in London"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="lon-market-stats">
            {marketStats.map((s) => (
              <div className="lon-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>eCommerce SEO, Shopify Development and Growth in London</h2>
            <p className="lead">
              Nine service lines, from search and development through to
              marketplace management, each with a specialist page behind it.
              On this page they are the London view; follow any card for the
              full method.
            </p>
          </div>
          <div className="lon-service-grid">
            {services.map((s) => (
              <article className="lon-service-card" key={s.num}>
                <div className="lon-service-top">
                  <span className="lon-service-num">{s.num}</span>
                  <span className="lon-tile lon-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lon-closing">
            The same team runs all nine, so the delivery promise on the
            product page, the ad that drove the visit and the email that
            follows the order are never written by three different agencies.
            If Shopify is the whole question, our{" "}
            <Link href="/shopify-agency-london/">Shopify agency in London</Link>{" "}
            page covers store design, development, Shopify SEO and conversion
            work for London brands in full.
          </p>
        </div>
      </section>

      {/* 4. Channels */}
      <section className="section lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where London brands win revenue</h2>
            <p className="lead">
              A London brand is usually running three layers simultaneously,
              and in the UK the third one — Amazon — sets the delivery and
              returns expectation the other two get judged against. We plan
              them as one system.
            </p>
          </div>
          <div className="lon-channel-grid">
            {channels.map((c) => (
              <article className="lon-channel-card" key={c.title}>
                <Image
                  className="lon-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="lon-link-rows">
                  {c.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Delivery Experience */}
      <section className="section section-soft lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery experience
            </Pill>
            <h2>Same-day in London, lockers everywhere else</h2>
            <p className="lead">
              Inside London you can offer same-day or next-day and mean it,
              and you can offer locker or parcel-shop collection to the
              growing share of shoppers who prefer it. Locker volumes rose
              39% year on year and nearly one in five shoppers now prefer
              collection to a doorstep drop. Most brands never put either
              option in front of the customer.
            </p>
          </div>
          <div className="lon-deliv-grid">
            {deliveryGroups.map((g) => (
              <article className="lon-deliv-card" key={g.title}>
                <Image
                  className="lon-deliv-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="lon-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="lon-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="lon-closing">
            We do not run your warehouse. We do make sure the promise on the
            website matches what the warehouse can actually do.
          </p>
        </div>
      </section>

      {/* 6. How We Work */}
      <section className="section section-soft lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              Six steps, in this order, on every engagement. You always know
              which one you are in.
            </p>
          </div>
          <div className="lon-step-grid">
            {steps.map((s) => (
              <article className="lon-step-card" key={s.num}>
                <span className="lon-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="lon-closing">
            The senior people who scoped the work are the ones who do it. No
            handover to a junior pod once the contract is signed.
          </p>
        </div>
      </section>

      {/* 7. Why Us */}
      <section className="section lon-page">
        <div className="container">
          <div className="lon-why-split">
            <div className="lon-head lon-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why London brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="lon-why-img">
              <Image
                src="/images/lon-whyus.webp"
                alt="Business team meeting in a modern office"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="lon-why-grid">
            {whyCards.map((w) => (
              <article className="lon-why-card" key={w.title}>
                <span className="lon-tile lon-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <ul className="check-list check-list-blue">
                  {w.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="lon-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Results */}
      <section className="section lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements and the constraint that was actually holding
              growth back. The second is a UK brand; the other two are not,
              so read those for the pattern rather than the market.
            </p>
          </div>
          <div className="lon-case-grid">
            {cases.map((c) => (
              <article className="lon-case-card" key={c.name}>
                <Image
                  className="lon-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="lon-case-sub">{c.sub}</p>
                <div>
                  <p className="lon-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="lon-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="lon-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="lon-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="lon-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="lon-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row lon-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      <section className="section lon-page">
        <div className="container">
          <div className="lon-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions London brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section lon-page final-cta-blue lon-cta">
        <div className="container">
          <h2>Ready to grow your London brand properly?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and where your
            search visibility stands today. We will come back with an honest
            read on what is fixable first — and what is not worth doing at
            all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a London growth call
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

import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Web Design Brisbane | eCommerce Agency | Dazzle",
  description:
    "eCommerce web design and SEO for Brisbane and Queensland brands. Shopify builds, zone-based freight that protects margin, marketplace growth.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-brisbane/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-brisbane/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Web Design Brisbane | eCommerce Agency | Dazzle",
    description:
      "eCommerce web design and SEO for Brisbane and Queensland brands. Shopify builds, zone-based freight that protects margin, marketplace growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Web Design Brisbane | eCommerce Agency | Dazzle",
    description:
      "eCommerce web design and SEO for Brisbane and Queensland brands. Shopify builds, zone-based freight that protects margin, marketplace growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How should we handle shipping across such a large country?",
    a: "Thresholds set by zone and product weight instead of one flat national rule. Next-day through South East Queensland, realistic windows for the regional north and the Northern Territory. The single national free-shipping offer is the most expensive mistake we find on Queensland stores.",
  },
  {
    q: "Should we lead with our own store or with marketplaces?",
    a: (
      <>
        It turns on your category and your freight profile. Marketplaces buy
        reach and speed; your own store buys margin and customer data. We
        model both before recommending either — detail on{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "Do you work with overseas brands entering Australia through Brisbane?",
    a: "Yes, and the first question is whether stock sits in South East Queensland. That decision usually settles whether your delivery promise can compete, and everything else follows it.",
  },
  {
    q: "Is Amazon worth it for a Brisbane brand?",
    a: (
      <>
        For some categories yes; for others eBay still wins. It depends on
        catalogue and margin. The{" "}
        <Link href="/amazon-agency/">Amazon</Link> and{" "}
        <Link href="/ebay-store-management/">eBay</Link> pages explain how
        each is scoped.
      </>
    ),
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        on the store side, plus the major marketplaces. Each has its own{" "}
        <Link href="/platforms/">platform page</Link>.
      </>
    ),
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Mostly established Brisbane and Queensland brands already shipping real volume who have outgrown one channel. We are a poor fit for pre-launch brands with no demand signal to read.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainers scoped to the channels and service lines in play, with a
        written inclusion list. Indicative ranges are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Merchandising, listing and conversion work usually moves numbers within weeks. Earned search and retention build across quarters. We give an expectation per workstream rather than one blended promise.",
  },
];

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

const marketStats = [
  {
    value: "5",
    label: "Queensland metro share",
    sub: "Where most demand concentrates",
  },
  {
    value: "80%+",
    label: "Mobile sessions",
    sub: "Of national online spend",
  },
  {
    value: "3-4",
    label: "Channels per brand",
    sub: "Own store plus marketplaces",
  },
  {
    value: "Nov-Dec",
    label: "Peak trading",
    sub: "Compressed and decisive",
  },
];

const oppGroups = [
  {
    title: "Where the opportunity sits",
    items: [
      "Demand concentrated in a handful of metropolitan markets, so targeting is efficient",
      "High online adoption and comfort with buying from smaller brands",
      "Less category saturation than the US or UK in several verticals",
      "Strong mobile commerce behaviour, including social-led discovery",
      "A marketplace layer that gives new brands early distribution",
    ],
  },
  {
    title: "What makes it hard",
    items: [
      "Freight costs and transit times that punish flat national shipping offers",
      "Regional and remote deliveries that quietly erase margin",
      "A smaller domestic audience, so acquisition efficiency matters more",
      "Seasonality inverted relative to northern-hemisphere supply calendars",
      "Rising expectations set by the largest local and international players",
    ],
  },
];

const services = [
  {
    num: "01",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    icon: "fa-solid fa-store",
    body: "A named owner for the catalogue, pricing, promotions, stock signals and channel health, reviewed weekly rather than whenever something breaks.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "Search, social, marketplaces and email planned as one demand programme, with budget allocated against contribution margin instead of by channel convention.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Visibility on the collection and product pages Queensland shoppers land on, together with the crawl, speed and indexation work a large catalogue needs to hold position.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media held to one blended acquisition number across a trading year that does not have a real winter.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Testing concentrated on the pages that decide revenue: product page, cart, checkout, the shipping estimate and the returns terms shoppers check before committing.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Flows and segmentation aimed at repeat purchase rate and lifetime value. Open rate tells you the email arrived, not that it worked.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Web design and front-end build on Shopify, WooCommerce, BigCommerce and Adobe Commerce, carried through to Core Web Vitals and accessibility rather than signed off at the mockup.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Photography direction, listing imagery, A+ content, video and ad creative suited to categories that sell outdoors and year-round in this climate.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box position, retail media and the account housekeeping that keeps a Queensland seller account healthy.",
  },
];

const channels = [
  {
    img: "/images/bri-channel-store.webp",
    alt: "Business owner packing footwear for an online order",
    title: "Your own storefront",
    body: "Where the margin and the brand actually sit. We take the platform, the merchandising, the checkout experience and the build work behind all three.",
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
    img: "/images/bri-channel-market.webp",
    alt: "Storage shelves full of boxes ready for marketplace fulfilment",
    title: "Marketplaces Queensland shoppers use",
    body: "Increasingly where the comparison happens before anyone reaches your site. Run as an owned channel: content, buy-box, retail media, account hygiene.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/bri-channel-acq.webp",
    alt: "Tablet showing an eCommerce web analytics dashboard",
    title: "Acquisition and retention",
    body: "What supplies both. Search, paid, creative and lifecycle built as one plan against a single blended acquisition target.",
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
    img: "/images/bri-delivery-promise.webp",
    alt: "Driver arranging parcels inside a delivery van",
    eyebrow: "THE PROMISE",
    title: "Setting a promise you can hold",
    body: "Carrier choice, dispatch cut-offs, thresholds by zone and transit times quoted as they actually are. For far north Queensland an honest six days beats a hopeful three that fails more often than it lands.",
    bullets: [
      "Zone and weight-based thresholds instead of one flat national rate",
      "Realistic transit windows quoted per state and per postcode band",
      "Dispatch cut-offs and carrier mix matched to your order profile",
      "Express options priced so they carry their own cost",
    ],
    links: [
      { label: "eCommerce management", href: "/ecommerce-management/" },
      { label: "CRO", href: "/conversion-rate-optimization/" },
    ],
  },
  {
    img: "/images/bri-delivery-experience.webp",
    alt: "Parcel left at a doorway marked fragile",
    eyebrow: "THE EXPERIENCE",
    title: "What happens after dispatch",
    body: "Tracking updates, the state the parcel arrives in and how easy a return is can all be measured. They predict a second order better than most advertising does.",
    bullets: [
      "Proactive tracking updates rather than a bare carrier link",
      "Packaging that survives long transit without inflating freight weight",
      "Return routing that does not consume the margin on the original order",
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
    body: "We begin with margin after freight and returns, the stock you actually hold and the channels already producing — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A complete read of store, listings, paid accounts, lifecycle and analytics, reporting what is broken, what is wasted and what is already working better than you assumed.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A sequenced plan with named owners, budgets and expected results, ordered so the fastest margin recovery comes first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team across store, marketplaces, media, creative and lifecycle, working from a shared calendar instead of five disconnected channel plans.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and budget reallocation measured on contribution margin, with a weekly cadence and a deeper monthly review.",
  },
  {
    num: "06",
    title: "Scale",
    body: (
      <>
        Interstate first, then new channels and categories, and only once the
        Brisbane and Queensland base carries its own margin. The{" "}
        <Link href="/ecommerce-agency-australia/">
          national picture is on our Australia page
        </Link>
        , with <Link href="/ecommerce-agency-sydney/">Sydney</Link> and{" "}
        <Link href="/ecommerce-agency-melbourne/">Melbourne</Link> covered
        separately.
      </>
    ),
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "One accountable team",
    body: "Store, marketplaces, media, creative and lifecycle under one plan, with one person answerable for the result.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery treated as strategy",
    body: "Freight, thresholds and the post-purchase experience are treated here as growth levers, because in Queensland they decide margin more than creative does.",
    bullets: [
      "Zone logic instead of one flat national rate",
      "Transit windows quoted honestly by state",
      "Post-delivery flows that earn the second order",
    ],
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Margin-first reporting",
    body: "We report contribution margin after freight and returns, not just revenue and ROAS.",
    bullets: [
      "Freight and returns inside the numbers",
      "Cohort value by channel, state and first product",
      "Budget decisions defended with evidence",
    ],
  },
];

const cases = [
  {
    img: "/images/bri-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "One flat free-shipping threshold applied to every postcode. On bulky lines the regional and remote orders ran at a loss, and those were precisely the products the advertising pushed hardest.",
    strategy:
      "Thresholds rebuilt by zone and product weight, transit windows restated honestly state by state, and paid budget moved toward the corridors where freight cost actually supported the offer.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Contribution margin recovered with no loss of volume, and the delivery complaints stopped once the promise matched the carrier.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/bri-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
    challenge:
      "Acquisition cost climbing ahead of lifetime value, with the churn clustered in the second and third month of the subscription.",
    strategy:
      "Onboarding and replenishment timing rebuilt around real consumption intervals, and win-back moved onto the actual churn window.",
    services: "Email and retention marketing, CRO, creative, eCommerce marketing.",
    result:
      "Subscribers lasted longer, so acquisition budget could rise instead of being cut, and paid media stopped being the only lever.",
    metrics: [
      { value: "+29%", label: "Subscriber LTV" },
      { value: "-34%", label: "Month-3 churn" },
      { value: "+18%", label: "Revenue per email" },
    ],
  },
  {
    img: "/images/bri-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
    challenge:
      "Listings going head to head with the brand own resellers, buy-box share slipping and returns rising on a single core model.",
    strategy:
      "Catalogue and variation structure rebuilt, pricing policy enforced for the first time, and listing copy rewritten around the specification questions behind the returns.",
    services: "Marketplace management, creative and content, eCommerce SEO.",
    result:
      "Buy-box share and organic marketplace rank both came back, and returns on the problem model fell inside one quarter.",
    metrics: [
      { value: "+44%", label: "Buy-box share" },
      { value: "-17%", label: "Return rate" },
      { value: "+26%", label: "Marketplace revenue" },
    ],
  },
];

export default function BrisbaneAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero bri-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">
                Brisbane &amp; QLD
              </Pill>
              <h1>eCommerce Web Design Brisbane, Built to Ship Statewide</h1>
              <p className="lead">
                eCommerce web design Brisbane brands can ship statewide from,
                and the channels that make it profitable — storefront first,
                then Amazon.com.au, eBay and the marketplace layer.
                Queensland is the one state where freight geography shapes
                the whole plan, so that is where we start rather than where
                we end up.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row bri-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Brisbane growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="bri-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/bri-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="bri-hero-stats">
                {heroStats.map((s) => (
                  <div className="bri-hero-stat" key={s.label}>
                    <span className="bri-hero-stat-icon">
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
      <section className="section bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>A long city inside a very large state</h2>
            <p className="lead">
              Brisbane is not a radius, it is a corridor. Your buyers stretch
              from the Sunshine Coast down to the Gold Coast, and beyond them
              sits a state the size of several European countries. A store
              built on a single national shipping rule quietly loses money
              the further north an order comes from.
            </p>
          </div>
          <div className="bri-market-split">
            <div className="bri-market-lists">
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
            <div className="bri-market-img">
              <Image
                src="/images/bri-skyline.webp"
                alt="Brisbane skyline and the Brisbane River on a sunny day"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="bri-market-stats">
            {marketStats.map((s) => (
              <div className="bri-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>eCommerce Web Design and SEO Services in Brisbane</h2>
            <p className="lead">
              Nine service lines, each with a specialist page behind it.
              Framed here for Brisbane and Queensland; open any card for the
              full method.
            </p>
          </div>
          <div className="bri-service-grid">
            {services.map((s) => (
              <article className="bri-service-card" key={s.num}>
                <div className="bri-service-top">
                  <span className="bri-service-num">{s.num}</span>
                  <span className="bri-tile bri-tile-blue">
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
          <p className="bri-closing">
            One team holds the store, the advertising and the lifecycle, so
            the gaps between three separate suppliers never become your
            problem.
          </p>
        </div>
      </section>

      {/* 4. Channels */}
      <section className="section bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where Brisbane brands win revenue</h2>
            <p className="lead">
              Most Brisbane brands are running storefront, marketplace and
              paid media at once. Managed together they compound; managed
              separately they end up competing for the same order.
            </p>
          </div>
          <div className="bri-channel-grid">
            {channels.map((c) => (
              <article className="bri-channel-card" key={c.title}>
                <Image
                  className="bri-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="bri-link-rows">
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
      <section className="section section-soft bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery experience
            </Pill>
            <h2>Next-day down the corridor, honest windows up north</h2>
            <p className="lead">
              Down the South East Queensland corridor, from the Sunshine
              Coast to the Gold Coast, next-day is realistic and the Yatala
              and Acacia Ridge warehousing belt sits in the middle of it.
              North of Rockhampton the economics change completely, and the
              site should say so.
            </p>
          </div>
          <div className="bri-deliv-grid">
            {deliveryGroups.map((g) => (
              <article className="bri-deliv-card" key={g.title}>
                <Image
                  className="bri-deliv-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="bri-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="bri-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="bri-closing">
            We will not run your warehouse. We will make sure the site never
            promises a delivery window the carrier cannot hold.
          </p>
        </div>
      </section>

      {/* 6. How We Work */}
      <section className="section section-soft bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="bri-step-grid">
            {steps.map((s) => (
              <article className="bri-step-card" key={s.num}>
                <span className="bri-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="bri-closing">
            The senior people who scope the work are the senior people who do
            it. No quiet handover to a junior pod once the contract is
            signed.
          </p>
        </div>
      </section>

      {/* 7. Why Us */}
      <section className="section bri-page">
        <div className="container">
          <div className="bri-why-split">
            <div className="bri-head bri-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why Brisbane brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="bri-why-img">
              <Image
                src="/images/bri-whyus.webp"
                alt="Business team meeting in a modern office"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="bri-why-grid">
            {whyCards.map((w) => (
              <article className="bri-why-card" key={w.title}>
                <span className="bri-tile bri-tile-blue">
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
          <p className="bri-closing">
            Want to judge us properly? Read{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Results */}
      <section className="section bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements, and in each one the constraint that was
              really capping growth.
            </p>
          </div>
          <div className="bri-case-grid">
            {cases.map((c) => (
              <article className="bri-case-card" key={c.name}>
                <Image
                  className="bri-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="bri-case-sub">{c.sub}</p>
                <div>
                  <p className="bri-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="bri-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="bri-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="bri-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="bri-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="bri-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row bri-case-btns">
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
      <section className="section bri-page">
        <div className="container">
          <div className="bri-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Brisbane brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section bri-page final-cta-blue bri-cta">
        <div className="container">
          <h2>Ready to grow your Brisbane brand properly?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and where you ship
            from. You will get a straight read on what is worth fixing first
            — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Brisbane growth call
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

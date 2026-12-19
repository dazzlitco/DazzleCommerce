import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Website Design Sydney | eCommerce Agency | Dazzle",
  description:
    "eCommerce website design and Shopify development for Sydney brands, plus SEO, marketplace growth and same-day metro delivery done properly.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-sydney/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-sydney/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Website Design Sydney | eCommerce Agency | Dazzle",
    description:
      "eCommerce website design and Shopify development for Sydney brands, plus SEO, marketplace growth and same-day metro delivery done properly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Website Design Sydney | eCommerce Agency | Dazzle",
    description:
      "eCommerce website design and Shopify development for Sydney brands, plus SEO, marketplace growth and same-day metro delivery done properly.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How should we handle shipping across such a large country?",
    a: "Zone and weight-based thresholds rather than one national rule. Same-day inside the metro, honest transit windows for Perth and the regions. A flat national free-shipping offer is the most common margin leak we find on Sydney stores.",
  },
  {
    q: "Should we lead with our own store or with marketplaces?",
    a: (
      <>
        It depends on your category and freight profile. Marketplaces buy
        reach and speed; your own store buys margin and data. We model both
        before recommending one — see{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "Do you work with overseas brands entering Australia through Sydney?",
    a: "Yes. The first decision is whether stock sits locally, because that single choice usually decides whether your delivery promise is competitive. Everything else follows from it.",
  },
  {
    q: "Is Amazon worth it for a Sydney brand?",
    a: (
      <>
        For some categories yes, for others eBay still outperforms. It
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
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and
        Squarespace on the store side, and the major marketplaces on the
        channel side. Each has its own{" "}
        <Link href="/platforms/">platform page</Link> with the detail.
      </>
    ),
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Most of our Sydney clients are established brands doing meaningful volume who have outgrown a single-channel setup. We are a poor fit for pre-launch brands with no demand signal yet.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainer-based, scoped to the channels and service lines in play,
        with a clear list of what is included. Indicative ranges are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Merchandising, listing and conversion fixes usually move numbers within weeks. Earned search visibility and retention gains build over quarters. We set expectations per workstream rather than promising one blended timeline.",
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
    label: "Sydney metro share",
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
    body: "Day-to-day ownership of catalogue, pricing, promotions, inventory signals and channel health across every storefront you run from Sydney.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "A single demand plan across search, social, marketplaces and email, budgeted to contribution margin rather than channel silos.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Category, collection and product-page visibility for high-intent New South Wales search, plus the technical work that keeps large catalogues indexable.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Paid search, shopping, social and retail media managed against blended acquisition cost across states and seasons.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Research-led testing on the pages that carry your revenue: PDP, cart, checkout, delivery messaging and returns policy.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Lifecycle flows, segmentation and win-back built to raise repeat rate and lifetime value, not just open rate.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Shopify, WooCommerce, BigCommerce and Adobe Commerce design and development — theme and template builds, integrations, Core Web Vitals and accessibility. Shopify development is the bulk of what Sydney brands come to us for.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Product photography direction, listing imagery, A+ content, video and ad creative built to Sydney shopper expectations.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box health, retail media and account operations across the marketplaces Sydney shoppers actually use.",
  },
];

const channels = [
  {
    img: "/images/syd-channel-store.webp",
    alt: "Business owner packing footwear for an online order",
    title: "Your own storefront",
    body: "The margin channel and the place your brand story lives. We manage the platform, merchandising and checkout experience, and the development work behind it.",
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
    img: "/images/syd-channel-market.webp",
    alt: "Storage shelves full of boxes ready for marketplace fulfilment",
    title: "Marketplaces Sydney shoppers use",
    body: "Where a growing share of discovery and comparison happens. Listing quality, buy-box health, retail media and account operations, run as an owned channel.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/syd-channel-acq.webp",
    alt: "Tablet showing an eCommerce web analytics dashboard",
    title: "Acquisition and retention",
    body: "The demand engine that feeds both. Search, paid media, creative and lifecycle planned together against one blended acquisition target.",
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
    img: "/images/syd-delivery-promise.webp",
    alt: "Driver arranging parcels inside a delivery van",
    eyebrow: "THE PROMISE",
    title: "Setting a promise you can hold",
    body: "Carrier mix, dispatch cut-offs, zone-based thresholds and honest transit windows by state. An accurate three-to-five day promise outperforms an optimistic two-day one that fails a third of the time.",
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
    img: "/images/syd-delivery-experience.webp",
    alt: "Parcel left at a doorway marked fragile",
    eyebrow: "THE EXPERIENCE",
    title: "What happens after dispatch",
    body: "Tracking communication, packaging quality and how simple a return is are all measurable, all fixable, and all strongly correlated with whether a customer orders again.",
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
    body: "We start with your margin structure after freight and returns, your inventory reality and your current channel mix — not with a tactic list.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read of store, listings, paid accounts, lifecycle and analytics. We report what is broken, what is wasted and what is already working better than you think.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A prioritised plan with owners, budgets and expected outcomes, sequenced so the fastest margin recovery happens first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team delivering across store, marketplaces, media, creative and lifecycle, working to a shared calendar rather than separate channel plans.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Continuous testing and reallocation against contribution margin, with a weekly rhythm and a monthly deep review.",
  },
  {
    num: "06",
    title: "Scale",
    body: (
      <>
        Interstate, then new channels and categories, added only once the
        Sydney and New South Wales core is profitable and the operation can
        absorb them. Our wider{" "}
        <Link href="/ecommerce-agency-australia/">
          eCommerce agency work across Australia
        </Link>{" "}
        covers the national picture, with separate pages for{" "}
        <Link href="/ecommerce-agency-melbourne/">Melbourne</Link> and{" "}
        <Link href="/ecommerce-agency-brisbane/">Brisbane</Link>.
      </>
    ),
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "One accountable team",
    body: "Store, marketplaces, media, creative and lifecycle under a single plan and a single owner.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery treated as strategy",
    body: "We plan freight, thresholds and the post-purchase experience as growth levers, not as an operations afterthought.",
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
    img: "/images/syd-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "One flat free-shipping threshold applied to every postcode. Regional and remote orders on bulky products were losing money on exactly the range the ads pushed hardest.",
    strategy:
      "Rebuilt thresholds by zone and product weight, quoted realistic transit windows per state, then re-weighted paid spend toward the metro corridors where freight cost supported the promise.",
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
    img: "/images/syd-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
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
    img: "/images/syd-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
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

export default function SydneyAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero syd-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">
                Sydney &amp; NSW
              </Pill>
              <h1>eCommerce Website Design Sydney, Built to Sell</h1>
              <p className="lead">
                eCommerce website design Sydney brands can actually sell
                from, then the marketing that makes it pay — your own
                storefront first, then Amazon.com.au, eBay and the
                marketplace layer around it. Sydney holds the largest share
                of national online demand and sits closest to the
                warehousing corridor the rest of the country ships from.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row syd-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Sydney growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="syd-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/syd-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="syd-hero-stats">
                {heroStats.map((s) => (
                  <div className="syd-hero-stat" key={s.label}>
                    <span className="syd-hero-stat-icon">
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
      <section className="section syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>Half your revenue sits inside one metro</h2>
            <p className="lead">
              A Sydney base is an advantage most brands never actually use.
              You sit beside the Western Sydney fulfilment corridor, the
              densest concentration of buyers in the country, and a media
              market that prices accordingly. The brands that stall treat
              Sydney as a postcode rather than a plan.
            </p>
          </div>
          <div className="syd-market-split">
            <div className="syd-market-lists">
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
            <div className="syd-market-img">
              <Image
                src="/images/syd-skyline.webp"
                alt="Sydney harbour and the Opera House representing the Australian market"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="syd-market-stats">
            {marketStats.map((s) => (
              <div className="syd-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>eCommerce Web Design Sydney, Shopify Development and SEO</h2>
            <p className="lead">
              Nine service lines, from eCommerce web design Sydney brands
              actually convert on through to marketplace management, each
              with a specialist page behind it. On this page they are the
              Sydney view; follow any card for the full method.
            </p>
          </div>
          <div className="syd-service-grid">
            {services.map((s) => (
              <article className="syd-service-card" key={s.num}>
                <div className="syd-service-top">
                  <span className="syd-service-num">{s.num}</span>
                  <span className="syd-tile syd-tile-blue">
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
          <p className="syd-closing">
            Every service is delivered by the same team that owns your
            number, so nothing falls between store, ads and lifecycle.
          </p>
        </div>
      </section>

      {/* 4. Channels */}
      <section className="section syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where Sydney brands win revenue</h2>
            <p className="lead">
              Most Sydney brands run three layers at once. We keep them
              coordinated so they compound instead of cannibalising each
              other.
            </p>
          </div>
          <div className="syd-channel-grid">
            {channels.map((c) => (
              <article className="syd-channel-card" key={c.title}>
                <Image
                  className="syd-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="syd-link-rows">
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
      <section className="section section-soft syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery experience
            </Pill>
            <h2>Same-day in Sydney, honest windows everywhere else</h2>
            <p className="lead">
              Inside the Sydney metro you can offer same-day or next-day
              and mean it. That is a real conversion advantage over a
              competitor warehousing interstate, and most brands never put
              it in front of the customer.
            </p>
          </div>
          <div className="syd-deliv-grid">
            {deliveryGroups.map((g) => (
              <article className="syd-deliv-card" key={g.title}>
                <Image
                  className="syd-deliv-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="syd-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="syd-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="syd-closing">
            We do not run your warehouse. We do make sure the promise on
            the website matches what the warehouse can actually do.
          </p>
        </div>
      </section>

      {/* 6. How We Work */}
      <section className="section section-soft syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="syd-step-grid">
            {steps.map((s) => (
              <article className="syd-step-card" key={s.num}>
                <span className="syd-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="syd-closing">
            You get the same senior team through all six steps — no handover
            to a junior pod after the pitch.
          </p>
        </div>
      </section>

      {/* 7. Why Us */}
      <section className="section syd-page">
        <div className="container">
          <div className="syd-why-split">
            <div className="syd-head syd-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why we are the eCommerce agency Sydney brands choose</h2>
              <p className="lead">
                Three things clients tell us set us apart from every other
                eCommerce agency Sydney brands have tried.
              </p>
            </div>
            <div className="syd-why-img">
              <Image
                src="/images/syd-whyus.webp"
                alt="Business team meeting in a modern office"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="syd-why-grid">
            {whyCards.map((w) => (
              <article className="syd-why-card" key={w.title}>
                <span className="syd-tile syd-tile-blue">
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
          <p className="syd-closing">
            Ready to compare us properly? Start with{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Results */}
      <section className="section syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements with a New South Wales dimension, and the
              constraint that was actually holding growth back.
            </p>
          </div>
          <div className="syd-case-grid">
            {cases.map((c) => (
              <article className="syd-case-card" key={c.name}>
                <Image
                  className="syd-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="syd-case-sub">{c.sub}</p>
                <div>
                  <p className="syd-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="syd-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="syd-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="syd-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="syd-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="syd-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row syd-case-btns">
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
      <section className="section syd-page">
        <div className="container">
          <div className="syd-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Sydney brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section syd-page final-cta-blue syd-cta">
        <div className="container">
          <h2>Ready to grow your Sydney brand properly?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and what your
            freight profile looks like. We will come back with an honest
            read on what is fixable first — and what is not worth doing at
            all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Sydney growth call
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

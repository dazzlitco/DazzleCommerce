import "./page.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Website Design Melbourne | Dazzle Commerce",
  description:
    "eCommerce website design, build and SEO for Melbourne and Victorian brands. Shopify and BigCommerce builds, same-day metro delivery, marketplace growth.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-agency-melbourne/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-agency-melbourne/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Website Design Melbourne | Dazzle Commerce",
    description:
      "eCommerce website design, build and SEO for Melbourne and Victorian brands. Shopify and BigCommerce builds, same-day metro delivery, marketplace growth.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Website Design Melbourne | Dazzle Commerce",
    description:
      "eCommerce website design, build and SEO for Melbourne and Victorian brands. Shopify and BigCommerce builds, same-day metro delivery, marketplace growth.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How should we handle shipping across such a large country?",
    a: "Thresholds by zone and product weight instead of one national rule. Same-day across the Melbourne metro, realistic windows for Perth and the regions. The single flat free-shipping offer is the most reliable margin leak we find on Victorian stores.",
  },
  {
    q: "Should we lead with our own store or with marketplaces?",
    a: (
      <>
        That depends on your category and how you freight. Marketplaces buy
        you reach and speed; your own store buys margin and customer data. We
        model both before recommending either — detail on{" "}
        <Link href="/marketplace-management-marketing/">
          marketplace management
        </Link>
        .
      </>
    ),
  },
  {
    q: "Do you work with overseas brands entering Australia through Melbourne?",
    a: "Yes, and the first call is whether stock sits in Victoria. That one decision usually settles whether your delivery promise can compete locally, and the rest follows from it.",
  },
  {
    q: "Is Amazon worth it for a Melbourne brand?",
    a: (
      <>
        In some categories yes; in others eBay still does better. It comes
        down to your catalogue and your margins. The{" "}
        <Link href="/amazon-agency/">Amazon</Link> and{" "}
        <Link href="/ebay-store-management/">eBay</Link> pages set out how
        each is scoped.
      </>
    ),
  },
  {
    q: "Which platforms do you support?",
    a: (
      <>
        Shopify, WooCommerce, BigCommerce, Adobe Commerce, Wix and Squarespace
        for the store, plus the major marketplaces on the channel side. Each
        has its own{" "}
        <Link href="/platforms/">platform page</Link> with the detail.
      </>
    ),
  },
  {
    q: "What size of brand do you usually work with?",
    a: "Mostly established Melbourne and Victorian brands already doing real volume who have outgrown running one channel. We are a poor fit for pre-launch brands with no demand signal to work from.",
  },
  {
    q: "How is the work priced?",
    a: (
      <>
        Retainers, scoped to the channels and service lines actually in play,
        with a written list of what is included. Indicative ranges sit on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </>
    ),
  },
  {
    q: "How quickly do results show up?",
    a: "Merchandising, listing and conversion fixes tend to move numbers inside a few weeks. Earned search visibility and retention build over quarters. We set an expectation per workstream rather than quoting one blended timeline.",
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
    label: "Victoria metro share",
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
    body: "Someone owning the catalogue, the pricing, the promo calendar, the stock signals and channel health every week, instead of it landing on whoever has time.",
  },
  {
    num: "02",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    icon: "fa-solid fa-bullhorn",
    body: "One demand plan covering search, social, marketplaces and email, with the budget set against contribution margin instead of being split by channel habit.",
  },
  {
    num: "03",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    icon: "fa-solid fa-magnifying-glass",
    body: "Winning visibility on the collection and product pages Victorian shoppers actually land on, plus the crawl, speed and indexation work that large catalogues quietly need.",
  },
  {
    num: "04",
    title: "eCommerce PPC",
    href: "/ecommerce-ppc/",
    icon: "fa-solid fa-rectangle-ad",
    body: "Search, shopping, social and retail media run to a blended acquisition number that holds up across seasons rather than looking good channel by channel.",
  },
  {
    num: "05",
    title: "Conversion Rate Optimization",
    href: "/conversion-rate-optimization/",
    icon: "fa-solid fa-arrow-up-right-dots",
    body: "Structured testing on the pages that actually carry revenue — product page, cart, checkout, delivery messaging and the returns policy shoppers read before buying.",
  },
  {
    num: "06",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    icon: "fa-solid fa-envelope-open-text",
    body: "Flows and segments designed to lift repeat purchase rate and lifetime value. Open rate is a diagnostic, not a goal.",
  },
  {
    num: "07",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    icon: "fa-solid fa-code",
    body: "Design and front-end build on Shopify, WooCommerce, BigCommerce and Adobe Commerce, taken through to Core Web Vitals and accessibility rather than stopping at the visual.",
  },
  {
    num: "08",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    icon: "fa-solid fa-palette",
    body: "Photography direction, listing imagery, A+ content, video and ad creative made to the standard Melbourne shoppers are used to seeing from local brands.",
  },
  {
    num: "09",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    icon: "fa-solid fa-shop",
    body: "Listing quality, buy-box position, retail media and the day-to-day account admin across the channels Victorian shoppers compare on.",
  },
];

const channels = [
  {
    img: "/images/mel-channel-store.webp",
    alt: "Business owner packing footwear for an online order",
    title: "Your own storefront",
    body: "The channel where the margin and the brand actually live. We handle the platform, the merchandising, the checkout experience and the development work underneath it.",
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
    img: "/images/mel-channel-market.webp",
    alt: "Storage shelves full of boxes ready for marketplace fulfilment",
    title: "Marketplaces Melbourne shoppers use",
    body: "Increasingly where discovery and price comparison happen. Treated as an owned channel: content, buy-box, retail media and account hygiene.",
    links: [
      { label: "Amazon", href: "/amazon-agency/" },
      { label: "eBay", href: "/ebay-store-management/" },
      { label: "Etsy", href: "/etsy-shop-management/" },
      { label: "TikTok Shop", href: "/tiktok-shop-agency/" },
      { label: "All marketplaces", href: "/marketplace-management-marketing/" },
    ],
  },
  {
    img: "/images/mel-channel-acq.webp",
    alt: "Tablet showing an eCommerce web analytics dashboard",
    title: "Acquisition and retention",
    body: "What feeds both of the above. Search, paid, creative and lifecycle built as one plan against a single blended acquisition target.",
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
    img: "/images/mel-delivery-promise.webp",
    alt: "Driver arranging parcels inside a delivery van",
    eyebrow: "THE PROMISE",
    title: "Setting a promise you can hold",
    body: "Carrier selection, dispatch cut-offs, thresholds by zone and transit windows quoted as they really are. A reliable four-day promise converts better than a two-day one that misses once in three.",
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
    img: "/images/mel-delivery-experience.webp",
    alt: "Parcel left at a doorway marked fragile",
    eyebrow: "THE EXPERIENCE",
    title: "What happens after dispatch",
    body: "Tracking updates, how the parcel arrives and how painless a return is can all be measured and improved, and they predict the second order better than most campaigns do.",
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
    body: "The starting point is your margin after freight and returns, what stock you actually hold and which channels already work — not a list of tactics.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A full read across store, listings, paid accounts, lifecycle and analytics, reporting what is broken, what is being wasted and what is quietly already working.",
  },
  {
    num: "03",
    title: "Strategize",
    body: "A sequenced plan with named owners, budgets and expected outcomes, ordered so the quickest margin recovery lands first.",
  },
  {
    num: "04",
    title: "Execute",
    body: "One team across store, marketplaces, media, creative and lifecycle, working off a shared calendar rather than five separate channel plans.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Ongoing testing and budget reallocation judged on contribution margin, reviewed weekly with a deeper monthly read.",
  },
  {
    num: "06",
    title: "Scale",
    body: (
      <>
        Interstate first, then new channels and categories, and only once the
        Melbourne and Victorian base is genuinely profitable enough to absorb
        them. The{" "}
        <Link href="/ecommerce-agency-australia/">
          national picture sits on our Australia page
        </Link>
        , with <Link href="/ecommerce-agency-sydney/">Sydney</Link> and{" "}
        <Link href="/ecommerce-agency-brisbane/">Brisbane</Link> covered
        separately.
      </>
    ),
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-diagram-project",
    title: "One accountable team",
    body: "Store, marketplaces, media, creative and lifecycle under one plan with one person accountable for the number.",
    bullets: [
      "No finger-pointing between agencies",
      "One roadmap and one reporting pack",
      "Senior people on the account, not just the pitch",
    ],
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Delivery treated as strategy",
    body: "Freight, thresholds and what happens after checkout are treated as growth levers here, not as operational housekeeping.",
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
    img: "/images/mel-case-kitchenary.webp",
    alt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    sub: "Home and kitchen brand, DTC plus marketplace",
    challenge:
      "A single flat free-shipping threshold applied to every postcode in the country. On bulky lines, regional and remote orders were losing money — and those were exactly the products the ads pushed hardest.",
    strategy:
      "Thresholds rebuilt around zone and product weight, transit windows restated honestly by state, and paid budget shifted toward the metro corridors where the freight cost actually supported the offer.",
    services: "eCommerce management, PPC, CRO, marketplace management.",
    result:
      "Contribution margin came back without a drop in volume, and delivery complaints fell away once the promise matched what the carrier could really do.",
    metrics: [
      { value: "+38%", label: "Contribution margin" },
      { value: "-21%", label: "Blended CAC" },
      { value: "+12%", label: "Repeat rate" },
    ],
  },
  {
    img: "/images/mel-case-nutriblend.webp",
    alt: "Dazzle Commerce SEO team working through category page structure",
    name: "NutriBlend",
    href: "/nutriblend-supplements-retention-uk/",
    sub: "Supplements and wellness, subscription-led",
    challenge:
      "Acquisition cost climbing faster than lifetime value, with the churn bunched into months two and three of the subscription.",
    strategy:
      "Onboarding and replenishment timing rebuilt around how fast customers actually used the product, and win-back repositioned onto the real churn window.",
    services: "Email and retention marketing, CRO, creative, eCommerce marketing.",
    result:
      "Subscribers stayed longer, which meant the acquisition budget could go up rather than down, and paid media stopped carrying growth on its own.",
    metrics: [
      { value: "+29%", label: "Subscriber LTV" },
      { value: "-34%", label: "Month-3 churn" },
      { value: "+18%", label: "Revenue per email" },
    ],
  },
  {
    img: "/images/mel-case-vac.webp",
    alt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    name: "Vac & Vacuums",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    sub: "Consumer appliances, marketplace-heavy",
    challenge:
      "Listings in direct competition with the brand own resellers, buy-box share sliding and returns edging up on one core model.",
    strategy:
      "Catalogue and variation structure cleaned up, pricing policy actually enforced, and listing copy rewritten around the specification questions that were driving the returns.",
    services: "Marketplace management, creative and content, eCommerce SEO.",
    result:
      "Buy-box share and organic marketplace rank both recovered, and the return rate on the problem model dropped inside a quarter.",
    metrics: [
      { value: "+44%", label: "Buy-box share" },
      { value: "-17%", label: "Return rate" },
      { value: "+26%", label: "Marketplace revenue" },
    ],
  },
];

export default function MelbourneAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero mel-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">
                Melbourne &amp; VIC
              </Pill>
              <h1>eCommerce Website Design Melbourne, Built for Growth</h1>
              <p className="lead">
                eCommerce website design Melbourne brands can grow on, and
                the channels that make it pay — your own storefront first,
                then Amazon.com.au, eBay and the marketplace layer around it.
                Victoria packs more buyers into a short radius than anywhere
                else in the country, which makes the delivery promise easier
                to win and the build quality harder to hide.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row mel-hero-btns">
                <Link className="btn" href="/contact/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
                  Book a Melbourne growth call
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="mel-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/mel-hero.webp"
                  alt="Business owner packing online orders at a desk with a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="mel-hero-stats">
                {heroStats.map((s) => (
                  <div className="mel-hero-stat" key={s.label}>
                    <span className="mel-hero-stat-icon">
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
      <section className="section mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-globe" center>
              Market opportunity
            </Pill>
            <h2>A compact metro with national reach</h2>
            <p className="lead">
              Melbourne is where a disproportionate share of Australian
              retail is actually headquartered, and where the design and
              apparel talent sits. That cuts two ways: the standard for how
              a store looks and behaves is higher here, and the competition
              for the same shopper is tighter. A build that would pass in a
              thinner market gets found out in this one.
            </p>
          </div>
          <div className="mel-market-split">
            <div className="mel-market-lists">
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
            <div className="mel-market-img">
              <Image
                src="/images/mel-skyline.webp"
                alt="Melbourne skyline and Yarra River on a clear day"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="mel-market-stats">
            {marketStats.map((s) => (
              <div className="mel-market-stat" key={s.label}>
                <h3>{s.value}</h3>
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Run */}
      <section className="section section-soft mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What we run
            </Pill>
            <h2>eCommerce Web Design Melbourne, SEO and Shopify Development</h2>
            <p className="lead">
              Nine service lines, from eCommerce web design Melbourne
              shoppers convert on through to marketplace management, each
              with a specialist page behind it. Here they are framed for
              Melbourne; open any card for the full method.
            </p>
          </div>
          <div className="mel-service-grid">
            {services.map((s) => (
              <article className="mel-service-card" key={s.num}>
                <div className="mel-service-top">
                  <span className="mel-service-num">{s.num}</span>
                  <span className="mel-tile mel-tile-blue">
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
          <p className="mel-closing">
            The same team owns the store, the ads and the lifecycle, so
            nothing gets lost in the gaps between three suppliers.
          </p>
        </div>
      </section>

      {/* 4. Channels */}
      <section className="section mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-compass" center>
              Channels
            </Pill>
            <h2>Where Melbourne brands win revenue</h2>
            <p className="lead">
              Most Melbourne brands are running storefront, marketplace and
              media at the same time. Coordinated, they reinforce each
              other; left alone, they bid against themselves.
            </p>
          </div>
          <div className="mel-channel-grid">
            {channels.map((c) => (
              <article className="mel-channel-card" key={c.title}>
                <Image
                  className="mel-channel-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="mel-link-rows">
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
      <section className="section section-soft mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-truck-fast" center>
              Delivery experience
            </Pill>
            <h2>Same-day across Melbourne, honest windows beyond</h2>
            <p className="lead">
              Melbourne is dense enough that same-day and next-day are
              genuinely deliverable across the metro, and the Dandenong
              South and west-side warehousing corridors sit close to most
              of it. Very few local brands put that advantage anywhere a
              shopper can see it.
            </p>
          </div>
          <div className="mel-deliv-grid">
            {deliveryGroups.map((g) => (
              <article className="mel-deliv-card" key={g.title}>
                <Image
                  className="mel-deliv-img"
                  src={g.img}
                  alt={g.alt}
                  width={1920}
                  height={1280}
                />
                <h4 className="mel-deliv-eyebrow">{g.eyebrow}</h4>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <ul className="check-list check-list-blue">
                  {g.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="mel-link-rows">
                  {g.links.map((l) => (
                    <p key={l.href}>
                      <Link href={l.href}>{l.label}</Link>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="mel-closing">
            We will not run your warehouse. We will make sure the website
            never promises something the warehouse cannot deliver.
          </p>
        </div>
      </section>

      {/* 6. How We Work */}
      <section className="section section-soft mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How we work
            </Pill>
            <h2>Our growth framework</h2>
            <p className="lead">
              The same six steps on every engagement, so you always know what
              is happening and why.
            </p>
          </div>
          <div className="mel-step-grid">
            {steps.map((s) => (
              <article className="mel-step-card" key={s.num}>
                <span className="mel-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="mel-closing">
            The senior people in the pitch are the senior people on the
            account. There is no quiet handover to a junior pod in month
            two.
          </p>
        </div>
      </section>

      {/* 7. Why Us */}
      <section className="section mel-page">
        <div className="container">
          <div className="mel-why-split">
            <div className="mel-head mel-head-left">
              <Pill icon="fa-solid fa-award">Why us</Pill>
              <h2>Why Melbourne brands choose Dazzle Commerce</h2>
              <p className="lead">
                Three things clients tell us are different about working with
                us.
              </p>
            </div>
            <div className="mel-why-img">
              <Image
                src="/images/mel-whyus.webp"
                alt="Business team meeting in a modern office"
                width={1920}
                height={1280}
              />
            </div>
          </div>
          <div className="mel-why-grid">
            {whyCards.map((w) => (
              <article className="mel-why-card" key={w.title}>
                <span className="mel-tile mel-tile-blue">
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
          <p className="mel-closing">
            Want to compare us properly? Read{" "}
            <Link href="/case-studies/">the case studies</Link> and{" "}
            <Link href="/pricing/">what engagements cost</Link>.
          </p>
        </div>
      </section>

      {/* 8. Results */}
      <section className="section mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Results
            </Pill>
            <h2>What this looks like in practice</h2>
            <p className="lead">
              Three engagements, and in each case the constraint that turned
              out to be the real ceiling on growth.
            </p>
          </div>
          <div className="mel-case-grid">
            {cases.map((c) => (
              <article className="mel-case-card" key={c.name}>
                <Image
                  className="mel-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                />
                <h3>
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="mel-case-sub">{c.sub}</p>
                <div>
                  <p className="mel-case-label">MARKET CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="mel-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="mel-case-label">SERVICES</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="mel-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="mel-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="mel-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row mel-case-btns">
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
      <section className="section mel-page">
        <div className="container">
          <div className="mel-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Questions Melbourne brands ask us</h2>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="section mel-page final-cta-blue mel-cta">
        <div className="container">
          <h2>Ready to grow your Melbourne brand properly?</h2>
          <p className="lead">
            Tell us what you sell, which channels you run and what your
            freight looks like. You will get an honest read on what is worth
            fixing first — and what is not worth doing at all.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Book a Melbourne growth call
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

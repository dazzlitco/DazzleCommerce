import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce CRO Agency | CRO Services | Dazzle Commerce",
  description:
    "eCommerce CRO services from a research-led CRO agency: product pages, category pages, cart and checkout, prioritised A/B testing and implementation.",
  alternates: { canonical: "https://dazzlecommerce.com/conversion-rate-optimization/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/conversion-rate-optimization/",
    siteName: "Dazzle Commerce",
    title: "eCommerce CRO Agency | CRO Services | Dazzle Commerce",
    description:
      "eCommerce CRO services from a research-led CRO agency: product pages, category pages, cart and checkout, prioritised A/B testing and implementation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce CRO Agency | CRO Services | Dazzle Commerce",
    description:
      "eCommerce CRO services from a research-led CRO agency: product pages, category pages, cart and checkout, prioritised A/B testing and implementation.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How much traffic do we need for CRO to work?",
    a: "For statistically valid A/B testing, roughly 10,000 sessions and 200–300 conversions per month on the page being tested. Below that we still do CRO — research, usability review and evidence-led implementation — we just do not pretend a test reached significance when it did not. Anyone running split tests on 400 sessions a month is selling you noise.",
  },
  {
    q: "What conversion rate should we be aiming for?",
    a: (
      <>
        It depends far more on category and price point than on any benchmark. Consumables
        and low-AOV goods often run 3–5%; considered purchases like furniture or high-end
        electronics can be healthy at 0.8%. Our{" "}
        <Link href="/resources/statistics/ecommerce-conversion-rate/">
          conversion rate benchmarks by industry
        </Link>{" "}
        page sets out the published figures with their sources, but the useful comparison is
        against your own baseline and your own margin, not an industry average that averages
        across both.
      </>
    ),
  },
  {
    q: "How long before we see results?",
    a: "Research and audit take two to three weeks. First implementations usually ship in week four. Tests need two to six weeks to reach significance depending on traffic. Most engagements show a measurable revenue-per-visitor improvement inside the first quarter, and compound from there.",
  },
  {
    q: "Do you make the changes or just recommend them?",
    a: "We implement. Front-end work on Shopify, WooCommerce and BigCommerce is in scope, and we work in your theme or a staging copy depending on your setup. If a change needs backend or app development beyond our scope, we scope it separately rather than handing you a recommendation and walking away.",
  },
  {
    q: "What does CRO cost?",
    a: (
      <>
        Standalone CRO engagements typically run $3,000–$8,000/month depending on traffic
        volume, testing cadence and how much implementation is in scope. Inside a full{" "}
        <Link href="/ecommerce-management/">management engagement</Link> it is part of the
        wider fee. <Link href="/pricing/">Our pricing page</Link> explains how we scope it.
      </>
    ),
  },
  {
    q: "Will you redesign our whole site?",
    a: "Almost never, and we would push back if you asked. A full redesign changes a hundred variables at once, so when conversion moves nobody can say why — and roughly half of redesigns we see reduced conversion. We change things incrementally and measure each one.",
  },
  {
    q: "What testing tools do you use?",
    a: "Shopify’s native A/B testing where it fits, Convert or similar for more complex experiments, plus Hotjar and Microsoft Clarity for behavioural research and GA4 for the quantitative side. We work in whatever you already have where it is capable, rather than forcing a tool migration to start.",
  },
  {
    q: "What happens when a test loses?",
    a: "We document it — the hypothesis, the result and what we think it tells us — and move on. Roughly half of well-designed tests do not win, and that is normal. The documented losses are genuinely valuable: they stop the same idea being proposed again in a year, and they usually sharpen the next hypothesis.",
  },
];

const heroStats = [
  { value: "+38%", label: "Average CR lift", icon: "fa-solid fa-arrow-trend-up" },
  { value: "+52%", label: "Best CR improvement", icon: "fa-solid fa-bullseye" },
  { value: "-27%", label: "Best return-rate cut", icon: "fa-solid fa-rotate-left" },
  { value: "+61%", label: "Best mobile revenue lift", icon: "fa-solid fa-chart-column" },
];

const heroChecks = [
  {
    lead: "Research-led:",
    rest: " behaviour data and session review before any test is written",
  },
  {
    lead: "Prioritised backlog",
    rest: " — we test what moves revenue, not what is easy",
  },
  {
    lead: "Winners rolled out and monitored,",
    rest: " losers documented so they are not retried",
  },
];

const problems = [
  {
    title: "High traffic, low conversion",
    body: "Acquisition is working and the store is not. Every additional visitor costs more and earns the same, so growth gets progressively more expensive.",
    icon: "fa-solid fa-bullseye",
  },
  {
    title: "Product pages that do not persuade",
    body: "Manufacturer copy, three images, no sizing guidance and no answer to the objection that actually stops the purchase.",
    icon: "fa-solid fa-bag-shopping",
  },
  {
    title: "Complicated navigation",
    body: "Filters that return nothing, categories that overlap, and no obvious path from landing page to the product someone came for.",
    icon: "fa-solid fa-table-cells-large",
  },
  {
    title: "Weak CTAs",
    body: "Buttons that blend into the theme, sit below the fold on mobile, or compete with four other calls to action on the same screen.",
    icon: "fa-solid fa-mouse-pointer",
  },
  {
    title: "Checkout abandonment",
    body: "Shipping cost revealed at the last step, forced account creation, or a payment method the customer expected and did not find.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Poor mobile experience",
    body: "Most of the traffic, a fraction of the revenue. Tap targets too small, images too heavy, and a checkout designed on a desktop monitor.",
    icon: "fa-solid fa-mobile-screen",
  },
  {
    title: "Missing trust signals",
    body: "No reviews near the buy button, no returns policy in view, no delivery estimate. First-time buyers need reasons to believe you.",
    icon: "fa-solid fa-shield-halved",
  },
  {
    title: "Slow or confusing journeys",
    body: "Four seconds to first paint, unclear next steps, and a cart that loses state between devices.",
    icon: "fa-solid fa-clock",
  },
  {
    title: "No systematic testing",
    body: "Changes shipped on opinion and never measured, so nobody knows which of last year’s twelve redesign decisions helped.",
    icon: "fa-solid fa-chart-column",
  },
];

const services = [
  {
    title: "CRO Audit & Analysis",
    body: "Quantitative and qualitative review of where revenue is actually leaking.",
    icon: "fa-solid fa-magnifying-glass-chart",
  },
  {
    title: "UX & Usability Optimization",
    body: "Navigation, filtering, search and the paths people actually take.",
    icon: "fa-solid fa-wand-magic-sparkles",
  },
  {
    title: "Product Page Optimization",
    body: "Imagery, copy, specification depth, social proof and buy-box layout.",
    icon: "fa-solid fa-bag-shopping",
  },
  {
    title: "Category Page Optimization",
    body: "Merchandising order, filter design and above-the-fold clarity.",
    icon: "fa-solid fa-folder-tree",
  },
  {
    title: "Landing Page Optimization",
    body: "Campaign landing pages built to match the ad that earned the click.",
    icon: "fa-solid fa-file-lines",
  },
  {
    title: "Checkout Optimization",
    body: "Friction, field count, payment methods and cost transparency.",
    icon: "fa-solid fa-credit-card",
  },
  {
    title: "Mobile Conversion Optimization",
    body: "Mobile-first rebuilds of the pages carrying the most traffic.",
    icon: "fa-solid fa-mobile-screen",
  },
  {
    title: "A/B Testing & Experimentation",
    body: "Hypothesis, sample size, significance and a documented result either way.",
    icon: "fa-solid fa-flask-vial",
  },
  {
    title: "Trust & Social Proof Optimization",
    body: "Reviews, guarantees, delivery estimates and returns clarity where they matter.",
    icon: "fa-solid fa-shield-heart",
  },
  {
    title: "Funnel Optimization",
    body: "The whole path from landing to purchase, not one page in isolation.",
    icon: "fa-solid fa-filter",
  },
];

const research = [
  {
    title: "User Behavior",
    icon: "fa-solid fa-user-group",
    items: [
      "Session recordings and replays",
      "Heatmaps and scroll depth",
      "Click and rage-click patterns",
      "On-site search queries",
      "Post-purchase and exit surveys",
    ],
  },
  {
    title: "Website Experience",
    icon: "fa-solid fa-globe",
    items: [
      "Navigation and information architecture",
      "Filtering and on-site search",
      "Page speed and Core Web Vitals",
      "Mobile usability",
      "Accessibility basics",
    ],
  },
  {
    title: "Conversion Elements",
    icon: "fa-solid fa-bullseye",
    items: [
      "Product imagery and video",
      "Copy, specifications and objections",
      "CTA placement and hierarchy",
      "Reviews and trust signals",
      "Pricing, shipping and returns clarity",
    ],
  },
  {
    title: "Funnel",
    icon: "fa-solid fa-filter",
    items: [
      "Landing to category drop-off",
      "Category to product drop-off",
      "Add-to-cart rate",
      "Cart to checkout progression",
      "Checkout step completion",
    ],
  },
];

const processSteps = [
  {
    num: "01",
    title: "Research",
    body: "Analytics, session recordings, heatmaps, on-site search and customer feedback. We want to know what people are trying to do and where it breaks, before anyone has an opinion about button colour.",
  },
  {
    num: "02",
    title: "Audit",
    body: "A structured walk-through of every step from landing to purchase, on mobile first. Every friction point logged with the evidence behind it.",
  },
  {
    num: "03",
    title: "Identify Opportunities",
    body: "Findings turned into testable hypotheses: what we think is happening, what we would change, and what metric should move if we are right.",
  },
  {
    num: "04",
    title: "Prioritise",
    body: "Scored on expected impact, traffic volume on the affected page and implementation effort. High-traffic, high-friction, low-effort goes first.",
  },
  {
    num: "05",
    title: "Test & Implement",
    body: "A/B tests where traffic supports significance, and evidence-led direct implementation where it does not. Both are documented the same way.",
  },
  {
    num: "06",
    title: "Measure & Optimize",
    body: "Result recorded either way, winners rolled out and monitored for decay, losers written up so nobody retries them in eighteen months.",
  },
];

const journey = [
  {
    num: "01",
    title: "Homepage",
    body: "Clarity of proposition, entry paths into category, and whether returning visitors can resume where they left off.",
  },
  {
    num: "02",
    title: "Category Page",
    body: "Merchandising order, filter usability, above-the-fold product density and how quickly someone can narrow to a shortlist.",
  },
  {
    num: "03",
    title: "Product Page",
    body: "Imagery, specification depth, objection handling, reviews near the buy box, delivery and returns clarity.",
  },
  {
    num: "04",
    title: "Cart",
    body: "Shipping cost transparency, cross-sell relevance, edit friction and whether the cart survives a device switch.",
  },
  {
    num: "05",
    title: "Checkout",
    body: "Field count, guest checkout, payment method coverage, error handling and progress clarity.",
  },
  {
    num: "06",
    title: "Purchase",
    body: "Confirmation clarity, post-purchase upsell and the first touch of the retention programme.",
  },
];

const goals = [
  {
    title: "Increase Conversion Rate",
    approach: "UX + page optimization + testing",
    body: "Fix the friction the research surfaced, then test the changes that need proving rather than assuming.",
    icon: "fa-solid fa-arrow-trend-up",
  },
  {
    title: "Increase Revenue",
    approach: "Funnel + product + checkout optimization",
    body: "Work the whole path rather than one page, so gains compound instead of relocating the drop-off.",
    icon: "fa-solid fa-sack-dollar",
  },
  {
    title: "Reduce Cart Abandonment",
    approach: "Cart & checkout improvements",
    body: "Cost transparency earlier, fewer fields, guest checkout and the payment methods your buyers expect.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Improve Product Sales",
    approach: "Product page optimization",
    body: "Imagery, specification depth, objection handling and social proof positioned where the decision is made.",
    icon: "fa-solid fa-bag-shopping",
  },
  {
    title: "Increase AOV",
    approach: "Cross-sells, bundles & upsells",
    body: "Relevant pairing at the right moment, tested for incremental revenue rather than attach rate alone.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
  {
    title: "Improve Mobile Sales",
    approach: "Mobile UX & checkout optimization",
    body: "Mobile-first rebuilds of the highest-traffic templates, where the gap between traffic and revenue is widest.",
    icon: "fa-solid fa-mobile-screen",
  },
  {
    title: "Get More From Existing Traffic",
    approach: "Full-funnel CRO",
    body: "The cheapest growth available — no additional media spend, just a higher return on what you already buy.",
    icon: "fa-solid fa-repeat",
  },
];

const whyUs = [
  {
    title: "Data-Driven Decisions",
    body: "Every test starts from something observed — a recording, a drop-off, a search query — not from a best-practice list or somebody’s preference.",
    icon: "fa-solid fa-chart-line",
  },
  {
    title: "eCommerce-Focused CRO",
    body: "Variant selection, filtering, shipping thresholds and returns anxiety are our daily problems. Lead-gen CRO advice does not transfer to a 2,000-SKU catalog.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Customer-Centric Optimization",
    body: "We optimise for the buyer completing the task they came to do. Dark patterns lift this quarter and cost you the repeat purchase.",
    icon: "fa-solid fa-user-group",
  },
  {
    title: "Prioritized Testing",
    body: "Scored on impact, traffic and effort. We do not run a low-traffic homepage test for six weeks when the product template is losing more revenue daily.",
    icon: "fa-solid fa-list-check",
  },
  {
    title: "Full-Funnel Approach",
    body: "Landing through checkout, because a product-page win that dies in a broken cart is not a win at all.",
    icon: "fa-solid fa-filter",
  },
  {
    title: "Continuous Experimentation",
    body: "A running backlog rather than a one-off project. Compounding small wins beats an annual redesign nobody can measure.",
    icon: "fa-solid fa-rotate",
  },
  {
    title: "Revenue-Focused Strategy",
    body: "We report revenue per visitor alongside conversion rate, because a rate lift that cuts average order value is not progress.",
    icon: "fa-solid fa-sack-dollar",
  },
  {
    title: "Integrated With SEO & PPC",
    body: "The same team fixes the landing page your ads point at and the template your category rankings depend on — no cross-vendor backlog.",
    icon: "fa-solid fa-diagram-project",
  },
];

type CaseResult = { value: string; label: string };

type CaseStudy = {
  name: string;
  href?: string;
  img: string;
  imgAlt: string;
  industry: string;
  challenge: string;
  strategy: string;
  results: CaseResult[];
};

const cases: CaseStudy[] = [
  {
    name: "Kitchenary",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    img: "/images/conversion-rate-optimization-kitchenary.webp",
    imgAlt: "Dazzle Commerce paid media specialists reviewing campaign performance",
    industry: "Home & Kitchen · Shopify",
    challenge:
      "Healthy organic and paid traffic converting at 1.4%, with a 4.1 second mobile LCP and category pages showing four products above the fold on a phone.",
    strategy:
      "Rebuilt category templates mobile-first, shipped a Core Web Vitals pass, moved reviews and delivery estimates above the buy button, and tested filter design across three iterations.",
    results: [
      { value: "+52%", label: "Conversion rate" },
      { value: "1.6s", label: "Mobile LCP" },
      { value: "+34%", label: "Revenue per visitor" },
    ],
  },
  {
    name: "Aurelia Studio",
    img: "/images/conversion-rate-optimization-aurelia.webp",
    imgAlt: "Customer opening a fashion parcel at home",
    industry: "Fashion & Apparel · Shopify Plus",
    challenge:
      "A 41% return rate driven by sizing uncertainty, with a size guide hidden behind a modal nobody opened and no fit feedback anywhere on the product page.",
    strategy:
      "Inline size guidance with model measurements, fit feedback pulled from review data, and a post-purchase survey feeding the next iteration. Checkout reduced from five steps to three.",
    results: [
      { value: "-27%", label: "Cart abandonment" },
      { value: "+19%", label: "Conversion rate" },
      { value: "+12%", label: "Average order value" },
    ],
  },
  {
    name: "Luxury Comforts",
    img: "/images/conversion-rate-optimization-luxury-comforts.webp",
    imgAlt: "A living room arranged around a large green sofa",
    industry: "Home & Furniture · Shopify Plus",
    challenge:
      "High-consideration furniture purchases with 71% of sessions on mobile and only 22% of revenue, plus a configurator that was effectively unusable below 768px.",
    strategy:
      "Rebuilt the configurator as a mobile-native flow, added finance messaging and delivery estimates to the buy box, and restructured checkout around saved carts and callback requests.",
    results: [
      { value: "+61%", label: "Mobile revenue" },
      { value: "+44%", label: "Checkout completion" },
      { value: "+28%", label: "Revenue per visitor" },
    ],
  },
];

export default function ConversionRateOptimizationPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero cro-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-arrow-trend-up">Conversion Rate Optimization</Pill>
              <h1>eCommerce CRO Services: More Revenue From the Traffic You Already Pay For</h1>
              <p className="lead">
                Structured eCommerce CRO across product pages, category pages, cart and
                checkout. Research first, prioritised testing second, and a documented
                hypothesis behind every change we ship.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c.lead}>
                    <strong>{c.lead}</strong>
                    {c.rest}
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
                  CRO audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="cro-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/conversion-rate-optimization-hero.webp"
                  alt="Online checkout screen showing payment details and cart"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="cro-hero-stats">
                {heroStats.map((s) => (
                  <div className="cro-hero-stat" key={s.label}>
                    <span className="cro-hero-stat-icon" aria-hidden="true">
                      <i className={s.icon} />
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
      <section className="section cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>Why you need an eCommerce CRO agency, not a testing tool</h2>
          <p className="lead">
            Nine reasons stores leak revenue. Most audits find five or six at once — and
            fixing the cheapest two usually pays for the whole engagement, which is the
            case for hiring an eCommerce CRO agency rather than buying another testing
            tool.
          </p>
          <div className="cro-grid-3">
            {problems.map((p) => (
              <article className="cro-card cro-iconbox-card" key={p.title}>
                <span className="cro-icon-tile cro-tile-orange" aria-hidden="true">
                  <i className={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our eCommerce conversion rate optimization services</h2>
          <p className="lead">
            Ten workstreams. The audit decides which two or three are worth starting with
            — running all ten at once means none of them can be measured. Engaging an
            eCommerce conversion rate optimization agency should narrow the work, not
            widen it.
          </p>
          <div className="cro-grid-4">
            {services.map((s) => (
              <article className="cro-card cro-service-card" key={s.title}>
                <span className="cro-icon-tile-sm cro-tile-blue" aria-hidden="true">
                  <i className={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="cro-close">
            CRO compounds fastest next to <Link href="/ecommerce-ppc/">paid advertising</Link>{" "}
            and <Link href="/ecommerce-seo/">eCommerce SEO</Link> , or inside a full{" "}
            <Link href="/ecommerce-management/">eCommerce management</Link> engagement.
          </p>
        </div>
      </section>

      {/* 4. Research — What we analyze */}
      <section className="section cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-magnifying-glass" center>
            Research
          </Pill>
          <h2>What we analyze</h2>
          <p className="lead">
            Four inputs. Testing without all four is guessing with extra steps. Where the
            finding is that the template itself is wrong rather than one element on it,
            the work moves to <Link href="/ecommerce-web-design/">design</Link> .
          </p>
          <div className="cro-grid-4 cro-research-grid">
            {research.map((r) => (
              <article className="cro-card cro-research-card" key={r.title}>
                <span className="cro-icon-tile-sm cro-tile-blue" aria-hidden="true">
                  <i className={r.icon} />
                </span>
                <h3>{r.title}</h3>
                <ul className="check-list check-list-blue">
                  {r.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Process */}
      <section className="section section-soft cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            The Process
          </Pill>
          <h2>Our CRO process</h2>
          <p className="lead">
            Six stages, then it loops. Each cycle typically runs four to six weeks
            depending on traffic volume.
          </p>
          <div className="cro-grid-3 cro-steps-grid">
            {processSteps.map((s) => (
              <article className="cro-card cro-step-card" key={s.num}>
                <p className="cro-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Journey */}
      <section className="section cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-globe" center>
            The Journey
          </Pill>
          <h2>Where eCommerce conversion optimization actually moves revenue</h2>
          <p className="lead">
            Homepage → category → product → cart → checkout → purchase. eCommerce
            conversion optimization on one step in isolation just moves the drop-off
            somewhere else.
          </p>
          <div className="cro-grid-3 cro-steps-grid">
            {journey.map((s) => (
              <article className="cro-card cro-step-card cro-journey-card" key={s.num}>
                <p className="cro-step-num cro-journey-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. By Goal */}
      <section className="section section-soft cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-bullseye" center>
            By Goal
          </Pill>
          <h2>CRO by business goal</h2>
          <p className="lead">
            Seven outcomes and the approach each one needs. Average order value, repeat
            rate and basket size all pull in different directions, and conversion rate
            optimization for luxury eCommerce in particular trades raw conversion for
            considered purchase — a premium brand that doubles its conversion rate has
            usually damaged something more valuable.
          </p>
          <div className="cro-goals">
            {goals.map((g) => (
              <div className="cro-goal" key={g.title}>
                <span className="cro-icon-tile-sm cro-tile-blue" aria-hidden="true">
                  <i className={g.icon} />
                </span>
                <h3>{g.title}</h3>
                <div className="cro-goal-body">
                  <h4>{g.approach}</h4>
                  <p>{g.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Us */}
      <section className="section cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our CRO services</h2>
          <p className="lead">
            Eight things that separate eCommerce CRO from generic conversion advice.
          </p>
          <div className="cro-grid-4 cro-whyus-grid">
            {whyUs.map((w) => (
              <article className="cro-card cro-iconbox-card" key={w.title}>
                <span className="cro-icon-tile cro-tile-blue" aria-hidden="true">
                  <i className={w.icon} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Proof — CRO results */}
      <section className="section section-soft cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Proof
          </Pill>
          <h2>CRO results</h2>
          <p className="lead">
            Three engagements, measured against the twelve months before we started.
          </p>
          <div className="cro-grid-3 cro-case-grid">
            {cases.map((c) => (
              <article className="cro-card cro-case-card" key={c.name}>
                <div className="cro-case-img">
                  <Image src={c.img} alt={c.imgAlt} width={1920} height={1280} />
                </div>
                <h6 className="cro-case-label">CLIENT</h6>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="cro-case-industry">{c.industry}</p>
                <h6 className="cro-case-label">CHALLENGE</h6>
                <p className="cro-case-body">{c.challenge}</p>
                <h6 className="cro-case-label">CRO STRATEGY</h6>
                <p className="cro-case-body">{c.strategy}</p>
                <h6 className="cro-case-label">RESULT</h6>
                <div className="cro-case-results">
                  {c.results.map((r) => (
                    <div key={r.label}>
                      <strong>{r.value}</strong>
                      <span>{r.label}</span>
                    </div>
                  ))}
                </div>
                <Link className="btn btn-outline" href="/case-studies/">
                  Read case study{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <div className="btn-row cro-center">
            <Link className="btn" href="/case-studies/">
              See all case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              Browse the portfolio
            </Link>
          </div>
          <p className="cro-disclaimer">
            Conversion outcomes vary considerably by category, price point and starting
            position. A store already converting at 4% has less headroom than one at
            1.2%, and we will say so on the call.
          </p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section cro-page">
        <div className="container center">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>CRO FAQs</h2>
          <p className="lead">
            Eight questions that come up before most CRO engagements. More on{" "}
            <Link href="/faqs/">our full FAQ page</Link> .
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="cro-faq-close">
            Prefer to read before you talk to anyone? Our{" "}
            <Link href="/guides/ecommerce-cro/">
              eCommerce Conversion Rate Optimization Guide
            </Link>{" "}
            is the eight-chapter version of how we think about this work, published in
            full.
          </p>
        </div>
      </section>

      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft cro-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Related Services
          </Pill>
          <h2>Testing needs a store you can change</h2>
          <p className="lead">CRO findings turn into revenue only when development and search work move with them.</p>
          <div className="card-grid">
            <div className="card">
              <h3>
                <Link href="/shopify-development-services/">Shopify development services</Link>
              </h3>
              <p>Theme and checkout changes implemented and measured, not left in a recommendations deck.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-plus-agency/">Shopify Plus agency</Link>
              </h3>
              <p>Checkout extensibility and Plus features tested against conversion, not switched on by default.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-seo-agency/">Shopify SEO agency</Link>
              </h3>
              <p>Organic landing pages that match the query a shopper arrived with, so tests start from intent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final CTA — blue gradient panel (live), white calendar button + ghost button */}
      <section className="section final-cta final-cta-blue cro-page cro-cta">
        <div className="container">
          <h2>Find out where your store is leaking revenue</h2>
          <p className="lead">
            Get a free CRO audit. We will walk your funnel mobile-first, review your
            behaviour data and come back with the three highest-value fixes — whether or
            not you hire us.
          </p>
          <div className="btn-row">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
              CRO audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

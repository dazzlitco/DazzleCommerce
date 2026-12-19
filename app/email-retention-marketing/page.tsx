import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Pill } from "../../components/Pill";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Email Marketing Agency | Dazzle Commerce",
  description:
    "eCommerce email marketing agency for lifecycle flows, segmentation, SMS, cart recovery and loyalty on Klaviyo, Omnisend and Shopify data.",
  alternates: { canonical: "https://dazzlecommerce.com/email-retention-marketing/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/email-retention-marketing/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Email Marketing Agency | Dazzle Commerce",
    description:
      "eCommerce email marketing agency for lifecycle flows, segmentation, SMS, cart recovery and loyalty on Klaviyo, Omnisend and Shopify data.",
    modifiedTime: "2026-09-04T08:33:00-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Email Marketing Agency | Dazzle Commerce",
    description:
      "eCommerce email marketing agency for lifecycle flows, segmentation, SMS, cart recovery and loyalty on Klaviyo, Omnisend and Shopify data.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const heroChecks = [
  "Flows timed to your product's real replenishment window, not a generic template",
  "Segmentation built from purchase and behaviour data you already own",
  "Reported on email-attributed revenue and repeat purchase rate, not open rate",
];

const heroStats = [
  { icon: "fa-solid fa-repeat", value: "+87%", label: "Best repeat-rate lift" },
  { icon: "fa-solid fa-chart-line", value: "38%", label: "Revenue from email" },
  { icon: "fa-solid fa-heart", value: "+2.4x", label: "Best LTV / CAC shift" },
  { icon: "fa-solid fa-chart-column", value: "+46%", label: "Best subscription rate" },
];

const problems = [
  {
    icon: "fa-solid fa-user-minus",
    title: "Too many one-time buyers",
    body: "A customer base that looks large and behaves like a stream of strangers. Acquisition keeps refilling a bucket nobody has patched.",
  },
  {
    icon: "fa-solid fa-repeat",
    title: "Low repeat purchase rate",
    body: "A consumable category running at 18–20% repeat when it should sustain double that. The demand exists; nothing is asking for it.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Abandoned carts",
    body: "Sessions that reached the cart and left, recovered by a single generic email sent four hours later, if at all.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Weak post-purchase engagement",
    body: "The order confirmation is the last thing a customer hears until the next promo blast. The highest-intent window in the whole lifecycle, unused.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Generic promotional emails",
    body: "The same 15% off to the whole list every fortnight. It trains people to wait for discounts and to ignore everything else.",
  },
  {
    icon: "fa-solid fa-users-slash",
    title: "Poor customer segmentation",
    body: "One list, one message. First-time buyers, VIPs and lapsed customers all treated identically, so none of them get anything relevant.",
  },
  {
    icon: "fa-solid fa-database",
    title: "Underused customer data",
    body: "Purchase history, browse behaviour and product affinity sitting in the platform unused, while campaigns are planned on gut feel.",
  },
  {
    icon: "fa-solid fa-arrow-trend-down",
    title: "Low customer lifetime value",
    body: "LTV that never grows enough to justify rising acquisition costs, so every CPC increase squeezes the same thin margin.",
  },
  {
    icon: "fa-solid fa-sack-xmark",
    title: "Overdependence on paid acquisition",
    body: "Revenue that stops the week the ad spend stops. No owned channel doing meaningful work in the background.",
  },
];

const services = [
  {
    icon: "fa-solid fa-chess",
    title: "Email Marketing Strategy",
    body: "Channel role, cadence, offer architecture and how email fits next to paid.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Email Automation & Flows",
    body: "The always-on lifecycle programme that earns revenue without a send button.",
  },
  {
    icon: "fa-solid fa-paper-plane",
    title: "Campaign Management",
    body: "Planned promotional calendar, built, sent and reported on every month.",
  },
  {
    icon: "fa-solid fa-users-rectangle",
    title: "Customer Segmentation",
    body: "Segments built from purchase, browse and product-affinity data you already hold.",
  },
  {
    icon: "fa-solid fa-comment-sms",
    title: "SMS Marketing",
    body: "Compliant SMS for the moments that genuinely justify interrupting someone.",
  },
  {
    icon: "fa-solid fa-cart-shopping",
    title: "Abandoned Cart Recovery",
    body: "Cart, checkout and browse recovery sequences timed to actual drop-off behaviour.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Post-Purchase Marketing",
    body: "Shipping, education, review request and the second-purchase prompt.",
  },
  {
    icon: "fa-solid fa-arrow-rotate-left",
    title: "Win-Back Campaigns",
    body: "Lapsed-customer automation triggered on your real purchase-cycle data.",
  },
  {
    icon: "fa-solid fa-crown",
    title: "Loyalty & Retention Strategy",
    body: "VIP tiers, subscription mechanics and rewards where the category supports them.",
  },
  {
    icon: "fa-solid fa-flask-vial",
    title: "Email Testing & Optimization",
    body: "Subject lines, offers, timing and creative, tested on revenue per recipient.",
  },
];

const journey = [
  { num: "01", name: "Subscriber" },
  { num: "02", name: "Welcome Series" },
  { num: "03", name: "Browse" },
  { num: "04", name: "Cart" },
  { num: "05", name: "Purchase" },
  { num: "06", name: "Post-Purchase" },
  { num: "07", name: "Cross-Sell / Upsell" },
  { num: "08", name: "Repeat Purchase" },
  { num: "09", name: "Loyalty" },
  { num: "10", name: "Win-Back" },
];

const flows = [
  {
    icon: "fa-solid fa-hand-sparkles",
    title: "Welcome series",
    body: "Sets expectation, delivers the incentive and earns the first purchase.",
  },
  {
    icon: "fa-solid fa-eye",
    title: "Browse abandonment",
    body: "Triggered on category and product views that did not reach the cart.",
  },
  {
    icon: "fa-solid fa-cart-arrow-down",
    title: "Cart abandonment",
    body: "Multi-step recovery with escalating incentive only where margin allows.",
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Checkout abandonment",
    body: "Separate from cart, because reaching checkout is a much stronger signal.",
  },
  {
    icon: "fa-solid fa-box",
    title: "Post-purchase",
    body: "Shipping updates, product education and setting up the second order.",
  },
  {
    icon: "fa-solid fa-wand-magic-sparkles",
    title: "Product recommendations",
    body: "Driven by affinity and category, not by best-sellers for everyone.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Cross-sell / upsell",
    body: "Timed to when the first product has actually been used.",
  },
  {
    icon: "fa-solid fa-star",
    title: "Review request",
    body: "Sent on delivery plus usage window, feeding social proof back to the PDP.",
  },
  {
    icon: "fa-solid fa-arrows-rotate",
    title: "Replenishment",
    body: "Timed per product from your real repurchase interval data.",
  },
  {
    icon: "fa-solid fa-arrow-rotate-left",
    title: "Customer win-back",
    body: "Triggered when a customer passes 1.5x their expected repurchase cycle.",
  },
  {
    icon: "fa-solid fa-crown",
    title: "VIP / customer loyalty",
    body: "Recognition and early access for the cohort carrying your margin.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Audit & Analyze",
    body: "Your existing flows, list health, deliverability, purchase-interval data and where revenue is currently coming from. We quantify the gap before proposing anything.",
  },
  {
    num: "02",
    title: "Segment Customers",
    body: "Segments built on purchase history, product affinity, order value and recency — not on an arbitrary engagement window.",
  },
  {
    num: "03",
    title: "Build the Strategy",
    body: "Lifecycle map, channel split between email and SMS, offer architecture and the cadence each segment should actually receive.",
  },
  {
    num: "04",
    title: "Create & Automate",
    body: "Copy, creative and build. Flows go live in priority order so revenue starts before the full programme is finished.",
  },
  {
    num: "05",
    title: "Test & Optimize",
    body: "Subject lines, timing, offers and creative, measured on revenue per recipient rather than open rate.",
  },
  {
    num: "06",
    title: "Retain & Grow",
    body: "Monthly reporting on repeat rate, LTV and flow revenue, with the backlog re-prioritised on what moved.",
  },
];

const behindChips1 = [
  "Customer data analysis",
  "Lifecycle mapping",
  "Segmentation",
  "Email/SMS strategy",
];

const behindChips2 = [
  "Copy and creative",
  "Automation setup",
  "Testing",
  "Performance analysis",
];

const ltvStages = [
  {
    num: "01",
    icon: "fa-solid fa-bolt",
    title: "Convert",
    intro: "Turn a subscriber or an abandoned session into a first order.",
    bullets: [
      "Welcome incentives",
      "Cart recovery",
      "First-purchase campaigns",
    ],
  },
  {
    num: "02",
    icon: "fa-solid fa-comments",
    title: "Engage",
    intro: "Stay relevant between purchases without training people to wait for discounts.",
    bullets: [
      "Personalized campaigns",
      "Relevant content",
      "Customer segmentation",
    ],
  },
  {
    num: "03",
    icon: "fa-solid fa-shield-heart",
    title: "Retain",
    intro: "Earn the second and third order, where the margin actually lives.",
    bullets: [
      "Post-purchase communication",
      "Replenishment",
      "Loyalty programs",
    ],
  },
  {
    num: "04",
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Grow",
    intro: "Increase order value and reactivate the customers worth reactivating.",
    bullets: [
      "Cross-sells",
      "Upsells",
      "VIP campaigns",
      "Win-back strategies",
    ],
  },
];

const goals = [
  {
    icon: "fa-solid fa-repeat",
    title: "Increase Repeat Purchases",
    subtitle: "Lifecycle + post-purchase campaigns",
    body: "Set up the second order in the window right after the first, when intent is highest and cost is zero.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Recover Lost Sales",
    subtitle: "Cart & checkout abandonment",
    body: "Separate sequences for cart and checkout, timed to real drop-off behaviour rather than a fixed delay.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Increase LTV",
    subtitle: "Segmentation + personalization",
    body: "Stop sending one message to everyone; relevance is what extends the customer relationship.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Increase AOV",
    subtitle: "Cross-sell & upsell campaigns",
    body: "Pairing timed to when the first product has been used, measured on incremental revenue.",
  },
  {
    icon: "fa-solid fa-user-clock",
    title: "Re-Engage Customers",
    subtitle: "Win-back automation",
    body: "Triggered on your actual purchase-cycle data, not a generic 90-day lapse rule.",
  },
  {
    icon: "fa-solid fa-crown",
    title: "Build Customer Loyalty",
    subtitle: "Loyalty + VIP campaigns",
    body: "Recognition, early access and tiering for the cohort that already carries your margin.",
  },
  {
    icon: "fa-solid fa-sack-dollar",
    title: "Reduce Paid Ad Dependency",
    subtitle: "Owned-channel revenue growth",
    body: "Shift a share of revenue to a channel with no media cost, so a CPC increase stops being existential.",
  },
];

const platforms = [
  {
    icon: "fa-solid fa-bolt",
    title: "Klaviyo",
    body: "Our default for Shopify. Deep flow logic and product-level segmentation.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Mailchimp",
    body: "Campaign and audience management for lighter programmes.",
  },
  {
    icon: "fa-solid fa-share-nodes",
    title: "Omnisend",
    body: "Email and SMS in one workflow, strong on smaller Shopify stores.",
  },
  {
    icon: "fa-brands fa-shopify",
    title: "Shopify",
    body: "Customer, order and subscription data feeding every segment.",
  },
  {
    icon: "fa-brands fa-wordpress",
    title: "WooCommerce",
    body: "WordPress-based stores, with the plugin and hosting realities that come with them.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "HubSpot",
    body: "Where retention needs to reconcile with a wider CRM or B2B pipeline.",
  },
  {
    icon: "fa-solid fa-comment-sms",
    title: "Attentive",
    body: "SMS at volume, with compliance and consent handled properly.",
  },
  {
    icon: "fa-solid fa-plug",
    title: "Other CRM & email platforms",
    body: "Sendlane, Drip, Postscript, Yotpo and most mainstream ESPs.",
  },
];

const whyUs = [
  {
    icon: "fa-solid fa-store",
    title: "eCommerce-Focused Strategy",
    body: "Replenishment windows, subscription mechanics and category purchase cycles are our daily work. B2B nurture playbooks do not transfer to a consumables brand.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Lifecycle-Based Marketing",
    body: "The programme is built as a journey, not a calendar of sends. Automation carries the revenue; campaigns add to it.",
  },
  {
    icon: "fa-solid fa-database",
    title: "Data-Driven Segmentation",
    body: "Segments come from purchase interval, product affinity and order value — data you already own and almost certainly are not using.",
  },
  {
    icon: "fa-solid fa-user-check",
    title: "Personalized Customer Journeys",
    body: "A first-time buyer, a lapsed customer and a VIP get genuinely different sequences, not the same email with a different name token.",
  },
  {
    icon: "fa-solid fa-coins",
    title: "Revenue-Focused Automation",
    body: "Flows are measured on revenue per recipient. Open rate is a diagnostic; it has never paid an invoice.",
  },
  {
    icon: "fa-solid fa-flask-vial",
    title: "Continuous Testing",
    body: "Subject lines, offers, timing and creative tested on a running schedule, with results documented either way.",
  },
  {
    icon: "fa-solid fa-tower-broadcast",
    title: "Cross-Channel Retention",
    body: "Email, SMS and on-site coordinated so the same customer is not hit three times with the same offer in one afternoon.",
  },
  {
    icon: "fa-solid fa-file-invoice",
    title: "Transparent Reporting",
    body: "Email-attributed revenue reconciled against store revenue, plus repeat rate and LTV by cohort. Including the flows that underperformed.",
  },
];

const caseStudies = [
  {
    img: "/images/ecommerce-web-design-product-template.webp",
    alt: "A laptop open on a white desk",
    caption: "petzz — campaign visual",
    client: "petzz",
    name: "petzz",
    nameHref: null,
    sector: "Pet Supplies · WooCommerce · Klaviyo",
    challenge:
      "A 21% repeat purchase rate in a consumables category that should sustain far more, with one generic monthly newsletter and no automation beyond an order confirmation.",
    strategy:
      "Rebuilt the programme around per-product replenishment timing rather than a single generic flow, segmented by product affinity and order interval, and added win-back triggered on 1.5x expected cycle.",
    implementation:
      "Eleven flows built over nine weeks, replenishment timing derived per SKU from two years of order data, and SMS added only for the replenishment and win-back moments.",
    metrics: [
      { value: "+87%", label: "Repeat purchase rate" },
      { value: "38%", label: "Revenue from email" },
      { value: "+2.4x", label: "LTV / CAC" },
      { value: "-19%", label: "Customer churn" },
    ],
  },
  {
    img: "/images/email-retention-marketing-nutriblend.webp",
    alt: "A supplement bottle with a blank label",
    caption: "Nutriblend — campaign visual",
    client: "Nutriblend",
    name: "Nutriblend",
    nameHref: "/nutriblend-supplements-retention-uk/",
    sector: "Health & Supplements · Shopify Plus · Klaviyo",
    challenge:
      "Strong repeat intent with no subscription mechanic: 91% of second orders were placed manually between day 26 and day 38, and the subscribe option converted under 2%.",
    strategy:
      "Built a post-purchase flow offering subscription conversion at day 21, rebuilt the welcome series around the subscribe-and-save proposition, and added lapse-risk segmentation for subscribers.",
    implementation:
      "Post-purchase sequence timed to the observed 26–38 day window, PDP and email messaging aligned on per-unit saving, and a separate subscription-lapse win-back path.",
    metrics: [
      { value: "+46%", label: "Subscription rate" },
      { value: "+214%", label: "Revenue YoY" },
      { value: "58%", label: "Revenue recurring" },
      { value: "-31%", label: "Blended CAC" },
    ],
  },
  {
    img: "/images/email-retention-marketing-harvest-table.webp",
    alt: "A cardboard shipping box",
    caption: "Harvest Table — campaign visual",
    client: "Harvest Table",
    name: "Harvest Table",
    nameHref: null,
    sector: "Food & Beverage · Shopify · Omnisend",
    challenge:
      "A subscription box launch with no owned-channel programme, relying entirely on paid social for both acquisition and the retention that a box model depends on.",
    strategy:
      "Built the full lifecycle from launch: welcome, cart and checkout recovery, onboarding for the first three boxes, pause-and-skip handling, and a referral-led loyalty layer.",
    implementation:
      "Cart and checkout treated as separate sequences, first-three-box onboarding to survive the highest-churn window, and a pause flow to catch cancellations before they happened.",
    metrics: [
      { value: "2,100", label: "Active subscribers" },
      { value: "31%", label: "Revenue from email" },
      { value: "+18%", label: "Average order value" },
      { value: "64%", label: "Cart recovery rate" },
    ],
  },
];

const faqs: Faq[] = [
  {
    q: "How much revenue should email actually drive?",
    a: "For most eCommerce brands with a functioning lifecycle programme, 20–35% of total revenue is a realistic range, with consumables and subscription models at the top of it. If you are under 10%, the gap is almost always missing automation rather than insufficient campaign volume. Anyone quoting you a single benchmark without asking your category and repurchase cycle is guessing.",
  },
  {
    q: "What is the difference between flows and campaigns?",
    a: "Flows are automated and triggered by behaviour — someone subscribes, abandons a cart, or passes their replenishment window. Campaigns are one-off sends to a segment. Flows typically produce the majority of email revenue at a fraction of the effort, which is why we build them first and treat campaigns as the addition rather than the programme.",
  },
  {
    q: "How long before retention work shows results?",
    a: "Cart and checkout recovery usually shows within two weeks of going live. Welcome and post-purchase flows show inside a month. Replenishment and win-back take one full purchase cycle to prove out — so 30 days for a consumable, considerably longer for a durable good. Repeat purchase rate and LTV are cohort metrics and need two to three cycles to read honestly.",
  },
  {
    q: "Do we need SMS as well as email?",
    a: "Not always. SMS earns its place for genuinely time-sensitive moments — replenishment, back-in-stock, order issues, and sometimes cart recovery. Used as a second promotional channel it burns the list quickly and gets expensive. We would rather run email properly and add SMS to three or four specific triggers than launch both at half strength.",
  },
  {
    q: "What does email & retention cost?",
    a: (
      <>
        Standalone retention engagements typically run $2,500–$7,000/month
        depending on list size, platform, campaign cadence and how much
        creative production is in scope, separate from your ESP subscription.
        Inside a full{" "}
        <Link href="/ecommerce-management/">management engagement</Link> it is
        part of the wider fee.{" "}
        <Link href="/pricing/">Our pricing page</Link> explains how we scope
        it.
      </>
    ),
  },
  {
    q: "Will you migrate us to Klaviyo?",
    a: "Only if the current platform is genuinely limiting you. Klaviyo is our default recommendation for Shopify because of its flow logic and product-level segmentation, but a migration costs time and risks list health. If Mailchimp or Omnisend can do what your programme needs, we will build it there and say so.",
  },
  {
    q: "Who writes the emails and makes the creative?",
    a: "We do, unless you would rather your team did. Copy, layout and campaign graphics are in scope by default. If you have brand guidelines or an in-house designer we work to them; if you do not, we build a template system that stays consistent without needing a designer for every send.",
  },
  {
    q: "How do you handle deliverability and list health?",
    a: "It is part of the audit before anything is built. Authentication records, sending reputation, engagement-based sunsetting and re-permission where a list has gone stale. Building sophisticated flows on a domain with damaged reputation is wasted work, so we fix that first even when it is the least interesting part of the engagement.",
  },
];

export default function EmailRetentionMarketingPage() {
  return (
    <>

      {/* 1. Hero */}
      <section className="hero erm-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-envelope-open-text">Email &amp; Retention</Pill>
              <h1>An eCommerce Email Marketing Agency Built for Repeat Revenue</h1>
              <p className="lead">
                As an email marketing agency for ecommerce brands, we build lifecycle email and SMS around how your customers actually buy —
                replenishment timing, browse behaviour and purchase history. Owned-channel
                revenue that compounds instead of resetting every month with your ad budget.
              </p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row erm-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
                  retention audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="erm-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/email-retention-marketing-hero.webp"
                  alt="Phone showing unread email notifications"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="erm-hero-stats">
                {heroStats.map((s) => (
                  <div className="erm-hero-stat" key={s.label}>
                    <span className="erm-hero-stat-icon">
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
      <section className="section erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>The customer retention challenge</h2>
          <p className="lead">
            Nine reasons owned revenue stays flat. Most stores have six or seven of them,
            and every one is cheaper to fix than buying the equivalent revenue through ads.
          </p>
          <div className="erm-grid">
            {problems.map((p) => (
              <div className="erm-card erm-iconbox-card" key={p.title}>
                <span className="erm-tile erm-tile-orange">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our email &amp; retention services</h2>
          <p className="lead">
            Ten workstreams. Flows and segmentation come first — campaigns sent into an
            unsegmented list are the least valuable thing on this page.
          </p>
          <div className="erm-svc-grid">
            {services.map((s) => (
              <div className="erm-card erm-svc-card" key={s.title}>
                <div className="erm-svc-head">
                  <span className="erm-tile-sm erm-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="erm-note">
            Retention compounds fastest alongside{" "}
            <a href="/conversion-rate-optimization/">conversion optimization</a> and{" "}
            <a href="/ecommerce-ppc/">paid advertising</a>, or inside a full{" "}
            <a href="/ecommerce-management/">eCommerce management</a> engagement.
          </p>
        </div>
      </section>

      {/* 4. Lifecycle */}
      <section className="section erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>
            Lifecycle
          </Pill>
          <h2>Email automations &amp; lifecycle flows</h2>
          <p className="lead">
            One journey from first subscribe to win-back. Every stage has a trigger, a
            message and a metric — nothing runs because a template included it.
          </p>
          <div className="erm-journey-panel">
            <h3>The automated customer journey</h3>
            <div className="erm-journey-list">
              {journey.map((j) => (
                <div
                  className={`erm-journey-item${j.num === "01" || j.num === "10" ? " erm-journey-item-blue" : ""}`}
                  key={j.num}
                >
                  <span className="erm-journey-num">{j.num}</span>
                  <span className="erm-journey-name">{j.name}</span>
                </div>
              ))}
            </div>
          </div>
          <h3 className="erm-flows-h3">The eleven flows that carry the revenue</h3>
          <div className="erm-flows-grid">
            {flows.map((f) => (
              <div className="erm-card erm-flow-card" key={f.title}>
                <div className="erm-flow-head">
                  <span className="erm-tile-sm erm-tile-blue">
                    <i className={f.icon} aria-hidden="true" />
                  </span>
                  <h3>{f.title}</h3>
                </div>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            The Process
          </Pill>
          <h2>Our email &amp; retention process</h2>
          <p className="lead">
            Six stages. The last two run continuously once the programme is live.
          </p>
          <div className="erm-steps-grid">
            {processSteps.map((s) => (
              <div className="erm-card erm-step-card" key={s.num}>
                <div className="erm-step-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="erm-chips-card">
            <div className="erm-chips-head">
              <span className="erm-tile-sm erm-tile-blue">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
              </span>
              <h3>What sits behind those steps</h3>
            </div>
            <div className="erm-chips-grid">
              <ul className="check-list check-list-blue">
                {behindChips1.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <ul className="check-list check-list-blue">
                {behindChips2.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lifetime Value */}
      <section className="section erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-user-group" center>
            Lifetime Value
          </Pill>
          <h2>How we grow customer lifetime value</h2>
          <p className="lead">
            Four stages, in order. Skipping to “grow” before “retain” works is how brands
            end up discounting their best customers.
          </p>
          <div className="erm-ltv-grid">
            {ltvStages.map((s) => (
              <div className="erm-card erm-ltv-card" key={s.num}>
                <h6>{s.num}</h6>
                <div className="erm-ltv-head">
                  <span className="erm-tile-sm erm-tile-blue">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p className="erm-ltv-intro">{s.intro}</p>
                <ul className="check-list check-list-blue">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. By Goal */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-bullseye" center>
            By Goal
          </Pill>
          <h2>Retention marketing by business goal</h2>
          <p className="lead">
            Seven outcomes and the retention strategy each one needs.
          </p>
          <div className="erm-goals-list">
            {goals.map((g) => (
              <div className="erm-card erm-goal-card" key={g.title}>
                <div className="erm-goal-row">
                  <div className="erm-goal-left">
                    <span className="erm-tile-sm erm-tile-blue">
                      <i className={g.icon} aria-hidden="true" />
                    </span>
                    <h3>{g.title}</h3>
                  </div>
                  <div className="erm-goal-right">
                    <h4>{g.subtitle}</h4>
                    <p>{g.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Platforms */}
      <section className="section erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-screwdriver-wrench" center>
            Platforms
          </Pill>
          <h2>Platforms &amp; technology we work with</h2>
          <p className="lead">
            We work in whatever you already have where it is capable. Migration is a
            recommendation, not a precondition.
          </p>
          <div className="erm-plat-grid">
            {platforms.map((p) => (
              <div className="erm-card erm-plat-card" key={p.title}>
                <div className="erm-plat-head">
                  <span className="erm-tile-xs erm-tile-blue">
                    <i className={p.icon} aria-hidden="true" />
                  </span>
                  <h3>{p.title}</h3>
                </div>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Why Us */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our eCommerce email marketing agency</h2>
          <p className="lead">
            Eight things that separate lifecycle retention from sending more newsletters,
            and worth asking of any eCommerce email marketing agency you shortlist.
          </p>
          <div className="erm-why-grid">
            {whyUs.map((w) => (
              <div className="erm-card erm-iconbox-card" key={w.title}>
                <span className="erm-tile erm-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Proof */}
      <section className="section erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Proof
          </Pill>
          <h2>Retention results</h2>
          <p className="lead">
            Three engagements: challenge, retention strategy, implementation, result.
            Measured against the twelve months before we started.
          </p>
          <div className="erm-proof-grid">
            {caseStudies.map((c) => (
              <div className="erm-card erm-case-card" key={c.client}>
                <Image
                  src={c.img}
                  alt={c.alt}
                  width={1920}
                  height={1280}
                  className="erm-case-img"
                />
                <h4 className="erm-case-caption">{c.caption}</h4>
                <h6 className="erm-case-label">CLIENT</h6>
                <h3>
                  {c.nameHref ? <Link href={c.nameHref}>{c.name}</Link> : c.name}
                </h3>
                <p className="erm-case-sector">{c.sector}</p>
                <h6 className="erm-case-label">CHALLENGE</h6>
                <p className="erm-case-body">{c.challenge}</p>
                <h6 className="erm-case-label">RETENTION STRATEGY</h6>
                <p className="erm-case-body">{c.strategy}</p>
                <h6 className="erm-case-label">IMPLEMENTATION</h6>
                <p className="erm-case-body">{c.implementation}</p>
                <h6 className="erm-case-label">RESULT</h6>
                <div className="erm-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="erm-case-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <Link className="btn btn-white" href="/case-studies/">
                  Read case study{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <div className="erm-proof-links">
            <Link className="btn" href="/case-studies/">
              See all case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              Browse the portfolio
            </Link>
          </div>
          <p className="erm-proof-note">
            Retention outcomes vary heavily by category. A consumable with a 30-day
            cycle has far more headroom than a once-every-five-years purchase, and we
            will tell you which one you are on the call.
          </p>
        </div>
      </section>

      {/* 11. FAQs */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>Email &amp; Retention FAQs</h2>
          <p className="lead">
            Eight questions that come up before most retention engagements. More on{" "}
            <a href="/faqs/">our full FAQ page</a>.
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="erm-faq-guide">
            Prefer to read before you talk to anyone? Our{" "}
            <a href="/guides/customer-retention/">
              Customer Retention &amp; Email Marketing Guide
            </a>{" "}
            is the eight-chapter version of how we think about this work, published in
            full.
          </p>
        </div>
      </section>

      {/* 12. CTA */}
      {/* Related services (Phase 1 retarget, 2026-12-19) */}
      <section className="section section-soft erm-page">
        <div className="container">
          <Pill icon="fa-solid fa-link" center>
            Related Services
          </Pill>
          <h2>Retention works best on a store that converts</h2>
          <p className="lead">Flows can only recover the shoppers your store and catalog give them to work with.</p>
          <div className="card-grid">
            <div className="card">
              <h3>
                <Link href="/shopify-plus-agency/">Shopify Plus agency</Link>
              </h3>
              <p>Checkout, accounts and storefront work for larger catalogs, where retention and store operations meet.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/shopify-development-services/">Shopify development services</Link>
              </h3>
              <p>The theme, app and data-layer fixes that make browse, cart and purchase events reliable enough to automate on.</p>
            </div>
            <div className="card">
              <h3>
                <Link href="/conversion-rate-optimization/">eCommerce CRO services</Link>
              </h3>
              <p>Product-page, cart and checkout testing, so the traffic your emails bring back has a better chance of buying.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section final-cta final-cta-blue erm-page erm-cta">
        <div className="container">
          <h2>Find out what your owned channels are leaving on the table</h2>
          <p className="lead">
            Get a free retention audit. We will review your flows, list health and
            repurchase data, and tell you what the missing automation is worth annually —
            whether or not you hire us.
          </p>
          <div className="btn-row erm-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
              retention audit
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

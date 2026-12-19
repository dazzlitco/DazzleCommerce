import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Klaviyo Agency & Email Marketing | Dazzle Commerce",
  description: "A Klaviyo agency for Shopify brands: flows, campaigns, segmentation and SMS run for profitable retention, not discount blasts to the whole list.",
  alternates: { canonical: "https://dazzlecommerce.com/klaviyo-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/klaviyo-agency/",
    siteName: "Dazzle Commerce",
    title: "Klaviyo Agency & Email Marketing | Dazzle Commerce",
    description: "A Klaviyo agency for Shopify brands: flows, campaigns, segmentation and SMS run for profitable retention, not discount blasts to the whole list.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Klaviyo Agency & Email Marketing | Dazzle Commerce",
    description: "A Klaviyo agency for Shopify brands: flows, campaigns, segmentation and SMS run for profitable retention, not discount blasts to the whole list.",
  },
};

const heroChecks = [
  "Flows built around behaviour, not a template pack",
  "Campaigns segmented by value and intent",
  "Deliverability and list health watched like revenue"
];

const problems = [
  { title: "Flows installed, then forgotten", body: "Default welcome and abandonment emails, unedited since setup, pointing at old products and expired offers. Your highest-intent moments handled by your stalest copy.", icon: "fa-solid fa-diagram-project" },
  { title: "The whole list, every time", body: "Every campaign to everyone, including people who bought yesterday and people who have not opened in a year. Engagement falls, deliverability follows, discounts rise.", icon: "fa-solid fa-bullhorn" },
  { title: "Discounts training your customers", body: "A code in every email teaches shoppers that full price is for the impatient. Revenue looks busy while margin and brand quietly erode.", icon: "fa-solid fa-tags" },
  { title: "Capture that annoys more than it earns", body: "A popup in the first three seconds, no reason to join beyond a percentage, and forms that collect addresses the programme then ignores.", icon: "fa-solid fa-envelope" },
  { title: "Segments that are just lists", body: "Engaged defined once, never revisited; no value, category or lifecycle logic. Klaviyo can tell your best customer from a competition entrant, if asked.", icon: "fa-solid fa-users" },
  { title: "Deliverability discovered in the spam folder", body: "Authentication, sunset policy and complaint rates unwatched until open rates fall off a cliff. By then the repair takes months, not days.", icon: "fa-solid fa-shield-halved" },
];

const services = [
  { title: "Klaviyo Audit & Roadmap", body: "Account, flows, campaigns, segments, capture and deliverability read against revenue. You get a sequenced plan with the reasoning attached, including what to stop sending — often the most profitable page in the document.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/ecommerce-growth-assessment-report.webp", imgW: 2048, imgH: 1152, alt: "Retention audit report reviewed for a Shopify brand" },
  { title: "Flow Build & Rebuild", body: "Welcome, browse and checkout abandonment, post-purchase, replenishment, winback, sunset and the category-specific moments in between. Written, designed and branched around behaviour and value, not cloned from a template pack.", icon: "fa-solid fa-diagram-project", img: "/images/ecommerce-creative-content-email-graphics.webp", imgW: 1920, imgH: 1280, alt: "Email flow graphics being designed for a store" },
  { title: "Campaign Calendar & Creative", body: "Campaigns with a reason: launches, education, proof, seasonality and genuine offers, designed and written in your voice and sent to the segments they are true for. A rhythm your list can trust.", icon: "fa-solid fa-calendar-days", img: "/images/ecommerce-creative-content-harvest-table-email.webp", imgW: 1920, imgH: 1280, alt: "Seasonal email campaign creative for a food brand" },
  { title: "Segmentation & Personalisation", body: "Lifecycle, value, category and engagement segments that stay current, with product and content personalisation where data supports it. Smaller sends, better revenue per email, healthier list.", icon: "fa-solid fa-users", img: "/images/ecommerce-creative-content-nutriblend-email.webp", imgW: 1920, imgH: 1280, alt: "Segmented email creative for a supplement brand" },
  { title: "SMS, Where It Earns Its Place", body: "Text used sparingly for moments that justify interrupting someone — delivery, drops, genuine deadlines — with consent and frequency handled properly. If SMS does not fit your brand, we will not sell it.", icon: "fa-solid fa-comment-sms", img: "/images/gdx-ret.webp", imgW: 1792, imgH: 1344, alt: "Retention messaging planned across email and SMS" },
  { title: "Deliverability & List Health", body: "Authentication, domain setup, engagement and sunset policy, and monitoring that catches problems while they are small. The unglamorous work that decides whether any of the rest is seen.", icon: "fa-solid fa-shield-halved", img: "/images/ecs-measure.webp", imgW: 1536, imgH: 1024, alt: "Engagement and revenue charts monitored for list health" },
];

const processSteps = [
  { num: "01", title: "Audit & Baseline", body: "Revenue by flow and campaign, list health, capture rate and deliverability recorded honestly. This baseline is what later claims get measured against." },
  { num: "02", title: "Roadmap & Offers", body: "Flow priorities, campaign rhythm, segmentation model and discount policy agreed with margin in the room, not decided per send." },
  { num: "03", title: "Flows First", body: "Highest-intent moments rebuilt and launched in order, so the programme starts paying before the calendar is perfect." },
  { num: "04", title: "Campaign Rhythm", body: "A calendar tied to stock, seasonality and launches, with creative produced ahead instead of the night before." },
  { num: "05", title: "Test & Refine", body: "Subject, offer, timing and content tests with hypotheses logged. Winners adopted, losers remembered, neither exaggerated." },
  { num: "06", title: "Report & Compound", body: "Monthly revenue, margin and list-health reporting, with the next round of flows and segments drawn from what the data showed." },
];

const scopeGroups = [
  { title: "Flows", icon: "fa-solid fa-diagram-project", items: ["Welcome and capture journeys", "Browse and checkout abandonment", "Post-purchase and replenishment", "Winback and sunset"] },
  { title: "Campaigns", icon: "fa-solid fa-calendar-days", items: ["Calendar and send strategy", "Copy and design in your voice", "Launches and seasonal moments", "Offer and discount policy"] },
  { title: "Audience", icon: "fa-solid fa-users", items: ["Lifecycle and value segments", "Engagement and sunset rules", "Capture forms and popups", "Preference and consent hygiene"] },
  { title: "Health & Data", icon: "fa-solid fa-shield-halved", items: ["Authentication and domains", "Deliverability monitoring", "Shopify data and events", "Testing log and reporting"] },
];

const whyUs = [
  { title: "Independent advice", body: "We are not a Klaviyo partner and earn nothing from your plan tier. If a cheaper tool or fewer sends serve you better, we can say so.", icon: "fa-solid fa-scale-balanced" },
  { title: "Margin, not just revenue", body: "Discount policy set with your economics, segments that protect full-price buyers, and reporting that shows what email kept, not only what it sold.", icon: "fa-solid fa-piggy-bank" },
  { title: "Copy and design included", body: "Flows and campaigns written and designed by the team accountable for results. No strategy documents waiting on a freelancer.", icon: "fa-solid fa-pen-nib" },
  { title: "Store-aware retention", body: "Stock, launches, paid campaigns and product pages considered before every send. Email should never promote what the warehouse cannot ship.", icon: "fa-solid fa-store" },
  { title: "List health as revenue", body: "Sunset policies and engagement discipline that feel like sending less and behave like earning more, because inbox placement is money.", icon: "fa-solid fa-shield-halved" },
  { title: "Knowledge you keep", body: "Segments, logic and test results documented in your account. If you take it in-house later, you inherit a system, not a mystery.", icon: "fa-solid fa-brain" },
];

const scenarios = [
  { label: "FOOD · SEASONAL", title: "A list that only hears from the brand at Christmas", situation: "A food store with strong seasonal peaks, a large quiet list, and flows that say nothing between first order and the next big discount.", approach: "Rebuild post-purchase and replenishment around how products are actually used, plan a seasonal calendar that warms the list before peaks, and sunset the truly gone.", img: "/images/email-retention-marketing-harvest-table.webp", imgW: 1920, imgH: 1280, alt: "Seasonal food products, illustrating email retention planning" },
  { label: "SUPPLEMENTS · REPEAT-LED", title: "Repeat product, one-size-fits-all email", situation: "Supplements customers reorder on a cycle, but reminders ignore pack size and start date, and subscribers get the same discounts as strangers.", approach: "Replenishment timed to real usage, subscriber segments protected from acquisition offers, and education flows that reduce churn instead of bribing it.", img: "/images/email-retention-marketing-nutriblend.webp", imgW: 1920, imgH: 1280, alt: "Supplement products, illustrating replenishment email flows" },
  { label: "BEAUTY · DISCOUNT-DEPENDENT", title: "Every campaign a code, every code a little bigger", situation: "A skincare brand whose list has learned to wait for sales. Open rates hold, full-price revenue does not, and nobody wants to be first to stop.", approach: "Rebuild value segments, replace most discounts with proof, routines and early access, and reserve codes for moments where they genuinely change behaviour.", img: "/images/ecommerce-seo-verdant-skincare.webp", imgW: 1920, imgH: 1280, alt: "Skincare bottles with botanicals, illustrating beauty email marketing" },
];

const engagements = [
  { title: "Klaviyo Audit", body: "A fixed-scope diagnosis and roadmap if your team will implement, or you want the case made before a retainer.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Flows, list and deliverability", "Sequenced roadmap", "Walkthrough with your team"] },
  { title: "Flows Build", body: "The core system built properly: capture, flows, segments and health, handed over documented.", icon: "fa-solid fa-diagram-project", items: ["Priority flows live", "Segmentation model", "Training and documentation"] },
  { title: "Full Retention Retainer", body: "Flows, campaigns, SMS and testing run monthly, reported on revenue, margin and list health.", icon: "fa-solid fa-arrows-rotate", items: ["Calendar and creative included", "Testing rounds logged", "One report, honest numbers"] },
];

const faqs = [
  { q: "Are you a Klaviyo partner?", a: "No, and we would rather say so than imply otherwise. We are independent practitioners who work in Klaviyo every week and earn nothing from your plan or send volume. For most brands that independence is worth more than a badge: our incentive is your margin, including advising fewer sends or a different tool where that is true." },
  { q: "How much revenue should email drive?", a: "It varies enormously by category, repeat rate, list age and how much discounting is hidden in the number, so be wary of universal percentages. The audit benchmarks your programme against your own economics and lifecycle, then sets targets we can defend. A smaller, full-price email share can be worth more than a larger discounted one." },
  { q: "How fast do flows show results?", a: "Rebuilt abandonment and welcome flows usually show movement within weeks because they meet existing intent. Post-purchase and winback compound over months as cohorts pass through them. We sequence by that reality and report against the baseline, rather than promising a figure by a date." },
  { q: "Do you write and design the emails?", a: "Yes. Copy, design and build are included, in your brand voice and templates your team can reuse. If you have strong in-house creative, we will direct and test it instead. Either way, strategy does not sit in a document waiting for someone to make the emails." },
  { q: "How often should we send campaigns?", a: "As often as you have something true and useful for a defined segment, which is rarely daily and rarely monthly. Frequency is set by engagement, stock and seasonality, and watched through unsubscribes and revenue per send. Sending less to better segments is a common early win." },
  { q: "Can you migrate us to Klaviyo from another platform?", a: "Yes — lists, consent status, segments, templates and flow logic moved from Mailchimp, Omnisend, WooCommerce tools and others, with deliverability warmed properly rather than blasting the full list on day one. Historical engagement data is carried where the source allows, and gaps are named." },
  { q: "What does a Klaviyo agency cost?", a: "List size, flow estate, campaign volume and creative needs decide it, so we quote after the audit. Our pricing page explains how engagements are scoped. Judge the fee against margin contribution and list health, not against the cheapest per-email quote." },
  { q: "Do we need SMS as well?", a: "Maybe. SMS earns its place for time-sensitive, high-intent moments and annoys people when used as a second email channel. Consent, cost per send and brand fit all matter. We will recommend it where the numbers support it and skip it where they do not." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No prices, ratings, partner status or review counts
 * are claimed.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/klaviyo-agency/#service",
      name: "Klaviyo Email Marketing",
      serviceType: "Klaviyo email and SMS marketing",
      url: "https://dazzlecommerce.com/klaviyo-agency/",
      description: "A Klaviyo agency for Shopify brands: flows, campaigns, segmentation and SMS run for profitable retention, not discount blasts to the whole list.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Klaviyo Email Marketing", item: "https://dazzlecommerce.com/klaviyo-agency/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function KlaviyoAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero klvya-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-envelope-open-text">Klaviyo Agency</Pill>
              <h1>Klaviyo Agency for Retention That Compounds</h1>
              <p className="lead">Klaviyo email marketing run as a revenue system — flows that catch the moments that matter, campaigns people actually open, and segmentation that stops discounts training your best customers to wait.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row klvya-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a Klaviyo review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/email-retention-marketing-hero.webp" alt="Email campaign design on a laptop, illustrating Klaviyo agency work" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section klvya-page">
        <div className="container">
          <div className="klvya-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Retention, Systematically</Pill>
              <h2 className="klvya-intro-h2">A Klaviyo email marketing agency, without the blasts</h2>
              <p className="klvya-intro-p">Most Shopify brands own a Klaviyo account and use a tenth of it. A welcome email from two years ago, an abandoned checkout flow nobody has read since, and campaigns sent to the entire list whenever revenue dips. The list grows, engagement thins, discounts deepen, and email gets described as saturated. It is rarely saturated. It is usually unmanaged — which is good news, because unmanaged is fixable in weeks rather than quarters.</p>
              <p className="klvya-intro-p">Our Klaviyo agency work treats retention as a system: capture that earns the address, flows for the moments behaviour predicts money, campaigns with a reason to exist, and segmentation that protects margin. Klaviyo growth does not come from sending more; it comes from sending the right thing to the smaller group it is true for, and leaving everyone else alone until it is their turn. We are independent practitioners, not a Klaviyo partner, and we think that is worth stating plainly: our advice is about your revenue, not a platform tier.</p>
              <p className="klvya-intro-p">Email also works best when the rest of the store agrees with it. Flows sit inside our wider <Link href="/email-retention-marketing/">email and retention marketing</Link> practice, offers are set with our <Link href="/shopify-marketing-agency/">Shopify marketing agency</Link> team so paid and email stop undercutting each other, and landing templates come from our <Link href="/shopify-web-design-agency/">Shopify web design agency</Link>. Arriving from another platform? Retention is reconnected inside our <Link href="/shopify-migration-services/">Shopify migration services</Link>.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-email.webp" alt="Email programme being audited on a laptop screen" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Klaviyo accounts underperform</h2>
          <p className="lead">The platform is capable and the list is willing. The programme between them is usually where revenue goes missing.</p>
          <div className="klvya-grid">
            {problems.map((it) => (
              <article className="klvya-card klvya-iconbox-card" key={it.title}>
                <span className="klvya-icon-tile klvya-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Klaviyo services</h2>
          <p className="lead">Six workstreams, usually starting with flows and list health because that is where the fastest honest money sits.</p>
          <div className="klvya-serv-grid">
            {services.map((it) => (
              <article className="klvya-card klvya-serv-card" key={it.title}>
                <Image className="klvya-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="klvya-serv-head">
                  <span className="klvya-icon-tile klvya-tile-blue klvya-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="klvya-serv-close">Retention compounds with acquisition: see our <Link href="/shopify-marketing-agency/">Shopify marketing agency</Link> for the full mix, <Link href="/email-retention-marketing/">email and retention marketing</Link> for platform-agnostic work, and <Link href="/shopify-seo-agency/">Shopify SEO agency</Link> for demand that does not need renting.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a Klaviyo engagement runs</h2>
          <p className="lead">Six stages, with flows earning while campaigns are still being planned.</p>
          <div className="klvya-process-grid">
            {processSteps.map((it) => (
              <article className="klvya-card klvya-step-card" key={it.num}>
                <span className="klvya-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we run inside your Klaviyo</h2>
          <p className="lead">Concrete assets in your account, documented so your team can see the logic.</p>
          <div className="klvya-scope-grid">
            {scopeGroups.map((g) => (
              <article className="klvya-card klvya-scope-card" key={g.title}>
                <div className="klvya-scope-head">
                  <span className="klvya-icon-tile klvya-tile-blue klvya-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why brands hand us their Klaviyo</h2>
          <p className="lead">Because retention rewards consistency, and consistency is what busy teams run out of first.</p>
          <div className="klvya-why-grid">
            {whyUs.map((it) => (
              <article className="klvya-card klvya-iconbox-card" key={it.title}>
                <span className="klvya-icon-tile klvya-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="klvya-proof-grid">
            {scenarios.map((c) => (
              <article className="klvya-card klvya-case-card" key={c.title}>
                <Image className="klvya-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="klvya-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="klvya-case-label">THE SITUATION</h6>
                <p className="klvya-case-problem">{c.situation}</p>
                <h6 className="klvya-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="klvya-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="klvya-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own store, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">We scope to list size, flow estate and campaign rhythm. No fee is quoted here because a number without the audit would be invented.</p>
          <div className="klvya-grid">
            {engagements.map((e) => (
              <article className="klvya-card klvya-iconbox-card" key={e.title}>
                <span className="klvya-icon-tile klvya-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="klvya-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the store</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section klvya-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Klaviyo agency FAQs</h2>
          <p className="lead">Eight questions Shopify brands ask before handing over email.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="klvya-faq-guide">See retention in the full mix at our <Link href="/shopify-marketing-agency/">Shopify marketing agency</Link>, or the platform-agnostic <Link href="/email-retention-marketing/">email and retention marketing</Link> page. General questions are on <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue klvya-page klvya-cta">
        <div className="container">
          <h2>Find out what your list is actually worth</h2>
          <p className="lead">Book a strategy call and we will look at your flows, segments and list health — then tell you plainly where the revenue is hiding, what to stop sending, and what we would build first.</p>
          <div className="btn-row klvya-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

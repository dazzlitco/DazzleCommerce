import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon DSP Agency & Programmatic Ads | Dazzle Commerce",
  description: "An Amazon DSP agency candid about eligibility and minimums: programmatic display and video on and off Amazon, measured against total sales.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-dsp-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-dsp-agency/",
    siteName: "Dazzle Commerce",
    title: "Amazon DSP Agency & Programmatic Ads | Dazzle Commerce",
    description: "An Amazon DSP agency candid about eligibility and minimums: programmatic display and video on and off Amazon, measured against total sales.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon DSP Agency & Programmatic Ads | Dazzle Commerce",
    description: "An Amazon DSP agency candid about eligibility and minimums: programmatic display and video on and off Amazon, measured against total sales.",
  },
};

const heroChecks = [
  "Eligibility, routes and minimums explained before any commitment",
  "Audiences built from shopping behaviour, not demographic guesswork",
  "Judged on total sales and new customers, not impressions served"
];

const problems = [
  {
    "title": "Too small to learn",
    "body": "A modest budget spread across audiences, formats and placements until no cell gathers enough data to judge. Programmatic without statistical patience is just expensive display.",
    "icon": "fa-solid fa-chart-simple"
  },
  {
    "title": "Retargeting everyone forever",
    "body": "Ninety-day pools, no frequency discipline and creative that never changes. Shoppers who bought elsewhere weeks ago are still being chased at full price.",
    "icon": "fa-solid fa-rotate-left"
  },
  {
    "title": "Sponsored Display duplicated",
    "body": "DSP and Sponsored Display aimed at identical audiences with no division of labour, so the brand bids against itself and credits whichever report arrives first.",
    "icon": "fa-solid fa-copy"
  },
  {
    "title": "Creative borrowed from listings",
    "body": "A product photo, a logo and a price, resized into every placement. Display and video are creative channels; catalogue assets rarely survive the journey.",
    "icon": "fa-solid fa-image"
  },
  {
    "title": "Impressions reported as success",
    "body": "Reach, views and click rates presented without total sales, branded search or new-to-brand context. Busy is not the same as effective.",
    "icon": "fa-solid fa-eye"
  },
  {
    "title": "No landing experience",
    "body": "Premium video sending shoppers to a thin detail page or an outdated Store, wasting the most expensive click in the plan at the final step.",
    "icon": "fa-solid fa-store"
  }
];

const services = [
  {
    "title": "DSP Readiness & Access Planning",
    "body": "We assess catalog, traffic, retargeting pools, marketplaces and budget against the access routes and minimums that actually apply to you, and give a plain go, not-yet or use-Sponsored-Display answer.",
    "icon": "fa-solid fa-list-check",
    "img": "/images/book-a-strategy-call-assessment.webp",
    "alt": "Amazon DSP eligibility and readiness being assessed",
    "imgW": 2048,
    "imgH": 1152
  },
  {
    "title": "Audience Strategy",
    "body": "In-market, lifestyle, competitor-viewed, product-viewed and past-purchaser audiences built around how your category is really shopped, with exclusions and lookback windows that respect purchase cycles.",
    "icon": "fa-solid fa-users",
    "img": "/images/cmp-strategy.webp",
    "alt": "Audience strategy for Amazon DSP planned at a desk",
    "imgW": 1600,
    "imgH": 1067
  },
  {
    "title": "Display & Video Creative",
    "body": "Placements deserve purpose-made creative: clear product, one message, brand present early, sizes and lengths built for where ads actually run. We produce and test it in-house.",
    "icon": "fa-solid fa-clapperboard",
    "img": "/images/ecommerce-creative-content-grooming-brand-ads.webp",
    "alt": "Brand advertising creative produced for Amazon DSP",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Retargeting & Cross-Sell",
    "body": "Viewed-not-bought, cart and past-purchaser programmes with frequency caps, recency tiers and cross-sell logic, so reminders stay useful and replenishment arrives when products run out.",
    "icon": "fa-solid fa-rotate-left",
    "img": "/images/ecommerce-creative-content-nutriblend-ads.webp",
    "alt": "Retargeting ad creative for a repeat-purchase brand",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Conquesting & Prospecting",
    "body": "Category and competitor audiences used deliberately, with budgets ring-fenced as discovery and judged over sensible windows rather than against brand-search efficiency.",
    "icon": "fa-solid fa-bullseye",
    "img": "/images/usa-acq-paid.webp",
    "alt": "Paid prospecting campaign data on a laptop",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Measurement & Incrementality Thinking",
    "body": "Total sales, branded search, new-to-brand where Amazon reports it, and clean comparisons against Sponsored Ads. Where tests are feasible at your scale, we design them; where not, we say what is inference.",
    "icon": "fa-solid fa-chart-column",
    "img": "/images/mkg-measure.webp",
    "alt": "Amazon DSP performance measured against total sales",
    "imgW": 1536,
    "imgH": 1024
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Readiness Check",
    "body": "Traffic, pools, catalog, margins and the access routes and minimums applying to your marketplaces. Some engagements honestly end here, with a cheaper plan."
  },
  {
    "num": "02",
    "title": "Audience Architecture",
    "body": "Prospecting, conquesting, retargeting and loyalty audiences defined with exclusions, lookbacks and the job each must do."
  },
  {
    "num": "03",
    "title": "Creative & Landing Pages",
    "body": "Display and video produced for placements, Store and detail pages checked so expensive clicks land somewhere worthy of them."
  },
  {
    "num": "04",
    "title": "Controlled Launch",
    "body": "Spend released by audience tier, frequency watched daily at first, and early cuts made on agreed evidence thresholds."
  },
  {
    "num": "05",
    "title": "Optimise & Rotate",
    "body": "Budgets follow performance, creative refreshes before fatigue, and Sponsored Display overlap reviewed so channels stay complementary."
  },
  {
    "num": "06",
    "title": "Monthly Judgement",
    "body": "A report that separates what DSP caused, what it assisted and what we cannot prove — with next month budget argued from that evidence."
  }
];

const scopeGroups = [
  {
    "title": "Audiences",
    "icon": "fa-solid fa-users",
    "items": [
      "In-market and lifestyle",
      "Competitor and category viewed",
      "Past purchasers",
      "Custom exclusions"
    ]
  },
  {
    "title": "Formats",
    "icon": "fa-solid fa-display",
    "items": [
      "Display on and off Amazon",
      "Online video",
      "Streaming TV where suitable",
      "Audio where suitable"
    ]
  },
  {
    "title": "Creative",
    "icon": "fa-solid fa-pen-nib",
    "items": [
      "Placement-sized display",
      "Short video cuts",
      "Message testing",
      "Store landing pages"
    ]
  },
  {
    "title": "Control",
    "icon": "fa-solid fa-gauge-high",
    "items": [
      "Frequency caps",
      "Lookback windows",
      "Budget tiers",
      "Overlap with Sponsored Ads"
    ]
  }
];

const whyUs = [
  {
    "title": "We will talk you out of it",
    "body": "If your pools or budget cannot support learning, Sponsored Display is the recommendation. A DSP agency that never says no is a sales channel.",
    "icon": "fa-solid fa-handshake"
  },
  {
    "title": "No invented thresholds",
    "body": "Minimums and eligibility vary and change. We verify the routes available to your brand rather than quoting numbers that may not apply to you.",
    "icon": "fa-solid fa-list-check"
  },
  {
    "title": "Full-funnel ownership",
    "body": "Search, Sponsored Display and DSP planned together, with exclusions and budgets that stop your own channels bidding against each other.",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "title": "Creative in-house",
    "body": "Audience insight reaches the next video cut in days, not through another supplier’s queue and a fresh brief.",
    "icon": "fa-solid fa-clapperboard"
  },
  {
    "title": "Honest measurement",
    "body": "Assisted and incremental are different words. We use them carefully and show total sales alongside platform attribution.",
    "icon": "fa-solid fa-chart-line"
  },
  {
    "title": "Transparent fees",
    "body": "Media spend and our fee separated clearly, accounts visible to you, no blended rate hiding what Amazon actually received.",
    "icon": "fa-solid fa-eye"
  }
];

const scenarios = [
  {
    "label": "SUPPLEMENTS · LARGE POOLS",
    "title": "Retargeting outgrowing Sponsored Display",
    "situation": "A supplement brand with heavy detail-page traffic, repeat purchase cycles and retargeting limited to blunt audiences and windows.",
    "approach": "Tier pools by recency and behaviour, time replenishment to real usage, cross-sell the range, and cap frequency so loyal customers are reminded rather than pursued.",
    "img": "/images/case-nutriblend.webp",
    "alt": "Supplement products illustrating Amazon DSP retargeting",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "APPLIANCES · CONSIDERED PURCHASE",
    "title": "Weeks of comparison, one last click",
    "situation": "A considered appliance purchase researched across sites and videos, while the brand only advertises at the final Amazon search.",
    "approach": "Use category and competitor-viewed audiences with video that answers comparison questions, retarget detail-page viewers, and judge the programme on total sales over the real decision window.",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Appliances illustrating considered-purchase DSP advertising",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "BEAUTY · ON AND OFF AMAZON",
    "title": "Shopping signals beyond the marketplace",
    "situation": "A beauty brand selling through Amazon and its own store, wanting Amazon in-market signals to inform wider prospecting without duplicating spend.",
    "approach": "Build one audience architecture across both destinations, exclude recent purchasers properly, and report Amazon and direct results separately rather than blending them into a compliment.",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Beauty brand illustrating Amazon DSP on and off Amazon",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "DSP Readiness Assessment",
    "body": "A fixed-scope answer to the only first question: should you be in DSP at all, through which route, and at what scale.",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "items": [
      "Pool and traffic analysis",
      "Access and minimums check",
      "Go or not-yet recommendation"
    ]
  },
  {
    "title": "Managed DSP",
    "body": "Audiences, creative, trading and measurement run by our team, coordinated with whoever manages your Sponsored Ads.",
    "icon": "fa-solid fa-display",
    "items": [
      "Audience and creative included",
      "Frequency and budget control",
      "Monthly evidence reporting"
    ]
  },
  {
    "title": "Inside Full-Funnel Advertising",
    "body": "DSP as one layer of a single Amazon media plan, with budget free to move to search or video when evidence says so.",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "One plan and one target",
      "Shared exclusions",
      "No channel to defend"
    ]
  }
];

const faqs = [
  {
    "q": "What is Amazon DSP?",
    "a": "Amazon’s demand-side platform: programmatic display, video and audio advertising using Amazon shopping signals, running on Amazon properties and across other sites and apps. It offers finer audiences and formats than Sponsored Display, in exchange for more complexity and usually larger budgets."
  },
  {
    "q": "What are the Amazon DSP minimums?",
    "a": "They vary by marketplace, category and access route — self-service, managed service or through an agency — and they change. Anyone quoting one universal number is guessing. We verify what applies to your brand during the readiness check, before you commit to anything."
  },
  {
    "q": "Who is eligible for Amazon DSP?",
    "a": "Brands selling on Amazon and, in many cases, advertisers who do not, subject to Amazon’s requirements and the route used. Eligibility is only half the question; whether your traffic and budget can support learning matters more, and we assess both."
  },
  {
    "q": "DSP or Sponsored Display?",
    "a": "Sponsored Display is simpler, quicker and right for many brands. DSP adds finer audiences, off-Amazon reach, video and audio, and better control — valuable at scale, wasteful below it. We run both and have no reason to push the larger one."
  },
  {
    "q": "Can DSP advertise products not sold on Amazon?",
    "a": "In many circumstances yes, using Amazon audiences to drive traffic elsewhere, subject to Amazon policies and access routes. If that is your goal, tell us early, because measurement and landing pages need planning differently."
  },
  {
    "q": "How do you measure DSP performance?",
    "a": "Platform attribution alongside total sales, branded search, new-to-brand where reported and Sponsored Ads interaction. We distinguish caused, assisted and unproven, and design clean tests where your scale makes them meaningful rather than decorative."
  },
  {
    "q": "Do you make the video and display creative?",
    "a": "Yes, in-house: placement-sized display, short video cuts and message variants, informed by audience performance. Existing brand footage is re-cut where it is strong enough; listing photos resized into banners are not a creative strategy."
  },
  {
    "q": "How do we choose the best Amazon DSP agency?",
    "a": "Ask who will tell you not to use DSP, how fees and media are separated, how overlap with Sponsored Display is prevented, and what measurement looks like beyond impressions. The answers matter more than badges, including ours."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-dsp-agency/#service",
      name: "Amazon DSP Advertising Services",
      serviceType: "Amazon DSP programmatic advertising management",
      url: "https://dazzlecommerce.com/amazon-dsp-agency/",
      description: "An Amazon DSP agency candid about eligibility and minimums: programmatic display and video on and off Amazon, measured against total sales.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon DSP Advertising Services", item: "https://dazzlecommerce.com/amazon-dsp-agency/" },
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

export default function AmazonDspAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amdsp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-display">Amazon DSP Agency</Pill>
              <h1>Amazon DSP Agency, Honest About Whether You Need DSP</h1>
              <p className="lead">Programmatic display, video and audio using Amazon shopping signals, on and off Amazon — recommended when your scale justifies it, and talked out of when it does not.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amdsp-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Check if DSP fits</Link>
                <Link className="btn btn-outline" href="/amazon-advertising-agency/">All Amazon advertising <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-creative-content-ad-banners.webp" alt="Display advertising creative reviewed by an Amazon DSP agency" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amdsp-page">
        <div className="container">
          <div className="amdsp-intro-grid">
            <div>
              <Pill icon="fa-solid fa-bullseye">Programmatic, Properly</Pill>
              <h2 className="amdsp-intro-h2">The best Amazon DSP agency for you might say not yet</h2>
              <p className="amdsp-intro-p">Amazon DSP is genuinely powerful: display, video and audio advertising informed by Amazon shopping signals, reaching people on Amazon properties and across the wider web and apps. It is also the Amazon channel most often sold to brands too small to learn from it. Access routes, eligibility and spending minimums vary by marketplace, category and whether you buy self-service or through managed routes — so we will not quote you a threshold from a blog post. We check your actual position first.</p>
              <p className="amdsp-intro-p">If Sponsored Display and Sponsored Brands can reach your shoppers at your current scale, our <Link href="/amazon-advertising-agency/">Amazon advertising team</Link> will recommend exactly that. DSP earns its place when retargeting pools are large, category conquesting needs finer audiences, video deserves premium placements, or you sell off Amazon too and want shopping signals to work there.</p>
              <p className="amdsp-intro-p">We claim no Amazon partner status or insider access on this page, because you should choose a DSP agency on audience thinking, creative and measurement — the things that decide results. Access is arranged through the legitimate routes available to your brand, in accounts you can see, with spend and fees separated clearly.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/mkg-hero.webp" alt="Marketer planning Amazon DSP audiences and placements" width={1792} height={1120} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>How DSP budgets get wasted</h2>
          <p className="lead">Programmatic rewards scale and punishes vagueness. These are the usual ways money leaves quietly.</p>
          <div className="amdsp-grid">
            {problems.map((it) => (
              <article className="amdsp-card amdsp-iconbox-card" key={it.title}>
                <span className="amdsp-icon-tile amdsp-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon DSP services</h2>
          <p className="lead">Six workstreams, starting with whether DSP belongs in your plan at all.</p>
          <div className="amdsp-serv-grid">
            {services.map((it) => (
              <article className="amdsp-card amdsp-serv-card" key={it.title}>
                <Image className="amdsp-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amdsp-serv-head">
                  <span className="amdsp-icon-tile amdsp-tile-blue amdsp-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amdsp-serv-close">DSP sits above search, not instead of it: our <Link href="/amazon-ppc-agency/">Amazon PPC agency</Link> keeps the high-intent terms efficient while programmatic creates and recovers demand. One plan, shared exclusions, no self-competition.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a DSP engagement runs</h2>
          <p className="lead">Eligibility, audiences, creative, then spend — in that order.</p>
          <div className="amdsp-process-grid">
            {processSteps.map((it) => (
              <article className="amdsp-card amdsp-step-card" key={it.num}>
                <span className="amdsp-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>Audiences, formats and measurement</h2>
          <p className="lead">What we actually build and manage inside a DSP programme.</p>
          <div className="amdsp-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amdsp-card amdsp-scope-card" key={g.title}>
                <div className="amdsp-scope-head">
                  <span className="amdsp-icon-tile amdsp-tile-blue amdsp-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Choosing the best Amazon DSP agency for your scale</h2>
          <p className="lead">Not the loudest credentials, but the team that protects the budget between channels.</p>
          <div className="amdsp-why-grid">
            {whyUs.map((it) => (
              <article className="amdsp-card amdsp-iconbox-card" key={it.title}>
                <span className="amdsp-icon-tile amdsp-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>When DSP earns its place</h2>
          <p className="lead">Three situations where programmatic is the right tool, and how we would run it.</p>
          <div className="amdsp-proof-grid">
            {scenarios.map((c) => (
              <article className="amdsp-card amdsp-case-card" key={c.title}>
                <Image className="amdsp-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amdsp-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amdsp-case-label">THE SITUATION</h6>
                <p className="amdsp-case-problem">{c.situation}</p>
                <h6 className="amdsp-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amdsp-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amdsp-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. Formats, eligibility and minimums depend on marketplace, category and access route, and are verified for your brand before any plan.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">A readiness assessment, managed DSP, or DSP inside full-funnel advertising.</p>
          <div className="amdsp-grid">
            {engagements.map((e) => (
              <article className="amdsp-card amdsp-iconbox-card" key={e.title}>
                <span className="amdsp-icon-tile amdsp-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amdsp-serv-close">That combined shape is our <Link href="/amazon-advertising-agency/">Amazon advertising agency</Link> service. Unsure about scale? <Link href="/contact/">Tell us your traffic and marketplaces</Link> and we will answer plainly.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amdsp-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon DSP FAQs</h2>
          <p className="lead">Eight questions brands ask about eligibility, minimums and measurement.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amdsp-faq-guide">Comparing channels? Our <Link href="/amazon-advertising-agency/">Amazon advertising</Link> and <Link href="/amazon-ppc-agency/">PPC pages</Link> set out the full funnel, and <Link href="/faqs/">the full FAQ page</Link> covers the rest.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amdsp-page amdsp-cta">
        <div className="container">
          <h2>Find out if DSP is right for your scale</h2>
          <p className="lead">Book a strategy call and we will look at traffic, pools, catalog and budget — then tell you plainly whether DSP, Sponsored Display or better search deserves the money first.</p>
          <div className="btn-row amdsp-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

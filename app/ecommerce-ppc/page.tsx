import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce PPC Agency & Paid Advertising | Dazzle Commerce",
  description:
    "eCommerce PPC management across Google Ads, Shopping, Performance Max, Meta and Amazon, structured around SKU margin and reported on blended CAC.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-ppc/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-ppc/",
    siteName: "Dazzle Commerce",
    title: "eCommerce PPC Agency & Paid Advertising | Dazzle Commerce",
    description:
      "eCommerce PPC management across Google Ads, Shopping, Performance Max, Meta and Amazon, structured around SKU margin and reported on blended CAC.",
    modifiedTime: "2026-09-03T12:03:24-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce PPC Agency & Paid Advertising | Dazzle Commerce",
    description:
      "eCommerce PPC management across Google Ads, Shopping, Performance Max, Meta and Amazon, structured around SKU margin and reported on blended CAC.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const faqs: Faq[] = [
  {
    q: "How much should we spend on eCommerce PPC?",
    a: "Enough that the data is statistically useful and not so much that a bad month is existential. Practically, most stores need at least $5,000–$8,000/month in media before paid search produces reliable signal, and paid social needs more because creative testing consumes budget. We would rather tell you the floor honestly than take on an account that cannot get there.",
  },
  {
    q: "What is your management fee?",
    a: (
      <>
        PPC management typically runs $2,000–$7,000/month depending on channels, spend
        level and complexity, separate from your ad spend. We do not work on
        percentage-of-spend, because it rewards us for spending more rather than earning
        more. <Link href="/pricing/">Our pricing page</Link> explains how we scope it.
      </>
    ),
  },
  {
    q: "Who owns the ad accounts?",
    a: "You do, always. We work inside your Google, Meta and Amazon accounts under your billing. If the engagement ends you keep every campaign, every audience and the full history. Agencies that run your ads through their own accounts are holding your data hostage, and it is worth asking any agency this before you sign.",
  },
  {
    q: "Why do you not just optimise to ROAS?",
    a: "Because platform ROAS ignores COGS, shipping and returns. A 4x campaign selling a 20% margin product loses money; a 2.5x campaign selling a 60% margin product prints it. We set targets per product group based on contribution margin, which sometimes means turning off the campaign your dashboard likes best.",
  },
  {
    q: "How long until PPC improves?",
    a: "Waste reduction and structural fixes usually show in 30–45 days. A full restructure needs 60–90 days because smart bidding has to relearn, and performance often dips in weeks two and three before it recovers — we tell you that up front so it is not a surprise.",
  },
  {
    q: "Do you handle Amazon and marketplace advertising?",
    a: "Yes, and we would strongly recommend running it alongside your storefront advertising rather than separately. Run by different vendors they bid against each other on brand terms and give you two irreconcilable views of acquisition cost. On the VAC Vacuums account, consolidating them was most of the 42% TACoS reduction.",
  },
  {
    q: "Do you produce the ad creative?",
    a: "We can, or we can brief and test against creative your team or a studio produces. What we will not do is run paid social without a creative pipeline — on those platforms creative volume is the primary lever, and without new assets there is nothing meaningful left to optimise after the first month.",
  },
  {
    q: "Can you fix our tracking?",
    a: "Yes, and it is usually the first thing we do. Server-side tracking, consent mode configuration, conversion deduplication and validation against actual store orders. There is no point optimising against numbers nobody has checked since the last theme update.",
  },
];

const heroStats = [
  { value: "6.7x", label: "Median blended ROAS", icon: "fa-solid fa-chart-line" },
  { value: "-31%", label: "Average CAC reduction", icon: "fa-solid fa-hand-holding-dollar" },
  { value: "-42%", label: "Best TACoS reduction", icon: "fa-solid fa-chart-line" },
  { value: "$48M+", label: "GMV managed", icon: "fa-solid fa-sack-dollar" },
];

const problems = [
  {
    title: "Rising CPCs",
    body: "Auction prices climb every year. If nothing else improves, the same performance costs more each quarter until the maths stops working.",
    icon: "fa-solid fa-arrow-trend-up",
  },
  {
    title: "Low ROAS",
    body: "Return that looks acceptable on the dashboard and unacceptable once you subtract COGS, shipping and returns. The reported number is not the real one.",
    // Live icon is fa-chart-line-down, which is not in Font Awesome Free 7.3.1;
    // fa-arrow-trend-down is the closest available equivalent (same substitute as ECC).
    icon: "fa-solid fa-arrow-trend-down",
  },
  {
    title: "Wasted ad spend",
    body: "Budget going to search terms that never convert, audiences already coming organically, and SKUs whose margin cannot support any acquisition cost.",
    icon: "fa-solid fa-fire-flame-curved",
  },
  {
    title: "Poor campaign structure",
    body: "Everything in one Performance Max campaign, or 400 ad groups nobody has touched in a year. Neither gives you levers to pull.",
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Weak targeting",
    body: "Cold prospecting and warm remarketing in the same campaign at the same bid, so the algorithm spends where it is easiest rather than where it is most valuable.",
    icon: "fa-solid fa-crosshairs",
  },
  {
    title: "Low-converting landing and product pages",
    body: "Traffic quality is fine; the page is the problem. Paying more for clicks to a page that converts at 1.1% is an expensive way to avoid a CRO project.",
    icon: "fa-solid fa-file-circle-xmark",
  },
  {
    title: "Poor tracking",
    body: "Consent mode, iOS changes, a theme update that dropped a tag. Decisions made on data nobody has validated since it broke.",
    icon: "fa-solid fa-eye-slash",
  },
  {
    title: "Difficulty scaling profitably",
    body: "Performance holds at $20k/month and falls apart at $50k, because the structure was built for the smaller number.",
    icon: "fa-solid fa-arrows-up-down-left-right",
  },
];

const services = [
  {
    title: "Google Ads",
    body: "Search, Display and demand-gen campaigns structured by intent and margin.",
    icon: "fa-brands fa-google",
  },
  {
    title: "Google Shopping",
    body: "Feed quality, product segmentation and bidding driven by SKU profitability.",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Meta Ads",
    body: "Facebook and Instagram run as a creative testing system, not a boosted-post budget.",
    icon: "fa-brands fa-meta",
  },
  {
    title: "Remarketing & Retargeting",
    body: "Dynamic product remarketing, cart abandonment and win-back, priced separately from cold.",
    icon: "fa-solid fa-arrows-rotate",
  },
  {
    title: "Performance Max",
    body: "Asset groups, audience signals and exclusions that give you back control of a black box.",
    icon: "fa-solid fa-wand-magic-sparkles",
  },
  {
    title: "Paid Social Advertising",
    body: "TikTok and Pinterest where the category and creative pipeline actually support them.",
    icon: "fa-solid fa-hashtag",
  },
  {
    title: "Campaign Management & Optimization",
    body: "Weekly optimisation against a documented plan, not monthly bid tinkering.",
    icon: "fa-solid fa-sliders",
  },
  {
    title: "Conversion Tracking & Analytics",
    body: "Server-side tracking, consent mode and reporting that reconciles to store revenue.",
    icon: "fa-solid fa-chart-simple",
  },
];

const platforms = [
  {
    name: "Google",
    items: ["Search", "Shopping", "Performance Max", "Display"],
    icon: "fa-brands fa-google",
  },
  {
    name: "Meta",
    items: ["Facebook", "Instagram"],
    icon: "fa-brands fa-meta",
  },
  {
    name: "Other Platforms",
    items: ["TikTok", "Pinterest", "Microsoft Ads", "Amazon Ads"],
    icon: "fa-solid fa-layer-group",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Audit & Research",
    body: "Account structure, search term waste, feed quality, tracking validity and competitor positioning. We come back with what the account is losing and where, quantified.",
  },
  {
    num: "02",
    title: "Strategy & Planning",
    body: "Channel mix, budget allocation by margin contribution, target CAC by product group, and the campaign architecture — agreed before anything is rebuilt.",
  },
  {
    num: "03",
    title: "Campaign Setup",
    body: "Rebuild or restructure: campaign hierarchy, feed optimisation, audience signals, exclusions, naming conventions and conversion tracking validated end to end.",
  },
  {
    num: "04",
    title: "Launch & Testing",
    body: "Staged rollout with the old structure running until the new one proves out. Creative and offer tests queued from day one rather than after the first flat month.",
  },
  {
    num: "05",
    title: "Optimize",
    body: "Weekly optimisation on search terms, bids, budgets, creative and feed. Every change logged, so when performance moves we know which change moved it.",
  },
  {
    num: "06",
    title: "Scale",
    body: "Budget expansion into what is already profitable, plus new channels and markets. Only once contribution holds at the current level.",
  },
];

const scopeGroups = [
  {
    title: "Campaigns",
    items: ["Structure", "Targeting", "Bidding", "Budgets"],
    icon: "fa-solid fa-diagram-project",
  },
  {
    title: "Ads",
    items: ["Headlines", "Copy", "Creative", "Offers"],
    icon: "fa-solid fa-rectangle-ad",
  },
  {
    title: "eCommerce",
    items: ["Product feeds", "Shopping campaigns", "Product pages", "Landing pages"],
    icon: "fa-solid fa-cart-shopping",
  },
  {
    title: "Performance",
    items: ["CPC", "CTR", "Conversion rate", "CPA / CAC", "ROAS", "Revenue"],
    icon: "fa-solid fa-chart-simple",
  },
];

const goals = [
  {
    title: "Generate More Sales",
    mix: "Shopping + Search + Paid Social",
    body: "Capture existing demand first, then widen with paid social once the economics on capture are proven.",
    icon: "fa-solid fa-sack-dollar",
  },
  {
    title: "Increase ROAS",
    mix: "Campaign restructuring + optimization",
    body: "Segment by margin, cut the waste, and rebuild the structure so bidding can actually respond to value.",
    icon: "fa-solid fa-chart-line",
  },
  {
    title: "Reduce CAC",
    mix: "Audience + creative + funnel optimization",
    body: "Stop paying prospecting prices for warm traffic, then fix the landing experience that inflates cost per acquisition.",
    icon: "fa-solid fa-arrow-down-wide-short",
  },
  {
    title: "Launch a Product",
    mix: "Product campaigns + paid social",
    body: "Isolated budget and measurement so the launch does not cannibalise your proven campaigns or hide behind them.",
    icon: "fa-solid fa-rocket",
  },
  {
    title: "Retarget Visitors",
    mix: "Remarketing + dynamic campaigns",
    body: "Dynamic product remarketing and abandonment sequences, capped and separated so they do not inflate blended ROAS.",
    icon: "fa-solid fa-arrows-rotate",
  },
  {
    title: "Scale Revenue",
    mix: "Budget expansion + winning-campaign optimization",
    body: "Push budget into what already clears target CAC, and rebuild what cannot take more spend before adding any.",
    icon: "fa-solid fa-arrow-up-right-dots",
  },
];

const whyChoose = [
  {
    title: "eCommerce-Focused Paid Media",
    body: "Feeds, variants, marketplace advertising and margin structures are our daily work. We are not a lead-gen agency applying the same playbook to products.",
    icon: "fa-solid fa-store",
  },
  {
    title: "Revenue & Profitability Focus",
    body: "Targets are set on contribution margin per product group, not a blanket ROAS number that ignores what each SKU actually earns.",
    icon: "fa-solid fa-coins",
  },
  {
    title: "Data-Driven Optimization",
    body: "Every change is logged against the metric it was meant to move. When performance shifts we can say which change did it.",
    icon: "fa-solid fa-database",
  },
  {
    title: "Full-Funnel Advertising",
    body: "Cold, warm and returning audiences separated, measured and budgeted differently, because they behave nothing alike.",
    icon: "fa-solid fa-filter",
  },
  {
    title: "Transparent Reporting",
    body: "One reconciled report against store revenue. Your accounts, your data, your billing — we work inside them and never hold them.",
    icon: "fa-solid fa-file-invoice",
  },
  {
    title: "Continuous Testing",
    body: "A running queue of creative, offer and landing tests. On paid social especially, creative volume is the lever that actually moves cost.",
    icon: "fa-solid fa-flask-vial",
  },
  {
    title: "Scalable Campaign Structures",
    body: "Built for the budget you want, not the one you have. Structures that hold when spend triples instead of collapsing at the next tier.",
    icon: "fa-solid fa-layer-group",
  },
  {
    title: "Integrated With SEO, CRO & Marketing",
    body: "Paid stops bidding on terms organic already owns, and landing pages get fixed by the same team rather than added to your backlog.",
    icon: "fa-solid fa-diagram-project",
  },
];

const cases = [
  {
    name: "VAC Vacuums",
    cat: "Home & Appliances · Amazon + Shopify",
    img: "/images/case-vac-vacuums.webp",
    imgAlt: "Dazzle Commerce marketplace team reviewing Amazon account performance",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    challenge:
      "TACoS above 22%, duplicate ASINs splitting ad spend, and marketplace advertising run by a separate vendor bidding against the storefront on brand terms.",
    strategy:
      "Consolidated both channels under one plan, rebuilt Amazon advertising around SKU profitability, restructured Shopping by margin band and added brand-term negatives across accounts.",
    metrics: [
      { value: "-42%", label: "TACoS" },
      { value: "+186%", label: "Sales growth" },
      { value: "+64%", label: "Buy Box rate" },
    ],
  },
  {
    name: "Nutriblend",
    cat: "Health & Supplements · Shopify Plus",
    img: "/images/case-nutriblend.webp",
    imgAlt: "Dazzle Commerce SEO team working through category page structure",
    href: "/nutriblend-supplements-retention-uk/",
    challenge:
      "84% of paid budget going to cold prospecting on a consumable product, with a 3.2x blended ROAS and no separation between acquisition and win-back audiences.",
    strategy:
      "Split the account into prospecting, win-back and subscription-lapse with separate targets and budgets, then rebuilt creative testing around subscription messaging.",
    metrics: [
      { value: "7.9x", label: "Blended ROAS" },
      { value: "-31%", label: "CPA reduction" },
      { value: "+214%", label: "Revenue generated" },
    ],
  },
  {
    name: "Fitness Gear",
    cat: "Sports & Fitness · Shopify + Walmart",
    img: "/images/ecommerce-ppc-fitness-gear.webp",
    imgAlt: "A person training with dumbbells in a gym",
    href: null,
    challenge:
      "Strong D2C paid performance with no marketplace presence, and concern that launching would cannibalise existing campaigns and inflate blended acquisition cost.",
    strategy:
      "Launched Walmart and Amazon advertising on a deliberately narrowed SKU set with separate pricing logic, and built channel-contribution reporting rather than channel-revenue reporting.",
    metrics: [
      { value: "5.2x", label: "Marketplace ROAS" },
      { value: "+128%", label: "Revenue growth" },
      { value: "+9%", label: "D2C revenue held" },
    ],
  },
];

export default function EcommercePpcPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero eppc-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bullseye">PPC & Paid Advertising</Pill>
              <h1>eCommerce PPC Managed on Profit, Not Platform ROAS</h1>
              <p className="lead">
                Google, Shopping, Performance Max, Meta and marketplace advertising,
                structured around SKU-level margin. We buy customers profitably and tell you
                when a campaign the dashboard loves is quietly losing you money.
              </p>
              <ul className="check-list">
                <li>Campaigns built around product margin, not category-level budgets</li>
                <li>
                  Blended CAC and contribution reporting, reconciled to actual store revenue
                </li>
                <li>
                  Your accounts stay yours — we work in them, we do not hold them hostage
                </li>
              </ul>
              <div className="btn-row eppc-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
                  PPC audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing{" "}
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="eppc-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/ecommerce-ppc-hero.webp"
                  alt="Advertising performance dashboard on a laptop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="eppc-hero-stats">
                {heroStats.map((s) => (
                  <div className="eppc-hero-stat" key={s.label}>
                    <span className="eppc-hero-stat-icon">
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
      <section className="section eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>
            The Problem
          </Pill>
          <h2>The paid advertising challenge</h2>
          <p className="lead">
            Eight reasons paid accounts stop working. Most audits we run find four or five
            of them at once, and usually the structural ones are causing the rest.
          </p>
          <div className="eppc-grid">
            {problems.map((p) => (
              <article className="eppc-card eppc-iconbox-card" key={p.title}>
                <span className="eppc-icon-tile eppc-tile-orange">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="section section-soft eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>
            What We Do
          </Pill>
          <h2>Our eCommerce PPC services &amp; paid advertising</h2>
          <p className="lead">
            Eight services covering paid acquisition end to end. This page is the full
            solution — individual channels get their own detail as we publish them, and the
            eCommerce PPC services below can be bought separately.
          </p>
          <div className="eppc-svc-grid">
            {services.map((s) => (
              <article className="eppc-card eppc-svc-card" key={s.title}>
                <div className="eppc-svc-head">
                  <span className="eppc-icon-tile eppc-tile-blue eppc-icon-tile-sm">
                    <i className={s.icon} aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                </div>
                <p className="eppc-svc-body">{s.body}</p>
              </article>
            ))}
          </div>
          <p className="eppc-svc-close">
            Paid works hardest next to <Link href="/ecommerce-seo/">eCommerce SEO</Link>{" "}
            and{" "}
            <Link href="/conversion-rate-optimization/">conversion optimization</Link>, or
            inside a full <Link href="/ecommerce-management/">eCommerce management</Link>{" "}
            engagement.
          </p>
        </div>
      </section>

      {/* 4. Platforms */}
      <section className="section eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-screwdriver-wrench" center>
            Platforms
          </Pill>
          <h2>Advertising platforms we manage</h2>
          <p className="lead">
            Storefront and marketplace advertising planned together, so they stop bidding
            against each other on your own brand terms.
          </p>
          <div className="eppc-plat-grid">
            {platforms.map((p) => (
              <article className="eppc-card eppc-plat-card" key={p.name}>
                <div className="eppc-plat-head">
                  <span className="eppc-icon-tile eppc-tile-blue eppc-plat-tile">
                    <i className={p.icon} aria-hidden="true" />
                  </span>
                  <h3>{p.name}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Process */}
      <section className="section section-soft eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>
            The Process
          </Pill>
          <h2>Our eCommerce PPC management process</h2>
          <p className="lead">
            Six stages. Stages five and six run continuously; the first four repeat when
            the account changes shape. eCommerce PPC management is a rhythm, not a setup
            project.
          </p>
          <div className="eppc-process-grid">
            {processSteps.map((s) => (
              <article className="eppc-card eppc-step-card" key={s.num}>
                <span className="eppc-step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>
            Scope
          </Pill>
          <h2>What we optimize in PPC for eCommerce</h2>
          <p className="lead">
            Four layers. Most agencies only touch the first two, which is why performance
            plateaus — PPC for eCommerce lives or dies in the bottom two, where the feed
            and the landing experience sit.
          </p>
          <div className="eppc-scope-grid">
            {scopeGroups.map((g) => (
              <article className="eppc-card eppc-scope-card" key={g.title}>
                <div className="eppc-scope-head">
                  <span className="eppc-icon-tile eppc-tile-blue eppc-icon-tile-sm">
                    <i className={g.icon} aria-hidden="true" />
                  </span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PPC by Business Goal */}
      <section className="section section-soft eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-compass" center>
            By Goal
          </Pill>
          <h2>PPC by business goal</h2>
          <p className="lead">
            Tell us the outcome you are measured on and we will tell you the approach that
            earns it.
          </p>
          <div className="eppc-goal-list">
            {goals.map((g) => (
              <article className="eppc-card eppc-goal-card" key={g.title}>
                <div className="eppc-goal-row">
                  <div className="eppc-goal-side">
                    <div className="eppc-goal-head">
                      <span className="eppc-icon-tile eppc-tile-blue eppc-icon-tile-sm">
                        <i className={g.icon} aria-hidden="true" />
                      </span>
                      <h3>{g.title}</h3>
                    </div>
                  </div>
                  <div className="eppc-goal-body">
                    <h4 className="eppc-goal-mix">{g.mix}</h4>
                    <p>{g.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Us */}
      <section className="section eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>
            Why Us
          </Pill>
          <h2>Why choose our eCommerce PPC agency</h2>
          <p className="lead">
            Eight things that separate eCommerce paid media from the generic kind, and what
            to expect from an eCommerce PPC agency that reports on margin rather than
            platform ROAS.
          </p>
          <div className="eppc-why-grid">
            {whyChoose.map((w) => (
              <article className="eppc-card eppc-iconbox-card" key={w.title}>
                <span className="eppc-icon-tile eppc-tile-blue">
                  <i className={w.icon} aria-hidden="true" />
                </span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Proof — PPC results */}
      <section className="section section-soft eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>
            Proof
          </Pill>
          <h2>PPC results</h2>
          <p className="lead">
            Three paid engagements, measured against the twelve months before we took the
            accounts over.
          </p>
          <div className="eppc-proof-grid">
            {cases.map((c) => (
              <article className="eppc-card eppc-case-card" key={c.name}>
                <Image
                  className="eppc-case-img"
                  src={c.img}
                  alt={c.imgAlt}
                  width={1920}
                  height={1280}
                />
                <h6 className="eppc-case-label">CLIENT</h6>
                <h3>
                  {c.href ? <Link href={c.href}>{c.name}</Link> : c.name}
                </h3>
                <p className="eppc-case-sector">{c.cat}</p>
                <h6 className="eppc-case-label">CHALLENGE</h6>
                <p className="eppc-case-challenge">{c.challenge}</p>
                <h6 className="eppc-case-label">PAID STRATEGY</h6>
                <p className="eppc-case-strategy">{c.strategy}</p>
                <h6 className="eppc-case-label">RESULT</h6>
                <div className="eppc-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="eppc-case-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <div className="btn-row">
                  <Link className="btn btn-white" href="/case-studies/">
                    Read case study{" "}
                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row eppc-proof-links">
            <Link className="btn" href="/case-studies/">
              See all case studies{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
            <Link className="btn btn-white" href="/portfolio/">
              Browse the portfolio
            </Link>
          </div>
          <p className="eppc-proof-disclaimer">
            Paid results vary considerably by category, margin structure and auction
            competitiveness. We will give you an honest range for your account on the call,
            including where we would not expect a quick win.
          </p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section eppc-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>
            FAQs
          </Pill>
          <h2>PPC &amp; paid advertising FAQs</h2>
          <p className="lead">
            Eight questions that come up before most paid engagements. More on{" "}
            <Link href="/faqs/">our full FAQ page</Link>.
          </p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="eppc-faq-guide">
            Prefer to read before you talk to anyone? Our{" "}
            <Link href="/guides/ecommerce-ppc/">
              eCommerce PPC &amp; Paid Advertising Guide
            </Link>{" "}
            is the eight-chapter version of how we think about this work, published in
            full.
          </p>
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="section final-cta final-cta-blue eppc-page eppc-cta">
        <div className="container">
          <h2>Find out what your paid accounts are actually losing</h2>
          <p className="lead">
            Get a free PPC audit. We will review structure, search term waste, feed
            quality and tracking, and come back with what it is costing you — whether or
            not you hire us.
          </p>
          <div className="btn-row eppc-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get a free
              PPC audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon Advertising Agency & Marketing | Dazzle Commerce",
  description: "An Amazon advertising agency planning Sponsored Ads, Stores, video and DSP as one funnel, judged on total sales and margin, not ACoS alone.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-advertising-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-advertising-agency/",
    siteName: "Dazzle Commerce",
    title: "Amazon Advertising Agency & Marketing | Dazzle Commerce",
    description: "An Amazon advertising agency planning Sponsored Ads, Stores, video and DSP as one funnel, judged on total sales and margin, not ACoS alone.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Advertising Agency & Marketing | Dazzle Commerce",
    description: "An Amazon advertising agency planning Sponsored Ads, Stores, video and DSP as one funnel, judged on total sales and margin, not ACoS alone.",
  },
};

const heroChecks = [
  "One media plan across Sponsored Products, Brands, Display, video and DSP",
  "Budget moved between formats on evidence, not defended by channel",
  "Reported on total and organic sales, not a flattering ACoS in isolation"
];

const problems = [
  {
    "title": "Every format chasing last click",
    "body": "Sponsored Products, Brands and Display all targeted at the same high-intent searches, so the account competes with itself and discovery never gets funded because it cannot win a last-click contest.",
    "icon": "fa-solid fa-crosshairs"
  },
  {
    "title": "ACoS treated as the business",
    "body": "A tidy advertising cost of sale achieved by cutting prospecting, defending only brand terms and quietly shrinking total revenue. The dashboard improves while the brand gets smaller.",
    "icon": "fa-solid fa-percent"
  },
  {
    "title": "Launches with no runway",
    "body": "A new ASIN given a small daily budget, no reviews plan, no video and two weeks to prove itself. Amazon learns little, the team concludes the product failed, and the stock ages.",
    "icon": "fa-solid fa-rocket"
  },
  {
    "title": "Creative made once, used forever",
    "body": "One headline, one lifestyle image and a Store built at enrolment and never revisited. Formats that depend on creative are then blamed for performance the creative caused.",
    "icon": "fa-solid fa-image"
  },
  {
    "title": "Promotions planned in isolation",
    "body": "Coupons, deals and price drops agreed without media, so ads either miss the strongest conversion window of the quarter or spend heavily the week after it ends.",
    "icon": "fa-solid fa-tag"
  },
  {
    "title": "Stock-blind spending",
    "body": "Budget flowing to ASINs about to go out of stock, or withheld from overstocked lines that need velocity. Media and inventory plans that never meet produce both errors.",
    "icon": "fa-solid fa-boxes-stacked"
  }
];

const services = [
  {
    "title": "Media Strategy & Budget Allocation",
    "body": "We assign each format a job by funnel stage and ASIN role — hero products, range builders, clearance lines — then set budgets and guardrails you approve. Reallocation is a monthly decision with reasons, not an accident of daily caps.",
    "icon": "fa-solid fa-chess",
    "img": "/images/cmp-strategy.webp",
    "alt": "Strategists planning an Amazon advertising funnel at a desk",
    "imgW": 1600,
    "imgH": 1067
  },
  {
    "title": "Sponsored Products Direction",
    "body": "Search and product targeting run in detail by our PPC team, with this layer setting the targets: which terms are for profit, which for rank, which for defence, and when a term has earned the right to be cut.",
    "icon": "fa-solid fa-magnifying-glass",
    "img": "/images/tli-ppc.webp",
    "alt": "Sponsored Products campaign data on a screen",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Sponsored Brands & Video",
    "body": "Headline, Store spotlight and video formats aimed at category shoppers who do not know you yet. We brief and produce the creative, test messages properly, and judge video on assisted and branded demand, not only direct sales.",
    "icon": "fa-solid fa-clapperboard",
    "img": "/images/ecommerce-creative-content-short-form-videos.webp",
    "alt": "Short product video being produced for Amazon advertising",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Sponsored Display & Retargeting",
    "body": "Audiences built from views, purchases and category behaviour, used to bring back comparison shoppers and cross-sell the range. Frequency and lookback windows are managed so retargeting stays a reminder rather than a tax.",
    "icon": "fa-solid fa-rotate-left",
    "img": "/images/ecommerce-creative-content-ad-banners.webp",
    "alt": "Display advertising creative laid out for review",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Amazon Store & Landing Pages",
    "body": "Ads need somewhere worth landing. We rebuild Stores around how shoppers choose — use case, range, bestsellers — and keep pages current with launches and promotions instead of treating the Store as a brochure.",
    "icon": "fa-solid fa-store",
    "img": "/images/ecommerce-creative-content-landing-page-creative.webp",
    "alt": "Brand Store landing page creative on a laptop",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Measurement Beyond ACoS",
    "body": "Total advertising cost of sale, organic share, branded search, new-to-brand where Amazon reports it, and margin by ASIN. You see whether advertising is growing the business or merely taking credit for it.",
    "icon": "fa-solid fa-chart-column",
    "img": "/images/mkg-measure.webp",
    "alt": "Amazon advertising results reviewed in charts",
    "imgW": 1536,
    "imgH": 1024
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Account & Catalog Audit",
    "body": "Campaign history, ASIN economics, stock, reviews and listing quality read together. We identify what each format is currently doing, including the spend nobody remembers switching on."
  },
  {
    "num": "02",
    "title": "Roles & Targets",
    "body": "Every ASIN and format given a job and a measure: profit, rank, launch velocity, defence or discovery. Targets are agreed with you before budgets move."
  },
  {
    "num": "03",
    "title": "Restructure",
    "body": "Campaigns rebuilt so budgets can actually follow the plan, with brand, category and competitor activity separated and naming a human can audit later."
  },
  {
    "num": "04",
    "title": "Creative & Store",
    "body": "Video, headlines, images and Store pages produced or refreshed for the formats that depend on them, starting with the hero ASINs."
  },
  {
    "num": "05",
    "title": "Launch & Learn",
    "body": "Spend released in stages, search terms and audiences harvested, and early decisions made on enough data rather than on the first anxious morning."
  },
  {
    "num": "06",
    "title": "Monthly Reallocation",
    "body": "A report that ends in decisions: what gets more, what gets cut, what we test next, and how promotions and stock change the plan."
  }
];

const scopeGroups = [
  {
    "title": "Search",
    "icon": "fa-solid fa-magnifying-glass",
    "items": [
      "Sponsored Products",
      "Sponsored Brands headlines",
      "Brand defence",
      "Category and competitor terms"
    ]
  },
  {
    "title": "Display & Video",
    "icon": "fa-solid fa-display",
    "items": [
      "Sponsored Display audiences",
      "Sponsored Brands video",
      "DSP where eligible",
      "Retargeting and cross-sell"
    ]
  },
  {
    "title": "Creative & Pages",
    "icon": "fa-solid fa-pen-nib",
    "items": [
      "Ad images and headlines",
      "Product video briefs",
      "Amazon Store builds",
      "Promotion landing pages"
    ]
  },
  {
    "title": "Planning",
    "icon": "fa-solid fa-calendar-days",
    "items": [
      "Launch media plans",
      "Deal and event calendars",
      "Stock-aware budgets",
      "Marketplace expansion"
    ]
  }
];

const whyUs = [
  {
    "title": "No channel to defend",
    "body": "Search, display and video sit in one team with one target, so budget moves to wherever the next sale is cheapest rather than staying where it was last year.",
    "icon": "fa-solid fa-scale-balanced"
  },
  {
    "title": "Margin-aware targets",
    "body": "Fees, fulfilment and product cost shape what a click may cost by ASIN. A single account-wide ACoS target is simple, and usually wrong in both directions.",
    "icon": "fa-solid fa-coins"
  },
  {
    "title": "Creative in-house",
    "body": "The people reading performance brief the next video and headline, so testing cycles take days rather than a handoff to another supplier.",
    "icon": "fa-solid fa-clapperboard"
  },
  {
    "title": "Listings read with media",
    "body": "Click-through and conversion problems are traced to images, price, reviews or copy before bids are raised to compensate for them.",
    "icon": "fa-solid fa-file-lines"
  },
  {
    "title": "Honest about readiness",
    "body": "Some catalogs should fix reviews, stock or listings before scaling ads. We would rather delay an engagement than spend your budget proving it.",
    "icon": "fa-solid fa-handshake"
  },
  {
    "title": "Transparent accounts",
    "body": "You own the ad account and see every campaign. No blended dashboards, no media markup hiding inside reported spend.",
    "icon": "fa-solid fa-eye"
  }
];

const scenarios = [
  {
    "label": "SUPPLEMENTS · REPEAT PURCHASE",
    "title": "Profitable ACoS, shrinking brand",
    "situation": "A supplement brand with efficient-looking search ads, almost all of them on its own name, while category shoppers meet competitors first and repeat purchase does the heavy lifting.",
    "approach": "Protect brand terms cheaply, fund category Sponsored Brands and video as a measured discovery budget, and use Display for replenishment and cross-sell — judged on total sales and new customers, not search ACoS alone.",
    "img": "/images/case-nutriblend.webp",
    "alt": "Supplement products illustrating full-funnel Amazon advertising",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "HOME APPLIANCES · LAUNCH",
    "title": "A hero product with no runway",
    "situation": "A well-reviewed range launching a flagship ASIN into a crowded category, with a cautious daily budget and no video, Store update or deal calendar behind it.",
    "approach": "Build a launch plan backwards from the review and stock position: video and Store first, concentrated search on winnable terms, Display to the existing customer base, then widen only as conversion earns it.",
    "img": "/images/case-vac-vacuums.webp",
    "alt": "Home appliance range illustrating an Amazon product launch",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "KITCHEN · WIDE CATALOG",
    "title": "Hundreds of ASINs, one target",
    "situation": "A broad kitchen catalog where every product shares the same ACoS goal, so margin-rich heroes are starved and thin-margin long-tail lines absorb budget by default.",
    "approach": "Segment the catalog by margin and role, set different targets for heroes, range builders and clearance, and let Store and Display carry the long tail that search cannot fund profitably.",
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen products on shelves illustrating catalog-wide ad planning",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "Advertising Audit",
    "body": "A fixed-scope review of formats, budgets and measurement, with a reallocation plan your team can run or hand back to us.",
    "icon": "fa-solid fa-magnifying-glass-chart",
    "items": [
      "Full account and ASIN review",
      "Budget reallocation plan",
      "Walkthrough call"
    ]
  },
  {
    "title": "Full-Funnel Management",
    "body": "The usual engagement: strategy, search, display, video, Store and reporting managed together, month to month.",
    "icon": "fa-solid fa-arrows-rotate",
    "items": [
      "One plan, one team",
      "Creative included in scope",
      "Monthly decision reporting"
    ]
  },
  {
    "title": "Inside Account Management",
    "body": "Advertising run alongside catalog, inventory and account health when you want one team accountable for Amazon as a whole.",
    "icon": "fa-solid fa-layer-group",
    "items": [
      "Shared stock and margin view",
      "Promotions planned together",
      "One roadmap and report"
    ]
  }
];

const faqs = [
  {
    "q": "What is the difference between an Amazon advertising agency and a PPC agency?",
    "a": "PPC management is the search craft: keywords, bids, placements and negatives. An advertising agency decides the whole plan — how search, video, Display, your Store and possibly DSP share budget and what each is accountable for. We do both, but you can hire only the PPC layer if that is genuinely all you need."
  },
  {
    "q": "Which Amazon ad formats should we be running?",
    "a": "It depends on brand awareness, reviews, margin and catalog size. Most brands need Sponsored Products; many underuse Sponsored Brands video and Display retargeting; DSP suits fewer accounts than it is sold to. The audit answers this from your data rather than from a standard bundle."
  },
  {
    "q": "Do you manage Amazon DSP as well?",
    "a": "Yes, through our dedicated DSP work, and we are candid about eligibility and minimums, which vary by marketplace and route. If Sponsored Display can do the job at your scale, we will recommend that instead of a more impressive line item."
  },
  {
    "q": "How do you measure success if not ACoS?",
    "a": "ACoS still matters, by ASIN and role. Around it we track total advertising cost of sale, organic share, branded search, conversion and margin, so cutting prospecting to flatter ACoS while revenue falls shows up immediately rather than a quarter later."
  },
  {
    "q": "Can you produce the video and ad creative?",
    "a": "Yes. Product video, Sponsored Brands imagery, Store pages and listing creative are produced in-house or briefed from your existing assets. Where your own footage is strong, we re-cut it for Amazon placements rather than reshooting for the sake of it."
  },
  {
    "q": "What budget do we need to start?",
    "a": "Enough to learn in your category, which varies enormously with click costs and price point. Rather than publish a universal minimum, we look at your terms and margins and tell you plainly if the budget you have in mind can buy useful data."
  },
  {
    "q": "Do you work across multiple Amazon marketplaces?",
    "a": "Yes, with separate plans per marketplace: click costs, competitors, language and review positions differ too much to copy a US account into Europe and hope. Reporting consolidates the picture without pretending the markets are one."
  },
  {
    "q": "Who owns the ad account and data?",
    "a": "You do, always. We work inside your Amazon Ads account with named users, spend goes to Amazon directly, and everything we build — campaigns, audiences, creative — remains yours if we ever part ways."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-advertising-agency/#service",
      name: "Amazon Advertising Services",
      serviceType: "Amazon advertising and marketing management",
      url: "https://dazzlecommerce.com/amazon-advertising-agency/",
      description: "An Amazon advertising agency planning Sponsored Ads, Stores, video and DSP as one funnel, judged on total sales and margin, not ACoS alone.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon Advertising Services", item: "https://dazzlecommerce.com/amazon-advertising-agency/" },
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

export default function AmazonAdvertisingAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero amadv-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-bullhorn">Amazon Advertising Agency</Pill>
              <h1>Amazon Advertising Agency for the Whole Funnel, Not One Ad Type</h1>
              <p className="lead">An Amazon marketing agency that decides where each pound or dollar belongs first — search, product pages, video, your Store or display — then manages the channels together against total sales, stock and margin.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row amadv-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an advertising review</Link>
                <Link className="btn btn-outline" href="/amazon-agency/">Our Amazon agency <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-ppc-hero.webp" alt="Amazon advertising agency specialist reviewing campaign performance on a laptop" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section amadv-page">
        <div className="container">
          <div className="amadv-intro-grid">
            <div>
              <Pill icon="fa-solid fa-filter">Full Funnel, One Plan</Pill>
              <h2 className="amadv-intro-h2">Advertising strategy before campaign settings</h2>
              <p className="amadv-intro-p">Most Amazon accounts we inherit were not planned; they accumulated. Sponsored Products came first, a Sponsored Brands headline was added for a launch, Display was switched on during a promotion and nobody ever asked what job each format was meant to do. As your Amazon advertising agency, that question is where we start: which shoppers already know the product, which are comparing a category, and which have never heard of the brand at all?</p>
              <p className="amadv-intro-p">That makes this page the hub above the specialist work. Day-to-day keyword, bid and placement management lives with our <Link href="/amazon-ppc-agency/">Amazon PPC agency</Link>, and programmatic display on and off Amazon sits with our <Link href="/amazon-dsp-agency/">Amazon DSP agency</Link>. Here we set the roles, budgets and success measures so those teams are not bidding against each other for the same shopper.</p>
              <p className="amadv-intro-p">Advertising also cannot rescue a weak detail page for long. We read ad data alongside <Link href="/amazon-listing-optimization/">Amazon listing optimisation</Link> and <Link href="/amazon-seo-services/">Amazon SEO services</Link>, because a rising click cost is often a conversion problem wearing a media costume. If the listing is the bottleneck, we will say so before asking for more budget.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-paid.webp" alt="Paid media dashboards reviewed while planning Amazon advertising" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Amazon ad spend stops compounding</h2>
          <p className="lead">The failure is rarely one bad keyword. It is formats with no assigned job, measured by metrics that reward the wrong behaviour.</p>
          <div className="amadv-grid">
            {problems.map((it) => (
              <article className="amadv-card amadv-iconbox-card" key={it.title}>
                <span className="amadv-icon-tile amadv-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Amazon advertising services</h2>
          <p className="lead">Six connected workstreams. Your account may need three of them now and the rest later; we sequence rather than switch everything on.</p>
          <div className="amadv-serv-grid">
            {services.map((it) => (
              <article className="amadv-card amadv-serv-card" key={it.title}>
                <Image className="amadv-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="amadv-serv-head">
                  <span className="amadv-icon-tile amadv-tile-blue amadv-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="amadv-serv-close">Programmatic display deserves its own discipline, so eligibility, audiences and creative for that channel are covered by our <Link href="/amazon-dsp-agency/">Amazon DSP agency</Link>. If you only need search managed well, start with <Link href="/amazon-ppc-agency/">Amazon PPC</Link> instead — we will not upsell a funnel you do not need.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How an advertising engagement runs</h2>
          <p className="lead">From account archaeology to a monthly plan you can actually interrogate.</p>
          <div className="amadv-process-grid">
            {processSteps.map((it) => (
              <article className="amadv-card amadv-step-card" key={it.num}>
                <span className="amadv-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>Formats and assets we manage</h2>
          <p className="lead">The real inventory inside Amazon Ads, plus the creative and pages those ads land on.</p>
          <div className="amadv-scope-grid">
            {scopeGroups.map((g) => (
              <article className="amadv-card amadv-scope-card" key={g.title}>
                <div className="amadv-scope-head">
                  <span className="amadv-icon-tile amadv-tile-blue amadv-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why brands hire one agency for all of it</h2>
          <p className="lead">Because the interesting decisions happen between channels, where single-format specialists have no incentive to look.</p>
          <div className="amadv-why-grid">
            {whyUs.map((it) => (
              <article className="amadv-card amadv-iconbox-card" key={it.title}>
                <span className="amadv-icon-tile amadv-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>Full-funnel thinking in practice</h2>
          <p className="lead">Three common accounts and how we would reassign the budget. Illustrative, without invented results.</p>
          <div className="amadv-proof-grid">
            {scenarios.map((c) => (
              <article className="amadv-card amadv-case-card" key={c.title}>
                <Image className="amadv-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="amadv-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="amadv-case-label">THE SITUATION</h6>
                <p className="amadv-case-problem">{c.situation}</p>
                <h6 className="amadv-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="amadv-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="amadv-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. For published work see <Link href="/case-studies/">our case studies</Link>; for your account, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped to catalog size, marketplaces and how much creative you need. Fees follow an account review, not a headline rate.</p>
          <div className="amadv-grid">
            {engagements.map((e) => (
              <article className="amadv-card amadv-iconbox-card" key={e.title}>
                <span className="amadv-icon-tile amadv-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="amadv-serv-close">That wider shape is our <Link href="/amazon-account-management/">Amazon account management</Link> service. If you are unsure which level you need, <Link href="/contact/">tell us about the catalog</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section amadv-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon advertising FAQs</h2>
          <p className="lead">Eight questions brands ask before handing over the whole media plan.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="amadv-faq-guide">Still weighing formats? Our <Link href="/amazon-ppc-agency/">Amazon PPC agency</Link> and <Link href="/amazon-dsp-agency/">DSP pages</Link> explain each discipline in depth, and <Link href="/faqs/">the full FAQ page</Link> covers general agency questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue amadv-page amadv-cta">
        <div className="container">
          <h2>Find out what each ad format should be doing for you</h2>
          <p className="lead">Book a strategy call and we will review the account, the catalog and the stock picture — then tell you where budget is duplicated, where discovery is starved, and what we would change first.</p>
          <div className="btn-row amadv-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

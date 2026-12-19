import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

const PAGE_URL = "https://dazzlecommerce.com/google-shopping-agency/";

export const metadata: Metadata = {
  title: "Google Shopping Ads Agency | Dazzle Commerce",
  description: "Google Shopping ads agency for feed quality, Merchant Center, Performance Max and Shopping campaigns, managed around margin rather than clicks.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: "Dazzle Commerce",
    title: "Google Shopping Ads Agency | Dazzle Commerce",
    description: "Google Shopping ads agency for feed quality, Merchant Center, Performance Max and Shopping campaigns, managed around margin rather than clicks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Shopping Ads Agency | Dazzle Commerce",
    description: "Google Shopping ads agency for feed quality, Merchant Center, Performance Max and Shopping campaigns, managed around margin rather than clicks.",
  },
};

const heroFocus = [
  {
    "value": "Feed",
    "label": "Titles, attributes and images",
    "icon": "fa-solid fa-database"
  },
  {
    "value": "Merchant",
    "label": "Approvals, shipping, returns",
    "icon": "fa-solid fa-store"
  },
  {
    "value": "Campaigns",
    "label": "Shopping and Performance Max",
    "icon": "fa-solid fa-bullseye"
  },
  {
    "value": "Margin",
    "label": "Spend judged on profit, not clicks",
    "icon": "fa-solid fa-coins"
  }
];
const heroChecks = [
  "Feed titles, attributes and images treated as the ad copy they actually are",
  "Merchant Center disapprovals, shipping and returns data kept clean before budget scales",
  "Performance Max and standard Shopping structured so you can still see what your money did"
];
const intro = [
  "In search advertising you choose the keywords and write the ad. In Google Shopping, Google reads your product feed and decides which searches you deserve to appear for, then builds the ad from your title, image, price and shipping data. That makes the feed your targeting, your ad copy and your landing-page promise at once. Retailers who treat it as an export from the store platform are letting warehouse naming conventions run their media budget.",
  "Our Google Shopping ads agency work therefore starts in the catalog. Titles rebuilt around how people search, attributes completed so filters and matching work, images that survive a crowded results grid, and Merchant Center kept free of the disapprovals and mismatched shipping data that quietly remove products from auction. Only then do campaign structure, bidding and Performance Max get interesting, because only then are they working with honest inputs."
];
const problems = [
  {
    "title": "Titles written for the warehouse",
    "body": "Internal names, missing brand or size, the searchable words buried at the end. Google matches what the feed says, and shoppers click what they can understand at a glance.",
    "icon": "fa-solid fa-heading"
  },
  {
    "title": "Disapprovals nobody owns",
    "body": "Missing identifiers, mismatched prices, shipping settings that contradict the store. Products drop out of auction and the media report calls it a performance change.",
    "icon": "fa-solid fa-triangle-exclamation"
  },
  {
    "title": "One campaign for the whole catalog",
    "body": "Hero products, clearance lines and low-margin accessories bidding as if they were the same business. Budget flows to whatever converts easiest, not whatever pays.",
    "icon": "fa-solid fa-layer-group"
  },
  {
    "title": "Performance Max as a black box",
    "body": "Everything in, brand search quietly harvesting demand you already owned, and a report that looks wonderful while incremental sales stay flat.",
    "icon": "fa-solid fa-box"
  },
  {
    "title": "Stock and spend out of sync",
    "body": "Advertising products that are out of stock, nearly out, or stuck in a warehouse, while the lines you actually need to move get whatever budget remains.",
    "icon": "fa-solid fa-boxes-stacked"
  },
  {
    "title": "Return on ad spend, not profit",
    "body": "A single ROAS target across categories with different margins and return rates. The account can hit target every month and still lose money in the wrong places.",
    "icon": "fa-solid fa-coins"
  }
];
const included = [
  {
    "title": "Product feed optimization",
    "body": "Titles, descriptions, product types, attributes and custom labels rebuilt for search matching and campaign control, with rules that keep new products clean automatically.",
    "img": "/images/ecommerce-growth-assessment-checklist.webp",
    "alt": "Product feed fields being audited and corrected"
  },
  {
    "title": "Merchant Center management",
    "body": "Disapprovals, identifiers, shipping, returns, tax and promotions data maintained, alongside free listings, so the catalog Google sees matches the store customers see.",
    "img": "/images/ecommerce-audit-paid.webp",
    "alt": "Merchant Center and paid media account audit on screen"
  },
  {
    "title": "Campaign structure",
    "body": "Standard Shopping and Performance Max segmented by margin, category, price or intent, so budget decisions are made about groups of products that behave alike.",
    "img": "/images/ecommerce-web-design-funnel-analysis.webp",
    "alt": "Campaign and funnel structure analysed by product group"
  },
  {
    "title": "Bidding and budget management",
    "body": "Targets set by category economics rather than one account-wide number, with seasonality, promotions and stock levels factored in before Google learns the wrong lesson.",
    "img": "/images/ecommerce-growth-assessment-statistics.webp",
    "alt": "Bidding and budget statistics reviewed for a retail catalog"
  },
  {
    "title": "Product image and offer work",
    "body": "Main images, lifestyle shots where allowed, price, shipping and promotion annotations reviewed against the grid you actually appear in, competitors included.",
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "Product images prepared for shopping results"
  },
  {
    "title": "Query and placement control",
    "body": "Search terms, negative lists where the campaign type allows them, brand and non-brand separation, and honest checks on what Performance Max is really buying.",
    "img": "/images/ecommerce-audit-seo.webp",
    "alt": "Search query data reviewed for shopping campaigns"
  },
  {
    "title": "Landing page and price consistency",
    "body": "Feed, store and checkout agreeing on price, availability and delivery promises, with product-page fixes flagged where clicks arrive and do not convert.",
    "img": "/images/ecommerce-web-design-product-template.webp",
    "alt": "Product page template checked against feed data"
  },
  {
    "title": "Profit-based reporting",
    "body": "Spend and revenue by product group, with margin, returns and stock context where you can share it. Platform numbers explained, not pasted into a slide.",
    "img": "/images/ecommerce-growth-assessment-report.webp",
    "alt": "Shopping performance report with product group breakdown"
  }
];
const processSteps = [
  {
    "num": "01",
    "title": "Feed and account audit",
    "body": "Merchant Center diagnostics, feed quality, campaign structure, tracking and the economics by category. Output is what is leaking, ranked by money, not a generic score."
  },
  {
    "num": "02",
    "title": "Fix the data foundation",
    "body": "Titles, attributes, identifiers, shipping and returns cleaned, with feed rules so the next product upload does not reintroduce the same problems."
  },
  {
    "num": "03",
    "title": "Restructure campaigns",
    "body": "Products segmented by margin and behaviour, brand separated from non-brand, Performance Max given boundaries and assets worth running."
  },
  {
    "num": "04",
    "title": "Set commercial targets",
    "body": "Bidding targets agreed by category from margin and return rates, with stock and promotional calendars built into the plan rather than discovered later."
  },
  {
    "num": "05",
    "title": "Manage and test",
    "body": "Budgets, queries, images, titles and offers tested in an order we can learn from. Seasonal peaks planned before auction prices remind us they exist."
  },
  {
    "num": "06",
    "title": "Report on profit",
    "body": "Regular reporting by product group with the decisions taken and the next ones proposed. If a category should not be advertised, we will say so."
  }
];
const whyUs = [
  {
    "title": "Feed specialists, not just media buyers",
    "body": "Catalog data is where Shopping is won. We work in feed rules, attributes and Merchant Center diagnostics as happily as in the ads interface.",
    "icon": "fa-solid fa-database"
  },
  {
    "title": "Margin before ROAS",
    "body": "Targets follow your economics by category. A beautiful return on ad spend that loses money after returns is not a result we will celebrate.",
    "icon": "fa-solid fa-coins"
  },
  {
    "title": "Sceptical about automation",
    "body": "Performance Max can be excellent and can also harvest your brand demand at a fee. We structure and check it so you know which is happening.",
    "icon": "fa-solid fa-magnifying-glass"
  },
  {
    "title": "Stock-aware management",
    "body": "Campaigns know what is in stock, what is ending and what must move. Media plans that ignore the warehouse are fiction with a budget.",
    "icon": "fa-solid fa-boxes-stacked"
  },
  {
    "title": "Store and feed together",
    "body": "Product-page conversion, price consistency and delivery promises are part of the job, because Google and the shopper both punish disagreement.",
    "icon": "fa-solid fa-store"
  },
  {
    "title": "Plain reporting",
    "body": "What we spent, what it returned, what we changed and what we would do next. No dashboard theatre, no hiding behind attribution windows.",
    "icon": "fa-solid fa-file-invoice"
  }
];
const scenarios = [
  {
    "title": "Half the catalog invisible",
    "meta": "Home and furniture · Large, messy feed",
    "img": "/images/ecommerce-seo-luxury-comforts.webp",
    "alt": "Home and furniture products in a large retail catalog",
    "problem": "Disapprovals, missing identifiers and shipping mismatches keep a large share of products out of auction, while the media team optimises the survivors and wonders why growth stalls.",
    "strategy": "Clean Merchant Center and the feed first: identifiers, attributes, shipping and returns, with rules to keep new lines compliant. Then rebuild campaign segmentation around the full catalog.",
    "watch": [
      "Approved products in Merchant Center",
      "Impressions by category",
      "Disapproval reasons recurring"
    ]
  },
  {
    "title": "Great ROAS, flat revenue",
    "meta": "Beauty · Performance Max doing everything",
    "img": "/images/ecommerce-seo-verdant-skincare.webp",
    "alt": "Beauty products photographed for an online store",
    "problem": "One Performance Max campaign reports excellent returns, largely by capturing brand searches and existing customers. New-customer revenue is not moving and nobody can see why.",
    "strategy": "Separate brand from non-brand, segment by margin and hero products, improve feed titles and images for discovery searches, and judge the account on incremental, non-brand performance.",
    "watch": [
      "Brand versus non-brand spend",
      "New-customer revenue",
      "Margin by product group"
    ]
  },
  {
    "title": "Seasonal stock, static campaigns",
    "meta": "Sports and outdoors · Sharp peaks",
    "img": "/images/ecommerce-ppc-fitness-gear.webp",
    "alt": "Sports and fitness products ready for a seasonal campaign",
    "problem": "Budgets and targets set once and left, so peak demand is underfunded, end-of-season stock is advertised too late, and clearance lines compete with full-price heroes.",
    "strategy": "Build the promotional and stock calendar into campaign structure and targets, with custom labels for season and margin, so spend moves before the market does.",
    "watch": [
      "Spend against stock cover",
      "Full-price versus clearance mix",
      "Sell-through by season"
    ]
  }
];
const engagement = [
  {
    "title": "Feed and Merchant Center fix",
    "icon": "fa-solid fa-database",
    "items": [
      "Feed audit and cleanup",
      "Disapproval resolution",
      "Titles, attributes and labels",
      "Rules to keep it clean"
    ]
  },
  {
    "title": "Ongoing Shopping management",
    "icon": "fa-solid fa-bullseye",
    "items": [
      "Campaign and bid management",
      "Query and offer testing",
      "Stock and season planning",
      "Profit-based reporting"
    ]
  },
  {
    "title": "Multi-market retail",
    "icon": "fa-solid fa-globe",
    "items": [
      "Feeds per market and language",
      "Local shipping and returns data",
      "Currency and price consistency",
      "Market-level targets"
    ]
  },
  {
    "title": "Inside full paid media",
    "icon": "fa-solid fa-chart-line",
    "items": [
      "Shopping, search and social together",
      "Shared creative and landing pages",
      "One commercial plan",
      "Scoped in the wider engagement"
    ]
  }
];
const relatedLinks = [
  {
    "href": "/google-merchant-center-management/",
    "label": "Google Merchant Center management"
  },
  {
    "href": "/ecommerce-ppc/",
    "label": "eCommerce PPC"
  },
  {
    "href": "/ecommerce-seo/",
    "label": "eCommerce SEO"
  },
  {
    "href": "/shopify-seo-agency/",
    "label": "Shopify SEO agency"
  },
  {
    "href": "/conversion-rate-optimization/",
    "label": "Conversion optimization"
  }
];
const faqs: Faq[] = [
  {
    "q": "What does a Google Shopping ads agency do that a PPC freelancer might not?",
    "a": "The catalog half of the job: feed titles and attributes, Merchant Center diagnostics, custom labels, stock-aware segmentation and margin-based targets. Shopping performance is mostly decided before the campaign settings, so a specialist agency staffs the data work as seriously as the media work."
  },
  {
    "q": "Do we need Performance Max, standard Shopping, or both?",
    "a": "It depends on catalog size, data quality and how much control you need. Performance Max reaches more inventory and automates more; standard Shopping gives clearer query and placement control. Many retailers run a deliberate mix. What we will not do is put everything in one automated campaign and call the report a strategy."
  },
  {
    "q": "How important is the product feed, really?",
    "a": "It is the targeting, the ad and the promise. Google matches searches from your titles and attributes, shoppers judge the image, price and delivery data, and mismatches with your store get products disapproved. Improving the feed is usually the highest-leverage work in the account, ahead of bidding tweaks."
  },
  {
    "q": "Can you manage Merchant Center as well as the ads?",
    "a": "Yes, and we prefer to. Disapprovals, shipping and returns settings, promotions and free listings all sit in Merchant Center, and separating them from campaign management is how products silently disappear from auction. Our Google Merchant Center management page covers that desk in more detail."
  },
  {
    "q": "How do you set ROAS or bidding targets?",
    "a": "From your economics, by category where margins and return rates differ. We need honest inputs from you on margin, delivery costs and returns; in exchange you get targets that mean profit rather than a platform number chosen because it looks good in a report."
  },
  {
    "q": "What budget do we need to start?",
    "a": "Enough for the categories you want to compete in to gather meaningful data, which depends on your prices and auction, not a universal minimum we invent here. The audit will show where spend can realistically win and where it would simply subsidise competitors with better prices or delivery."
  },
  {
    "q": "Will Shopping cannibalise our organic and brand traffic?",
    "a": "It can if structured carelessly, particularly through automated campaigns harvesting brand demand. We separate brand from non-brand, watch free listings alongside paid, and judge growth on incremental revenue, so you can see what the spend adds rather than what it re-labels."
  },
  {
    "q": "How is Google Shopping management priced?",
    "a": "By catalog size, feed condition, number of markets and whether we run the wider paid media. We quote after the audit and explain the scope line by line. Be wary of any fee model that rewards an agency simply for spending more of your money; ours is agreed around the work and the responsibility."
  }
];

// Service + Breadcrumb + FAQPage for this non-platform page. The root
// StructuredData component emits only the Organization here, and
// FaqAccordion emits FAQPage only on platform pages, so nothing is
// duplicated. No prices, ratings, partner status or results are claimed.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Google Shopping ads agency services",
      serviceType: "Google Shopping management and product feed optimization",
      url: PAGE_URL,
      description: "Google Shopping ads agency for feed quality, Merchant Center, Performance Max and Shopping campaigns, managed around margin rather than clicks.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Google Shopping ads agency services", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a as string },
      })),
    },
  ],
};

export default function GoogleShoppingAgencyPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero gshopa-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-cart-shopping">Google Shopping Agency</Pill>
              <h1>A Google Shopping Ads Agency That Starts With the Feed</h1>
              <p className="lead">Shopping campaigns do not run on keywords and ad copy. They run on your product data. As a Google Shopping agency we fix the feed, the Merchant Center account and the campaign structure together, then manage spend around margin and stock, not just clicks and platform-reported return.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row gshopa-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a feed review
                </Link>
                <Link className="btn btn-outline" href="/google-merchant-center-management/">
                  Merchant Center management <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="gshopa-hero-imgcol">
              <div className="hero-img">
                <Image src="/images/ecommerce-ppc-hero.webp" alt="Paid media specialist reviewing Google Shopping campaign performance" width={1920} height={1280} priority />
              </div>
              <div className="gshopa-hero-stats">
                {heroFocus.map((s) => (
                  <div className="gshopa-hero-stat" key={s.label}>
                    <span className="gshopa-hero-stat-icon"><i className={s.icon} aria-hidden="true" /></span>
                    <div><strong>{s.value}</strong><span>{s.label}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro and the problem */}
      <section className="section gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Shopping spend leaks before the first click</h2>
          <p className="lead">Most Shopping problems are data problems wearing a media costume. No bidding strategy rescues a feed that describes products badly or a Merchant Center account half disapproved.</p>
          <div className="gshopa-prose">{intro.map((t) => (<p key={t.slice(0, 40)}>{t}</p>))}</div>
          <div className="gshopa-grid">
            {problems.map((x) => (
              <article className="gshopa-card gshopa-iconbox-card" key={x.title}>
                <span className="gshopa-icon-tile gshopa-tile-orange"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is included */}
      <section className="section section-soft gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What our Google Shopping management includes</h2>
          <p className="lead">Eight workstreams from feed to finance. Google shopping management done properly is catalog work, campaign work and commercial judgement in one place.</p>
          <div className="gshopa-incl-grid">
            {included.map((x) => (
              <article className="gshopa-card gshopa-incl-card" key={x.title}>
                <Image src={x.img} alt={x.alt} width={1920} height={1280} />
                <div className="gshopa-incl-body"><h3>{x.title}</h3><p>{x.body}</p></div>
              </article>
            ))}
          </div>
          <p className="gshopa-related">
            Shopping works best alongside:{" "}
            {relatedLinks.map((l, i) => (
              <span key={l.href}>{i > 0 ? " · " : ""}<Link href={l.href}>{l.label}</Link></span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Process */}
      <section className="section gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How we take over a Shopping account</h2>
          <p className="lead">Six stages, with the unglamorous data work first. Scaling spend on a broken feed just buys the same mistakes faster.</p>
          <div className="gshopa-process-grid">
            {processSteps.map((s) => (
              <article className="gshopa-card gshopa-step-card" key={s.num}>
                <span className="gshopa-step-num">{s.num}</span><h3>{s.title}</h3><p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why us */}
      <section className="section section-soft gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why retailers use a specialist Shopping agency</h2>
          <p className="lead">Generalist PPC management treats Shopping as a campaign type. For a retailer it is closer to a second storefront, with merchandising decisions attached.</p>
          <div className="gshopa-why-grid">
            {whyUs.map((x) => (
              <article className="gshopa-card gshopa-iconbox-card" key={x.title}>
                <span className="gshopa-icon-tile gshopa-tile-blue"><i className={x.icon} aria-hidden="true" /></span>
                <h3>{x.title}</h3><p>{x.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Illustrative scenarios — no invented clients or statistics */}
      <section className="section gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>How It Plays Out</Pill>
          <h2>Three Shopping accounts, three different fixes</h2>
          <p className="lead">Illustrative scenarios based on the patterns audits keep finding. Your feed and your margins will write their own version.</p>
          <div className="gshopa-proof-grid">
            {scenarios.map((c) => (
              <article className="gshopa-card gshopa-case-card" key={c.title}>
                <Image className="gshopa-case-img" src={c.img} alt={c.alt} width={1920} height={1280} />
                <h6 className="gshopa-case-label">ILLUSTRATIVE SCENARIO</h6>
                <h3>{c.title}</h3>
                <p className="gshopa-case-sector">{c.meta}</p>
                <h6 className="gshopa-case-label">SITUATION</h6>
                <p className="gshopa-case-problem">{c.problem}</p>
                <h6 className="gshopa-case-label">WHAT WE WOULD DO</h6>
                <p className="gshopa-case-strategy">{c.strategy}</p>
                <h6 className="gshopa-case-label">WHAT WE WOULD WATCH</h6>
                <ul className="check-list check-list-blue gshopa-watch">
                  {c.watch.map((w) => (<li key={w}>{w}</li>))}
                </ul>
              </article>
            ))}
          </div>
          <p className="gshopa-proof-disclaimer">These are illustrative scenarios, not client case studies, and we do not publish invented return-on-ad-spend figures. Shopping results depend on price, margin, stock, delivery and the competitiveness of your grid; an audit of your feed and account is the honest starting point.</p>
        </div>
      </section>

      {/* 7. Engagement guidance */}
      <section className="section section-soft gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Engagement</Pill>
          <h2>How an engagement is usually scoped</h2>
          <p className="lead">By catalog size, feed condition, markets and how much of the wider paid media we run. We would rather fix the foundation first than inherit a spend target.</p>
          <div className="gshopa-scope-grid">
            {engagement.map((g) => (
              <article className="gshopa-card gshopa-scope-card" key={g.title}>
                <div className="gshopa-scope-head">
                  <span className="gshopa-icon-tile gshopa-tile-blue gshopa-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="gshopa-note">We quote after seeing the feed, the catalog and the markets involved, and we do not claim Google partner status on this page. Dazzle Commerce is an independent agency and is not affiliated with, sponsored by or endorsed by Google.</p>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="section gshopa-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Google Shopping agency FAQs</h2>
          <p className="lead">Eight questions retailers ask before handing over the feed and the budget. More on <Link href="/faqs/">our full FAQ page</Link>, or <Link href="/contact/">contact us</Link> directly.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="section final-cta final-cta-blue gshopa-page gshopa-cta">
        <div className="container">
          <h2>Find out what your feed is costing you</h2>
          <p className="lead">Book a strategy call and we will review your Merchant Center diagnostics, feed quality and campaign structure, then show you which fixes come before another increase in budget.</p>
          <div className="btn-row gshopa-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call
            </Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>
              Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

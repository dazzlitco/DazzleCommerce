import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "eCommerce SEO Checklist (42 Checks) | Dazzle Commerce",
  description:
    "A 42-point eCommerce SEO checklist covering indexation, category architecture, product pages, technical health and content. Every check says why it matters.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/ecommerce-seo-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/ecommerce-seo-checklist/",
    siteName: "Dazzle Commerce",
    title: "eCommerce SEO Checklist (42 Checks) | Dazzle Commerce",
    description:
      "A 42-point eCommerce SEO checklist covering indexation, category architecture, product pages, technical health and content. Every check says why it matters.",
    modifiedTime: "2026-09-11T11:19:37-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/chk-seo-hero.jpg",
        width: 1400,
        height: 933,
        alt: "Performance charts open on a laptop during an eCommerce SEO audit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce SEO Checklist (42 Checks) | Dazzle Commerce",
    description:
      "A 42-point eCommerce SEO checklist covering indexation, category architecture, product pages, technical health and content. Every check says why it matters.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/chk-seo-hero.jpg",
    ],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

function SectionHead({
  icon,
  eyebrow,
  h2,
  lead,
}: {
  icon: string;
  eyebrow: string;
  h2: string;
  lead?: string;
}) {
  return (
    <div className="chkseo-head">
      <p className="chkseo-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkseo-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "Half a day" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Marketers & owners" },
];

const beforeChecks = [
  "Admin access to the store, including theme or template settings",
  "Google Search Console, with at least three months of data",
  "Analytics with landing page and revenue reporting",
  "A crawler if the catalogue runs to thousands of URLs",
  "A spreadsheet to record what fails, because you will not remember",
];

type Check = { title: string; body: string };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  intro: string;
  img?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  checks: Check[];
  calloutLabel: string;
  callout: React.ReactNode;
};

const blocks: Block[] = [
  {
    id: "seo-crawl",
    num: "SECTION 01",
    count: "9 checks",
    title: "Indexation and crawl",
    intro:
      "Every SEO problem that looks complicated is worth checking against this section first. A store that has accidentally blocked its own category pages does not have a content problem.",
    img: "/images/cmpseo-decides.webp",
    width: 1536,
    height: 1024,
    alt: "Close-up of a search results page showing related searches and refinement terms",
    caption:
      "Start here. Nothing else in the checklist matters on a page search engines cannot reach.",
    checks: [
      {
        title: "Confirm the site is indexable at all",
        body: "A staging password, a leftover noindex header or a blocked robots.txt will flatten everything below it. Check the live response headers, not the settings screen.",
      },
      {
        title: "Compare indexed pages against pages you want indexed",
        body: "Search Console’s page indexing report tells you both numbers. A large gap in either direction is the single most useful signal on this list.",
      },
      {
        title: "Check what is indexed that should not be",
        body: "Internal search results, filtered variants, tag archives and cart URLs bloat the index and dilute crawl budget on large catalogues.",
      },
      {
        title: "Verify the XML sitemap lists only canonical, indexable URLs",
        body: "A sitemap full of redirects, 404s and noindexed pages teaches search engines to trust it less.",
      },
      {
        title: "Check that out-of-stock and discontinued products are handled deliberately",
        body: "Deleting them silently throws away earned authority. Decide between keeping, redirecting or retiring, and apply it consistently.",
      },
      {
        title: "Look for paginated series that block crawling of deep products",
        body: "If products only exist on page nine of a collection, they are effectively invisible. Check how deep the catalogue actually goes.",
      },
      {
        title: "Confirm faceted navigation is not generating infinite URLs",
        body: "Filter combinations multiply fast. Check whether filtered URLs are crawlable, and whether you meant them to be.",
      },
      {
        title: "Check canonical tags resolve to a live, indexable version of the page",
        body: "Self-referencing canonicals are usually right. Canonicals pointing at redirects, parameters or dead URLs are a common and quiet failure.",
      },
      {
        title: "Review the last three months of crawl stats for errors",
        body: "A rising server error rate during crawl is a hosting problem wearing an SEO costume.",
      },
    ],
    calloutLabel: "STOP HERE IF",
    callout:
      "If this section fails badly, stop the checklist and fix it. Everything from here down assumes search engines can reach and index the pages you care about.",
  },
  {
    id: "seo-architecture",
    num: "SECTION 02",
    count: "9 checks",
    title: "Site architecture and category pages",
    intro:
      "Category pages are where eCommerce SEO is usually won and almost always neglected. They match how people search — by need and attribute rather than by product name — and they are the pages most stores leave empty.",
    img: "/images/resx-category.webp",
    width: 1536,
    height: 1024,
    alt: "Shopper browsing a collection grid on an online store using a laptop",
    caption:
      "Category pages carry most commercial search demand and receive the least attention in most stores.",
    checks: [
      {
        title: "Map your categories against how people actually search",
        body: "Your internal merchandising structure and your customers’ search language are rarely the same. Search Console query data will show you the difference.",
      },
      {
        title: "Check every important category has a crawlable, linked landing page",
        body: "Categories reachable only through a JavaScript menu, or only from a filter, do not accumulate authority.",
      },
      {
        title: "Give each category page unique introductory copy that serves the shopper",
        body: "Two hundred words that help somebody choose beats eight hundred written for a crawler, and it is the difference between a page that ranks and one that exists.",
      },
      {
        title: "Check for cannibalisation between categories and subcategories",
        body: "If two pages target the same intent, one of them will win inconsistently and both will underperform. Decide which page owns which query.",
      },
      {
        title: "Review URL depth from the homepage to a typical product",
        body: "Three clicks is healthy. Six means the deep catalogue is barely crawled and rarely ranked.",
      },
      {
        title: "Check that high-demand filters have indexable landing pages",
        body: "Colour, size, material and price bands often carry real demand. Some deserve a real page; most do not. Decide, rather than defaulting.",
      },
      {
        title: "Verify breadcrumbs exist and are marked up",
        body: "They help both the shopper and the crawler understand where a page sits, and they appear in results.",
      },
      {
        title: "Check internal links point to canonical category URLs",
        body: "Menus that link to parameterised or redirecting versions leak the value they were supposed to pass.",
      },
      {
        title: "Confirm category titles and headings match search intent, not internal jargon",
        body: "The heading a merchandiser wants and the phrase a customer types are often different words for the same thing.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout: (
      <>
        Our article on why{" "}
        <Link href="/blog/category-pages-are-undervalued-in-ecommerce-seo/">
          category pages are the most undervalued asset in eCommerce SEO
        </Link>{" "}
        works through this section’s reasoning in full.
      </>
    ),
  },
  {
    id: "seo-product",
    num: "SECTION 03",
    count: "9 checks",
    title: "Product pages",
    intro:
      "Most stores have thousands of product pages and a handful that earn traffic. The checks here are about making the catalogue legible rather than optimising individual pages one at a time.",
    img: "/images/tli-product.webp",
    width: 1920,
    height: 1280,
    alt: "Merchant photographing a product for an online store product page",
    caption:
      "Product pages have to satisfy a search engine and close a sale in the same screen.",
    checks: [
      {
        title: "Check how much product copy is supplier-provided and duplicated",
        body: "If your description also appears on forty other stores, you are asking search engines to pick between identical pages. They will not pick yours.",
      },
      {
        title: "Confirm product titles include the terms people search, not only the SKU name",
        body: "Internal product names rarely match demand. The gap is usually visible in Search Console within a week.",
      },
      {
        title: "Check variant handling: one page or many, and canonicals to match",
        body: "Colour and size variants split authority when handled badly and hide demand when collapsed too aggressively.",
      },
      {
        title: "Verify product schema is present and accurate",
        body: "Price, availability and review markup affect how the result appears, and inaccurate markup is worse than none.",
      },
      {
        title: "Confirm reviews are rendered in HTML, not injected in a way crawlers miss",
        body: "Review content is often the only unique text on a product page. Losing it to a third-party widget is a common own goal.",
      },
      {
        title: "Check images have descriptive filenames and alt text",
        body: "Image search is a real acquisition channel in visual categories, and alt text is an accessibility obligation regardless.",
      },
      {
        title: "Look for orphaned products with no internal links",
        body: "A product reachable only from search or a sitemap is a product nobody is recommending.",
      },
      {
        title: "Check that specification data is complete and consistent",
        body: "Attributes power filters, comparison and increasingly AI summaries. Gaps here quietly limit every other channel.",
      },
      {
        title: "Confirm related and cross-sell links are crawlable",
        body: "They are the internal linking layer most stores already have and never audit.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout: (
      <>
        Nine specific elements are covered in{" "}
        <Link href="/blog/nine-product-page-elements-that-move-conversion/">
          the product page standard
        </Link>
        , which is the conversion counterpart to this section.
      </>
    ),
  },
  {
    id: "seo-technical",
    num: "SECTION 04",
    count: "8 checks",
    title: "Technical health and performance",
    intro:
      "On a hosted platform much of this is already handled. The checks still matter, because the exceptions are where the damage concentrates — usually in a theme customisation or an app that nobody has reviewed since it was installed.",
    img: "/images/ecs-technical.webp",
    width: 1536,
    height: 1024,
    alt: "HTML and CSS theme code on screen during a Shopify technical SEO review",
    caption:
      "Most technical SEO on a modern platform is verification rather than engineering.",
    checks: [
      {
        title: "Measure Core Web Vitals from field data, not a lab test",
        body: "Search Console reports what real visitors experienced. A perfect lab score on a fast connection proves very little.",
      },
      {
        title: "Check mobile rendering of category and product templates",
        body: "Indexing is mobile-first. If content is collapsed, deferred or dropped on mobile, that is the version being judged.",
      },
      {
        title: "Audit third-party scripts and apps for weight",
        body: "Each app adds script. The cumulative cost is rarely measured and is frequently the largest single performance problem.",
      },
      {
        title: "Verify HTTPS everywhere, with no mixed content",
        body: "Basic, and still broken on a surprising number of stores after a theme change.",
      },
      {
        title: "Check redirect chains and loops from historic migrations",
        body: "Every hop loses a little and adds latency. Chains three deep usually mean two migrations nobody reconciled.",
      },
      {
        title: "Confirm hreflang is correct if you serve multiple markets",
        body: "Wrong or missing hreflang sends the German page to British shoppers and wastes the localisation you paid for.",
      },
      {
        title: "Look for soft 404s and thin pages returning 200",
        body: "Empty categories and discontinued products that still render a page teach search engines the site is unreliable.",
      },
      {
        title: "Check JavaScript-rendered content is actually in the rendered HTML",
        body: "Use the URL inspection tool and read the rendered output. Content that only appears after interaction is content that does not count.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout:
      "Technical work is the easiest part of SEO to over-invest in. Fix what is broken, then go back to the category and product sections, where the revenue is.",
  },
  {
    id: "seo-content",
    num: "SECTION 05",
    count: "7 checks",
    title: "Content, internal linking and authority",
    intro:
      "The last section is the one that compounds. It is also the one most stores skip, because it produces results on a slower clock than the rest of the checklist.",
    checks: [
      {
        title: "Check whether any content exists that answers pre-purchase questions",
        body: "Buying guides, comparisons and sizing content capture demand that product pages cannot, and feed internal links to the categories that convert.",
      },
      {
        title: "Audit internal links from content to commercial pages",
        body: "Published articles that link to nothing are a missed opportunity repeated across the whole blog.",
      },
      {
        title: "Look for pages competing with each other on the same intent",
        body: "Cannibalisation is most common between a category, a guide and an old blog post nobody remembers writing.",
      },
      {
        title: "Check the backlink profile for lost links after a migration",
        body: "Links pointing at URLs that now 404 are recoverable value sitting in plain sight.",
      },
      {
        title: "Confirm brand and product names resolve correctly in search",
        body: "If your own brand queries return a marketplace listing or a reseller first, that is a real problem with a real cost.",
      },
      {
        title: "Review whether product information is legible to AI assistants",
        body: "Structured, specific product data is increasingly what gets cited when assistants answer buying questions.",
      },
      {
        title: "Check whether seasonal or campaign pages are reused or recreated annually",
        body: "Recreating them each year throws away the authority the last one earned. Keep one URL and update it.",
      },
    ],
    calloutLabel: "WORTH KNOWING",
    callout: (
      <>
        On getting cited by assistants,{" "}
        <Link href="/blog/get-products-cited-by-ai-assistants/">this article</Link>{" "}
        covers what the current evidence actually supports and what it does not.
      </>
    ),
  },
];

const wrong = [
  {
    icon: "fa-list-check",
    title: "Treating it as a scorecard",
    body: "Forty-two green ticks is not the goal. A store can pass every technical check and still rank for nothing, because the categories are empty and the product copy came from the supplier. Weight the findings, do not count them.",
  },
  {
    icon: "fa-screwdriver-wrench",
    title: "Starting with the technical section",
    body: "It is the most satisfying to fix and usually the least valuable. Teams spend a quarter on performance work while the category pages that carry the commercial demand stay untouched.",
  },
  {
    icon: "fa-gauge-high",
    title: "Fixing everything at once",
    body: "Change forty things in a week and you will never know which one worked, or which one caused the drop. Sequence the work and leave enough time between releases to read the result.",
  },
];

const sequenceRows: [string, string, string][] = [
  ["Important pages blocked from indexing", "Very high", "Low"],
  ["Category pages with no unique content", "High", "Medium"],
  ["Duplicated supplier product copy on key lines", "High", "High"],
  ["Canonical or variant handling errors", "High", "Low"],
  ["Missing or wrong product schema", "Medium", "Low"],
  ["Redirect chains from an old migration", "Medium", "Low"],
  ["Slow templates from accumulated app scripts", "Medium", "Medium"],
  ["No pre-purchase content at all", "Medium", "High"],
  ["Image filenames and alt text", "Low", "Medium"],
];

const steps = [
  {
    num: "01",
    label: "TO GO DEEPER",
    title: "The complete guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    body: "Eight chapters on the constraints that apply on Shopify specifically, most of which generalise to other platforms.",
    link: "Read the guide →",
  },
  {
    num: "02",
    label: "ON CATEGORY PAGES",
    title: "Why category pages are undervalued",
    href: "/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    body: "The reasoning behind section two, with the demand data that makes the case internally.",
    link: "Read the article →",
  },
  {
    num: "03",
    label: "IF YOU WANT IT RUN FOR YOU",
    title: "eCommerce SEO services",
    href: "/ecommerce-seo/",
    body: "Architecture, content and technical work delivered against a plan rather than a checklist.",
    link: "See SEO services →",
  },
  {
    num: "04",
    label: "IF YOU WANT A SECOND OPINION",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    body: "We run this checklist and eleven other disciplines against your store, and rank everything by revenue impact.",
    link: "Request an audit →",
  },
];

const faqs: Faq[] = [
  {
    q: "How long does this actually take?",
    a: "About half a day on a store of a few hundred products if you have access to everything before you start. A catalogue in the tens of thousands takes longer, mostly in the indexation and architecture sections, and benefits from a crawler.",
  },
  {
    q: "Do I need paid tools?",
    a: "No. Google Search Console and your analytics answer most of it. A crawler saves real time on large catalogues and a rank tracker helps you read the result afterwards, but neither is required to complete the checklist.",
  },
  {
    q: "Does this work for Shopify, WooCommerce and the others?",
    a: (
      <>
        Yes, it is written to be platform-agnostic. Where a platform makes a check
        impossible — Shopify’s fixed URL structures, for example — the constraint is
        covered in the <Link href="/guides/shopify-seo/">Shopify SEO guide</Link>{" "}
        rather than here.
      </>
    ),
  },
  {
    q: "What if I fail most of the checks?",
    a: "That is the normal result on a store that has never been audited. It is also good news, because it means the gains are available cheaply. Use the priority table above and start at the top rather than working through your findings in the order you found them.",
  },
  {
    q: "How long before fixes show up in rankings?",
    a: "Indexation fixes can move within days. Content and architecture changes typically take six to twelve weeks to settle, longer on a large catalogue. Anyone promising faster than that on organic search is describing an advertising outcome.",
  },
  {
    q: "Should I fix everything before publishing new content?",
    a: "No. Fix indexation first, because it gates everything, then run content and technical work in parallel. Waiting for a perfect technical baseline before writing anything is how stores lose a year.",
  },
  {
    q: "How often should this be re-run?",
    a: "Twice a year for most stores, and after any migration, replatform or major theme change. The indexation section is worth re-running monthly, because it is quick and it catches accidents early.",
  },
  {
    q: "Can you run it on our store?",
    a: (
      <>
        Yes. The <Link href="/ecommerce-audit/">free eCommerce audit</Link> covers
        this checklist plus paid media, conversion, retention and marketplace health,
        with every finding ranked by revenue impact. You keep the findings either
        way.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/gdx-shopseo.webp",
    width: 1792,
    height: 1344,
    alt: "Store owner managing orders and product data for an online Shopify store",
    label: "GUIDE",
    title: "The Complete Guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    body: "Eight chapters on URL structure, collections, technical SEO and measurement for Shopify stores.",
  },
  {
    img: "/images/ecommerce-audit-seo.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing a search engine results page used to research category page demand",
    label: "INSIGHT",
    title: "Category pages are undervalued in eCommerce SEO",
    href: "/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    body: "Why the pages carrying the most commercial demand are the ones most stores leave empty.",
  },
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    label: "CHECKLIST",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "The conversion counterpart: what to check on product pages, basket and checkout once the traffic arrives.",
  },
];

export default function EcommerceSeoChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkseo-page chkseo-hero" id="chkseo-hero">
        <div className="container">
          <div className="chkseo-hero-col">
            <p className="chkseo-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>eCommerce SEO Checklist</span>
            </p>
            <div className="chkseo-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/ecommerce-seo/">eCommerce SEO</Link>
            </div>
            <h1>The eCommerce SEO Checklist We Run Before Recommending Any Work</h1>
            <p className="chkseo-hero-intro">
              Forty-two checks in five sections, in the order that finds the expensive
              problems first. It is platform-agnostic, it assumes you have access to
              the store and to Search Console, and it is written so that a marketer
              rather than an engineer can work through most of it.
            </p>
            <div className="chkseo-meta">
              {meta.map((m) => (
                <div className="chkseo-meta-cell" key={m.label}>
                  <p className="chkseo-meta-label">{m.label}</p>
                  <p className="chkseo-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkseo-hero-btns">
              <Link href="#seo-crawl" className="chkseo-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Start the checklist
              </Link>
              <Link href="#chkseo-priority" className="chkseo-btn-outline">
                What to fix first
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkseo-hero-img">
              <Image
                src="/images/tba-checklist.webp"
                width={1792}
                height={1344}
                alt="Performance charts open on a laptop during an eCommerce SEO audit"
                priority
              />
              <p className="chkseo-caption">
                Run this against the live store with the analytics open, not from
                memory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkseo-page chkseo-before" id="chkseo-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="What you need open in front of you"
            lead="This takes about half a day on a store of a few hundred products. It takes considerably longer if you have to go looking for access halfway through."
          />
          <div className="chkseo-before-row">
            <div className="chkseo-before-text">
              <p className="chkseo-before-body">
                Everything in this checklist can be answered from three places: the
                live storefront, Google Search Console and your analytics. You do not
                need a paid crawler for most of it, though one makes the technical
                section faster on a large catalogue.
              </p>
              <ul className="chkseo-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkseo-before-closing">
                Work in order. The sections are sequenced so that later fixes do not
                undo earlier ones — there is no point writing category copy for pages
                that turn out to be blocked from indexing.
              </p>
            </div>
            <div className="chkseo-before-img">
              <Image
                src="/images/ecommerce-seo-hero.webp"
                width={1920}
                height={1280}
                alt="Search analytics charts on a laptop screen"
              />
              <p className="chkseo-caption">
                Search Console and the live store answer most of the forty-two checks
                between them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + five sections */}
      <section className="section chkseo-page chkseo-list-sec" id="chkseo-list">
        <div className="container">
          <div className="chkseo-list-row">
            <div className="chkseo-index-col">
              <div className="chkseo-index-card">
                <p className="chkseo-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chkseo-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkseo-block-wrap">
                  {i > 0 && <div className="chkseo-divider" aria-hidden="true" />}
                  <div className="chkseo-block" id={b.id}>
                    <div className="chkseo-block-eyebrow">
                      <p className="chkseo-block-sec">{b.num}</p>
                      <p className="chkseo-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkseo-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkseo-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkseo-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkseo-check-list">
                      {b.checks.map((c) => (
                        <article className="chkseo-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkseo-check-text">
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div className="chkseo-callout">
                      <p className="chkseo-callout-label">{b.calloutLabel}</p>
                      <p className="chkseo-callout-body">{b.callout}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Common mistakes */}
      <section className="section chkseo-page chkseo-wrong" id="chkseo-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="What teams usually get wrong with this checklist"
            lead="Three failure modes account for most of the wasted effort we see after a store runs an SEO audit."
          />
          <div className="chkseo-wrong-grid">
            {wrong.map((m) => (
              <article className="chkseo-icon-card" key={m.title}>
                <div className="chkseo-icon-head">
                  <span className="chkseo-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkseo-closing">
            If you only act on one section this quarter, make it architecture and
            category pages. That is where the commercial search demand actually sits.
          </p>
        </div>
      </section>

      {/* §5 Ranking the findings */}
      <section className="section chkseo-page chkseo-sequence" id="chkseo-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What to fix first"
            h2="Ranking the findings"
            lead="A rough guide to sequencing, assuming a store of a few hundred products with no previous SEO work."
          />
          <div className="chkseo-table-wrap">
            <div className="chkseo-table">
              <div className="chkseo-row chkseo-row-head">
                <div className="chkseo-cell-a">
                  <p>Finding</p>
                </div>
                <div className="chkseo-cell-b">
                  <p>Revenue impact</p>
                </div>
                <div className="chkseo-cell-c">
                  <p>Effort</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkseo-row" key={r[0]}>
                  <div className="chkseo-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkseo-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkseo-cell-c">
                    <p>{r[2]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkseo-footnote">
              Impact and effort are judgements rather than measurements, and they
              change with catalogue size. Use this as a starting order, not a formula.
            </p>
          </div>
        </div>
      </section>

      {/* §6 What to do with what you found */}
      <section className="section chkseo-page chkseo-path" id="chkseo-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Next steps"
            h2="What to do with what you found"
            lead="Each of these picks up at a different point, depending on how much of the work you intend to do yourself."
          />
          <div className="chkseo-step-grid">
            {steps.map((s) => (
              <article className="chkseo-step-card" key={s.num}>
                <div className="chkseo-step-top">
                  <p className="chkseo-step-num">{s.num}</p>
                  <p className="chkseo-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkseo-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkseo-page chkseo-faq" id="chkseo-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="eCommerce SEO checklist FAQs"
            lead="What people ask while working through it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related resources */}
      <section className="section chkseo-page chkseo-related" id="chkseo-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go next, depending on which section produced the most failures."
          />
          <div className="chkseo-rel-grid">
            {related.map((r) => (
              <article className="chkseo-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkseo-all-guides">
            <Link href="/guides/" className="chkseo-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkseo-page chkseo-cta-sec">
        <div className="container">
          <div className="chkseo-head">
            <h2>Want this run against your store instead?</h2>
            <p className="chkseo-lead">
              A free eCommerce audit covers every check on this page plus paid media,
              conversion, retention and marketplace health, ranked by revenue impact.
              You keep the findings whether or not you work with us.
            </p>
            <div className="chkseo-cta-btns">
              <Link href="/ecommerce-audit/" className="chkseo-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Get your free eCommerce audit
              </Link>
              <Link href="/ecommerce-seo/" className="chkseo-cta-btn-ghost">
                See our SEO services
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "Website Audit Checklist: 42 Technical Checks",
  description:
    "A technical site health checklist for eCommerce: crawlability, indexation, speed, redirects, structured data, accessibility and analytics integrity.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/website-audit-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/website-audit-checklist/",
    siteName: "Dazzle Commerce",
    title: "Website Audit Checklist: 42 Technical Checks",
    description:
      "A technical site health checklist for eCommerce: crawlability, indexation, speed, redirects, structured data, accessibility and analytics integrity.",
    modifiedTime: "2026-09-12T21:45:10-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/ecommerce-development-hero.jpg",
        width: 1600,
        height: 1100,
        alt: "Developer editing code on a laptop screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Audit Checklist: 42 Technical Checks",
    description:
      "A technical site health checklist for eCommerce: crawlability, indexation, speed, redirects, structured data, accessibility and analytics integrity.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/ecommerce-development-hero.jpg",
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
    <div className="chkaud-head">
      <p className="chkaud-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkaud-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "Half a day with a crawler" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Technical marketer or developer" },
];

const scopeChecks = [
  "This checklist: is the site technically sound?",
  "The growth assessment: what is holding revenue back?",
  "Run this one first if the site is old, migrated or unmaintained",
];

type Check = { title: string; body: React.ReactNode };
type Block = {
  id: string;
  num: string;
  count: string;
  title: string;
  indexTitle: string;
  intro: string;
  img?: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  checks: Check[];
};

const blocks: Block[] = [
  {
    id: "chkaud-crawl",
    num: "SECTION 01",
    count: "7 checks",
    title: "Crawlability",
    indexTitle: "Crawlability",
    intro: "Whether search engines can reach what you want them to reach, and are not spending their time on what you do not.",
    checks: [
      {
        title: "Fetch robots.txt on the live domain and read every line",
        body: "Not the setting in your admin — the file the server actually returns. Disallow rules survive redesigns and outlive the person who added them.",
      },
      {
        title: "Crawl the full site with JavaScript rendering enabled",
        body: "Then crawl again with it disabled and compare. Content that disappears may never be indexed.",
      },
      {
        title: "Confirm the XML sitemap is present, current and contains only indexable URLs",
        body: "A sitemap listing redirected or noindexed pages wastes crawl budget and signals neglect.",
      },
      {
        title: "Check crawl depth: nothing important more than three clicks from the homepage",
        body: "Depth correlates with crawl frequency. Pages buried five levels down get visited rarely.",
      },
      {
        title: "Identify orphan pages with no internal links",
        body: "Compare your sitemap against your crawl. Anything in one and not the other is effectively invisible.",
      },
      {
        title: "Review parameter handling for filters, sorting and internal search",
        body: "Faceted navigation can generate millions of URLs from a few hundred products. This is the most common source of crawl waste on an eCommerce site.",
      },
      {
        title: "Check server response times under crawl load",
        body: "A site that slows to a crawl when crawled will be crawled less. Watch the response time distribution, not the average.",
      },
    ],
  },
  {
    id: "chkaud-index",
    num: "SECTION 02",
    count: "7 checks",
    title: "Indexation",
    indexTitle: "Indexation",
    intro: "What is actually in the index, versus what you intended. The gap between those two numbers is usually the finding.",
    checks: [
      {
        title: "Compare indexed page count against the pages you intend to rank",
        body: "More than about 20% above is bloat; well below suggests a blocking or quality problem.",
      },
      {
        title: "Review every Search Console exclusion reason, not just the totals",
        body: "Crawled but not indexed, discovered but not crawled, and duplicate without canonical each mean different things and need different fixes.",
      },
      {
        title: "Confirm every page self-canonicalises unless it deliberately should not",
        body: "Cross-domain canonicals, canonicals to the homepage and canonical chains are all silent killers.",
      },
      {
        title: "Check for pages that are both noindexed and in the sitemap",
        body: "A direct contradiction, and a common one after a migration or a plugin change.",
      },
      {
        title: "Find duplicate or near-duplicate content across templates",
        body: "Supplier descriptions, near-identical category pages and printer-friendly variants all qualify.",
      },
      {
        title: "Verify pagination is indexable and self-canonical",
        body: "Page two canonicalising to page one hides everything that only appears deeper in the list.",
      },
      {
        title: "Confirm staging, development and CDN subdomains are not indexable",
        body: "A crawlable duplicate of your site is competing with you using your own content.",
      },
    ],
  },
  {
    id: "chkaud-speed",
    num: "SECTION 03",
    count: "7 checks",
    title: "Performance",
    indexTitle: "Performance",
    intro: "Measured on the devices and templates your traffic actually uses, from field data rather than a lab score.",
    img: "/images/ecs-measure.webp",
    width: 1536,
    height: 1024,
    alt: "A tablet showing a rising performance graph",
    caption: "Field data over 28 days, on the template with the most sessions. A homepage lab score proves nothing.",
    checks: [
      {
        title: "Measure Largest Contentful Paint on mobile for your top three templates",
        body: "Under 2.5 seconds is Google’s published boundary for good. Collection and product pages matter more than the homepage.",
      },
      {
        title: "Check Interaction to Next Paint, particularly on filter and variant controls",
        body: "Heavy JavaScript on faceted navigation is where eCommerce sites fail this metric.",
      },
      {
        title: "Confirm Cumulative Layout Shift is under 0.1 on product and checkout pages",
        body: "Late-loading banners and review widgets shifting a buy button is a conversion problem before it is a metric.",
      },
      {
        title: "Audit third-party scripts and remove anything unused",
        body: "Chat, reviews, popups, heatmaps, tag managers. Most sites carry several nobody has opened in a year.",
      },
      {
        title: "Confirm images are compressed, correctly sized and lazily loaded below the fold",
        body: "Serving a 2000px image into a 400px slot is the most common single performance defect there is.",
      },
      {
        title: "Check caching headers and CDN coverage for static assets",
        body: "Cheap, invisible and frequently misconfigured after a platform change.",
      },
      {
        title: "Test on a mid-range Android over a throttled connection",
        body: "Your newest phone on office wifi is not your traffic, and it will hide everything in this section.",
      },
    ],
  },
  {
    id: "chkaud-links",
    num: "SECTION 04",
    count: "7 checks",
    title: "Links, redirects and errors",
    indexTitle: "Links, redirects and errors",
    intro: "The accumulated debt of every site change anyone has ever made. Most sites have never looked at this properly.",
    checks: [
      {
        title: "List every internal link returning a 404 and fix at source",
        body: "Redirecting a broken internal link is treating the symptom. Fix the link, then redirect the URL for external traffic.",
      },
      {
        title: "Find and collapse redirect chains to a single hop",
        body: "Chains accumulate across redesigns. Each hop loses a little and slows the crawl.",
      },
      {
        title: "Check for redirect loops",
        body: "Rare, fatal, and invisible until somebody complains that a page will not load.",
      },
      {
        title: "Confirm 404s return an actual 404 status, not a 200",
        body: "A soft 404 — a not-found page returning 200 — means search engines index your error page and link checkers report everything as healthy. It is the reason a dead link can hide for months.",
      },
      {
        title: "Review the 404 page itself for a route back into the catalogue",
        body: "Search, popular categories and a way to the homepage. You will always have some 404s; what matters is whether they lose the visitor.",
      },
      {
        title: "Audit external outbound links for dead destinations",
        body: "Linking to sites that no longer exist is a quality signal and an embarrassment in equal measure.",
      },
      {
        title: "Confirm HTTPS is enforced sitewide with no mixed content",
        body: "One insecure asset on a checkout page produces a browser warning at the worst possible moment.",
      },
    ],
  },
  {
    id: "chkaud-markup",
    num: "SECTION 05",
    count: "7 checks",
    title: "Markup and accessibility",
    indexTitle: "Markup and accessibility",
    intro: "Whether the page is structured so that both search engines and assistive technology can read it. These overlap far more than most teams assume.",
    checks: [
      {
        title: "Confirm exactly one H1 per page, containing the page subject",
        body: "Themes that put the logo in the H1 quietly demote every page on the site. Check the rendered source, not the design.",
      },
      {
        title: "Check heading hierarchy does not skip levels",
        body: "An H2 followed by an H4 is confusing to a screen reader and to a parser. It is also trivial to fix.",
      },
      {
        title: "Validate Product, Breadcrumb and Organization structured data on rendered pages",
        body: "Test the live output. Theme documentation describes intent rather than reality.",
      },
      {
        title: "Confirm every meaningful image has descriptive alt text and decorative images have empty alt",
        body: "Both matter. A logo inside a link with empty alt leaves that link with no accessible name at all.",
      },
      {
        title: "Check colour contrast on body text, buttons and form labels",
        body: "Fails most often on muted grey helper text and on button states nobody designed.",
      },
      {
        title: "Navigate the checkout using only a keyboard",
        body: "If you cannot complete a purchase without a mouse, a portion of your customers cannot buy from you at all.",
      },
      {
        title: "Confirm form inputs have associated labels and visible focus states",
        body: "Placeholder text is not a label, and removing focus outlines for aesthetics breaks keyboard navigation entirely.",
      },
    ],
  },
  {
    id: "chkaud-measure",
    num: "SECTION 06",
    count: "7 checks",
    title: "Measurement integrity",
    indexTitle: "Measurement integrity",
    intro: "The section that determines whether anything else you measure can be believed. Run it first if you have never checked.",
    checks: [
      {
        title: "Reconcile analytics revenue against platform revenue for the last full month",
        body: "Within about 5% is acceptable. Outside that, every downstream number is measured against something that is not real.",
      },
      {
        title: "Confirm the analytics tag fires once per page, not two or three times",
        body: "Duplicate tags inflate sessions and destroy conversion rate. Common after a migration or a tag manager change.",
      },
      {
        title: "Check transactions are not being double-counted on the confirmation page",
        body: "A refresh-triggered duplicate purchase event is one of the most common measurement faults on an eCommerce site.",
      },
      {
        title: "Verify internal traffic and known bots are excluded",
        body: "Your own team browsing the site can be a measurable share of sessions on a smaller store.",
      },
      {
        title: "Confirm consent configuration is not silently dropping most of your data",
        body: "A misconfigured banner can lose the majority of measurement, and the loss looks exactly like a traffic decline.",
      },
      {
        title: "Check Search Console and analytics are both connected and retaining data",
        body: "Free, and repeatedly discovered missing on sites that have changed hands or agencies.",
      },
      {
        title: "Record the current state of every metric before you fix anything",
        body: "Without a baseline, none of the work you are about to do can be shown to have helped.",
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-gauge-high",
    title: "Reporting by severity score instead of revenue impact",
    body: "A crawler grades every issue the same way on every site. Forty red items sorted by tool severity is not a plan, and the first item is rarely the one that matters.",
  },
  {
    icon: "fa-flask",
    title: "Trusting HTTP status over reality",
    body: "A soft 404 returns 200. Any link checker that trusts status codes will pass a dead page forever — which is exactly how internal links to pages that never existed survive for months.",
  },
  {
    icon: "fa-flask",
    title: "Using lab scores for performance",
    body: "A lab test on one page from one location is a diagnostic, not a measurement. Field data over 28 days is what search engines use and what your customers experience.",
  },
  {
    icon: "fa-chart-column",
    title: "Auditing the homepage",
    body: "It is the least representative page on the site. Audit the templates that carry sessions: collection and product.",
  },
  {
    icon: "fa-chart-column",
    title: "Auditing before checking measurement",
    body: "If analytics does not reconcile, every prioritisation decision after that is made on invented numbers. Do the measurement section first.",
  },
  {
    icon: "fa-layer-group",
    title: "Treating a clean audit as a growth plan",
    body: "Technical health is a precondition. Passing every check here does not make a store profitable — it only removes the excuses.",
  },
];

const sequenceRows: string[][] = [
  [
    "First",
    "Measurement integrity",
    "Everything downstream is judged against these numbers. Fixing analytics before anything else is the only way the rest of the list can be prioritised honestly.",
    "A day",
  ],
  [
    "Second",
    "Crawl waste and indexation",
    "Facets, tags, internal search and staging duplicates. Usually configuration rather than development, and it changes what every other report shows.",
    "One to three days",
  ],
  [
    "Third",
    "Broken links, chains and soft 404s",
    "Cheap, mechanical, and it recovers signal that already exists rather than building new.",
    "Two to five days",
  ],
  [
    "Fourth",
    "Performance on the templates that carry traffic",
    "Needs development and staging. Worth more than it looks, because it is both a ranking factor and a conversion one.",
    "One to two weeks",
  ],
  [
    "Fifth",
    "Markup and accessibility",
    "Real obligations and real signals, but rarely the binding constraint. Schedule properly rather than squeezing in.",
    "Ongoing",
  ],
];

const steps = [
  {
    num: "01",
    label: "SITE IS CLEAN",
    title: "Look at the commercial layer",
    body: "Technical health rules out one set of causes. The growth assessment covers the other five disciplines, with published thresholds.",
    link: "Run the assessment →",
    href: "/ecommerce-growth-assessment/",
  },
  {
    num: "02",
    label: "SEARCH IS THE PROBLEM",
    title: "Go deeper on SEO",
    body: "Indexation and architecture fixed, but demand still not captured? That is a content and category question rather than a technical one.",
    link: "SEO checklist →",
    href: "/resources/checklists/ecommerce-seo-checklist/",
  },
  {
    num: "03",
    label: "AFTER A MIGRATION",
    title: "Check the redirect map",
    body: "Post-migration losses are almost always redirect gaps. Work through that checklist against your pre-migration crawl.",
    link: "Migration checklist →",
    href: "/resources/checklists/ecommerce-migration-checklist/",
  },
  {
    num: "04",
    label: "WANT IT RUN PROPERLY",
    title: "Have us do it",
    body: "Five working days, six disciplines, ranked by revenue impact rather than severity score, with a ninety-day sequence.",
    link: "Request the free audit →",
    href: "/ecommerce-audit/",
  },
];

const faqs: Faq[] = [
  {
    q: "How often should I run a technical audit?",
    a: "Quarterly for an actively developed store, and immediately after any migration, redesign, theme update or platform change. Sites do not decay steadily — they decay in steps, and the steps are deployments.",
  },
  {
    q: "What is the difference between this and the growth assessment?",
    a: (
      <>
        {"This checks whether the site is technically sound. The"}{" "}
        <Link href="/ecommerce-growth-assessment/">{"growth assessment"}</Link>{" "}
        {"checks what is holding revenue back across six disciplines, including margin, channels and retention. A site can pass this completely and still be unprofitable."}
      </>
    ),
  },
  {
    q: "Do I need paid tools?",
    a: "A crawler that renders JavaScript is the only thing worth paying for, and most have a free tier that covers a small store. Everything else — Search Console, field performance data, analytics — is free.",
  },
  {
    q: "What is a soft 404 and why does it matter?",
    a: "A page that does not exist but returns a 200 status instead of 404. Search engines may index your error page, and any link checker that trusts status codes will report the link as healthy. It is why dead internal links survive for months unnoticed.",
  },
  {
    q: "Should I fix everything the crawler flags?",
    a: "No. Crawlers grade every issue identically on every site and produce lists nobody can action. Rank by revenue impact against effort, fix the top item, then re-run. The sequencing table above is the order we use.",
  },
  {
    q: "Is accessibility really part of a technical audit?",
    a: "Yes, on two grounds. It is a legal requirement in a growing number of markets, and it overlaps heavily with the structural markup search engines read. Heading hierarchy, alt text and focus states serve both.",
  },
  {
    q: "My site passed but traffic is still falling — what now?",
    a: "Then the cause is not technical. Check whether demand in your category has moved, whether the category layer covers what people search, and whether a competitor has changed. The growth assessment is built for exactly that question.",
  },
];

const related = [
  {
    img: "/images/gdx-all.webp",
    width: 1792,
    height: 1344,
    alt: "Comparing a printed report against a laptop",
    label: "FRAMEWORK",
    title: "The eCommerce Growth Assessment",
    body: "Twelve checks across six disciplines with published thresholds — the commercial layer this checklist deliberately leaves out.",
    href: "/ecommerce-growth-assessment/",
  },
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Performance charts open on a laptop during an eCommerce SEO audit",
    label: "CHECKLIST",
    title: "eCommerce SEO checklist",
    body: "Where to go once the site is technically sound but search demand is still not being captured.",
    href: "/resources/checklists/ecommerce-seo-checklist/",
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    label: "FREE AUDIT",
    title: "Have us run it",
    body: "Five working days, ranked by revenue impact rather than severity score, with a ninety-day sequence.",
    href: "/ecommerce-audit/",
  },
];

export default function WebsiteAuditChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkaud-page chkaud-hero" id="chkaud-hero">
        <div className="container">
          <div className="chkaud-hero-col">
            <p className="chkaud-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Website audit</span>
            </p>
            <div className="chkaud-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/ecommerce-development/">Technical</Link>
            </div>
            <h1>Website Audit Checklist</h1>
            <p className="chkaud-hero-intro">
              A technical health pass on an eCommerce site: what can be crawled,
              what is indexed, how fast it renders, whether the markup is right and
              whether the measurement can be trusted. This is the site-level layer.
              If you want the commercial layer — margin, channels, retention — that
              is the growth assessment instead.
            </p>
            <div className="chkaud-meta">
              {meta.map((m) => (
                <div className="chkaud-meta-cell" key={m.label}>
                  <p className="chkaud-meta-label">{m.label}</p>
                  <p className="chkaud-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkaud-hero-btns">
              <Link href="#chkaud-list" className="chkaud-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chkaud-btn-outline">
                All checklists
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkaud-hero-img">
              <Image
                src="/images/ecommerce-development-hero.webp"
                width={1920}
                height={1280}
                alt="Developer editing code on a laptop screen"
                priority
              />
              <p className="chkaud-caption">
                Site health is a precondition, not a strategy. Clearing it does not
                grow revenue; failing it caps everything else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Scope */}
      <section className="section chkaud-page chkaud-before" id="chkaud-scope">
        <div className="container">
          <SectionHead
            icon="fa-list-check"
            eyebrow="Scope"
            h2="What this technical SEO audit checklist covers, and what it does not"
            lead="There are two different things people mean by an audit. This is the technical SEO audit checklist, not the commercial one."
          />
          <div className="chkaud-before-row">
            <div className="chkaud-before-img">
              <Image
                src="/images/tlm-dashboard.webp"
                width={1920}
                height={1280}
                alt="Analytics workspace showing eCommerce performance charts"
              />
            </div>
            <div className="chkaud-before-text">
              <p className="chkaud-before-body">
                This checklist answers a narrow question: is the site technically
                sound enough that marketing effort is not being wasted?
                Crawlability, indexation, speed, redirects, markup, accessibility
                and whether analytics tells the truth.
              </p>
              <p className="chkaud-before-body">
                It does not tell you what to do next. A site can pass every check
                here and still be unprofitable, because margin, channel mix,
                retention and pricing are not technical questions. That is what the{" "}
                <Link href="/ecommerce-growth-assessment/">growth assessment</Link>{" "}
                covers — twelve checks across six disciplines with published
                thresholds, aimed at finding your binding constraint rather than
                your technical debt.
              </p>
              <ul className="chkaud-checks">
                {scopeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chkaud-page chkaud-list-sec" id="chkaud-list">
        <div className="container">
          <div className="chkaud-list-row">
            <div className="chkaud-index-col">
              <div className="chkaud-index-card">
                <p className="chkaud-index-label">THE CHECKLIST</p>
                <ul>
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <Link href={`#${b.id}`}>
                        <strong>{`0${i + 1}`}</strong>
                        {"  "}
                        {b.indexTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="chkaud-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkaud-block-wrap">
                  {i > 0 && <div className="chkaud-divider" aria-hidden="true" />}
                  <div className="chkaud-block" id={b.id}>
                    <div className="chkaud-block-eyebrow">
                      <p className="chkaud-block-sec">{b.num}</p>
                      <p className="chkaud-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkaud-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkaud-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkaud-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkaud-check-list">
                      {b.checks.map((c) => (
                        <article className="chkaud-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkaud-check-text">
                            <h3>{c.title}</h3>
                            <p>{c.body}</p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section chkaud-page chkaud-wrong" id="chkaud-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways a technical audit misleads"
            lead="Mostly by producing a long list that nobody can act on, or a short list that is wrong."
          />
          <div className="chkaud-wrong-grid">
            {wrong.map((m) => (
              <article className="chkaud-icon-card" key={m.title}>
                <div className="chkaud-icon-head">
                  <span className="chkaud-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkaud-closing">{"If the result is a list of forty items, the audit has not finished. Rank them, pick one, and be able to say what metric it moves."}</p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chkaud-page chkaud-sequence" id="chkaud-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="What to fix first"
            lead="Ordered by consequence, not by how alarming the crawler made it look."
          />
          <div className="chkaud-table-wrap">
            <div className="chkaud-table">
              <div className="chkaud-row chkaud-row-head">
                <div className="chkaud-cell-a">
                  <p>Order</p>
                </div>
                <div className="chkaud-cell-b">
                  <p>What</p>
                </div>
                <div className="chkaud-cell-c">
                  <p>Why here</p>
                </div>
                <div className="chkaud-cell-d">
                  <p>Typical effort</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkaud-row" key={r[0]}>
                  <div className="chkaud-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkaud-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkaud-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chkaud-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkaud-footnote">{"Nothing on this list grows revenue by itself. It removes ceilings, which is why it belongs before a growth programme rather than instead of one."}</p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chkaud-page chkaud-path" id="chkaud-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
          />
          <div className="chkaud-step-grid">
            {steps.map((s) => (
              <article className="chkaud-step-card" key={s.num}>
                <div className="chkaud-step-top">
                  <p className="chkaud-step-num">{s.num}</p>
                  <p className="chkaud-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkaud-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkaud-page chkaud-faq" id="chkaud-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Website audit FAQs"
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chkaud-page chkaud-related" id="chkaud-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="chkaud-rel-grid">
            {related.map((r) => (
              <article className="chkaud-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkaud-all-guides">
            <Link href="/guides/" className="chkaud-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkaud-page chkaud-cta-sec">
        <div className="container">
          <div className="chkaud-head">
            <h2>Forty findings and no idea which one matters?</h2>
            <p className="chkaud-lead">
              That is the normal output of a crawler and the reason our audit ranks
              instead of scores. Five working days, six disciplines, one
              constraint.
            </p>
            <div className="chkaud-cta-btns">
              <Link href="/ecommerce-audit/" className="chkaud-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/ecommerce-growth-assessment/" className="chkaud-cta-btn-ghost">
                Run the Assessment Yourself
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

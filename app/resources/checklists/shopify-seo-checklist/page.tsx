import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";

export const metadata: Metadata = {
  title: "Shopify SEO Checklist: 42 Checks | Dazzle Commerce",
  description:
    "A Shopify-specific SEO checklist covering duplicate collection paths, handles, theme speed and app bloat. Every check states the action and the reason.",
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/checklists/shopify-seo-checklist/",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/shopify-seo-checklist/",
    siteName: "Dazzle Commerce",
    title: "Shopify SEO Checklist: 42 Checks | Dazzle Commerce",
    description:
      "A Shopify-specific SEO checklist covering duplicate collection paths, handles, theme speed and app bloat. Every check states the action and the reason.",
    modifiedTime: "2026-09-12T21:37:58-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/uk-journey-discover.jpg",
        width: 1400,
        height: 1000,
        alt: "Shopper browsing an online store on a smartphone at home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify SEO Checklist: 42 Checks | Dazzle Commerce",
    description:
      "A Shopify-specific SEO checklist covering duplicate collection paths, handles, theme speed and app bloat. Every check states the action and the reason.",
    images: [
      "https://dazzlecommerce.com/wp-content/uploads/2026/09/uk-journey-discover.jpg",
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
    <div className="chkshop-head">
      <p className="chkshop-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="chkshop-lead">{lead}</p> : null}
    </div>
  );
}

const meta = [
  { label: "CHECKS", value: "42 checks" },
  { label: "TIME TO RUN", value: "Half a day" },
  { label: "LAST UPDATED", value: "September 2026" },
  { label: "LEVEL", value: "Store owner or marketer" },
];

const beforeChecks = [
  "Shopify admin, with theme editing access",
  "Google Search Console, with at least 90 days of query data",
  "A crawl of your store — any crawler that renders JavaScript",
  "Your product and collection export as CSV",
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
    id: "chkshop-index",
    num: "SECTION 01",
    count: "7 checks",
    title: "Indexation and URL structure",
    indexTitle: "Indexation and URL structure",
    intro: "Shopify generates URLs you did not ask for. This section is about making sure only the ones you want are indexable, and that the canonical story is consistent.",
    checks: [
      {
        title: "Confirm the store password page is removed and the site is publicly crawlable",
        body: "A store still behind a password cannot be indexed at all. Obvious, and it still catches launches every month.",
      },
      {
        title: "Check that products are canonicalised to /products/handle, not to a collection path",
        body: "Shopify serves every product at both /products/handle and /collections/x/products/handle. The canonical should always point at the bare product URL. Themes occasionally break this.",
      },
      {
        title: "Confirm internal links point at /products/handle rather than the collection-nested version",
        body: "Even with correct canonicals, linking to the nested version wastes crawl budget and splits internal link signals. Many themes do this by default in collection grids.",
      },
      {
        title: "Review robots.txt.liquid for anything blocked that should not be",
        body: "Shopify allows editing robots via the theme. Check nothing valuable is disallowed and that the default blocks on /cart, /checkout and internal search are intact.",
      },
      {
        title: "Set tag pages to noindex unless a tag has genuine search demand",
        body: "Tag archives generate thin, near-duplicate pages at scale. Keep the handful that map to real queries and noindex the rest.",
      },
      {
        title: "Check /collections/all and any vendor or type pages are not competing with real collections",
        body: "These auto-generated pages frequently outrank the curated collection you actually optimised.",
      },
      {
        title: "Compare indexed page count in Search Console against the pages you intend to rank",
        body: "More than about 20% above your intended count usually means tags, vendor pages or filter parameters are being indexed.",
      },
    ],
  },
  {
    id: "chkshop-collections",
    num: "SECTION 02",
    count: "7 checks",
    title: "Collection pages",
    indexTitle: "Collection pages",
    intro: "On most Shopify stores the collection page is the highest-value page in search and the least optimised. It is the page that can rank for the category term your products cannot.",
    checks: [
      {
        title: "Confirm every commercially meaningful category has its own collection page",
        body: "If people search for a category you sell and you only have products, you are asking a product page to rank for a category query. It rarely does.",
      },
      {
        title: "Write a unique description on every collection, placed above the product grid where it is read",
        body: "Shopify themes often render collection descriptions below the fold or truncate them. Check what actually renders, not what is in the admin field.",
      },
      {
        title: "Set the collection H1 to the category term, not the store name or a marketing slogan",
        body: "Some themes use the collection title as an H2 and reserve H1 for the logo. Check the rendered source.",
      },
      {
        title: "Give each collection a handle that matches how people search, and stop changing it",
        body: "Handles are the URL. Changing one creates a redirect and resets accumulated signals, so get it right once rather than iterating.",
      },
      {
        title: "Check filtered and sorted collection URLs are not indexable",
        body: "Sort and filter parameters multiply collection URLs. They should be canonicalised or blocked, never indexed.",
      },
      {
        title: "Make sure paginated collection pages are indexable and self-canonical",
        body: "Page two onwards should not canonicalise to page one. Products that only appear on later pages otherwise lose their internal link.",
      },
      {
        title: "Link collections to each other where the relationship is real",
        body: "Collection-to-collection links are the strongest internal linking lever on a Shopify store and almost nobody uses them.",
      },
    ],
  },
  {
    id: "chkshop-products",
    num: "SECTION 03",
    count: "7 checks",
    title: "Product pages",
    indexTitle: "Product pages",
    intro: "Product pages rarely win category terms, but they win long-tail and they carry the conversion. Most of the work here is about uniqueness and structured data.",
    checks: [
      {
        title: "Replace supplier-supplied descriptions on your top revenue products first",
        body: "Identical manufacturer copy across every retailer gives search engines no reason to prefer you. Start with the twenty products that matter.",
      },
      {
        title: "Confirm Product structured data includes price, availability and review data where real",
        body: "Shopify themes vary wildly in what they output. Test the rendered page rather than trusting the theme documentation.",
      },
      {
        title: "Check variant URLs are not creating indexable duplicates",
        body: "Variant query parameters should canonicalise to the parent product. Some apps break this.",
      },
      {
        title: "Write unique title tags that lead with the product term, not the brand",
        body: "Shopify defaults to appending the store name. Front-load what people search for; the brand can sit at the end.",
      },
      {
        title: "Make sure out-of-stock products return 200 and stay indexed if they will return",
        body: "Deleting a seasonal product destroys its accumulated rankings. Keep the page, mark it unavailable, and offer alternatives.",
      },
      {
        title: "Add alt text to product images that describes the product, not the file name",
        body: "Alt text is both an accessibility requirement and the only way image search understands your catalogue.",
      },
      {
        title: "Link products to their parent collection and to genuinely related products",
        body: "Related-product apps often generate random links. Curated ones are worth more and are usually available in the theme.",
      },
    ],
  },
  {
    id: "chkshop-architecture",
    num: "SECTION 04",
    count: "7 checks",
    title: "Navigation and architecture",
    indexTitle: "Navigation and architecture",
    intro: "Shopify makes it easy to add navigation and hard to see the consequences. This section is about how discoverable your pages are once the menu stops helping.",
    checks: [
      {
        title: "Confirm every important page is reachable within three clicks of the homepage",
        body: "Anything deeper is crawled less and converts worse. Collections buried under two dropdowns are the usual casualty.",
      },
      {
        title: "Check the main menu reflects how customers shop, not how your catalogue is organised",
        body: "Internal category names leak into navigation constantly and cost both rankings and conversion.",
      },
      {
        title: "Add breadcrumbs and confirm BreadcrumbList structured data renders",
        body: "Many Shopify themes omit breadcrumbs entirely, which removes a useful internal linking layer and a search feature.",
      },
      {
        title: "Review the footer for link bloat",
        body: "A hundred footer links dilute every page. Keep it to what people actually use.",
      },
      {
        title: "Confirm the XML sitemap is submitted and only contains pages you want indexed",
        body: "Shopify generates the sitemap automatically, which means it will happily include the tag pages you meant to noindex.",
      },
      {
        title: "Check internal search result pages are blocked from indexing",
        body: "Indexed internal search pages are one of the fastest ways to bloat a store with thin content.",
      },
      {
        title: "Fix orphaned products with no internal links other than the sitemap",
        body: "A product only reachable from the sitemap is effectively invisible. Crawl your own store to find them.",
      },
    ],
  },
  {
    id: "chkshop-speed",
    num: "SECTION 05",
    count: "7 checks",
    title: "Theme, apps and speed",
    indexTitle: "Theme, apps and speed",
    intro: "This is where Shopify stores lose most of their technical ground, and almost all of it traces back to apps that were installed once and never removed.",
    img: "/images/ecs-measure.webp",
    width: 1536,
    height: 1024,
    alt: "A tablet showing a rising performance graph",
    caption: "Measure on field data for your highest-traffic template, not a lab score for the homepage.",
    checks: [
      {
        title: "Measure Largest Contentful Paint on mobile for your top collection and product templates",
        body: "Under 2.5 seconds is Google’s published threshold. The homepage is rarely the page that matters.",
      },
      {
        title: "Audit installed apps and remove any that are no longer used",
        body: "Uninstalling an app does not always remove its script. Check the theme for leftover code after every removal.",
      },
      {
        title: "Identify render-blocking scripts injected into the theme head",
        body: "Review apps, popups and chat widgets are the most common offenders and the easiest wins.",
      },
      {
        title: "Confirm images are served at the size they render, in a modern format",
        body: "Shopify serves WebP automatically but will still deliver a 2000px image into a 400px slot if the theme asks for it.",
      },
      {
        title: "Check the theme is on a supported version and has not been heavily forked",
        body: "A theme three major versions behind cannot take performance improvements without a rebuild.",
      },
      {
        title: "Test the site on a mid-range Android over a throttled connection",
        body: "Testing on the newest iPhone on office wifi tells you nothing about the traffic you actually have.",
      },
      {
        title: "Confirm no critical content depends on JavaScript that fails to render",
        body: "Crawl with JavaScript disabled and compare. Content that vanishes is content that may not be indexed.",
      },
    ],
  },
  {
    id: "chkshop-content",
    num: "SECTION 06",
    count: "7 checks",
    title: "Content, blog and measurement",
    indexTitle: "Content, blog and measurement",
    intro: "The last section covers the demand your catalogue cannot serve on its own, and confirming that what you changed actually did something.",
    checks: [
      {
        title: "Map your top fifty non-brand queries to a page built to rank for each",
        body: "Seven in ten covered is the threshold we use. Below that, demand is going somewhere else.",
      },
      {
        title: "Build content for the questions that precede a purchase in your category",
        body: "Comparison, sizing, compatibility and care queries bring people in before they are ready to buy a specific product.",
      },
      {
        title: "Link every article to the collection it supports, with the category term as anchor",
        body: "An article that does not link a commercial page is a nice read that earns nothing.",
      },
      {
        title: "Remove or consolidate posts that have had no organic entrances in twelve months",
        body: "Thin archives dilute the site. Merge what has value, delete what does not, redirect either way.",
      },
      {
        title: "Confirm Search Console and analytics reconcile to Shopify revenue within about 5%",
        body: "If they do not, every conclusion you draw from this checklist is built on a number that is wrong.",
      },
      {
        title: "Record a baseline before you change anything",
        body: "Non-brand clicks, indexed pages, LCP and organic revenue. Without it you cannot prove any of this worked.",
      },
      {
        title: "Re-crawl after changes and confirm nothing new is blocked or broken",
        body: "The most expensive SEO mistakes are made while fixing SEO.",
      },
    ],
  },
];

const wrong = [
  {
    icon: "fa-copy",
    title: "Leaving collection-nested product URLs linked",
    body: "Canonicals handle the duplication, but internal links pointing at /collections/x/products/y still waste crawl budget and split signals. It is a theme default, not a decision anyone made.",
  },
  {
    icon: "fa-tags",
    title: "Letting tag pages index at scale",
    body: "A store with forty tags across two thousand products can generate thousands of near-identical pages. They rarely rank and they reliably dilute.",
  },
  {
    icon: "fa-plug",
    title: "Installing apps and never auditing them",
    body: "Every app adds script weight. Most stores carry three or four they stopped using, still loading on every page view.",
  },
  {
    icon: "fa-pen",
    title: "Changing handles to chase a keyword",
    body: "Each change is a redirect and a partial reset. Pick the handle once, based on how people search, and leave it alone.",
  },
  {
    icon: "fa-box-open",
    title: "Deleting discontinued products",
    body: "It destroys the rankings and links that product accumulated. Keep the URL, mark it unavailable, route to alternatives.",
  },
  {
    icon: "fa-file-lines",
    title: "Optimising products while ignoring collections",
    body: "The collection page is the one that can rank for the category term. Most Shopify SEO effort goes to the pages that cannot.",
  },
];

const sequenceRows: string[][] = [
  [
    "First",
    "Fix indexation: tags, filters, internal search, collection-nested links",
    "Everything else is measured against a crawl that currently includes pages you do not want. Cheapest fix with the widest effect.",
    "A day",
  ],
  [
    "Second",
    "Build and write the collection layer",
    "This is where category demand is won or lost, and it is usually the largest single opportunity on a Shopify store.",
    "Two to four weeks",
  ],
  [
    "Third",
    "Strip app bloat and fix template speed",
    "Needs a developer and a staging theme, so it waits — but on most stores it is worth more than any content work that follows.",
    "One to two weeks",
  ],
  [
    "Fourth",
    "Rewrite product copy, starting with the top twenty by revenue",
    "High value per page, low leverage across the catalogue. Genuinely useful, and genuinely slow.",
    "Ongoing",
  ],
  [
    "Last",
    "Content for pre-purchase demand",
    "Compounds well but slowly, and it is wasted if the commercial pages it should link to do not exist yet.",
    "Ongoing",
  ],
];

const steps = [
  {
    num: "01",
    label: "MOSTLY CLEAR",
    title: "Go deeper on strategy",
    body: "If the checks pass, the constraint is not technical. The Shopify SEO guide covers the collection architecture and content decisions underneath.",
    link: "Read the guide →",
    href: "/guides/shopify-seo/",
  },
  {
    num: "02",
    label: "INDEXATION ISSUES",
    title: "Run the wider audit checklist",
    body: "Tag pages, filters and crawl waste usually come with other technical debt. The website audit checklist covers the rest of it.",
    link: "Website audit checklist →",
    href: "/resources/checklists/website-audit-checklist/",
  },
  {
    num: "03",
    label: "NOT SURE WHAT MATTERS",
    title: "Find the constraint first",
    body: "Twelve checks across six disciplines with published thresholds, so you can see whether search is actually your binding constraint.",
    link: "Run the assessment →",
    href: "/ecommerce-growth-assessment/",
  },
  {
    num: "04",
    label: "WANT IT DONE",
    title: "Have us run it",
    body: "Five working days, the specialists who run each discipline, a ranked constraint list and a ninety-day sequence.",
    link: "Request the free audit →",
    href: "/ecommerce-audit/",
  },
];

const faqs: Faq[] = [
  {
    q: "Is Shopify good for SEO?",
    a: "Yes, with two structural caveats: it generates duplicate product URLs under collections, and it gives you less control over URL structure than a self-hosted platform. Neither is a serious handicap once you know about them, and both are covered above.",
  },
  {
    q: "Why do my collection pages not rank?",
    a: "Usually because they have no unique content above the product grid, the H1 is not the category term, or the collection does not exist for the category people actually search. In that order.",
  },
  {
    q: "Should I use Shopify SEO apps?",
    a: "Rarely. Most do things the theme can do for free, and each one adds script weight. The exceptions are structured data fixes on a theme that outputs it badly, and bulk metadata editing on a very large catalogue.",
  },
  {
    q: "Can I change a product or collection handle?",
    a: "You can, and Shopify will create a redirect. But each change resets some accumulated signal, so decide once based on search demand rather than iterating. Changing handles is not an optimisation tactic.",
  },
  {
    q: "Should I delete out-of-stock products?",
    a: "No. A product page that has accumulated rankings and links is an asset even when the item is unavailable. Keep it, mark it unavailable, and link to alternatives. Delete only if the product will never return, and redirect if you do.",
  },
  {
    q: "How long before this shows results?",
    a: "Indexation fixes can show within weeks. Collection content typically takes one to three months to settle. Anything promising faster than that is describing a site that was broken rather than merely unoptimised.",
  },
  {
    q: "Does this replace the general eCommerce SEO checklist?",
    a: (
      <>
        {"No, it assumes it. The"}{" "}
        <Link href="/resources/checklists/ecommerce-seo-checklist/">
          {"eCommerce SEO checklist"}
        </Link>{" "}
        {"covers the platform-agnostic fundamentals; this one covers what Shopify does differently."}
      </>
    ),
  },
];

const related = [
  {
    img: "/images/ecommerce-audit-seo.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing a search engine results page used to research category page demand",
    label: "GUIDE",
    title: "Shopify SEO guide",
    body: "The strategy underneath the checklist: collection architecture, demand mapping and what to build first.",
    href: "/guides/shopify-seo/",
  },
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Performance charts open on a laptop during an eCommerce SEO audit",
    label: "CHECKLIST",
    title: "eCommerce SEO checklist",
    body: "Forty-two platform-agnostic checks across indexation, architecture, product pages, technical and content.",
    href: "/resources/checklists/ecommerce-seo-checklist/",
  },
  {
    img: "/images/aus-journey-discover.webp",
    width: 1920,
    height: 1280,
    alt: "Shopper browsing a store on a smartphone",
    label: "SERVICE",
    title: "Shopify store management",
    body: "How we run Shopify accounts, and what we would not take on.",
    href: "/shopify-agency/",
  },
];

export default function ShopifySeoChecklistPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkshop-page chkshop-hero" id="chkshop-hero">
        <div className="container">
          <div className="chkshop-hero-col">
            <p className="chkshop-breadcrumb">
              <Link href="/">Home</Link> <span>›</span>{" "}
              <Link href="/resources/">Resources</Link> <span>›</span>{" "}
              <Link href="/resources/checklists/">Checklists</Link> <span>›</span>{" "}
              <span>Shopify SEO</span>
            </p>
            <div className="chkshop-hero-pills">
              <Link href="/resources/checklists/">Checklist</Link>
              <Link href="/shopify-agency/">Shopify</Link>
            </div>
            <h1>Shopify SEO Checklist</h1>
            <p className="chkshop-hero-intro">
              Generic SEO checklists miss the things that actually cost Shopify
              stores rankings: duplicate product URLs under every collection,
              handles that cannot be changed cleanly, apps injecting
              render-blocking scripts, and a theme that decides your heading
              structure for you. Forty-two checks written for this platform rather
              than adapted to it.
            </p>
            <div className="chkshop-meta">
              {meta.map((m) => (
                <div className="chkshop-meta-cell" key={m.label}>
                  <p className="chkshop-meta-label">{m.label}</p>
                  <p className="chkshop-meta-value">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="chkshop-hero-btns">
              <Link href="#chkshop-list" className="chkshop-btn">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                Go to the checklist
              </Link>
              <Link href="/resources/checklists/" className="chkshop-btn-outline">
                All checklists
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <div className="chkshop-hero-img">
              <Image
                src="/images/uk-journey-discover.webp"
                width={1920}
                height={1280}
                alt="Shopper browsing an online store on a smartphone at home"
                priority
              />
              <p className="chkshop-caption">
                Most Shopify SEO problems are structural, and they are created by
                defaults nobody chose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 Before you start */}
      <section className="section chkshop-page chkshop-before" id="chkshop-before">
        <div className="container">
          <SectionHead
            icon="fa-flag-checkered"
            eyebrow="Before you start"
            h2="What to have open"
            lead="Three tabs and one export. Everything on this checklist is readable from them."
          />
          <div className="chkshop-before-row">
            <div className="chkshop-before-img">
              <Image
                src="/images/tlm-dashboard.webp"
                width={1920}
                height={1280}
                alt="Laptop showing an eCommerce analytics dashboard with live performance data"
              />
            </div>
            <div className="chkshop-before-text">
              <p className="chkshop-before-body">
                Shopify hides very little, which is the good news. Almost every
                check below can be confirmed from your admin, Search Console and a
                crawl of your own store — no paid tooling and no developer required
                until the theme section.
              </p>
              <ul className="chkshop-checks">
                {beforeChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkshop-before-closing">
                If you want the platform-agnostic version first, the{" "}
                <Link href="/resources/checklists/ecommerce-seo-checklist/">
                  eCommerce SEO checklist
                </Link>{" "}
                covers the fundamentals this one assumes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The checklist: sticky index + six sections */}
      <section className="section chkshop-page chkshop-list-sec" id="chkshop-list">
        <div className="container">
          <div className="chkshop-list-row">
            <div className="chkshop-index-col">
              <div className="chkshop-index-card">
                <p className="chkshop-index-label">THE CHECKLIST</p>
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
            <div className="chkshop-content-col">
              {blocks.map((b, i) => (
                <div key={b.id} className="chkshop-block-wrap">
                  {i > 0 && <div className="chkshop-divider" aria-hidden="true" />}
                  <div className="chkshop-block" id={b.id}>
                    <div className="chkshop-block-eyebrow">
                      <p className="chkshop-block-sec">{b.num}</p>
                      <p className="chkshop-block-count">{b.count}</p>
                    </div>
                    <h2>{b.title}</h2>
                    <p className="chkshop-block-intro">{b.intro}</p>
                    {b.img ? (
                      <div className="chkshop-block-img">
                        <Image
                          src={b.img}
                          width={b.width}
                          height={b.height}
                          alt={b.alt ?? ""}
                        />
                        <p className="chkshop-caption">{b.caption}</p>
                      </div>
                    ) : null}
                    <div className="chkshop-check-list">
                      {b.checks.map((c) => (
                        <article className="chkshop-check-card" key={c.title}>
                          <i className="fa-regular fa-square" aria-hidden="true" />
                          <div className="chkshop-check-text">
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
      <section className="section chkshop-page chkshop-wrong" id="chkshop-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six Shopify-specific mistakes"
            lead="These are the ones we find most often on stores that have already had SEO work done."
          />
          <div className="chkshop-wrong-grid">
            {wrong.map((m) => (
              <article className="chkshop-icon-card" key={m.title}>
                <div className="chkshop-icon-head">
                  <span className="chkshop-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="chkshop-closing">{"If several of these apply, work through them in the order given in the next section rather than all at once."}</p>
        </div>
      </section>

      {/* §5 Sequencing */}
      <section className="section chkshop-page chkshop-sequence" id="chkshop-priority">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Sequencing"
            h2="What to fix first"
            lead="Ordered by revenue impact against effort, for a store that has not done this before."
          />
          <div className="chkshop-table-wrap">
            <div className="chkshop-table">
              <div className="chkshop-row chkshop-row-head">
                <div className="chkshop-cell-a">
                  <p>Order</p>
                </div>
                <div className="chkshop-cell-b">
                  <p>What to do</p>
                </div>
                <div className="chkshop-cell-c">
                  <p>Why here</p>
                </div>
                <div className="chkshop-cell-d">
                  <p>Typical effort</p>
                </div>
              </div>
              {sequenceRows.map((r) => (
                <div className="chkshop-row" key={r[0]}>
                  <div className="chkshop-cell-a">
                    <p>{r[0]}</p>
                  </div>
                  <div className="chkshop-cell-b">
                    <p>{r[1]}</p>
                  </div>
                  <div className="chkshop-cell-c">
                    <p>{r[2]}</p>
                  </div>
                  <div className="chkshop-cell-d">
                    <p>{r[3]}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="chkshop-footnote">{"Impact means non-brand organic revenue that moves. If you cannot name the metric a task changes, it is not ready to be scheduled."}</p>
          </div>
        </div>
      </section>

      {/* §6 Where to go from here */}
      <section className="section chkshop-page chkshop-path" id="chkshop-path">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="What next"
            h2="Where to go from here"
            lead="Four routes, depending on what the checklist turned up."
          />
          <div className="chkshop-step-grid">
            {steps.map((s) => (
              <article className="chkshop-step-card" key={s.num}>
                <div className="chkshop-step-top">
                  <p className="chkshop-step-num">{s.num}</p>
                  <p className="chkshop-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkshop-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section chkshop-page chkshop-faq" id="chkshop-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Shopify SEO FAQs"
            lead="What store owners ask while working through this."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Related reading */}
      <section className="section chkshop-page chkshop-related" id="chkshop-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="chkshop-rel-grid">
            {related.map((r) => (
              <article className="chkshop-rel-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <h4>{r.label}</h4>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
          <div className="chkshop-all-guides">
            <Link href="/guides/" className="chkshop-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkshop-page chkshop-cta-sec">
        <div className="container">
          <div className="chkshop-head">
            <h2>Worked through it and want a second opinion?</h2>
            <p className="chkshop-lead">
              The free audit covers the same ground with the specialist who runs
              Shopify accounts day to day, plus five other disciplines, ranked into
              one constraint.
            </p>
            <div className="chkshop-cta-btns">
              <Link href="/ecommerce-audit/" className="chkshop-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request the Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="chkshop-cta-btn-ghost">
                Book a Strategy Call
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

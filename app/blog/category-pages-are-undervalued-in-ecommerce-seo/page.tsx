import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Category and collection pages carry more commercial search demand than product pages, and most stores leave them almost entirely unoptimised.";

export const metadata: Metadata = {
  title: "Category Pages: eCommerce SEO Most Undervalued Asset",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/category-pages-are-undervalued-in-ecommerce-seo/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    siteName: "Dazzle Commerce",
    title: "Category Pages: eCommerce SEO Most Undervalued Asset",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Category Pages: eCommerce SEO Most Undervalued Asset",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-why-category-pages-carry-the-demand", "Why they carry demand"],
  ["#art-what-is-missing-from-most-category-pages", "What is missing"],
  ["#art-faceted-navigation-which-combinations-deserve-a-page", "Faceted navigation"],
  ["#art-writing-category-copy-people-actually-read", "Writing the copy"],
  ["#art-internal-linking-is-the-half-nobody-does", "Internal linking"],
  ["#art-measuring-the-work-honestly", "Measuring the work"],
];

const DEMAND_ROWS = [
  ["Exact product", "brand model number", "Product page"],
  ["Category with attributes", "waterproof running shoes women", "Category or filtered collection"],
  ["Category, broad", "running shoes", "Top-level category"],
  ["Comparison or guidance", "how to choose running shoes", "Guide or article"],
  ["Brand plus category", "brand running shoes", "Brand landing page"],
];

const FACET_ROWS = [
  ["Category + attribute", "Yes, when demand exists", "Matches how people search, and stays stable over time"],
  ["Category + brand", "Usually", "High commercial intent and a genuinely different set of products"],
  ["Category + two attributes", "Selectively", "Only where search volume and stock depth both justify it"],
  ["Category + price band", "No", "Volatile, thin, and rarely how people phrase a search"],
  ["Category + sort order", "Never", "Same products, different order — a duplicate by definition"],
];

const STATS = [
  ["1 level up", "from the product", "Where most commercial search demand actually lands"],
  ["3 tests", "demand, inventory, substance", "Before a facet combination earns an indexed page"],
  ["Sideways", "not only downward", "The linking direction most stores never use"],
];

const SERVICES = [
  {
    icon: "fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    copy: "Demand mapping, category architecture, technical SEO and content built around commercial intent.",
  },
  {
    icon: "fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    copy: "Category copy and buying guidance written to be read, not to hit a word count.",
  },
  {
    icon: "fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    copy: "Faceted navigation, canonicalisation and template work behind an indexable category layer.",
  },
];

const RELATED = [
  {
    cat: "Conversion",
    title: "Nine Product Page Elements That Move Conversion",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    copy: "What to do with the traffic once your category pages start sending it.",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
  {
    cat: "AI Search",
    title: "Getting Your Products Cited by ChatGPT, Gemini and Amazon Rufus",
    href: "https://dazzlecommerce.com/blog/get-products-cited-by-ai-assistants/",
    copy: "The same structured content problem, in the surface that is growing fastest.",
    img: "/images/blog-ai.webp",
    alt: "Hand holding a smartphone showing an AI assistant used to research product recommendations",
  },
  {
    cat: "Operations",
    title: "The 12-Point eCommerce Growth Assessment",
    href: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    copy: "Where category architecture sits in the wider order of operations.",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artcat-callout">
      <p className="artcat-callout-label">{label}</p>
      <p className="artcat-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artcat-numbered">
      {items.map((item, i) => (
        <div className="artcat-numbered-row" key={i}>
          <span className="artcat-badge">{i + 1}</span>
          <p className="artcat-body-text">{item}</p>
        </div>
      ))}
    </div>
  );
}

function DivTable({
  head,
  rows,
}: {
  head: [string, string, string];
  rows: string[][];
}) {
  return (
    <div className="artcat-table">
      <div className="artcat-tr artcat-tr-head">
        <div className="artcat-td artcat-td-first">{head[0]}</div>
        <div className="artcat-td artcat-td-mid">{head[1]}</div>
        <div className="artcat-td artcat-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artcat-tr${i % 2 === 1 ? " artcat-tr-pale" : ""}${
            i === rows.length - 1 ? " artcat-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artcat-td artcat-td-first artcat-td-strong">{row[0]}</div>
          <div className="artcat-td artcat-td-mid">{row[1]}</div>
          <div className="artcat-td artcat-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artcat-page">
      <section className="artcat-hero" id="cat-hero">
        <div className="container artcat-hero-inner">
          <p className="artcat-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/ecommerce-seo/">eCommerce SEO</Link> &nbsp;›&nbsp;{" "}
            <span>Category page SEO</span>
          </p>
          <div className="artcat-pill-wrap">
            <Link className="artcat-pill" href="/category/ecommerce-seo/">
              eCommerce SEO
            </Link>
          </div>
          <h1>Category Pages Are the Most Undervalued Asset in eCommerce SEO</h1>
          <p className="artcat-standfirst">
            Collection and category pages carry the commercial search demand that individual
            products never will. A term like “women’s waterproof running shoes” outweighs any
            single SKU by orders of magnitude — and on most stores that page is a title tag, a
            product grid and nothing else. Shopify calls them collections, so collection page SEO
            is the same discipline under another name.
          </p>
          <div className="artcat-meta">
            <div className="artcat-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artcat-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artcat-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artcat-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artcat-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artcat-hero-media">
            <Image
              src="/images/artcat-hero.webp"
              alt="Laptop showing a search engine results page used to research category page demand"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artcat-caption">
            Most commercial search demand lands one level above the product, not on it.
          </p>
        </div>
      </section>

      <section className="artcat-body" id="cat-body">
        <div className="container artcat-body-row">
          <aside className="artcat-toc-col">
            <div className="artcat-toc">
              <p className="artcat-toc-label">ON THIS PAGE</p>
              <ol className="artcat-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artcat-article">
            <p className="artcat-body-text">
              Ask most teams where their organic search work goes and the answer is product pages
              and blog posts. Ask where the commercial demand actually sits and the answer is
              neither. It sits on the layer in between: the category, the collection, the
              department page.
            </p>
            <p className="artcat-body-text">
              This is not a subtle effect. A single product competes for the handful of people
              searching for that exact item. A category competes for everyone still deciding,
              which is almost everyone. And the page that serves them is usually the one nobody
              owns.
            </p>
            <Callout label="KEY TAKEAWAY">
              Product pages convert demand. Category pages capture it. A store that optimises only
              the first is paying to acquire traffic it could have earned.
            </Callout>

            <div className="artcat-block" id="art-why-category-pages-carry-the-demand">
              <h2>Why category pages carry the demand</h2>
              <p className="artcat-body-text">
                Search intent has a shape, and different page types fit different parts of it.
                Mapping that properly removes most keyword cannibalisation before it starts, and
                it is where any serious attempt at eCommerce category page SEO has to begin — the
                practical question is how to SEO eCommerce category pages against demand you can
                prove, not against the merchandising tree you happen to have.
              </p>
              <div className="artcat-table-wrap">
                <DivTable
                  head={["Query type", "Example", "The page that should rank"]}
                  rows={DEMAND_ROWS}
                />
              </div>
              <p className="artcat-body-text">
                If two page types are competing for the same row of this table, one of them should
                be consolidated or re-pointed rather than optimised harder.
              </p>
            </div>

            <div className="artcat-block" id="art-what-is-missing-from-most-category-pages">
              <h2>What most eCommerce category page SEO misses</h2>
              <p className="artcat-body-text">
                Five omissions account for most of the gap between a category page and a page that
                ranks. Work through them in order; this is on-page SEO for eCommerce at its most
                leveraged, because one template fix propagates across every category you own.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>A heading that matches the demand, not the merchandising tree.</strong>{" "}
                    Internally the category may be “SS26 Outdoor”. Externally nobody searches that.
                    The H1 belongs to the customer.
                  </>,
                  <>
                    <strong>Copy above and below the grid, doing different jobs.</strong> A short
                    orienting paragraph above, the substantive buying guidance below. Burying
                    everything under the fold is a hedge that helps nobody.
                  </>,
                  <>
                    <strong>
                      Internal links to the sub-categories that deserve their own page.
                    </strong>{" "}
                    Most category pages link downward to products and nowhere sideways, which
                    strands the long tail.
                  </>,
                  <>
                    <strong>Structured data beyond the product grid.</strong> Breadcrumb markup
                    and, where genuinely applicable, item list markup. Search engines infer
                    hierarchy from what you declare.
                  </>,
                  <>
                    <strong>An answer to the obvious question.</strong> Sizing, compatibility,
                    materials, care. The question that would otherwise send the visitor to a
                    search engine belongs on the page.
                  </>,
                ]}
              />
              <div className="artcat-figure">
                <Image
                  src="/images/artcat-figure.webp"
                  alt="Close-up of a search results page showing related searches and refinement terms"
                  width={1600}
                  height={1028}
                />
                <p className="artcat-caption">
                  Related searches on a results page are a free demand map. Most of those
                  refinements are category pages you have not built.
                </p>
              </div>
            </div>

            <div
              className="artcat-block"
              id="art-faceted-navigation-which-combinations-deserve-a-page"
            >
              <h2>Faceted navigation: which combinations deserve a page</h2>
              <p className="artcat-body-text">
                Filters generate a near-infinite set of URLs, and the temptation is to solve this
                by indexing none of them. That throws away the most commercially valuable pages
                you have. The workable rule is that a facet combination earns a page when it has
                demand, inventory and something to say.
              </p>
              <div className="artcat-table-wrap">
                <DivTable head={["Combination", "Index it?", "Why"]} rows={FACET_ROWS} />
              </div>
              <p className="artcat-body-text">
                Anything you do not index still needs a canonical and a crawl directive. Undecided
                facets are where crawl budget quietly disappears.
              </p>
            </div>

            <div className="artcat-block" id="art-writing-category-copy-people-actually-read">
              <h2>Writing category copy: SEO eCommerce category pages people read</h2>
              <p className="artcat-body-text">
                The block of keyword-stuffed text under the grid is a genre of writing nobody has
                ever enjoyed. It exists because someone was told the page needed words. Words help,
                but only these ones:
              </p>
              <ul className="artcat-bullets">
                <li>
                  <strong>What is in this category and what is not.</strong> Two sentences that let
                  the visitor know they are in the right place before they scroll.
                </li>
                <li>
                  <strong>The decision the visitor is making.</strong> Trail versus road, natural
                  versus synthetic, wired versus battery. Frame the choice the grid is asking them
                  to make.
                </li>
                <li>
                  <strong>The question support gets asked most.</strong> Your inbox already knows
                  what it is.
                </li>
                <li>
                  <strong>Links to the narrower pages.</strong> Written into the copy where they
                  make sense, not stacked in a footer block.
                </li>
              </ul>
            </div>

            <div className="artcat-block" id="art-internal-linking-is-the-half-nobody-does">
              <h2>Internal linking and on page SEO for eCommerce</h2>
              <p className="artcat-body-text">
                Category pages fail as often from isolation as from thin content. Three linking
                habits fix most of it, and they are the part of category page optimisation that
                survives a replatform.
              </p>
              <Numbered
                items={[
                  "Link sideways between sibling categories where a shopper would plausibly cross over, not just downward into products.",
                  "Link from articles into categories with the phrase people search, rather than into the home page or a product.",
                  "Link from the highest-traffic product pages back up to the category, so the page that earns the demand also receives the authority.",
                ]}
              />
              <div className="artcat-stats-wrap">
                <div className="artcat-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artcat-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artcat-stat-label">{label}</p>
                      <p className="artcat-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artcat-footnote">
                  Rules of thumb from the category rebuilds we run, not published benchmarks.
                </p>
              </div>
              <div className="artcat-expert">
                <p className="artcat-expert-label">EXPERT VIEW</p>
                <p className="artcat-expert-quote">
                  “When a store tells us its blog is not converting, the problem is usually that
                  the blog is ranking for terms its category pages should own, and the categories
                  are ranking for nothing at all.”
                </p>
                <p className="artcat-expert-attr">
                  <strong>Dazzle Commerce</strong> · Organic search team
                </p>
              </div>
              <div className="artcat-strip">
                <p className="artcat-strip-text">
                  If mapping demand to categories is the piece you would rather hand over, it is
                  where our organic search engagements begin.
                </p>
                <Link className="artcat-btn-outline" href="/ecommerce-seo/">
                  How our SEO programme works
                </Link>
              </div>
            </div>

            <div className="artcat-block" id="art-measuring-the-work-honestly">
              <h2>Measuring the work honestly</h2>
              <p className="artcat-body-text">
                Category work is slower to show than a paid change, and easier to misread. Three
                rules:
              </p>
              <ul className="artcat-bullets">
                <li>
                  <strong>Report on non-branded category landings, not sessions.</strong> Total
                  organic traffic hides what actually moved.
                </li>
                <li>
                  <strong>Track the page, not the keyword.</strong> A category page winning ten
                  mid-tail terms matters more than a rank position on one.
                </li>
                <li>
                  <strong>Give it a quarter.</strong> Architecture changes need crawling,
                  re-indexing and a full demand cycle before the number means anything.
                </li>
              </ul>
              <Callout label="A FIVE-MINUTE VERSION OF THIS ARTICLE">
                The quickest audit of your own category layer: search three of your best-selling
                attributes as a customer would phrase them, and see whether you own a page for any
                of them.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artcat-deeper" id="cat-resources">
        <div className="container">
          <div className="artcat-head">
            <p className="artcat-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artcat-head-lead">
              Three services that turn a category map into pages that rank.
            </p>
          </div>
          <div className="artcat-service-grid">
            {SERVICES.map((s) => (
              <div className="artcat-service-card" key={s.title}>
                <div className="artcat-service-top">
                  <span className="artcat-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artcat-service-copy">{s.copy}</p>
                <p className="artcat-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artcat-author" id="cat-author">
        <div className="container">
          <div className="artcat-author-card">
            <div className="artcat-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artcat-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artcat-author-text">
              <p className="artcat-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artcat-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artcat-author-bio">
                Dazzle Commerce runs organic search programmes for stores on Shopify, WooCommerce,
                BigCommerce and Adobe Commerce, alongside marketplace catalogues. Category
                architecture is usually the first thing we rebuild.
              </p>
              <div className="artcat-author-pills">
                <Link className="artcat-author-pill" href="/ecommerce-seo/">
                  eCommerce SEO
                </Link>
                <Link className="artcat-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artcat-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artcat-related" id="cat-related">
        <div className="container">
          <div className="artcat-head">
            <p className="artcat-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artcat-head-lead">
              More from the organic search and conversion side of the practice.
            </p>
          </div>
          <div className="artcat-related-grid">
            {RELATED.map((r) => (
              <div className="artcat-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artcat-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artcat-related-btn">
            <Link className="artcat-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artcat-cta">
        <div className="container">
          <div className="artcat-cta-panel">
            <h2>Want your category architecture reviewed?</h2>
            <p className="artcat-cta-lead">
              We will map your current categories against the demand your catalogue can actually
              serve, and show you which pages are missing. The map is yours either way.
            </p>
            <div className="artcat-cta-btns">
              <Link className="artcat-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request an SEO review
              </Link>
              <Link className="artcat-btn-ghost" href="/ecommerce-seo/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How our SEO works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

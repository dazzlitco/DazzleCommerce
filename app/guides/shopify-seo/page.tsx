import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Complete Guide to Shopify SEO | Dazzle Commerce",
  description:
    "An eight-chapter Shopify SEO guide: URL structure, collection pages, product duplication, technical foundations, schema, international and measurement.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/shopify-seo/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/shopify-seo/",
    siteName: "Dazzle Commerce",
    title: "The Complete Guide to Shopify SEO | Dazzle Commerce",
    description:
      "An eight-chapter Shopify SEO guide: URL structure, collection pages, product duplication, technical foundations, schema, international and measurement.",
    modifiedTime: "2026-09-05T13:00:54-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/shopseo-hero.jpg",
        width: 1600,
        height: 1000,
        alt: "Store owner managing orders and product data for an online Shopify store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Complete Guide to Shopify SEO | Dazzle Commerce",
    description:
      "An eight-chapter Shopify SEO guide: URL structure, collection pages, product duplication, technical foundations, schema, international and measurement.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/shopseo-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="shsg-head">
      <p className="shsg-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="shsg-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="shsg-takeaway">
      <p className="shsg-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function ExpertView({ quote, team }: { quote: string; team: string }) {
  return (
    <div className="shsg-expert">
      <p className="shsg-expert-label">EXPERT VIEW</p>
      <p className="shsg-expert-quote">&ldquo;{quote}&rdquo;</p>
      <p className="shsg-expert-attr">
        <strong>Dazzle Commerce</strong> &middot; {team}
      </p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="shsg-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong> {item.rest}
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: { lead?: string; rest: ReactNode }[] }) {
  return (
    <div className="shsg-steps">
      {items.map((item, i) => (
        <div className="shsg-step" key={item.lead ?? i}>
          <p className="shsg-step-num">{i + 1}</p>
          <p className="shsg-step-text">
            {item.lead ? (
              <>
                <strong>{item.lead}</strong> {item.rest}
              </>
            ) : (
              item.rest
            )}
          </p>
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
  rows: [string, string, string][];
}) {
  return (
    <div className="shsg-table">
      <div className="shsg-trow shsg-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="shsg-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

function ChapterHead({ num, time, h2 }: { num: string; time: string; h2: string }) {
  return (
    <>
      <p className="shsg-chapter-eyebrow">
        <span>CHAPTER {num}</span>
        <span className="shsg-chapter-time">{time}</span>
      </p>
      <h2>{h2}</h2>
    </>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-urls",
    title: "How Shopify’s URL structure shapes everything",
    desc: "Shopify’s routing is fixed in ways that matter. Knowing which parts you cannot change stops you spending a quarter trying.",
    time: "4 min",
  },
  {
    num: "02",
    anchor: "#ch-collections",
    title: "Collection pages: the layer that carries the demand",
    desc: "If you do one thing from this guide, do this one. On most Shopify stores the collection layer is where the commercial search demand lands and where the least work has been done.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-products",
    title: "Product pages: templates, duplication and thin content",
    desc: "Shopify generates duplicate product URLs as a feature. Left alone it is usually harmless; left alone while you also link inconsistently, it is not.",
    time: "5 min",
  },
  {
    num: "04",
    anchor: "#ch-technical",
    title: "Technical foundations that actually matter on Shopify",
    desc: "Shopify handles a great deal for you. What it does not handle is what your theme and your apps do to the page after Shopify has served it.",
    time: "5 min",
  },
  {
    num: "05",
    anchor: "#ch-architecture",
    title: "Site architecture and internal linking",
    desc: "Shopify gives you a navigation menu and a product grid. Neither is a link architecture, and the gap between them is where most Shopify stores lose the long tail.",
    time: "4 min",
  },
  {
    num: "06",
    anchor: "#ch-schema",
    title: "Structured data and rich results",
    desc: "Markup does not persuade anything to rank you. It removes the ambiguity that stops you being shown well.",
    time: "4 min",
  },
  {
    num: "07",
    anchor: "#ch-international",
    title: "International and multi-currency Shopify SEO",
    desc: "Shopify Markets makes selling internationally straightforward and makes international SEO easier to get subtly wrong.",
    time: "3 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring Shopify SEO properly",
    desc: "Organic sessions is the wrong number. It moves for a dozen reasons, most of which have nothing to do with the work you did.",
    time: "4 min",
  },
];

const summaryItems = [
  "Collection pages, not product pages, carry the commercial search demand — and Shopify’s default collection template is close to empty.",
  "Shopify creates duplicate product URLs by design. Handle canonicals and internal linking deliberately or you dilute every product page you have.",
  "Faceted collection URLs are the largest untapped opportunity and the largest crawl-waste risk on the same platform. Decide per facet, never globally.",
  "Most Shopify speed problems are apps and theme code rather than Shopify. Measure the product template on a mid-range phone, not the home page in a lab.",
  "Measure at template level against non-branded landings. Total organic sessions hide everything that matters.",
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You are deciding where the next quarter of effort goes and want to know which parts of Shopify SEO are real and which are sold to you.",
  },
  {
    icon: "fa-store",
    title: "In-house Shopify merchandisers",
    desc: "You control collections, product data and the theme, and want a defensible order of work rather than a list of forty recommendations.",
  },
  {
    icon: "fa-magnifying-glass",
    title: "Marketers inheriting a Shopify store",
    desc: "You have taken over a store somebody else built and need to know what it is doing to you before you change anything.",
  },
];

const exampleCards = [
  {
    label: "COLLECTION HEADING",
    title: "Merchandising name to demand",
    before: "H1: “SS26 Outerwear Drop”\nTitle tag: “SS26 Outerwear Drop | Brand”",
    after: "H1: “Women’s Waterproof Jackets”\nTitle tag: “Women’s Waterproof Jackets | Brand”",
    outcome:
      "The internal season code carries no demand. The collection still merchandises the drop; it just stops describing itself in a language only the buying team speaks.",
  },
  {
    label: "INTERNAL LINKING",
    title: "Linking to the non-canonical product URL",
    before: "Grid links to /collections/jackets/products/alpine-shell",
    after: "Grid links to /products/alpine-shell",
    outcome:
      "Shopify canonicalises the long form correctly, but every internal link was still pointing at a URL that is not the canonical one. A one-line theme change moves the whole catalogue’s internal links onto the canonical.",
  },
  {
    label: "FACETED URLS",
    title: "Indexing every filter, or none",
    before: "All /collections/x/tag URLs indexable, including price and sort",
    after:
      "Category plus attribute indexed where demand and stock exist; price, sort and multi-facet blocked",
    outcome:
      "Indexing everything wastes crawl budget on thin duplicates. Indexing nothing throws away the most commercially valuable pages on the store. The decision is per facet.",
  },
];

const checklistCards: {
  icon: string;
  title: string;
  sub: ReactNode;
  items: string[];
}[] = [
  {
    icon: "fa-flag-checkered",
    title: "Foundations",
    sub: "Do these once, properly, before anything else.",
    items: [
      "Search Console and Analytics verified, with branded and non-branded split",
      "Canonical tags confirmed on product and collection templates",
      "Internal links pointing at /products/ rather than the collection form",
      "Search results pages blocked from indexing",
      "Duplicate Product schema from theme and apps resolved to one source",
      "Redirects in place for every handle changed in the last year",
    ],
  },
  {
    icon: "fa-layer-group",
    title: "Every collection page",
    sub: (
      <>
        Run this on the top twenty collections by revenue. The{" "}
        <Link href="/tools/meta-description-generator/">meta description generator</Link> will draft
        the description line for each of them.
      </>
    ),
    items: [
      "H1 matches how customers phrase the category, not the merchandising tree",
      "Short orienting paragraph above the grid",
      "Buying guidance below the grid that answers a real decision",
      "Links out to the narrower collections that deserve their own page",
      "First row of the grid is in stock",
      "Title tag and meta description written, not generated from the handle",
    ],
  },
  {
    icon: "fa-gauge-high",
    title: "Technical, quarterly",
    sub: "Fifteen minutes, four times a year.",
    items: [
      "Installed apps audited against the pages that actually use them",
      "Product template measured on a mid-range phone on a real network",
      "LCP element identified and still the thing you expect",
      "Tag manager container reviewed, unowned tags removed",
      "Structured data validated on product, collection and article templates",
      "Crawl stats checked for budget going to filters and search pages",
    ],
  },
];

const serviceCards = [
  {
    icon: "fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    desc: "Demand mapping, collection architecture, technical SEO and content built around commercial intent.",
  },
  {
    icon: "fa-bag-shopping",
    title: "Shopify Store Management",
    href: "/shopify-agency/",
    desc: "Merchandising, catalogue, theme and marketing run as one Shopify programme.",
  },
  {
    icon: "fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    desc: "Theme work, app rationalisation and the performance improvements chapter four depends on.",
  },
];

const relatedCards = [
  {
    img: "/images/ecs-hero.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    w: 1792,
    h: 1120,
    time: "Complete guide · 38 min",
    title: "The Complete Guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    desc: "The platform-agnostic version: the same decisions, without the Shopify-specific mechanics.",
  },
  {
    img: "/images/mkg-hero.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    w: 1792,
    h: 1120,
    time: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where organic search sits in the wider mix, and how to tell whether it is your constraint.",
  },
  {
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    w: 1792,
    h: 1344,
    time: "Short guide · 8 min",
    title: "The Product Page Standard",
    href: "/blog/nine-product-page-elements-that-move-conversion/",
    desc: "What has to be true on the page once your collections start sending traffic to it.",
  },
];

export default function ShopifySeoGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="shsg-page shsg-hero" id="shopseo-hero">
        <div className="container">
          <nav className="shsg-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>Shopify SEO</span>
          </nav>
          <div className="shsg-pills">
            <Link href="/guides/" className="shsg-pill">
              Complete guide
            </Link>
            <Link href="/category/ecommerce-seo/" className="shsg-pill">
              eCommerce SEO
            </Link>
          </div>
          <h1>The Complete Guide to Shopify SEO</h1>
          <p className="shsg-hero-intro">
            Shopify makes a set of decisions about URLs, duplication and templates before you write
            a word. This guide covers what those decisions are, which ones you can change, which
            you cannot, and where the effort actually pays — in other words, how to do SEO for
            Shopify rather than in spite of it.
          </p>
          <div className="shsg-meta">
            <div className="shsg-meta-item">
              <p className="shsg-meta-label">CHAPTERS</p>
              <p className="shsg-meta-value">8 chapters</p>
            </div>
            <div className="shsg-meta-item">
              <p className="shsg-meta-label">READING TIME</p>
              <p className="shsg-meta-value">32 min read</p>
            </div>
            <div className="shsg-meta-item">
              <p className="shsg-meta-label">LAST UPDATED</p>
              <p className="shsg-meta-value">5 September 2026</p>
            </div>
            <div className="shsg-meta-item">
              <p className="shsg-meta-label">LEVEL</p>
              <p className="shsg-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="shsg-hero-btns">
            <Link href="#ch-urls" className="shsg-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#shopseo-checklists" className="shsg-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="shsg-hero-img">
            <Image
              src="/images/cmpseo-related-shopify.webp"
              alt="Store owner managing orders and product data for an online Shopify store"
              width={2288}
              height={1088}
              priority
            />
            <p className="shsg-hero-cap">
              Most Shopify SEO work is merchandising and data work. Very little of it happens in a
              plugin.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="shsg-page section" id="shopseo-summary">
        <div className="container">
          <div className="shsg-summary-card">
            <p className="shsg-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>What this guide argues, in five points</h2>
            <p className="shsg-summary-intro">
              Shopify SEO is mostly not a Shopify problem. It is a demand-mapping and merchandising
              problem that Shopify’s URL structure and templating make either easier or harder. The
              platform decides a few things for you; the rest is yours, and the rest is where the
              revenue is.
            </p>
            <ul className="shsg-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="shsg-summary-close">
              Everything below is the detail behind those five points, in the order we work through
              them when we take over a Shopify store.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="shsg-page section" id="shopseo-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part of this Shopify SEO guide."
          />
          <div className="shsg-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="shsg-contents-card" key={entry.num}>
                <div className="shsg-contents-row">
                  <p className="shsg-contents-num">{entry.num}</p>
                  <div className="shsg-contents-text">
                    <h3>
                      <Link href={entry.anchor}>{entry.title}</Link>
                    </h3>
                    <p className="shsg-contents-desc">{entry.desc}</p>
                    <p className="shsg-contents-time">{entry.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="shsg-page section" id="shopseo-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for people who own the outcome on a Shopify store, whether or not they do the work themselves."
          />
          <div className="shsg-audience-grid">
            {audienceCards.map((card) => (
              <div className="shsg-audience-card" key={card.title}>
                <div className="shsg-audience-head">
                  <span className="shsg-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="shsg-not-for">
            <p className="shsg-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a plugin that does SEO. There is not one, on Shopify or anywhere
              else. The work in this guide is merchandising, product data and theme work — most of
              it done by a person who understands the catalogue, not by an app.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="shsg-page section" id="shopseo-chapters">
        <div className="container">
          <div className="shsg-chapters-row">
            <aside className="shsg-index">
              <div className="shsg-index-card">
                <p className="shsg-index-label">CHAPTERS</p>
                <ul>
                  {contentsEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong>
                        {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
            <div className="shsg-chapters-col">
              {/* Chapter 01 */}
              <article className="shsg-chapter" id="ch-urls">
                <ChapterHead
                  num="01"
                  time="4 min"
                  h2="How Shopify’s URL structure shapes everything"
                />
                <p className="shsg-standfirst">
                  Shopify’s routing is fixed in ways that matter. Knowing which parts you cannot
                  change stops you spending a quarter trying. If you have not committed to Shopify
                  yet, our comparison of{" "}
                  <Link href="/guides/comparisons/best-ecommerce-platform-for-seo/">
                    the best eCommerce platform for SEO
                  </Link>{" "}
                  shows exactly which of these constraints other platforms do not have.
                </p>
                <p>
                  Shopify enforces prefixes on every URL type. You can change the handle at the end;
                  you cannot remove the prefix in front of it. This is the single most common thing
                  Shopify merchants are sold a fix for, and it is almost never worth buying.
                </p>
                <div className="shsg-table-block">
                  <DivTable
                    head={["URL pattern", "What it is", "What you control"]}
                    rows={[
                      [
                        "/products/handle",
                        "The canonical product URL",
                        "The handle. The prefix is fixed.",
                      ],
                      [
                        "/collections/handle",
                        "A collection or category page",
                        "The handle. The prefix is fixed.",
                      ],
                      [
                        "/collections/x/products/y",
                        "A product viewed inside a collection",
                        "Nothing — but it canonicalises to /products/ by default",
                      ],
                      [
                        "/collections/x/tag",
                        "A tag-filtered collection",
                        "Whether it is indexable. This is the important one.",
                      ],
                      ["/pages/handle", "A static page", "The handle. The prefix is fixed."],
                      [
                        "/blogs/blog/article",
                        "An article",
                        "Both handles. The /blogs/ prefix is fixed.",
                      ],
                    ]}
                  />
                  <p className="shsg-after-para">
                    The prefixes are not a ranking problem. Time spent trying to remove them is time
                    not spent on the collection layer, which is.
                  </p>
                </div>
                <Takeaway>
                  You cannot flatten Shopify URLs. You can decide which of the URLs Shopify
                  generates are allowed to be indexed — and that decision is worth far more than the
                  prefix ever was.
                </Takeaway>
                <h3>The one URL rule worth enforcing</h3>
                <p>
                  Handles are effectively permanent. Changing one breaks every link pointing at it,
                  and Shopify’s automatic redirect only covers the change you make in admin — not
                  the third-party links, the old feeds or the printed collateral.
                </p>
                <Bullets
                  items={[
                    {
                      lead: "Do not change handles casually.",
                      rest: "A better keyword in the URL is worth far less than the links already pointing at the old one.",
                    },
                    {
                      lead: "If you must change one, create the redirect first",
                      rest: "and check it resolves in one hop, not two.",
                    },
                    {
                      lead: "Keep handles short and human.",
                      rest: "Two or three words. Season codes, SKU fragments and stop words earn nothing.",
                    },
                  ]}
                />
              </article>

              {/* Chapter 02 */}
              <article className="shsg-chapter" id="ch-collections">
                <ChapterHead
                  num="02"
                  time="5 min"
                  h2="Collection pages: the layer that carries the demand"
                />
                <p className="shsg-standfirst">
                  If you do one thing from this guide, do this one. On most Shopify stores the
                  collection layer is where the commercial search demand lands and where the least
                  work has been done, which makes Shopify collection page SEO the highest-return
                  chapter here.
                </p>
                <p>
                  A product competes for the handful of people searching for that exact item. A
                  collection competes for everyone still deciding, which is almost everyone.
                  Shopify’s default collection template gives you a title, a product grid and
                  nothing else — which is to say it gives search engines almost nothing to work
                  with.
                </p>
                <p>
                  The fix is not more words under the grid. It is a page that answers the question
                  the searcher arrived with, in a structure a machine can read.
                </p>
                <div className="shsg-chapter-img">
                  <Image
                    src="/images/cmpseo-shopify.webp"
                    alt="Shopper browsing a collection grid on an online store using a laptop"
                    width={2288}
                    height={1088}
                    loading="lazy"
                  />
                  <p className="shsg-chapter-cap">
                    The collection grid is the page most shoppers actually land on from search, and
                    the page most stores have never edited.
                  </p>
                </div>
                <h3>What a collection page needs</h3>
                <Steps
                  items={[
                    {
                      lead: "An H1 that matches demand, not your merchandising tree.",
                      rest: "Internally the collection may be “SS26 Outerwear”. Nobody searches that. The heading belongs to the customer.",
                    },
                    {
                      lead: "A short orienting paragraph above the grid.",
                      rest: "Two sentences telling the visitor they are in the right place, and what the range covers.",
                    },
                    {
                      lead: "Substantive buying guidance below the grid.",
                      rest: "The decision the shopper is making — materials, sizing, compatibility, use case. This is the part that earns links.",
                    },
                    {
                      lead: "Links to the narrower collections that deserve their own page.",
                      rest: "Most Shopify collections link downward into products and nowhere sideways, which strands the long tail.",
                    },
                    {
                      lead: "The question your support inbox already answers.",
                      rest: "Sizing, care, delivery, compatibility. If it sends people to a search engine, it belongs on the page.",
                    },
                  ]}
                />
                <p>
                  Merchandising affects this indirectly but powerfully. A collection sorted so that
                  the first row is out of stock will underperform regardless of how good the copy
                  is, because the page fails the visitor before the copy is read.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="shsg-chapter" id="ch-products">
                <ChapterHead
                  num="03"
                  time="5 min"
                  h2="Product pages: templates, duplication and thin content"
                />
                <p className="shsg-standfirst">
                  Shopify generates duplicate product URLs as a feature. Left alone it is usually
                  harmless; left alone while you also link inconsistently, it is not. Shopify
                  product page SEO starts with picking one canonical path and linking only to it.
                </p>
                <p>
                  Every product on Shopify is reachable at both /products/handle and
                  /collections/x/products/handle. Shopify canonicalises the second to the first by
                  default, which handles the indexation question. What it does not handle is your
                  internal linking: if your collection grid links to the long form, every internal
                  link you have is pointing at a URL that is not the canonical one.
                </p>
                <div className="shsg-chapter-img">
                  <Image
                    src="/images/tli-product.webp"
                    alt="Merchant photographing a product for an online store product page"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="shsg-chapter-cap">
                    Product content is where thin templates show up fastest — particularly on stores
                    that scaled the catalogue without revisiting the template.
                  </p>
                </div>
                <h3>The duplication Shopify creates for you</h3>
                <div className="shsg-table-block">
                  <DivTable
                    head={["Source", "What happens", "What to do"]}
                    rows={[
                      [
                        "Collection product URLs",
                        "Same product on many URLs",
                        "Confirm the canonical, then link internally to /products/ only",
                      ],
                      [
                        "Variant URLs",
                        "?variant= parameters indexed",
                        "Canonical to the parent product; do not build separate pages per variant",
                      ],
                      [
                        "Vendor and type pages",
                        "Auto-generated, often thin",
                        "Index only where there is genuine demand and stock depth",
                      ],
                      [
                        "Search results pages",
                        "Infinite, thin, crawlable",
                        "Block from indexing without exception",
                      ],
                      [
                        "Supplier-written descriptions",
                        "Identical text across many stores",
                        "Rewrite the top revenue decile first, not alphabetically",
                      ],
                    ]}
                  />
                  <p className="shsg-after-para">
                    None of these are emergencies on a small catalogue. All of them are on a
                    catalogue of several thousand SKUs.
                  </p>
                </div>
                <h3>Thin descriptions at scale</h3>
                <Steps
                  items={[
                    {
                      rest: "Rank your catalogue by revenue and rewrite the top decile. Alphabetical rewriting is how these projects die.",
                    },
                    {
                      rest: "Write the specification block first, then the prose. The specification is what gets quoted, compared and cited; the prose is what makes it readable.",
                    },
                    {
                      rest: "Answer the objection the product actually has. Fit, compatibility, what is in the box, what it does not do.",
                    },
                    {
                      rest: "Leave the rest on supplier copy until the first decile is done and measured. Doing this properly for two hundred products beats doing it badly for four thousand.",
                    },
                  ]}
                />
                <div className="shsg-chapter-cta">
                  <p>
                    If rewriting the top revenue decile is not something the team has time for, that
                    work sits inside our organic search engagements.
                  </p>
                  <Link href="/ecommerce-seo/" className="shsg-btn-outline">
                    How our SEO programme works
                  </Link>
                </div>
              </article>

              {/* Chapter 04 */}
              <article className="shsg-chapter" id="ch-technical">
                <ChapterHead
                  num="04"
                  time="5 min"
                  h2="Technical foundations that actually matter on Shopify"
                />
                <p className="shsg-standfirst">
                  Shopify handles a great deal for you. What it does not handle is what your theme
                  and your apps do to the page after Shopify has served it.
                </p>
                <p>
                  Hosting, SSL, sitemaps and basic crawlability are managed by the platform, and
                  worrying about them is wasted effort. Almost every technical problem we find on a
                  Shopify store traces back to one of two places: the theme, or an app that injects
                  script into every page whether or not that page uses it.
                </p>
                <div className="shsg-chapter-img">
                  <Image
                    src="/images/cmpseo-headless.webp"
                    alt="HTML and CSS theme code on screen during a Shopify technical SEO review"
                    width={1920}
                    height={1280}
                    loading="lazy"
                  />
                  <p className="shsg-chapter-cap">
                    The audit that matters is of your theme and your installed apps, not of Shopify.
                  </p>
                </div>
                <Steps
                  items={[
                    {
                      lead: "Audit installed apps against pages that use them.",
                      rest: "A review app loading on the checkout, a bundling app loading on the blog. Uninstalling is not enough — check the theme for leftover script tags.",
                    },
                    {
                      lead: "Measure the product template, on a mid-range phone, on a real network.",
                      rest: "Not the home page, not on a laptop. The product template is where your revenue and your traffic meet.",
                    },
                    {
                      lead: "Fix the largest contentful paint element first.",
                      rest: "On most Shopify themes it is the main product image or the hero. Everything else is second.",
                    },
                    {
                      lead: "Serve images at the size they render.",
                      rest: "Shopify’s image CDN will do this for you if the theme asks it to; many themes do not.",
                    },
                    {
                      lead: "Check what renders without JavaScript.",
                      rest: "If your reviews, variant data or collection descriptions only exist after a script runs, treat them as invisible until proven otherwise.",
                    },
                    {
                      lead: "Keep third-party tags on a leash.",
                      rest: "Tag managers accumulate. Audit the container twice a year and delete what nobody can name an owner for.",
                    },
                  ]}
                />
                <div className="shsg-table-block">
                  <div className="shsg-stat-grid">
                    <div className="shsg-stat-card">
                      <h4>Product</h4>
                      <p className="shsg-stat-value">template, not home page</p>
                      <p className="shsg-stat-note">
                        The page that carries both traffic and revenue
                      </p>
                    </div>
                    <div className="shsg-stat-card">
                      <h4>Mid-range</h4>
                      <p className="shsg-stat-value">phone, real network</p>
                      <p className="shsg-stat-note">
                        The only measurement that reflects your actual traffic
                      </p>
                    </div>
                    <div className="shsg-stat-card">
                      <h4>LCP first</h4>
                      <p className="shsg-stat-value">then everything else</p>
                      <p className="shsg-stat-note">
                        Usually the main product image on a Shopify theme
                      </p>
                    </div>
                  </div>
                  <p className="shsg-after-para">
                    Working rules from the Shopify stores we manage rather than published platform
                    guidance.
                  </p>
                </div>
                <Takeaway>
                  If a technical recommendation does not name the theme file or the app that causes
                  the problem, it is not actionable. “Improve site speed” has never fixed anything.
                </Takeaway>
              </article>

              {/* Chapter 05 */}
              <article className="shsg-chapter" id="ch-architecture">
                <ChapterHead num="05" time="4 min" h2="Site architecture and internal linking" />
                <p className="shsg-standfirst">
                  Shopify gives you a navigation menu and a product grid. Neither is a link
                  architecture, and the gap between them is where most Shopify stores lose the long
                  tail.
                </p>
                <p>
                  The default shape of a Shopify store is a shallow tree: home, a handful of
                  collections in the menu, and several thousand products hanging off them.
                  Everything not in the menu is reachable only by pagination, which means the pages
                  you most want to grow are the pages hardest to reach.
                </p>
                <Steps
                  items={[
                    {
                      lead: "Link sideways between sibling collections",
                      rest: "where a shopper would plausibly cross over. Running shoes to trail shoes; dining chairs to dining tables.",
                    },
                    {
                      lead: "Link from articles into collections",
                      rest: "using the phrase people search, rather than into the home page or a single product.",
                    },
                    {
                      lead: "Link from your highest-traffic product pages back up",
                      rest: "to the collection, so the page that earns the demand also receives the authority.",
                    },
                    {
                      lead: "Give sub-collections a real route in.",
                      rest: "If a filtered collection deserves to rank, it deserves a link from somewhere other than a filter widget.",
                    },
                  ]}
                />
                <div className="shsg-table-block">
                  <DivTable
                    head={["Link direction", "Where it comes from", "What it does"]}
                    rows={[
                      [
                        "Down",
                        "Collection to product",
                        "Shopify does this for you, by default",
                      ],
                      [
                        "Up",
                        "Product to parent collection",
                        "Rarely present; concentrates authority where demand lands",
                      ],
                      [
                        "Sideways",
                        "Collection to sibling collection",
                        "Almost never present; opens the long tail",
                      ],
                      [
                        "In",
                        "Article to collection",
                        "The main job your blog should be doing",
                      ],
                    ]}
                  />
                  <p className="shsg-after-para">
                    Three of these four directions are yours to build. Only the first is automatic.
                  </p>
                </div>
              </article>

              {/* Chapter 06 */}
              <article className="shsg-chapter" id="ch-schema">
                <ChapterHead num="06" time="4 min" h2="Structured data and rich results" />
                <p className="shsg-standfirst">
                  Markup does not persuade anything to rank you. It removes the ambiguity that stops
                  you being shown well.
                </p>
                <p>
                  Most Shopify themes ship with some product markup, and most of it is incomplete.
                  The value is not in adding more types — it is in making the types you already have
                  complete, accurate and consistent with what the page actually says.
                </p>
                <div className="shsg-table-block">
                  <DivTable
                    head={["Type", "Where it belongs", "What it earns"]}
                    rows={[
                      [
                        "Product",
                        "Product template",
                        "Price, availability and review signals in results",
                      ],
                      [
                        "BreadcrumbList",
                        "Every template",
                        "Hierarchy shown instead of a raw URL",
                      ],
                      [
                        "Organization",
                        "Site-wide",
                        "Brand entity, logo and profile consolidation",
                      ],
                      [
                        "FAQPage",
                        "Collection and article pages, where real",
                        "Expanded results — only where the questions are genuine",
                      ],
                      [
                        "ItemList",
                        "Collection template",
                        "Helps a machine read the grid as a set",
                      ],
                    ]}
                  />
                  <p className="shsg-after-para">
                    Add nothing that is not visible on the page. Markup describing content a visitor
                    cannot see is a manual action waiting to happen.
                  </p>
                </div>
                <Bullets
                  items={[
                    {
                      lead: "Duplicate markup is the usual Shopify bug.",
                      rest: "Theme plus review app plus SEO app all emitting Product schema is three conflicting answers to one question.",
                    },
                    {
                      lead: "Keep price and availability in sync.",
                      rest: "Stale structured data is worse than none; it teaches search engines your data cannot be trusted.",
                    },
                    {
                      lead: "Do not mark up review counts you do not have.",
                      rest: "This is the single most common cause of Shopify rich-result penalties we see.",
                    },
                  ]}
                />
              </article>

              {/* Chapter 07 */}
              <article className="shsg-chapter" id="ch-international">
                <ChapterHead
                  num="07"
                  time="3 min"
                  h2="International and multi-currency Shopify SEO"
                />
                <p className="shsg-standfirst">
                  Shopify Markets makes selling internationally straightforward and makes
                  international SEO easier to get subtly wrong.
                </p>
                <p>
                  The mistake is treating currency and language as the same decision. A visitor in
                  Ireland may want euros and English; a visitor in Quebec may want Canadian dollars
                  and French. Markets lets you separate those; your URL and hreflang setup has to
                  reflect the separation.
                </p>
                <Steps
                  items={[
                    {
                      lead: "Decide the URL model before the first market goes live.",
                      rest: "Subfolders per market are the workable default on Shopify; changing this later is a migration, not a setting.",
                    },
                    {
                      lead: "Let Shopify emit hreflang and then verify it.",
                      rest: "Every alternate must be reciprocal and self-referencing, and a single missing return tag invalidates the cluster.",
                    },
                    {
                      lead: "Do not redirect by IP.",
                      rest: "Offer the switch, remember the choice, and let both the visitor and the crawler reach every version.",
                    },
                    {
                      lead: "Translate the collection layer first.",
                      rest: "Machine-translated product descriptions rank poorly; a properly translated collection page with buying guidance carries a market on its own.",
                    },
                  ]}
                />
                <Takeaway>
                  International SEO fails on the URL model far more often than on the translation.
                  Settle the model before the first market, because the second market is when it
                  becomes expensive.
                </Takeaway>
              </article>

              {/* Chapter 08 */}
              <article className="shsg-chapter" id="ch-measure">
                <ChapterHead num="08" time="4 min" h2="Measuring Shopify SEO properly" />
                <p className="shsg-standfirst">
                  Organic sessions is the wrong number. It moves for a dozen reasons, most of which
                  have nothing to do with the work you did.
                </p>
                <p>
                  The measurement problem on Shopify is that branded search, paid traffic and email
                  all land on the same templates. A report that does not separate them will credit
                  your SEO programme for a good email month and blame it for a bad one.
                </p>
                <Bullets
                  items={[
                    {
                      lead: "Report non-branded landings by template.",
                      rest: "Collection, product, article. Three lines that each mean something, instead of one that means nothing.",
                    },
                    {
                      lead: "Track pages, not keyword positions.",
                      rest: "A collection page winning ten mid-tail terms matters more than a rank on one.",
                    },
                    {
                      lead: "Pair traffic with contribution, not revenue.",
                      rest: "Organic traffic to a low-margin collection is not the win the revenue line suggests.",
                    },
                    {
                      lead: "Give architecture work a quarter.",
                      rest: "Crawling, re-indexing and a full demand cycle have to happen before the number means anything.",
                    },
                  ]}
                />
                <ExpertView
                  quote="When a Shopify store tells us its blog is not converting, the problem is almost always that the blog is ranking for terms the collection pages should own, and the collections are ranking for nothing at all."
                  team="Organic search team"
                />
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="shsg-page section" id="shopseo-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="Real shapes of the three decisions that come up on almost every Shopify store we take over."
          />
          <div className="shsg-examples-grid">
            {exampleCards.map((card) => (
              <div className="shsg-example-card" key={card.label}>
                <p className="shsg-example-label">{card.label}</p>
                <h3>{card.title}</h3>
                <div className="shsg-before-after">
                  <p className="shsg-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before.split("\n").map((line, i) => (
                      <span key={line}>
                        {i > 0 ? <br /> : null}
                        {line}
                      </span>
                    ))}
                  </p>
                  <p className="shsg-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after.split("\n").map((line, i) => (
                      <span key={line}>
                        {i > 0 ? <br /> : null}
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
                <p className="shsg-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="shsg-section-footnote">
            Anonymised from Shopify stores we manage. The shapes recur; the specifics will not match
            your catalogue exactly.
          </p>
        </div>
      </section>

      {/* Three checklists */}
      <section className="shsg-page section" id="shopseo-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs an app."
          />
          <div className="shsg-checklist-grid">
            {checklistCards.map((card) => (
              <div className="shsg-checklist-card" key={card.title}>
                <div className="shsg-checklist-head">
                  <span className="shsg-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="shsg-checklist-text">
                    <h3>{card.title}</h3>
                    <p className="shsg-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="shsg-checklist">
                  {card.items.map((item) => (
                    <li key={item.slice(0, 24)}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="shsg-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="shsg-page section" id="shopseo-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that come up repeatedly, written down so they stop being reargued."
          />
          <div className="shsg-frameworks">
            <div className="shsg-framework-card">
              <p className="shsg-framework-label">FRAMEWORK ONE</p>
              <h3>The facet decision table</h3>
              <p className="shsg-framework-intro">
                Faceted collection URLs are simultaneously the biggest opportunity and the biggest
                crawl-waste risk on Shopify. Indexing all of them and indexing none of them are
                both wrong. Decide per facet against three tests: is there demand, is there stock
                depth, and is there something to say on the page?
              </p>
              <div className="shsg-table-block">
                <DivTable
                  head={["Facet combination", "Index it?", "Why"]}
                  rows={[
                    [
                      "Collection + attribute",
                      "Yes, where demand exists",
                      "Matches how people search and stays stable over time",
                    ],
                    [
                      "Collection + brand",
                      "Usually",
                      "High commercial intent, genuinely different product set",
                    ],
                    [
                      "Collection + two attributes",
                      "Selectively",
                      "Only where search volume and stock depth both justify it",
                    ],
                    [
                      "Collection + price band",
                      "No",
                      "Volatile, thin, and rarely how a search is phrased",
                    ],
                    [
                      "Collection + sort order",
                      "Never",
                      "Same products in a different order — a duplicate by definition",
                    ],
                  ]}
                />
                <p className="shsg-after-para">
                  Anything you do not index still needs a canonical and a crawl directive. Undecided
                  facets are where crawl budget quietly disappears.
                </p>
              </div>
              <p className="shsg-framework-close">
                Applies to Shopify tag URLs and to any filtering app that generates its own
                parameters.
              </p>
            </div>
            <div className="shsg-framework-card">
              <p className="shsg-framework-label">FRAMEWORK TWO</p>
              <h3>The Shopify SEO priority order</h3>
              <p className="shsg-framework-intro">
                When everything is broken, the order matters more than the list. Each step assumes
                the one above it has cleared, because work at step five is wasted while step one is
                wrong.
              </p>
              <Steps
                items={[
                  {
                    lead: "Measurement integrity.",
                    rest: "Branded and non-branded separated, templates reportable. Without this you cannot tell whether anything worked.",
                  },
                  {
                    lead: "Indexation control.",
                    rest: "Decide what may be indexed — facets, search pages, vendor pages, variants. This is where crawl budget is won.",
                  },
                  {
                    lead: "The collection layer.",
                    rest: "Top twenty collections by revenue rebuilt against the checklist above. The largest single source of upside on most stores.",
                  },
                  {
                    lead: "Internal linking.",
                    rest: "Up, sideways and in. Three directions that are yours to build and usually absent.",
                  },
                  {
                    lead: "Product content.",
                    rest: "Top revenue decile rewritten, specifications complete.",
                  },
                  {
                    lead: "Technical performance.",
                    rest: "Theme and apps, measured on the product template. Compounds across everything above.",
                  },
                ]}
              />
              <p className="shsg-framework-close">
                International sits outside this order. If you are opening a market, settle the URL
                model before step one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="shsg-page section" id="shopseo-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways"
            lead="Eight sentences you could hand to somebody who is not going to read the guide."
          />
          <div className="shsg-takeaways-card">
            <Steps
              items={[
                {
                  rest: "Shopify’s URL prefixes cannot be changed and do not need to be. What you can change is which generated URLs are allowed to be indexed.",
                },
                {
                  rest: "Collection pages carry the commercial demand. Product pages convert it. Optimising only the second means paying for traffic you could have earned.",
                },
                {
                  rest: "Shopify canonicalises duplicate product URLs correctly, but your theme may still link internally to the non-canonical form.",
                },
                {
                  rest: "Decide facet indexation per facet. Indexing everything and indexing nothing are both expensive mistakes.",
                },
                {
                  rest: "Rewrite product content by revenue rank, never alphabetically. Two hundred pages done properly beats four thousand done badly.",
                },
                {
                  rest: "Technical problems on Shopify are almost always the theme or an app. Measure the product template on a mid-range phone.",
                },
                {
                  rest: "Structured data should be complete and singular. Duplicate Product schema from theme plus apps is the most common Shopify markup bug.",
                },
                {
                  rest: "Report non-branded landings by template and pair them with contribution. Total organic sessions hides everything that matters.",
                },
              ]}
            />
          </div>
          <p className="shsg-takeaways-close">
            If you want a single first action: open your top three collection pages and read them as
            a customer who has never heard of you.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="shsg-page section" id="shopseo-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="shsg-services-grid">
            {serviceCards.map((card) => (
              <div className="shsg-service-card" key={card.title}>
                <div className="shsg-service-head">
                  <span className="shsg-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="shsg-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="shsg-page section" id="shopseo-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead="The rest of the guide library, all published in full."
          />
          <div className="shsg-related-grid">
            {relatedCards.map((card) => (
              <div className="shsg-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="shsg-related-img"
                  loading="lazy"
                />
                <div className="shsg-related-body">
                  <p className="shsg-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="shsg-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="shsg-related-cta">
            <Link href="/guides/" className="shsg-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="shsg-page section final-cta-blue shsg-cta">
        <div className="container">
          <h2>Want this run on your store rather than read about it?</h2>
          <p>
            Our organic search engagements open by mapping demand to your collection layer and
            auditing the eight chapters above against your theme.
          </p>
          <div className="shsg-cta-btns">
            <Link href="/contact/" className="shsg-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request an SEO review
            </Link>
            <Link href="/ecommerce-seo/" className="shsg-btn-ghost">
              How our SEO works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

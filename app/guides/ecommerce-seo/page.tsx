import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Complete Guide to eCommerce SEO | Dazzle Commerce",
  description:
    "An eight-chapter eCommerce SEO guide: demand mapping, category architecture, faceted navigation, product content at scale, technical work and measurement.",
  alternates: { canonical: "https://dazzlecommerce.com/guides/ecommerce-seo/" },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/guides/ecommerce-seo/",
    siteName: "Dazzle Commerce",
    title: "The Complete Guide to eCommerce SEO | Dazzle Commerce",
    description:
      "An eight-chapter eCommerce SEO guide: demand mapping, category architecture, faceted navigation, product content at scale, technical work and measurement.",
    modifiedTime: "2026-09-18T06:05:05-05:00",
    images: [
      {
        url: "https://dazzlecommerce.com/wp-content/uploads/2026/09/ecs-hero.jpg",
        width: 1024,
        height: 640,
        alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Complete Guide to eCommerce SEO | Dazzle Commerce",
    description:
      "An eight-chapter eCommerce SEO guide: demand mapping, category architecture, faceted navigation, product content at scale, technical work and measurement.",
    images: ["https://dazzlecommerce.com/wp-content/uploads/2026/09/ecs-hero.jpg"],
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead?: ReactNode }) {
  return (
    <div className="ecs-head">
      <p className="ecs-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="ecs-lead">{lead}</p> : null}
    </div>
  );
}

function Takeaway({ children }: { children: string }) {
  return (
    <div className="ecs-takeaway">
      <p className="ecs-takeaway-label">KEY TAKEAWAY</p>
      <p>{children}</p>
    </div>
  );
}

function Bullets({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="ecs-bullets">
      {items.map((item) => (
        <li key={item.lead}>
          <strong>{item.lead}</strong> {item.rest}
        </li>
      ))}
    </ul>
  );
}

function Steps({
  items,
  ordered = false,
}: {
  items: { lead: string; rest: string }[];
  ordered?: boolean;
}) {
  const Tag = ordered ? "ol" : "div";
  return (
    <Tag className="ecs-steps">
      {items.map((item, i) => (
        <div className="ecs-step" key={item.lead}>
          <p className="ecs-step-num">{i + 1}</p>
          <p className="ecs-step-text">
            <strong>{item.lead}</strong> {item.rest}
          </p>
        </div>
      ))}
    </Tag>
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
    <div className="ecs-table">
      <div className="ecs-trow ecs-thead">
        <p>{head[0]}</p>
        <p>{head[1]}</p>
        <p>{head[2]}</p>
      </div>
      {rows.map((row) => (
        <div className="ecs-trow" key={row[0]}>
          <p>{row[0]}</p>
          <p>{row[1]}</p>
          <p>{row[2]}</p>
        </div>
      ))}
    </div>
  );
}

const contentsEntries = [
  {
    num: "01",
    anchor: "#ch-different",
    title: "Why eCommerce SEO is a different discipline",
    desc: "A store is a small number of templates producing thousands of URLs. That single fact creates every problem in this guide.",
    time: "4 min",
  },
  {
    num: "02",
    anchor: "#ch-demand",
    title: "Demand mapping, not keyword lists",
    desc: "The output of keyword work on a store is a set of pages that should exist, ranked by the revenue behind them.",
    time: "5 min",
  },
  {
    num: "03",
    anchor: "#ch-architecture",
    title: "Category architecture: the layer that earns",
    desc: "Commercial demand lands on category pages. On most stores those are the thinnest pages on the site.",
    time: "6 min",
  },
  {
    num: "04",
    anchor: "#ch-facets",
    title: "Faceted navigation and the indexation decision",
    desc: "Filters are the biggest opportunity and the biggest crawl-waste risk on the same site. Decide per facet, never globally.",
    time: "5 min",
  },
  {
    num: "05",
    anchor: "#ch-product",
    title: "Product pages at catalogue scale",
    desc: "You will not write four thousand descriptions. Rank by revenue, write at the top, structure everything else.",
    time: "5 min",
  },
  {
    num: "06",
    anchor: "#ch-technical",
    title: "Technical foundations that actually matter",
    desc: "Five things matter at catalogue scale. The other 195 items in the audit are findings, not work.",
    time: "5 min",
  },
  {
    num: "07",
    anchor: "#ch-authority",
    title: "Content, links and AI citation",
    desc: "Supporting content should feed the category layer, not compete with it. Increasingly it also decides whether assistants quote you.",
    time: "4 min",
  },
  {
    num: "08",
    anchor: "#ch-measure",
    title: "Measuring eCommerce SEO honestly",
    desc: "Brand demand lands in organic. Until you separate it, the report tells you nothing about whether the work is working.",
    time: "4 min",
  },
];

const summaryItems = [
  "Category pages, not product pages and not the blog, carry the commercial search demand. On most stores they are the thinnest pages on the site.",
  "Keyword research for a catalogue is demand mapping, not a list. The output is a set of pages that should exist, in priority order.",
  "Faceted navigation is the largest untapped opportunity and the largest crawl-waste risk on the same site. Decide per facet, never globally.",
  "Product content has to be prioritised by revenue rank. Two hundred pages done properly beats four thousand done badly.",
  "Report non-branded landings by template against contribution. Total organic sessions hides everything that matters, including whether you are growing at all.",
];

const indexEntries = [
  { num: "01", anchor: "#ch-different", title: "Why eCommerce SEO is a different discipline" },
  { num: "02", anchor: "#ch-demand", title: "Demand mapping, not keyword lists" },
  { num: "03", anchor: "#ch-architecture", title: "Category architecture: the layer that earns" },
  { num: "04", anchor: "#ch-facets", title: "Faceted navigation and the indexation decision" },
  { num: "05", anchor: "#ch-product", title: "Product pages at catalogue scale" },
  { num: "06", anchor: "#ch-technical", title: "Technical foundations that actually matter" },
  { num: "07", anchor: "#ch-authority", title: "Content, links and AI citation" },
  { num: "08", anchor: "#ch-measure", title: "Measuring eCommerce SEO honestly" },
];

const audienceCards = [
  {
    icon: "fa-user-tie",
    title: "Founders and heads of eCommerce",
    desc: "You want to know which parts of eCommerce SEO are real, which are sold to you, and what a reasonable timeline looks like.",
  },
  {
    icon: "fa-sitemap",
    title: "In-house SEO and merchandising teams",
    desc: "You control the catalogue and the category tree and want a defensible order of work rather than a 200-item audit.",
  },
  {
    icon: "fa-code-branch",
    title: "Developers inheriting a store",
    desc: "You need to know which platform defaults are quietly generating URLs nobody decided on before you change anything.",
  },
];

const ch1Rows: [string, string, string][] = [
  [
    "Thousands of near-duplicate URLs",
    "Filters, sorts, variants and pagination multiply one page into hundreds",
    "Chapter four",
  ],
  [
    "The best pages are templates, not documents",
    "A category page is generated, so it is only as good as the data behind it",
    "Chapter three",
  ],
  [
    "Content at catalogue scale",
    "Nobody is writing four thousand original product descriptions",
    "Chapter five",
  ],
  [
    "Inventory changes the page",
    "A page that ranked can go out of stock and quietly become worthless",
    "Chapter six",
  ],
  [
    "Brand demand masks everything",
    "Total organic looks healthy while non-branded acquisition falls",
    "Chapter eight",
  ],
];

const ch1Questions = [
  {
    lead: "Does the page that should rank actually exist?",
    rest: "On most stores a third of the addressable demand has no page pointed at it at all.",
  },
  {
    lead: "If it exists, is there anything on it?",
    rest: "A grid of products with a heading is not a page; it is a query result with a title tag.",
  },
];

const ch2Steps = [
  {
    lead: "Export the catalogue with its attributes.",
    rest: "Type, material, size, use case, brand, compatibility. These attributes are the vocabulary buyers search in.",
  },
  {
    lead: "Collect the phrasing that already works.",
    rest: "Internal site search, existing non-branded landings, marketplace search suggestions and the questions support answers repeatedly.",
  },
  {
    lead: "Cluster by intent, not by string similarity.",
    rest: "Two phrasings that return the same results page are the same page, whatever the tool says.",
  },
  {
    lead: "Read the results page for every cluster you intend to build.",
    rest: "If it returns articles, a category page will not rank there and you should not build one.",
  },
  {
    lead: "Attach a revenue estimate.",
    rest: "Volume multiplied by a realistic click share, conversion rate and contribution per order. This is what ranks the work.",
  },
];

const ch2Rows: [string, string, string][] = [
  [
    "Category",
    "A category or collection page",
    "A product type, sometimes with one attribute",
  ],
  [
    "Attribute or use case",
    "A sub-category or curated collection",
    "Product type plus material, size, compatibility or occasion",
  ],
  [
    "Question or comparison",
    "A guide, comparison or buying page",
    "How to choose, which is better, what size do I need",
  ],
];

const ch3Needs = [
  {
    lead: "A heading in the customer’s language.",
    rest: "Not the internal merchandising name, not a season code. The phrase buyers use, which chapter two just gave you.",
  },
  {
    lead: "A short orienting paragraph above the grid.",
    rest: "Two or three sentences that tell somebody who has just arrived what is here and how to choose.",
  },
  {
    lead: "Buying guidance below the grid",
    rest: "that answers a real decision — sizing, compatibility, materials, what to avoid. This is the part almost nobody writes.",
  },
  {
    lead: "Links out to the narrower pages",
    rest: "that deserve to exist, in the body copy rather than only in a sidebar filter.",
  },
  {
    lead: "In-stock products in the first row.",
    rest: "The single most common silent conversion failure on an otherwise good category page.",
  },
  {
    lead: "A written title tag and description.",
    rest: "Generated from the category name is a default, not a decision.",
  },
];

const ch3Rows: [string, string, string][] = [
  [
    "Department",
    "The top of the tree, usually in the main navigation",
    "Always. It is the hub the rest links from.",
  ],
  [
    "Category",
    "A product type buyers search by name",
    "Always, and this is where the effort goes",
  ],
  [
    "Sub-category",
    "Product type plus one attribute",
    "Demand, stock depth and something to say — all three",
  ],
  [
    "Two attributes",
    "Product type plus two attributes",
    "Rarely. Only where demand is genuinely proven.",
  ],
  ["Three or more", "Long attribute chains", "Effectively never. This is filter territory."],
];

const ch3Linking = [
  {
    lead: "Down.",
    rest: "Department links to category links to sub-category. Usually handled by the navigation, and usually the only direction anybody builds.",
  },
  {
    lead: "Sideways.",
    rest: "Related categories linked to each other from body copy, where the relationship is real rather than merchandised.",
  },
  {
    lead: "In.",
    rest: "Guides, comparisons and buying pages linking into the category they support, with the phrasing buyers actually use as the anchor text.",
  },
];

const ch4Steps = [
  {
    lead: "Is there demand?",
    rest: "Do people search this combination, phrased this way, with commercial intent.",
  },
  {
    lead: "Is there stock depth?",
    rest: "A filtered page returning four products is a bad landing page whatever it ranks for.",
  },
  {
    lead: "Is the page stable?",
    rest: "A combination that empties every fortnight will lose whatever it earns.",
  },
];

const ch4Rows: [string, string, string][] = [
  [
    "Category plus attribute",
    "Yes, where demand exists",
    "Matches how people search and stays stable over time",
  ],
  [
    "Category plus brand",
    "Usually",
    "High commercial intent and a genuinely different product set",
  ],
  [
    "Category plus two attributes",
    "Selectively",
    "Only where volume and stock depth both justify it",
  ],
  [
    "Category plus price band",
    "No",
    "Volatile, thin, and rarely how a search is phrased",
  ],
  [
    "Category plus sort order",
    "Never",
    "The same products in a different order — a duplicate by definition",
  ],
  ["Internal search results", "Never", "Infinite, low quality, and a classic crawl trap"],
];

const ch4Duplicates = [
  {
    lead: "Pagination.",
    rest: "Let the pages be crawled and self-canonical. Canonicalising page two to page one hides the products on it.",
  },
  {
    lead: "Variants.",
    rest: "One page per buying decision. If colour is a separate purchase decision in your category, it may earn a page; if it is a swatch, it should not.",
  },
  {
    lead: "Session, tracking and sort parameters.",
    rest: "These should never have been indexable. Check what your platform and your apps are appending.",
  },
  {
    lead: "Out-of-stock and discontinued products.",
    rest: "Keep the URL, keep the content, show the alternatives. Deleting it throws away everything the page earned.",
  },
];

const ch5Rows: [string, string, string][] = [
  [
    "Revenue top decile",
    "Roughly 10%",
    "Written by a person: original copy, full specification, own imagery, FAQs from real questions",
  ],
  [
    "The middle",
    "Roughly 40%",
    "Structured: complete attributes, consistent specification tables, unique opening paragraph",
  ],
  [
    "The tail",
    "The rest",
    "Data-complete and indexable, with attributes filled in and no duplicate manufacturer blurb as the only content",
  ],
];

const ch5Carry = [
  {
    lead: "A unique opening paragraph",
    rest: "that says what it is and who it is for, not a manufacturer blurb duplicated across every retailer selling it.",
  },
  {
    lead: "Complete, structured attributes.",
    rest: "Dimensions, materials, compatibility, care, what is in the box. This is what comparison and AI answers read.",
  },
  {
    lead: "Delivery and returns stated on the page,",
    rest: "not two clicks away in a policy document. It is the most common unanswered question at the point of decision.",
  },
  {
    lead: "Real questions answered.",
    rest: "Pull them from support tickets and reviews rather than inventing them.",
  },
  {
    lead: "Valid, singular structured data.",
    rest: "One Product block with price and availability. Duplicate markup from theme and apps is the most common markup bug we find.",
  },
];

const ch6Steps = [
  {
    lead: "Crawl budget going somewhere useful.",
    rest: "If a large share of crawling lands on filters, search pages and parameters, the pages you care about are being visited less often than they should be.",
  },
  {
    lead: "Indexation matching intent.",
    rest: "Every URL type on the site should have a deliberate answer to whether it may be indexed. Most stores have never written that list down.",
  },
  {
    lead: "Speed on the revenue templates.",
    rest: "Category and product, measured on a mid-range phone on a real network. The home page in a lab tells you nothing useful.",
  },
  {
    lead: "Rendering.",
    rest: "If the product grid, the price or the copy only exists after JavaScript runs, verify what is actually in the rendered HTML rather than assuming.",
  },
  {
    lead: "Structured data that is complete and singular.",
    rest: "Product, breadcrumb and organisation, validated on the live templates rather than in a staging environment.",
  },
];

const ch6Forgotten = [
  {
    lead: "Out-of-stock handling.",
    rest: "A product that ranks and goes out of stock is a page that quietly stops converting. Decide what the page shows and whether it still links onward.",
  },
  {
    lead: "Migrations and redirects.",
    rest: "More organic revenue is lost in replatforming than in any algorithm update. Map every URL before the change, and check every redirect resolves in one hop afterwards.",
  },
];

const ch7Content = [
  {
    lead: "Buying guides that answer a real decision",
    rest: "— sizing, compatibility, what to avoid — and link into the categories they support.",
  },
  {
    lead: "Comparisons",
    rest: "where two options genuinely compete. These earn links and answer a query a category page cannot.",
  },
  {
    lead: "Specification and reference content",
    rest: "for technical categories. Unglamorous, highly linkable, and the kind of page assistants quote.",
  },
  {
    lead: "Nothing that competes with your own category pages.",
    rest: "An article ranking for a commercial term instead of the category page is a loss dressed as a win.",
  },
];

const ch8Rows: [string, string, string][] = [
  [
    "Non-branded landings by template",
    "Is the category layer actually compounding?",
    "Monthly",
  ],
  [
    "Indexed pages versus intended pages",
    "Is the site publishing URLs nobody decided on?",
    "Monthly",
  ],
  [
    "Organic contribution, not revenue",
    "Is the traffic landing on products worth having?",
    "Monthly",
  ],
  [
    "Page-level movement, not keyword rank",
    "Which pages are gaining, and why?",
    "Quarterly",
  ],
];

const ch8Expect = [
  {
    lead: "Weeks one to six:",
    rest: "technical and indexation changes land. Crawl patterns move. Revenue mostly does not.",
  },
  {
    lead: "Months two to four:",
    rest: "rebuilt category pages start ranking on mid-tail terms. This is the first honest signal.",
  },
  {
    lead: "Months four to nine:",
    rest: "the compounding phase, where internal linking and content depth begin to carry newer pages faster.",
  },
  {
    lead: "Anything faster than that",
    rest: "is usually brand demand, a seasonal effect, or a reporting artefact. Check before celebrating it.",
  },
];

const exampleCards: { label: string; h3: string; before: ReactNode; after: ReactNode; outcome: string }[] = [
  {
    label: "CATEGORY HEADING",
    h3: "Merchandising language versus demand",
    before: (
      <>
        H1: “AW26 Layering Edit”
        <br />
        Title tag: “AW26 Layering Edit | Brand”
      </>
    ),
    after: (
      <>
        H1: “Merino Base Layers”
        <br />
        Title tag: “Merino Base Layers | Brand”
      </>
    ),
    outcome:
      "The internal season code carries no demand. The page still merchandises the edit; it simply stops describing itself in a language only the buying team speaks.",
  },
  {
    label: "CONTENT STRATEGY",
    h3: "The blog outranking the category page",
    before: "An article ranking sixth for the main commercial term; the category page nowhere",
    after: "Article refocused on the buying decision and linked into the category, which is rebuilt to rank",
    outcome:
      "Sending commercial traffic to an article adds a click before the shortlist. Both pages can exist; only one of them should be trying to win the commercial query.",
  },
  {
    label: "INDEXATION",
    h3: "Indexing every filter, or none",
    before: "All filter combinations indexable, including price bands and sort order",
    after: "Category plus attribute indexed where demand and stock exist; price, sort and multi-facet blocked",
    outcome:
      "Indexing everything wastes crawl budget on thin duplicates. Indexing nothing throws away the most commercially valuable pages on the store. The decision is per facet.",
  },
];

const checklistCards: { icon: string; h3: string; sub: ReactNode; items: string[] }[] = [
  {
    icon: "fa-map",
    h3: "Before you start",
    sub: "Half a day, once, then after any catalogue change.",
    items: [
      "Category demand mapped to pages that should exist, ranked by revenue",
      "Branded and non-branded separated in reporting",
      "Every URL type on the site has a written indexation decision",
      "Top twenty category pages by revenue identified",
      "Catalogue ranked by revenue into three content tiers",
      "Results pages read for every cluster you intend to build",
    ],
  },
  {
    icon: "fa-layer-group",
    h3: "Every category page",
    sub: (
      <>
        Run this on the top twenty by revenue. The{" "}
        <Link href="/tools/meta-description-generator/">meta description generator</Link>{" "}
        will draft the description line for each of them.
      </>
    ),
    items: [
      "Heading matches how customers phrase the category, not the merchandising tree",
      "Short orienting paragraph above the grid",
      "Buying guidance below the grid that answers a real decision",
      "Links out to the narrower pages that deserve to exist",
      "First row of the grid is in stock",
      "Title tag and meta description written, not generated",
    ],
  },
  {
    icon: "fa-gauge-high",
    h3: "Technical, quarterly",
    sub: "Twenty minutes, four times a year.",
    items: [
      "Crawl stats checked for budget going to filters and search pages",
      "Indexed page count reconciled against intended pages",
      "Category and product templates measured on a mid-range phone",
      "Rendered HTML checked for grid, price and copy",
      "Structured data validated on live category and product templates",
      "Out-of-stock and discontinued handling confirmed",
    ],
  },
];

const frameworkOneRows: [string, string, string][] = [
  [
    "Demand",
    "People search this, phrased this way, with commercial intent",
    "Do not build it",
  ],
  [
    "Intent match",
    "The results page returns retailers, not explainers",
    "Build a guide instead",
  ],
  [
    "Stock depth",
    "Enough products to make a useful shortlist",
    "Keep it as a filter, not a page",
  ],
  [
    "Something to say",
    "There is real guidance for this specific buyer",
    "It will be thin; leave it out",
  ],
];

const frameworkTwoSteps = [
  {
    lead: "Measurement integrity.",
    rest: "Branded and non-branded separated, templates reportable. Without this you cannot tell whether anything worked.",
  },
  {
    lead: "Indexation control.",
    rest: "A written decision for every URL type. This is where crawl budget is won and where most stores have never decided anything.",
  },
  {
    lead: "The category layer.",
    rest: "Top twenty pages by revenue rebuilt. The largest single source of upside on most stores.",
  },
  {
    lead: "Internal linking.",
    rest: "Down, sideways and in. Three directions that cost nothing and are usually absent.",
  },
  {
    lead: "Product content by revenue tier.",
    rest: "Top decile written, the middle structured, the tail data-complete.",
  },
  {
    lead: "Technical performance.",
    rest: "Theme, apps and rendering, measured on the templates that carry revenue.",
  },
  {
    lead: "Supporting content and links.",
    rest: "Guides and comparisons that feed the category layer rather than competing with it.",
  },
];

const takeawayItems = [
  "Category pages carry the commercial demand. Product pages convert it. Optimising only the second means paying for traffic you could have earned.",
  "Keyword work on a catalogue produces a list of pages that should exist, ranked by revenue — not a spreadsheet of terms.",
  "Search intent is decided by the results page, not by the words. Read it before building a commercial page.",
  "Decide facet indexation per facet. Indexing everything and indexing nothing are both expensive mistakes.",
  "Rank the catalogue by revenue and write at the top. Two hundred product pages done properly beats four thousand done badly.",
  "Five technical things matter at catalogue scale. The other 195 audit findings are findings, not work.",
  "Supporting content should feed the category layer. An article outranking your own category page is a loss dressed as a win.",
  "Separate branded from non-branded or the organic report will look healthy for as long as brand demand holds up.",
];

const serviceCards = [
  {
    icon: "fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    desc: "Demand mapping, category architecture, technical SEO and content built around commercial intent.",
  },
  {
    icon: "fa-code",
    title: "Development & Technology",
    href: "/ecommerce-development/",
    desc: "Theme work, rendering, app rationalisation and the performance improvements chapter six depends on.",
  },
  {
    icon: "fa-clipboard-check",
    title: "Free eCommerce Audit",
    href: "/ecommerce-audit/",
    desc: "A technical and organic review of your store, with findings ranked by revenue impact rather than severity.",
  },
];

const relatedCards = [
  {
    img: "/images/gdx-shopseo.webp",
    alt: "Store owner managing orders and product data for an online Shopify store",
    time: "Complete guide · 32 min",
    title: "The Complete Guide to Shopify SEO",
    href: "/guides/shopify-seo/",
    desc: "The platform-specific version: URL prefixes, tag filters, theme duplication and app-driven markup.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/gdx-mkg.webp",
    alt: "eCommerce marketing team reviewing channel performance charts in a planning meeting",
    time: "Complete guide · 37 min",
    title: "The Complete Guide to eCommerce Marketing",
    href: "/guides/ecommerce-marketing/",
    desc: "Where organic sits in the wider channel mix, and how to tell whether it is the constraint at all.",
    w: 1792,
    h: 1344,
  },
  {
    img: "/images/gdx-crg.webp",
    alt: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    time: "Complete guide · 37 min",
    title: "eCommerce Conversion Rate Optimization Guide",
    href: "/guides/ecommerce-cro/",
    desc: "The category pages from chapter three, treated as a conversion problem as well as a ranking one.",
    w: 1792,
    h: 1344,
  },
];

export default function EcommerceSeoGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="ecs-page ecs-hero" id="ecs-hero">
        <div className="container">
          <nav className="ecs-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <Link href="/resources/">Resources</Link>
            <span aria-hidden="true">›</span>
            <Link href="/guides/">Guides</Link>
            <span aria-hidden="true">›</span>
            <span>eCommerce SEO</span>
          </nav>
          <div className="ecs-pills">
            <Link href="/guides/" className="ecs-pill">
              Complete guide
            </Link>
            <Link href="/ecommerce-seo/" className="ecs-pill">
              eCommerce SEO
            </Link>
          </div>
          <h1>The Complete Guide to eCommerce SEO</h1>
          <p className="ecs-hero-intro">
            So, what is eCommerce SEO? It is not blogging with products attached. It is the work
            of matching a catalogue to the way people actually search, deciding which of the
            thousands of URLs your platform can generate deserve to exist, and then proving the
            result in contribution rather than in rankings.
          </p>
          <div className="ecs-meta">
            <div className="ecs-meta-item">
              <p className="ecs-meta-label">CHAPTERS</p>
              <p className="ecs-meta-value">8 chapters</p>
            </div>
            <div className="ecs-meta-item">
              <p className="ecs-meta-label">READING TIME</p>
              <p className="ecs-meta-value">38 min read</p>
            </div>
            <div className="ecs-meta-item">
              <p className="ecs-meta-label">LAST UPDATED</p>
              <p className="ecs-meta-value">18 September 2026</p>
            </div>
            <div className="ecs-meta-item">
              <p className="ecs-meta-label">LEVEL</p>
              <p className="ecs-meta-value">Intermediate</p>
            </div>
          </div>
          <div className="ecs-hero-btns">
            <Link href="#ch-different" className="ecs-btn">
              <i className="fa-solid fa-book-open" aria-hidden="true" />
              Start reading
            </Link>
            <Link href="#ecs-checklists" className="ecs-btn-outline">
              Jump to the checklists
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="ecs-hero-img">
            <Image
              src="/images/ecs-hero.webp"
              alt="Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win"
              width={1792}
              height={1120}
              priority
            />
            <p className="ecs-hero-cap">
              The page that decides which product gets seen is usually the least-optimised page on
              the store.
            </p>
          </div>
        </div>
      </section>

      {/* Executive summary */}
      <section className="ecs-page section" id="ecs-summary">
        <div className="container">
          <div className="ecs-summary-card">
            <p className="ecs-plain-eyebrow">EXECUTIVE SUMMARY</p>
            <h2>The eCommerce SEO strategy this guide argues for, in five points</h2>
            <p className="ecs-summary-intro">
              Almost every eCommerce SEO problem we are asked to fix turns out to be one of five
              things, and none of them is a missing plugin. They are structural: the wrong pages
              exist, the right pages are empty, the platform is generating URLs nobody decided on,
              the catalogue is described in internal language, and the reporting cannot tell growth
              from brand demand. An eCommerce SEO strategy is the order in which you fix those
              five, not a list of tactics.
            </p>
            <ul className="ecs-summary-list">
              {summaryItems.map((item) => (
                <li key={item.slice(0, 24)}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="ecs-summary-close">
              The eight chapters below are the detail behind those five points, in the order we
              work through them when we take over organic search on a store.
            </p>
          </div>
        </div>
      </section>

      {/* Contents */}
      <section className="ecs-page section" id="ecs-contents">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-camera", text: "Contents" }}
            h2="Eight chapters"
            lead="Read it in order the first time. After that, the chapter index is the useful part. Together the eight chapters are a complete answer to how to do SEO for eCommerce website templates at catalogue scale, rather than a list of one-off fixes."
          />
          <div className="ecs-contents-grid">
            {contentsEntries.map((entry) => (
              <div className="ecs-contents-card" key={entry.num}>
                <p className="ecs-contents-num">{entry.num}</p>
                <h3>
                  <Link href={entry.anchor}>{entry.title}</Link>
                </h3>
                <p className="ecs-contents-desc">{entry.desc}</p>
                <p className="ecs-contents-time">{entry.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="ecs-page section" id="ecs-audience">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Who this guide is for"
            lead="Written for people who own organic performance on a store, whether or not they do the work themselves."
          />
          <div className="ecs-audience-grid">
            {audienceCards.map((card) => (
              <div className="ecs-audience-card" key={card.title}>
                <div className="ecs-audience-head">
                  <span className="ecs-audience-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="ecs-not-for">
            <p className="ecs-not-for-label">NOT WRITTEN FOR</p>
            <p>
              People looking for a plugin that does SEO. There is not one. The work in this guide
              is demand mapping, merchandising and catalogue data — most of it done by a person who
              understands the products.
            </p>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="ecs-page section" id="ecs-chapters">
        <div className="container">
          <div className="ecs-chapters-row">
            <div className="ecs-index">
              <div className="ecs-index-card">
                <p className="ecs-index-label">CHAPTERS</p>
                <ul>
                  {indexEntries.map((entry) => (
                    <li key={entry.num}>
                      <Link href={entry.anchor}>
                        <strong>{entry.num}</strong> {entry.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="ecs-chapters-col">
              {/* Chapter 01 */}
              <article className="ecs-chapter" id="ch-different">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 01</span>
                  <span className="ecs-chapter-time">4 min</span>
                </p>
                <h2>Why eCommerce SEO is a different discipline</h2>
                <p className="ecs-standfirst">
                  A store is a small number of templates producing thousands of URLs. That single
                  fact creates every problem in this guide. Why is SEO important for eCommerce in a
                  way it simply is not for a brochure site? Because one template decision either
                  earns or wastes demand across the whole catalogue at once — which is also why SEO
                  is important for eCommerce teams to own internally rather than rent by the hour.
                  The benefits of eCommerce SEO compound for the same reason: fix the category layer
                  once and every product beneath it inherits the gain.
                </p>
                <p>
                  Most SEO advice is written for sites with a few dozen pages that each say one
                  thing. A store is the opposite: a small number of templates generating thousands
                  of URLs, where the same product legitimately belongs in four places and the
                  platform will happily invent a fifth. The problems that follow are structural, and
                  they do not appear on a content site at all.
                </p>
                <div className="ecs-table-block">
                  <DivTable
                    head={["Problem", "Why it is specific to eCommerce", "Where it is handled"]}
                    rows={ch1Rows}
                  />
                </div>
                <p>
                  If your SEO plan does not name these five, it is a content plan with a search
                  label on it.
                </p>
                <Takeaway>
                  The blog is not where eCommerce SEO is won. It is a supporting asset. The
                  commercial demand lands on category pages, and that is where the work belongs.
                </Takeaway>
                <h3>The two questions worth asking first</h3>
                <Bullets items={ch1Questions} />
                <p>
                  Those two questions produce more revenue in the first quarter of an engagement
                  than any technical audit we have ever run. The technical work matters, but it
                  matters second, because a perfectly crawlable empty page is still an empty page.
                </p>
              </article>

              {/* Chapter 02 */}
              <article className="ecs-chapter" id="ch-demand">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 02</span>
                  <span className="ecs-chapter-time">5 min</span>
                </p>
                <h2>Demand mapping, not keyword lists</h2>
                <p className="ecs-standfirst">
                  The output of keyword work on a store is a set of pages that should exist, ranked
                  by the revenue behind them. Start with your eCommerce internal search data before
                  you open any keyword tool — the queries customers already type into your own site
                  search, and especially the ones returning no results, are the most reliable demand
                  signal you own and the only one your competitors cannot see.
                </p>
                <p>
                  Keyword research for a catalogue is not a list of terms with volumes next to
                  them. It is a map of how buyers describe what you sell, converted into a set of
                  pages that should exist, ranked by the revenue behind them. The deliverable is a
                  site structure, not a spreadsheet tab.
                </p>
                <h3>Start from the catalogue, not the tool</h3>
                <Steps items={ch2Steps} ordered />
                <Takeaway>
                  Search intent is decided by the results page, not by the words. The fastest way
                  to waste a quarter is to build a commercial page for a query that returns nine
                  explainers.
                </Takeaway>
                <h3>The three page types demand maps to</h3>
                <div className="ecs-table-block">
                  <DivTable
                    head={["Demand shape", "Page type it needs", "Example phrasing"]}
                    rows={ch2Rows}
                  />
                </div>
                <p>
                  The third row supports the first two. It should link into them deliberately
                  rather than sit in a blog archive on its own.
                </p>
                <p>
                  The most common output of this chapter is uncomfortable: a list of twenty to
                  forty pages the store should have and does not, most of them one level below the
                  categories in the main navigation. That list is the SEO plan for the next two
                  quarters.
                </p>
              </article>

              {/* Chapter 03 */}
              <article className="ecs-chapter" id="ch-architecture">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 03</span>
                  <span className="ecs-chapter-time">6 min</span>
                </p>
                <h2>Category architecture: the layer that earns</h2>
                <p className="ecs-standfirst">
                  Commercial demand lands on category pages. On most stores those are the thinnest
                  pages on the site.
                </p>
                <p>
                  The category layer is where commercial search demand lands and where most stores
                  have done the least work. A buyer searching a product type is not looking for one
                  product; they are looking for a shortlist, and the page that presents that
                  shortlist is the page the search engine is choosing between.
                </p>
                <div className="ecs-chapter-img">
                  <Image
                    src="/images/ecs-category.webp"
                    alt="Person comparing product options on an online store collection page"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                </div>
                <p>
                  The category page is a merchandising decision and a content decision at the same
                  time. Most stores make only the first.
                </p>
                <h3>What a category page actually needs</h3>
                <Bullets items={ch3Needs} />
                <Takeaway>
                  If you did only one thing from this guide, rebuild the top twenty category pages
                  by revenue against that list. It is the largest single source of upside on most
                  stores we take over.
                </Takeaway>
                <h3>Depth: how far down to build</h3>
                <p>
                  The temptation is to create a page for every attribute combination the catalogue
                  allows. The discipline is to create one only where three things are true at once:
                  there is demand, there is enough stock to make the page worth landing on, and
                  there is something genuinely different to say. Two out of three is not enough,
                  and a page that fails all three is crawl waste with a nice URL.
                </p>
                <div className="ecs-table-block">
                  <DivTable
                    head={["Level", "What it is", "Build it when"]}
                    rows={ch3Rows}
                  />
                </div>
                <p>
                  Most stores are missing the third row entirely and have accidentally published
                  thousands of the fifth.
                </p>
                <h3>Internal linking for eCommerce, in three directions</h3>
                <p>
                  Internal linking is the part of eCommerce SEO that costs nothing and is almost
                  always absent. Three directions matter, and only the first is usually present.
                  Done properly, internal linking eCommerce teams control entirely beats most of
                  what they pay for externally — and eCommerce internal linking is the one lever
                  that needs no approval, no budget and no vendor.
                </p>
                <Bullets items={ch3Linking} />
                <div className="ecs-expert">
                  <p className="ecs-expert-label">EXPERT VIEW</p>
                  <p className="ecs-expert-quote">
                    “When a store tells us its blog is not converting, the problem is almost always
                    that the blog is ranking for terms the category pages should own, and the
                    category pages are ranking for nothing at all.”
                  </p>
                  <p className="ecs-expert-attr">
                    <strong>Dazzle Commerce</strong> · Organic search team
                  </p>
                </div>
                <p>
                  Our article on why category pages are undervalued is the short version of this
                  chapter, with the reasoning behind it.
                </p>
                <div className="ecs-link-wrap">
                  <Link
                    href="/blog/category-pages-are-undervalued-in-ecommerce-seo/"
                    className="ecs-btn-outline"
                  >
                    Read the article
                  </Link>
                </div>
              </article>

              {/* Chapter 04 */}
              <article className="ecs-chapter" id="ch-facets">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 04</span>
                  <span className="ecs-chapter-time">5 min</span>
                </p>
                <h2>Faceted navigation and the indexation decision</h2>
                <p className="ecs-standfirst">
                  Filters are the biggest opportunity and the biggest crawl-waste risk on the same
                  site. Decide per facet, never globally. This is where technical SEO for
                  eCommerce stops being a crawl report and starts being an architecture decision:
                  which facet combinations are real demand, and which are infinite URL space. It is
                  also the one place where the platform itself can veto the decision for you — see{" "}
                  <Link href="/guides/comparisons/best-ecommerce-platform-for-seo/">
                    which eCommerce platform is best for SEO
                  </Link>{" "}
                  for what each one will and will not let you index.
                </p>
                <p>
                  Filtering is the feature that makes a large catalogue usable and the feature that
                  generates more indexable URLs than the rest of the site combined. Indexing all of
                  them and indexing none of them are both wrong, and both are common. The decision
                  is per facet, and it is a decision somebody has to actually make.
                </p>
                <h3>Three tests, applied per facet</h3>
                <Steps items={ch4Steps} ordered />
                <div className="ecs-table-block">
                  <DivTable
                    head={["Facet combination", "Index it?", "Why"]}
                    rows={ch4Rows}
                  />
                </div>
                <p>
                  Anything you do not index still needs a canonical and a crawl directive.
                  Undecided facets are where crawl budget quietly disappears.
                </p>
                <Takeaway>
                  A faceted page you decide to index should be treated as a real page: a written
                  heading, copy, a title tag and internal links. If it does not deserve that
                  effort, it does not deserve to be indexed.
                </Takeaway>
                <h3>Pagination, variants and the other duplicate sources</h3>
                <Bullets items={ch4Duplicates} />
                <p>
                  Platforms differ in how much of this you control. On a hosted platform the
                  prefixes and parameter behaviour are often fixed, which changes the tactics but
                  not the decision. Our{" "}
                  <Link href="/guides/shopify-seo/">Shopify SEO guide</Link> covers the
                  platform-specific version of this chapter in detail.
                </p>
              </article>

              {/* Chapter 05 */}
              <article className="ecs-chapter" id="ch-product">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 05</span>
                  <span className="ecs-chapter-time">5 min</span>
                </p>
                <h2>Product pages at catalogue scale</h2>
                <p className="ecs-standfirst">
                  You will not write four thousand descriptions. Rank by revenue, write at the
                  top, structure everything else.
                </p>
                <p>
                  Nobody is going to write four thousand original product descriptions, and
                  pretending otherwise is why product content projects stall in month two. The
                  workable approach is to rank the catalogue by revenue, write properly at the top,
                  structure everything else, and let the structure do the work at the tail.
                </p>
                <h3>Three tiers, three levels of effort</h3>
                <div className="ecs-table-block">
                  <DivTable
                    head={["Tier", "Share of catalogue", "Treatment"]}
                    rows={ch5Rows}
                  />
                </div>
                <p>
                  The order matters more than the ambition. Two hundred pages done properly beats
                  four thousand done badly, and it finishes.
                </p>
                <Takeaway>
                  Product attribute data is content. A complete, accurate specification table earns
                  more search visibility on a technical product than three paragraphs of adjectives.
                </Takeaway>
                <h3>What a product page has to carry</h3>
                <Bullets items={ch5Carry} />
                <p>
                  Our short guide on the nine product page elements that move conversion is the
                  on-page counterpart to this chapter.
                </p>
                <div className="ecs-link-wrap">
                  <Link
                    href="/blog/nine-product-page-elements-that-move-conversion/"
                    className="ecs-btn-outline"
                  >
                    Read the product page standard
                  </Link>
                </div>
              </article>

              {/* Chapter 06 */}
              <article className="ecs-chapter" id="ch-technical">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 06</span>
                  <span className="ecs-chapter-time">5 min</span>
                </p>
                <h2>eCommerce SEO best practices that actually matter at scale</h2>
                <p className="ecs-standfirst">
                  Five things matter at catalogue scale. The other 195 items in the audit are
                  findings, not work — which is the difference between eCommerce SEO best
                  practices and an audit tool’s output.
                </p>
                <p>
                  Technical SEO on a store is not a 200-item audit. Five things reliably matter at
                  catalogue scale, and the rest of the audit is usually a list of findings nobody
                  will ever action. Fix the five, then stop.
                </p>
                <div className="ecs-chapter-img">
                  <Image
                    src="/images/ecs-technical.webp"
                    alt="Laptop screen showing site code and crawl data during an eCommerce technical SEO review"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="ecs-chapter-cap">
                    Measure the templates that carry revenue, on the devices customers actually
                    use.
                  </p>
                </div>
                <h3>The five that matter</h3>
                <Steps items={ch6Steps} ordered />
                <Takeaway>
                  Technical problems on a store are almost always the theme, an app or the
                  platform’s defaults. They are rarely the thing your SEO tool ranked as critical.
                </Takeaway>
                <h3>Two that get forgotten</h3>
                <Bullets items={ch6Forgotten} />
                <p>
                  Review these quarterly rather than continuously. Technical SEO on a store is not
                  a monitoring exercise; it is a short list checked at a sensible cadence, with the
                  rest of the time spent on the category layer.
                </p>
              </article>

              {/* Chapter 07 */}
              <article className="ecs-chapter" id="ch-authority">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 07</span>
                  <span className="ecs-chapter-time">4 min</span>
                </p>
                <h2>Content, links and AI citation</h2>
                <p className="ecs-standfirst">
                  Supporting content should feed the category layer, not compete with it.
                  Increasingly it also decides whether assistants quote you.
                </p>
                <p>
                  Content and links are the supporting half of eCommerce SEO. They are not where
                  the commercial demand lands, but they are what makes a category page credible
                  enough to hold a position against retailers with more authority than you, and
                  they are increasingly what decides whether your products are cited in an AI
                  answer at all.
                </p>
                <h3>Content that supports a catalogue</h3>
                <Bullets items={ch7Content} />
                <Takeaway>
                  Every supporting article should name the category page it exists to support. If
                  it cannot, it is probably competing with one.
                </Takeaway>
                <h3>Links, honestly</h3>
                <p>
                  Most stores will not out-link a marketplace or a national retailer, and planning
                  as though you will is how budgets get wasted. What works is narrower: digital PR
                  around data you actually have, supplier and stockist relationships, category
                  expertise that specialist publications will cite, and product pages good enough
                  to be linked to on their own merits.
                </p>
                <h3>Being cited by AI assistants</h3>
                <p>
                  Assistants and AI overviews increasingly sit between the search and the store.
                  What gets quoted is structured, specific and verifiable: complete specifications,
                  clear pricing and availability, stated delivery and returns terms, and reviews
                  that read like people rather than marketing. The work overlaps almost entirely
                  with chapter five, which is the good news.
                </p>
                <p>
                  Our article on getting products cited by AI assistants covers what these
                  surfaces actually read and what they ignore.
                </p>
                <div className="ecs-link-wrap">
                  <Link
                    href="/blog/get-products-cited-by-ai-assistants/"
                    className="ecs-btn-outline"
                  >
                    Read the article
                  </Link>
                </div>
              </article>

              {/* Chapter 08 */}
              <article className="ecs-chapter" id="ch-measure">
                <p className="ecs-chapter-eyebrow">
                  <span>CHAPTER 08</span>
                  <span className="ecs-chapter-time">4 min</span>
                </p>
                <h2>Measuring eCommerce SEO honestly</h2>
                <p className="ecs-standfirst">
                  Brand demand lands in organic. Until you separate it, the report tells you
                  nothing about whether the work is working.
                </p>
                <p>
                  Organic search is the easiest channel to report dishonestly, because brand demand
                  created by every other channel lands in it. A store can run a flat non-branded
                  acquisition line for a year while the organic chart climbs, and nobody notices
                  until paid media is cut and the organic number falls with it.
                </p>
                <div className="ecs-chapter-img">
                  <Image
                    src="/images/ecs-measure.webp"
                    alt="Analytics dashboard open on a laptop showing organic landing page performance"
                    width={1536}
                    height={1024}
                    loading="lazy"
                  />
                  <p className="ecs-chapter-cap">
                    Report by template and by intent. Total organic sessions is the number that
                    hides the problem.
                  </p>
                </div>
                <h3>The four views worth building</h3>
                <div className="ecs-table-block">
                  <DivTable
                    head={["View", "Question it answers", "Cadence"]}
                    rows={ch8Rows}
                  />
                </div>
                <p>
                  A category page winning fifteen mid-tail terms matters more than a rank on one
                  head term, and only the first view shows it.
                </p>
                <Takeaway>
                  If branded and non-branded are not separated in your reporting, you cannot tell
                  growth from harvesting, and the SEO report will look healthy for as long as brand
                  demand holds up.
                </Takeaway>
                <h3>What to expect, and when</h3>
                <Bullets items={ch8Expect} />
                <p>
                  Give architecture work a full quarter before judging it. Crawling, re-indexing
                  and a complete demand cycle all have to happen before the number means anything,
                  and cutting the work at week six is the most reliable way to pay for all of the
                  cost and none of the return.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Worked examples */}
      <section className="ecs-page section" id="ecs-examples">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Worked examples" }}
            h2="Three decisions, before and after"
            lead="The three arguments that come up on almost every store we take organic search on."
          />
          <div className="ecs-examples-grid">
            {exampleCards.map((card) => (
              <div className="ecs-example-card" key={card.h3}>
                <p className="ecs-example-label">{card.label}</p>
                <h3>{card.h3}</h3>
                <div className="ecs-before-after">
                  <p className="ecs-example-pair">
                    <strong>Before</strong>
                    <br />
                    {card.before}
                  </p>
                  <p className="ecs-example-pair">
                    <strong>After</strong>
                    <br />
                    {card.after}
                  </p>
                </div>
                <p className="ecs-example-outcome">{card.outcome}</p>
              </div>
            ))}
          </div>
          <p className="ecs-section-footnote">
            Anonymised from stores we manage. The shapes recur; the specifics will not match your
            catalogue exactly.
          </p>
        </div>
      </section>

      {/* Checklists */}
      <section className="ecs-page section" id="ecs-checklists">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Take these with you" }}
            h2="Three checklists"
            lead="Written to be worked through rather than read. Nothing here needs a tool you do not already have."
          />
          <div className="ecs-checklist-grid">
            {checklistCards.map((card) => (
              <div className="ecs-checklist-card" key={card.h3}>
                <div className="ecs-checklist-head">
                  <span className="ecs-checklist-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <div className="ecs-checklist-text">
                    <h3>{card.h3}</h3>
                    <p className="ecs-checklist-sub">{card.sub}</p>
                  </div>
                </div>
                <ul className="ecs-checklist">
                  {card.items.map((item) => (
                    <li key={item}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="ecs-section-footnote">
            Copy these into your own tracker. There is no download form and no email wall.
          </p>
        </div>
      </section>

      {/* Frameworks */}
      <section className="ecs-page section" id="ecs-frameworks">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Frameworks" }}
            h2="Two frameworks worth keeping"
            lead="The two decisions that get reargued every quarter, written down so they stop being reargued."
          />
          <div className="ecs-frameworks">
            <div className="ecs-framework-card">
              <p className="ecs-framework-label">FRAMEWORK ONE</p>
              <h3>The page-should-exist test</h3>
              <p className="ecs-framework-intro">
                Before building any new category, sub-category or filtered page, run it against
                four tests. A page that fails any one of them is crawl waste with a nice URL,
                however good the volume looked.
              </p>
              <div className="ecs-table-block">
                <DivTable
                  head={["Test", "Pass condition", "If it fails"]}
                  rows={frameworkOneRows}
                />
                <p className="ecs-fw-note">
                  Four passes and the page earns a written heading, copy, a title tag and internal
                  links. Fewer than four and it earns a canonical.
                </p>
                <p className="ecs-framework-close">
                  The same test applies to faceted URLs. A filter you index is a page, and it
                  should be held to the same standard.
                </p>
              </div>
            </div>
            <div className="ecs-framework-card">
              <p className="ecs-framework-label">FRAMEWORK TWO</p>
              <h3>The eCommerce SEO priority order</h3>
              <p className="ecs-framework-intro">
                When everything is broken, the order matters more than the list. Each step assumes
                the one above it has cleared, because work at step five is wasted while step one is
                wrong.
              </p>
              <Steps items={frameworkTwoSteps} ordered />
              <p className="ecs-framework-close">
                International sits outside this order. If you are opening a market, settle the URL
                and hreflang model before step one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key takeaways */}
      <section className="ecs-page section" id="ecs-takeaways">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Key takeaways: eCommerce SEO tips worth keeping"
            lead="Eight sentences you could hand to somebody who is not going to read the guide. Treat them as eCommerce SEO tips with the reasoning removed rather than as a checklist — the reasoning is the part that stops you applying them to the wrong template."
          />
          <div className="ecs-takeaways-card">
            <ol className="ecs-steps">
              {takeawayItems.map((item, i) => (
                <div className="ecs-step" key={item.slice(0, 24)}>
                  <p className="ecs-step-num">{i + 1}</p>
                  <p className="ecs-step-text">{item}</p>
                </div>
              ))}
            </ol>
          </div>
          <p className="ecs-takeaways-close">
            If you want a single first action: open your top three category pages and read them as
            a customer who has never heard of you.
          </p>
        </div>
      </section>

      {/* Go deeper */}
      <section className="ecs-page section" id="ecs-services">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Go deeper" }}
            h2="Where this work sits in the practice"
            lead="Three services that pick up the chapters above."
          />
          <div className="ecs-services-grid">
            {serviceCards.map((card) => (
              <div className="ecs-service-card" key={card.title}>
                <div className="ecs-service-head">
                  <span className="ecs-service-icon">
                    <i className={`fa-solid ${card.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p>{card.desc}</p>
                <Link href={card.href} className="ecs-service-link">
                  Read more <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related guides */}
      <section className="ecs-page section" id="ecs-related">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Keep reading" }}
            h2="Related guides"
            lead="The rest of the guide library, all published in full."
          />
          <div className="ecs-related-grid">
            {relatedCards.map((card) => (
              <div className="ecs-related-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.w}
                  height={card.h}
                  className="ecs-related-img"
                  loading="lazy"
                />
                <div className="ecs-related-body">
                  <p className="ecs-related-time">{card.time}</p>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                  <p className="ecs-related-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="ecs-related-cta">
            <Link href="/guides/" className="ecs-btn-outline">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="ecs-page section final-cta-blue ecs-cta" id="ecs-cta">
        <div className="container">
          <h2>Want this run on your store rather than read about it?</h2>
          <p>
            Our organic search engagements open by mapping category demand against the pages you
            actually have, then rebuilding the layer that carries it.
          </p>
          <div className="ecs-cta-btns">
            <Link href="/contact/" className="ecs-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request an SEO review
            </Link>
            <Link href="/ecommerce-seo/" className="ecs-btn-ghost">
              How our SEO works
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Product feed quality decides more Google Shopping performance than bidding does. Here is what to fix, in what order, and how to measure it.";

export const metadata: Metadata = {
  title: "Feed Optimisation: Google Shopping Biggest Lever",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
    siteName: "Dazzle Commerce",
    title: "Feed Optimisation: Google Shopping Biggest Lever",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Feed Optimisation: Google Shopping Biggest Lever",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-why-the-feed-outranks-the-bid", "Feed over bid"],
  ["#art-the-order-to-fix-things-in", "The fix order"],
  ["#art-titles-are-the-highest-leverage-field", "Titles"],
  ["#art-the-attributes-people-skip", "Skipped attributes"],
  ["#art-supplemental-feeds-and-where-they-help", "Supplemental feeds"],
  ["#art-measuring-feed-work", "Measuring it"],
];

const PRIORITY_ROWS = [
  ["First", "Disapprovals and warnings", "Under 2% of active SKUs, and none in the top revenue decile"],
  ["Second", "Product identifiers", "GTIN, brand and MPN present and correct wherever they exist"],
  ["Third", "Titles", "Front-loaded with the words shoppers actually search"],
  ["Fourth", "Product type and category", "Your own taxonomy populated, not only the assigned one"],
  ["Fifth", "Attributes", "Size, colour, material, gender, age group, condition all filled"],
  ["Sixth", "Images", "The primary image showing the product clearly, no overlays or borders"],
  ["Seventh", "Availability and price sync", "Matching the site within the hour, not the day"],
];

const STATS = [
  ["70 chars", "that carry the title", "Everything important belongs before the truncation"],
  ["Under 2%", "disapproval rate", "And zero in your top revenue decile"],
  ["Custom labels", "for margin segmentation", "The field that makes campaign structure possible"],
];

const SERVICES = [
  {
    icon: "fa-bullseye",
    title: "eCommerce PPC & Paid Media",
    href: "/ecommerce-ppc/",
    copy: "Shopping, Performance Max and paid social run against margin rather than a blended ROAS target.",
  },
  {
    icon: "fa-diagram-project",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    copy: "Catalogue ownership, so feed fixes reach the source data instead of living in a patch.",
  },
  {
    icon: "fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    copy: "Feed generation, sync frequency and the integrations that keep price and stock honest.",
  },
];

const RELATED = [
  {
    cat: "Marketplaces",
    title: "How to Cut Amazon ACoS Without Losing Volume",
    href: "https://dazzlecommerce.com/blog/cut-amazon-acos-campaign-architecture/",
    copy: "The same principle on a different platform: structure decides more than bids do.",
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
  },
  {
    cat: "AI Search",
    title: "Getting Your Products Cited by ChatGPT, Gemini and Amazon Rufus",
    href: "https://dazzlecommerce.com/blog/get-products-cited-by-ai-assistants/",
    copy: "Complete attributes pay twice — in Shopping eligibility and in assistant answers.",
    img: "/images/blog-ai.webp",
    alt: "Hand holding a smartphone showing an AI assistant used to research product recommendations",
  },
  {
    cat: "Conversion",
    title: "Nine Product Page Elements That Move Conversion",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    copy: "What has to be true on the landing page for feed work to convert.",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artfeed-callout">
      <p className="artfeed-callout-label">{label}</p>
      <p className="artfeed-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artfeed-numbered">
      {items.map((item, i) => (
        <div className="artfeed-numbered-row" key={i}>
          <span className="artfeed-badge">{i + 1}</span>
          <p className="artfeed-body-text">{item}</p>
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
    <div className="artfeed-table">
      <div className="artfeed-tr artfeed-tr-head">
        <div className="artfeed-td artfeed-td-first">{head[0]}</div>
        <div className="artfeed-td artfeed-td-mid">{head[1]}</div>
        <div className="artfeed-td artfeed-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artfeed-tr${i % 2 === 1 ? " artfeed-tr-pale" : ""}${
            i === rows.length - 1 ? " artfeed-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artfeed-td artfeed-td-first artfeed-td-strong">{row[0]}</div>
          <div className="artfeed-td artfeed-td-mid">{row[1]}</div>
          <div className="artfeed-td artfeed-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artfeed-page">
      <section className="artfeed-hero" id="feed-hero">
        <div className="container artfeed-hero-inner">
          <p className="artfeed-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/ppc-paid-media/">PPC &amp; Paid Media</Link> &nbsp;›&nbsp;{" "}
            <span>Feed optimisation</span>
          </p>
          <div className="artfeed-pill-wrap">
            <Link className="artfeed-pill" href="/category/ppc-paid-media/">
              PPC &amp; Paid Media
            </Link>
          </div>
          <h1>Feed Optimisation Is the Highest-Leverage Work in Google Shopping</h1>
          <p className="artfeed-standfirst">
            In Shopping there is no keyword to bid on. The feed is the targeting. Which means
            the hours a team spends on bid strategies are usually worth less than the hours
            nobody is spending on titles, attributes and disapprovals.
          </p>
          <div className="artfeed-meta">
            <div className="artfeed-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artfeed-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artfeed-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artfeed-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artfeed-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artfeed-hero-media">
            <Image
              src="/images/tvv-flatlay.webp"
              alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artfeed-caption">
            In Shopping, the product data is the campaign. Everything else is a modifier.
          </p>
        </div>
      </section>

      <section className="artfeed-body" id="feed-body">
        <div className="container artfeed-body-row">
          <aside className="artfeed-toc-col">
            <div className="artfeed-toc">
              <p className="artfeed-toc-label">ON THIS PAGE</p>
              <ol className="artfeed-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artfeed-article">
            <p className="artfeed-body-text">
              Search advertising trained a generation of marketers to think in keywords and bids.
              Shopping does not work that way. There is no keyword list: the system decides which
              queries your product is eligible for by reading your product data, and then you bid
              on the result of a decision you did not make.
            </p>
            <p className="artfeed-body-text">
              That single structural difference is why feed work outperforms bid work so
              consistently. A better bid buys a better position for the queries you already
              match. A better feed changes which queries you match at all.
            </p>
            <Callout label="KEY TAKEAWAY">
              In Shopping, the feed is the targeting. If you have not changed the product data,
              you have not changed what you are competing for — only what you are paying for it.
            </Callout>

            <div className="artfeed-block" id="art-why-the-feed-outranks-the-bid">
              <h2>Why the feed outranks the bid</h2>
              <p className="artfeed-body-text">
                A product with an incomplete title is eligible for a narrower and less relevant
                set of queries. It gets fewer impressions, and the impressions it does get
                convert worse, which teaches the bidding system that the product is weak. The bid
                strategy then does exactly what you asked and spends less on it.
              </p>
              <p className="artfeed-body-text">
                This is why so many Shopping accounts have a long tail of products that quietly
                never spend. The bidding is not the problem; those products were never made
                eligible for anything worth showing up for.
              </p>
            </div>

            <div className="artfeed-block" id="art-the-order-to-fix-things-in">
              <h2>The order to fix things in</h2>
              <p className="artfeed-body-text">
                Feed work is unglamorous and effectively unbounded, so the order matters as much
                as the checklist. This is ours.
              </p>
              <div className="artfeed-table-wrap">
                <DivTable
                  head={["Priority", "Field or issue", "What good looks like"]}
                  rows={PRIORITY_ROWS}
                />
              </div>
              <p className="artfeed-body-text">
                Anything below the fifth row rarely pays before the four above it are clean. Most
                accounts we inherit are working on the sixth.
              </p>
            </div>

            <div className="artfeed-block" id="art-titles-are-the-highest-leverage-field">
              <h2>Titles are the highest-leverage field</h2>
              <p className="artfeed-body-text">
                If you only change one thing, change titles. They carry more weight than any
                other text field and they are usually inherited straight from the catalogue,
                where they were written for a merchandiser rather than a shopper.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>Put the attributes people search in the first seventy characters.</strong>{" "}
                    That is roughly what gets read and displayed. Brand, product, key attribute,
                    variant.
                  </>,
                  <>
                    <strong>Follow the category’s natural word order.</strong> Apparel searches
                    lead with brand and gender; parts and consumables lead with compatibility.
                    Match the pattern, do not invent one.
                  </>,
                  <>
                    <strong>Remove internal language.</strong> Season codes, warehouse references
                    and marketing adjectives take space from words with demand behind them.
                  </>,
                  <>
                    <strong>
                      Include the variant in the title, not only the attribute field.
                    </strong>{" "}
                    “Blue, size 10” matching the query exactly does real work.
                  </>,
                  <>
                    <strong>Do not keyword-stuff.</strong> Padding a title with loosely related
                    terms buys unqualified clicks, which is worse than fewer clicks.
                  </>,
                ]}
              />
              <div className="artfeed-figure">
                <Image
                  src="/images/gdx-feed.webp"
                  alt="Workspace with a laptop, camera and product materials used to prepare catalogue data"
                  width={1600}
                  height={1028}
                />
              </div>
              <p className="artfeed-body-text">
                Feed work is catalogue work. It usually belongs to whoever owns product data, not
                to whoever owns the ad account.
              </p>
            </div>

            <div className="artfeed-block" id="art-the-attributes-people-skip">
              <h2>The attributes people skip</h2>
              <ul className="artfeed-bullets">
                <li>
                  <strong>Product type</strong> — your own taxonomy, which is the strongest
                  signal you fully control and the one most often left empty.
                </li>
                <li>
                  <strong>Gender and age group</strong> — not just apparel. Getting these wrong
                  quietly removes you from filtered results.
                </li>
                <li>
                  <strong>Material and pattern</strong> — high-intent refinements that map
                  directly to how people narrow a search.
                </li>
                <li>
                  <strong>Shipping and delivery data</strong> — affects how your listing
                  displays, which affects click-through before anything else does.
                </li>
                <li>
                  <strong>Custom labels</strong> — not a ranking signal at all, but the only sane
                  way to segment campaigns by margin, season or stock depth.
                </li>
              </ul>
              <div className="artfeed-stats-wrap">
                <div className="artfeed-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artfeed-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artfeed-stat-label">{label}</p>
                      <p className="artfeed-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artfeed-caption">
                  Working thresholds we apply on the accounts we manage rather than published
                  platform benchmarks.
                </p>
              </div>
            </div>

            <div className="artfeed-block" id="art-supplemental-feeds-and-where-they-help">
              <h2>Supplemental feeds and where they help</h2>
              <p className="artfeed-body-text">
                A supplemental feed lets you fix data without touching the platform that
                generates the primary one. That is a genuine unlock when catalogue changes need a
                release cycle, and a genuine liability when it becomes the only place the truth
                lives.
              </p>
              <Numbered
                items={[
                  "Use them for testing. Title formats, custom labels and promotional attributes can be trialled without a catalogue migration.",
                  "Use them for margin data the storefront does not hold, so campaign segmentation can reflect profit rather than price.",
                  "Do not use them as a permanent patch for broken source data. Every fix that lives only in a supplemental feed is a fix that never reaches your site, your marketplaces or your other channels.",
                ]}
              />
              <div className="artfeed-expert">
                <p className="artfeed-expert-label">EXPERT VIEW</p>
                <p className="artfeed-expert-quote">
                  “We have never audited a Shopping account where the bidding was the binding
                  constraint. Not once. It is always the data underneath it.”
                </p>
                <p className="artfeed-expert-attr">
                  <strong>Dazzle Commerce</strong> · Paid media team
                </p>
              </div>
              <div className="artfeed-strip">
                <p className="artfeed-strip-text">
                  Feed work sits between the ad account and the catalogue, which is why it so
                  often belongs to nobody. It is one of the things our paid media and management
                  teams own jointly.
                </p>
                <Link className="artfeed-btn-outline" href="/ecommerce-ppc/">
                  How our PPC programme works
                </Link>
              </div>
            </div>

            <div className="artfeed-block" id="art-measuring-feed-work">
              <h2>Measuring feed work</h2>
              <p className="artfeed-body-text">
                Feed improvements are easy to lose inside a campaign result. Three things keep
                the measurement clean:
              </p>
              <ul className="artfeed-bullets">
                <li>
                  <strong>Track impression share and eligible SKU count first.</strong> Those
                  move before revenue does, and they move because of the feed rather than the
                  bid.
                </li>
                <li>
                  <strong>Freeze the bid strategy while you change the data.</strong> Changing
                  both at once produces a result nobody can attribute.
                </li>
                <li>
                  <strong>Watch the long tail, not the top sellers.</strong> Feed work mostly
                  rescues products that were never spending. That shows up as breadth, not as a
                  better ROAS on your best SKU.
                </li>
              </ul>
              <Callout label="THE NUMBER TO CHECK FIRST">
                Before the next bid experiment, count how many active SKUs received zero
                impressions last month. That number is usually the whole opportunity, and no bid
                change will touch it.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artfeed-deeper" id="feed-resources">
        <div className="container">
          <div className="artfeed-head">
            <p className="artfeed-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artfeed-head-lead">
              Three services that keep a product feed clean enough to compete on.
            </p>
          </div>
          <div className="artfeed-service-grid">
            {SERVICES.map((s) => (
              <div className="artfeed-service-card" key={s.title}>
                <div className="artfeed-service-top">
                  <span className="artfeed-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artfeed-service-copy">{s.copy}</p>
                <p className="artfeed-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artfeed-author" id="feed-author">
        <div className="container">
          <div className="artfeed-author-card">
            <div className="artfeed-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artfeed-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artfeed-author-text">
              <p className="artfeed-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artfeed-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artfeed-author-bio">
                Dazzle Commerce runs paid media alongside catalogue management, which is the only
                sensible way to work on Shopping: the feed sits between the two. This is the
                order we fix things in when we inherit an account.
              </p>
              <div className="artfeed-author-pills">
                <Link className="artfeed-author-pill" href="/ecommerce-ppc/">
                  eCommerce PPC
                </Link>
                <Link className="artfeed-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artfeed-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artfeed-related" id="feed-related">
        <div className="container">
          <div className="artfeed-head">
            <p className="artfeed-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artfeed-head-lead">
              More from the paid media and catalogue side of the practice.
            </p>
          </div>
          <div className="artfeed-related-grid">
            {RELATED.map((r) => (
              <div className="artfeed-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artfeed-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artfeed-related-btn">
            <Link className="artfeed-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artfeed-cta">
        <div className="container">
          <div className="artfeed-cta-panel">
            <h2>Want your feed audited before your next bid change?</h2>
            <p className="artfeed-cta-lead">
              We will run your feed against the same checks we use on client catalogues and send
              you the disapprovals, gaps and title problems in priority order.
            </p>
            <div className="artfeed-cta-btns">
              <Link className="artfeed-btn-white" href="/ecommerce-audit/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a feed audit
              </Link>
              <Link className="artfeed-btn-ghost" href="/ecommerce-ppc/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How our PPC works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

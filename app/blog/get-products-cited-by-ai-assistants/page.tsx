import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "How AI assistants pick which products to cite, and the structured data, content and review signals that make a catalogue quotable.";

export const metadata: Metadata = {
  title: "Getting Products Cited by ChatGPT, Gemini and Rufus",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/get-products-cited-by-ai-assistants/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/get-products-cited-by-ai-assistants/",
    siteName: "Dazzle Commerce",
    title: "Getting Products Cited by ChatGPT, Gemini and Rufus",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Getting Products Cited by ChatGPT, Gemini and Rufus",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-how-assistants-choose-what-to-cite", "How citation works"],
  ["#art-structured-data-is-the-entry-ticket-not-the-strategy", "Structured data"],
  ["#art-write-the-sentence-you-want-quoted", "Write the quotable line"],
  ["#art-reviews-and-the-specificity-problem", "Reviews"],
  ["#art-amazon-rufus-is-a-different-game", "Rufus is different"],
  ["#art-what-to-measure-when-there-are-no-rankings", "What to measure"],
];

const SIGNAL_ROWS = [
  ["Product identifiers", "Lets a system match your item to the same item elsewhere", "Product markup and every feed"],
  ["Price and availability", "Assistants avoid quoting facts that go stale", "Product markup, kept in sync"],
  ["Specification attributes", "The raw material of a comparison answer", "A real table, not prose or an image"],
  ["Review data", "Supports the judgement part of an answer", "Review markup plus visible reviews"],
  ["Breadcrumb and category", "Establishes what kind of thing this is", "Breadcrumb markup on every template"],
];

const STATS = [
  ["One place", "per fact", "Specifications reconstructed from three places rarely get quoted"],
  ["Same fact", "across every channel", "Site, feeds and marketplace listings should agree exactly"],
  ["First sentence", "answers the question", "Content that builds to its point loses the point"],
];

const SERVICES = [
  {
    icon: "fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    copy: "Structured data, category architecture and content built around the questions people actually ask.",
  },
  {
    icon: "fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    copy: "Product copy and comparison content written to answer a question in its first sentence.",
  },
  {
    icon: "fa-box-open",
    title: "Amazon Account Management",
    href: "/amazon-agency/",
    copy: "Listing attributes, A+ content and review programmes on the surface where Rufus is reading.",
  },
];

const RELATED = [
  {
    cat: "eCommerce SEO",
    title: "Category Pages Are the Most Undervalued Asset in eCommerce SEO",
    href: "https://dazzlecommerce.com/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    copy: "The page layer that carries commercial demand in ordinary search as well as assistant answers.",
    img: "/images/artcat-hero.webp",
    alt: "Laptop showing a search engine results page used to research category page demand",
  },
  {
    cat: "PPC & Paid Media",
    title: "Feed Optimisation Is the Highest-Leverage Work in Google Shopping",
    href: "https://dazzlecommerce.com/blog/feed-optimisation-google-shopping/",
    copy: "The same attribute completeness problem, measured in wasted ad spend.",
    img: "/images/tvv-flatlay.webp",
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
  },
  {
    cat: "Conversion",
    title: "Nine Product Page Elements That Move Conversion",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    copy: "Complete specifications help shoppers and machines for exactly the same reason.",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artai-callout">
      <p className="artai-callout-label">{label}</p>
      <p className="artai-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artai-numbered">
      {items.map((item, i) => (
        <div className="artai-numbered-row" key={i}>
          <span className="artai-badge">{i + 1}</span>
          <p className="artai-body-text">{item}</p>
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
    <div className="artai-table">
      <div className="artai-tr artai-tr-head">
        <div className="artai-td artai-td-first">{head[0]}</div>
        <div className="artai-td artai-td-mid">{head[1]}</div>
        <div className="artai-td artai-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artai-tr${i % 2 === 1 ? " artai-tr-pale" : ""}${
            i === rows.length - 1 ? " artai-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artai-td artai-td-first artai-td-strong">{row[0]}</div>
          <div className="artai-td artai-td-mid">{row[1]}</div>
          <div className="artai-td artai-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artai-page">
      <section className="artai-hero" id="ai-hero">
        <div className="container artai-hero-inner">
          <p className="artai-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/ai-search/">AI Search</Link> &nbsp;›&nbsp;{" "}
            <span>Getting products cited</span>
          </p>
          <div className="artai-pill-wrap">
            <Link className="artai-pill" href="/category/ai-search/">
              AI Search
            </Link>
          </div>
          <h1>Getting Your Products Cited by ChatGPT, Gemini and Amazon Rufus</h1>
          <p className="artai-standfirst">
            Assistants do not rank pages, they assemble answers. That changes what a catalogue
            has to be good at: not winning a position, but being the most quotable source of a
            specific fact. Here is what that looks like in practice, and what it does not.
          </p>
          <div className="artai-meta">
            <div className="artai-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artai-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artai-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artai-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artai-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artai-hero-media">
            <Image
              src="/images/blog-ai.webp"
              alt="Hand holding a smartphone showing an AI assistant used to research product recommendations"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artai-caption">
            Assistants answer in sentences. The question is whose sentence gets used.
          </p>
        </div>
      </section>

      <section className="artai-body" id="ai-body">
        <div className="container artai-body-row">
          <aside className="artai-toc-col">
            <div className="artai-toc">
              <p className="artai-toc-label">ON THIS PAGE</p>
              <ol className="artai-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artai-article">
            <p className="artai-body-text">
              The honest starting position: nobody outside these companies knows exactly how an
              assistant picks its sources, the systems change frequently, and anyone selling
              certainty about it is selling something. What is observable is the shape of the
              problem, and the shape has not changed much.
            </p>
            <p className="artai-body-text">
              An assistant is trying to answer a question in a paragraph. To do that it needs
              facts it can state without hedging, attributed to a source it can defend. A
              catalogue that supplies clean, specific, verifiable facts is easier to quote than
              one that supplies adjectives.
            </p>
            <Callout label="KEY TAKEAWAY">
              Search asked: is this page relevant? An assistant asks: can I safely say this
              sentence, and who do I credit for it? Optimise for the second question.
            </Callout>

            <div className="artai-block" id="art-how-assistants-choose-what-to-cite">
              <h2>How assistants choose what to cite</h2>
              <p className="artai-body-text">
                Across the surfaces we watch, four things consistently separate a cited source
                from an ignored one.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>The fact is stated plainly and in one place.</strong> A specification
                    split across a tab, an image and a PDF is three facts an assistant has to
                    reconstruct. One table is one fact it can lift.
                  </>,
                  <>
                    <strong>The claim is specific enough to be checkable.</strong> “Water resistant
                    to 50 metres” can be quoted. “Built to handle whatever you throw at it”
                    cannot.
                  </>,
                  <>
                    <strong>The source is corroborated elsewhere.</strong> The same specification
                    appearing on your site, your marketplace listings and your retail partners
                    reads as a fact. Appearing once reads as a claim.
                  </>,
                  <>
                    <strong>The page is reachable and parseable.</strong> Content that only exists
                    after a click, a script or an interaction may as well not exist for a system
                    reading the page.
                  </>,
                ]}
              />
            </div>

            <div
              className="artai-block"
              id="art-structured-data-is-the-entry-ticket-not-the-strategy"
            >
              <h2>Structured data is the entry ticket, not the strategy</h2>
              <p className="artai-body-text">
                Markup does not persuade anything to cite you. It removes the ambiguity that stops
                you being cited. Get it complete and consistent, then stop thinking about it.
              </p>
              <div className="artai-table-wrap">
                <DivTable
                  head={["Signal", "Why it matters", "Where it belongs"]}
                  rows={SIGNAL_ROWS}
                />
              </div>
              <p className="artai-body-text">
                Consistency across your site, your feeds and your marketplace listings matters
                more than any single implementation detail.
              </p>
            </div>

            <div className="artai-block" id="art-write-the-sentence-you-want-quoted">
              <h2>Write the sentence you want quoted</h2>
              <p className="artai-body-text">
                This is the part most teams skip. If you want to be the source for “which of
                these is best for narrow feet”, somewhere on your site there has to be a clear
                sentence that answers it. Four habits get you there:
              </p>
              <ul className="artai-bullets">
                <li>
                  <strong>Answer the question in the first sentence.</strong> Then explain.
                  Content that builds to its point is content whose point gets missed.
                </li>
                <li>
                  <strong>Use the customer’s words for the attribute.</strong> “Runs narrow” is
                  quotable. “Anatomically contoured last” is not.
                </li>
                <li>
                  <strong>Put comparisons in a table.</strong> Comparison questions are among the
                  most common asked of assistants, and a table is the easiest thing in the world
                  to read.
                </li>
                <li>
                  <strong>State the limits too.</strong> “Not suitable for wide feet” makes the
                  rest of the page more credible, not less, and it is exactly the sort of
                  qualifier an assistant looks for.
                </li>
              </ul>
              <div className="artai-figure">
                <Image
                  src="/images/resx-ai.webp"
                  alt="Smartphone displaying an AI chat assistant resting on a book about artificial intelligence"
                  width={1600}
                  height={1028}
                />
              </div>
              <p className="artai-body-text">
                The practical test: could someone answer a shopper’s question by quoting one
                sentence from your page, without needing to interpret it?
              </p>
            </div>

            <div className="artai-block" id="art-reviews-and-the-specificity-problem">
              <h2>Reviews and the specificity problem</h2>
              <p className="artai-body-text">
                Star averages are almost useless to an assistant. What it can use is a review that
                names a situation: a runner with a wide foot, a kitchen with limited counter
                depth, a first-time buyer. Review volume without specificity is noise; a smaller
                set of detailed reviews is a richer source.
              </p>
              <div className="artai-stats-wrap">
                <div className="artai-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artai-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artai-stat-label">{label}</p>
                      <p className="artai-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artai-caption">
                  Working principles from our own catalogue and content work rather than published
                  research.
                </p>
              </div>
              <p className="artai-body-text">
                The practical move is to change what you ask for in post-purchase review requests.
                Asking “how did you use it and who would you recommend it to?” produces materially
                more useful text than asking for a rating.
              </p>
            </div>

            <div className="artai-block" id="art-amazon-rufus-is-a-different-game">
              <h2>Amazon Rufus is a different game</h2>
              <p className="artai-body-text">
                On Amazon the assistant is reading your listing, your A+ content, your attributes
                and your reviews — a closed set you control almost entirely. That makes it the
                most tractable of these surfaces.
              </p>
              <Numbered
                items={[
                  "Fill every applicable attribute in the listing back end, including the ones that do not display. They are still structured facts about the product.",
                  "Write bullets that answer use-case questions rather than restating features. “Fits standard 60cm cabinets” beats “compact design”.",
                  "Treat the customer questions section as content. It is a direct record of what shoppers ask, and answering it well feeds the same system.",
                ]}
              />
              <div className="artai-expert">
                <p className="artai-expert-label">EXPERT VIEW</p>
                <p className="artai-expert-quote">
                  “The work that makes a catalogue quotable is the same work that makes it clear.
                  We have not yet found an assistant optimisation that was not also a plain
                  improvement to the page.”
                </p>
                <p className="artai-expert-attr">
                  <strong>Dazzle Commerce</strong> · Organic search team
                </p>
              </div>
              <div className="artai-strip">
                <p className="artai-strip-text">
                  Catalogue consistency across site, feeds and marketplaces is a substantial piece
                  of work. It is one of the things our SEO and marketplace teams do jointly.
                </p>
                <Link className="artai-btn-outline" href="/ecommerce-seo/">
                  How our SEO programme works
                </Link>
              </div>
            </div>

            <div className="artai-block" id="art-what-to-measure-when-there-are-no-rankings">
              <h2>What to measure when there are no rankings</h2>
              <p className="artai-body-text">
                There is no rank tracker for this yet, and the reporting is genuinely immature.
                Three things are worth watching anyway:
              </p>
              <ul className="artai-bullets">
                <li>
                  <strong>Referral traffic from assistant surfaces.</strong> Small volumes, but
                  the trend and the landing pages tell you what is being cited.
                </li>
                <li>
                  <strong>Manual spot checks on your top twenty questions.</strong> Ask them,
                  monthly, and record who gets cited. Unglamorous, and currently the most reliable
                  signal available.
                </li>
                <li>
                  <strong>Catalogue consistency as a leading indicator.</strong> Percentage of SKUs
                  with complete attributes across every channel is measurable today and moves
                  before anything else does.
                </li>
              </ul>
              <Callout label="A SENSIBLE POSITION FOR NOW">
                Do not rebuild a content strategy around this yet. Do make your specifications
                complete, consistent and quotable — that work pays in ordinary search regardless
                of what assistants do next.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artai-deeper" id="ai-resources">
        <div className="container">
          <div className="artai-head">
            <p className="artai-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artai-head-lead">
              Three services that make a catalogue clear enough to be quoted.
            </p>
          </div>
          <div className="artai-service-grid">
            {SERVICES.map((s) => (
              <div className="artai-service-card" key={s.title}>
                <div className="artai-service-top">
                  <span className="artai-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artai-service-copy">{s.copy}</p>
                <p className="artai-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artai-author" id="ai-author">
        <div className="container">
          <div className="artai-author-card">
            <div className="artai-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artai-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artai-author-text">
              <p className="artai-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artai-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artai-author-bio">
                Dazzle Commerce runs organic search and marketplace content programmes for
                eCommerce brands. This piece reflects how we are currently adapting catalogue and
                content work for assistant-led discovery, and where we think the honest limits of
                that work sit.
              </p>
              <div className="artai-author-pills">
                <Link className="artai-author-pill" href="/ecommerce-seo/">
                  eCommerce SEO
                </Link>
                <Link className="artai-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artai-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artai-related" id="ai-related">
        <div className="container">
          <div className="artai-head">
            <p className="artai-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artai-head-lead">
              More from the organic search and catalogue side of the practice.
            </p>
          </div>
          <div className="artai-related-grid">
            {RELATED.map((r) => (
              <div className="artai-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artai-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artai-related-btn">
            <Link className="artai-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artai-cta">
        <div className="container">
          <div className="artai-cta-panel">
            <h2>Want to know how your catalogue reads to an assistant?</h2>
            <p className="artai-cta-lead">
              We will run your top categories through the same checks we use on client catalogues
              and show you where the answers come from instead.
            </p>
            <div className="artai-cta-btns">
              <Link className="artai-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a catalogue check
              </Link>
              <Link className="artai-btn-ghost" href="/ecommerce-seo/">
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

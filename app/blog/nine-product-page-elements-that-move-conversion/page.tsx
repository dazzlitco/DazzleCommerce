import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Nine product page elements that reliably move conversion, four that rarely do, and how to tell which group a change belongs in before you build it.";

export const metadata: Metadata = {
  title: "Nine Product Page Elements That Move Conversion",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    siteName: "Dazzle Commerce",
    title: "Nine Product Page Elements That Move Conversion",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nine Product Page Elements That Move Conversion",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-the-test-for-whether-an-element-belongs-on-the-list", "The test"],
  ["#art-the-nine-that-move-conversion", "The nine that work"],
  ["#art-the-four-that-rarely-do", "The four that do not"],
  ["#art-above-the-fold-is-a-budget-not-a-location", "Above the fold"],
  ["#art-sequencing-the-work", "Sequencing the work"],
  ["#art-measuring-it-honestly", "Measuring it honestly"],
];

const SEQ_ROWS = [
  ["First", "Delivery date and cost above the fold", "Low — usually a template change and a data source"],
  ["Second", "Specification completeness on the top 20 SKUs", "Medium — catalogue work rather than development"],
  ["Third", "Variant availability shown inline", "Medium — theme and inventory feed"],
  ["Fourth", "Mobile template speed on the product page", "Higher — but it compounds across every other change"],
];

const STATS = [
  ["Top 20", "SKUs by revenue", "Where a product page programme should always start"],
  ["1 objection", "per element", "If you cannot name it, it is not a conversion change"],
  ["Mid-range", "phone, real network", "The only speed measurement that reflects your traffic"],
];

const SERVICES: {
  icon: string;
  title: string;
  href: string;
  copy: React.ReactNode;
}[] = [
  {
    icon: "fa-chart-line",
    title: "Conversion Rate Optimisation",
    href: "/conversion-rate-optimization/",
    copy: "Research, page standards and a testing programme run against revenue rather than clicks.",
  },
  {
    icon: "fa-camera",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    copy: (
      <>
        <Link href="/ecommerce-product-photography/">Product photography</Link>, video and copy
        built to answer objections rather than fill space.
      </>
    ),
  },
  {
    icon: "fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    copy: "Theme and template work, including the speed improvements the nine elements depend on.",
  },
];

const RELATED = [
  {
    cat: "Operations",
    title: "The 12-Point eCommerce Growth Assessment",
    href: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    copy: "The audit sequence that decides whether product pages are actually your binding constraint.",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
  {
    cat: "Retention",
    title: "The Abandoned Cart Flow Structure That Recovers 12 to 18%",
    href: "https://dazzlecommerce.com/blog/abandoned-cart-flow-structure/",
    copy: "What to do about the visitors who add to cart and leave anyway.",
    img: "/images/tvd-checkout.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
  },
  {
    cat: "eCommerce SEO",
    title: "Category Pages Are the Most Undervalued Asset in eCommerce SEO",
    href: "https://dazzlecommerce.com/blog/category-pages-are-undervalued-in-ecommerce-seo/",
    copy: "The page type that sends qualified traffic to the product pages you just fixed.",
    img: "/images/artcat-hero.webp",
    alt: "Laptop showing a search engine results page used to research category page demand",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artnine-callout">
      <p className="artnine-callout-label">{label}</p>
      <p className="artnine-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artnine-numbered">
      {items.map((item, i) => (
        <div className="artnine-numbered-row" key={i}>
          <span className="artnine-badge">{i + 1}</span>
          <p className="artnine-body-text">{item}</p>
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
    <div className="artnine-table">
      <div className="artnine-tr artnine-tr-head">
        <div className="artnine-td artnine-td-first">{head[0]}</div>
        <div className="artnine-td artnine-td-mid">{head[1]}</div>
        <div className="artnine-td artnine-td-mid">{head[2]}</div>
      </div>
      {rows.map((row, i) => (
        <div
          className={`artnine-tr${i % 2 === 1 ? " artnine-tr-pale" : ""}${
            i === rows.length - 1 ? " artnine-tr-last" : ""
          }`}
          key={row[0]}
        >
          <div className="artnine-td artnine-td-first artnine-td-strong">{row[0]}</div>
          <div className="artnine-td artnine-td-mid">{row[1]}</div>
          <div className="artnine-td artnine-td-mid">{row[2]}</div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artnine-page">
      <section className="artnine-hero" id="pdp-hero">
        <div className="container artnine-hero-inner">
          <p className="artnine-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/cro/">Conversion Optimization</Link> &nbsp;›&nbsp;{" "}
            <span>Product page elements</span>
          </p>
          <div className="artnine-pill-wrap">
            <Link className="artnine-pill" href="/category/cro/">
              Conversion Optimization
            </Link>
          </div>
          <h1>Nine Product Page Elements That Move Conversion (and Four That Do Not)</h1>
          <p className="artnine-standfirst">
            Product page advice is mostly a list of things other people have tried. This is the
            shorter version: the nine elements that reliably move conversion across the
            catalogues we manage, the four that almost never do, and a test for telling which
            group a proposed change belongs in before you build it.
          </p>
          <div className="artnine-meta">
            <div className="artnine-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artnine-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artnine-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artnine-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artnine-meta-text">
              <strong>Reading time</strong>
              <br />8 min read
            </p>
          </div>
          <div className="artnine-hero-media">
            <Image
              src="/images/gdx-pdp.webp"
              alt="Shopper comparing product details on a laptop while browsing an online store"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artnine-caption">
            A product page has one job: remove the reason the visitor was about to leave.
          </p>
        </div>
      </section>

      <section className="artnine-body" id="pdp-body">
        <div className="container artnine-body-row">
          <aside className="artnine-toc-col">
            <div className="artnine-toc">
              <p className="artnine-toc-label">ON THIS PAGE</p>
              <ol className="artnine-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artnine-article">
            <p className="artnine-body-text">
              Most product page advice is a list of things somebody once tried. It is rarely
              wrong, but it is undifferentiated: the sticky add-to-cart bar sits in the same
              paragraph as the returns policy, as though they carry the same weight. They do
              not.
            </p>
            <p className="artnine-body-text">
              The elements that move conversion have one thing in common. They answer a question
              the visitor was about to leave over. Everything else — and there is a great deal
              of it — is decoration that tests flat and costs a sprint.
            </p>
            <Callout label="KEY TAKEAWAY">
              A product page has one job: remove the specific reason this visitor was about to
              leave. If a proposed change does not remove a reason, it is not a conversion
              change.
            </Callout>

            <div
              className="artnine-block"
              id="art-the-test-for-whether-an-element-belongs-on-the-list"
            >
              <h2>The test for whether an element belongs on the list</h2>
              <p className="artnine-body-text">
                Before building anything, write down the objection it answers. If you cannot
                name one in a sentence, the change belongs in the brand backlog rather than the
                conversion one. Three questions separate them cleanly:
              </p>
              <ul className="artnine-bullets">
                <li>
                  <strong>What does this visitor not yet know?</strong> Size, fit, materials,
                  compatibility, timing, total cost. Uncertainty loses the sale, not aesthetics.
                </li>
                <li>
                  <strong>What are they comparing you against?</strong> On a marketplace it is
                  the listing beside yours. On your own site it is the tab they opened before
                  this one.
                </li>
                <li>
                  <strong>What would make them buy now rather than later?</strong> Not urgency
                  theatre — real reasons like stock, a delivery cut-off, or a bundle that is
                  only worth it together.
                </li>
              </ul>
            </div>

            <div className="artnine-block" id="art-the-nine-that-move-conversion">
              <h2>The nine that move conversion</h2>
              <p className="artnine-body-text">
                In rough order of how often each turns out to be the constraint on the
                catalogues we take over.
              </p>
              <Numbered
                items={[
                  <>
                    <strong>Delivery promise with a date, above the fold.</strong> Not “fast
                    shipping” — an actual date, and the cost that comes with it. Unknown
                    delivery timing is the most common reason a considered purchase gets
                    deferred.
                  </>,
                  <>
                    <strong>Photography that answers scale and context.</strong> A product on
                    white tells the visitor nothing about size. One in-use image and one with a
                    familiar object for scale do more than a fourth studio angle.
                  </>,
                  <>
                    <strong>A specification block that is actually complete.</strong> Dimensions,
                    materials, weight, compatibility, what is in the box. Incomplete specs push
                    the visitor to a search engine, and they rarely come back.
                  </>,
                  <>
                    <strong>Reviews with the useful ones surfaced.</strong> Volume matters less
                    than whether a visitor can find a review from someone with their problem.
                    Filtering by attribute beats a higher star average.
                  </>,
                  <>
                    <strong>Variant selection that shows availability inline.</strong> Choosing a
                    size only to discover it is out of stock is the most avoidable abandonment
                    on the page.
                  </>,
                  <>
                    <strong>Returns and warranty stated in plain words.</strong> One sentence
                    near the buy box, not a link to a policy page. The point is removing risk,
                    not documenting it.
                  </>,
                  <>
                    <strong>A persistent add-to-cart on mobile.</strong> On long pages the
                    decision moment and the button need to be in the same place. This is the
                    one layout change that reliably pays.
                  </>,
                  <>
                    <strong>Cross-sells that complete the job.</strong> Blades for the razor,
                    filters for the machine, the cable it does not come with.
                    Related-but-competing products distract; completing products help.
                  </>,
                  <>
                    <strong>Page speed on the template, measured on a mid-range phone.</strong>{" "}
                    Not the home page. The product template, on the device your traffic actually
                    uses, on the network they actually have.
                  </>,
                ]}
              />
              <div className="artnine-stats-wrap">
                <div className="artnine-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artnine-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artnine-stat-label">{label}</p>
                      <p className="artnine-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artnine-caption">
                  A deliberately small set of rules. Most catalogues do not need more tests; they
                  need the first nine done properly on the pages that carry the revenue.
                </p>
              </div>
            </div>

            <div className="artnine-block" id="art-the-four-that-rarely-do">
              <h2>The four that rarely do</h2>
              <Numbered
                items={[
                  <>
                    <strong>Countdown timers and low-stock counters that are not real.</strong>{" "}
                    They test well once, decay quickly, and cost trust with exactly the repeat
                    customers you need most.
                  </>,
                  <>
                    <strong>Long-form brand storytelling on the product page.</strong> It belongs
                    on the About page and in the post-purchase sequence. Here it sits between
                    the visitor and the specification they came for.
                  </>,
                  <>
                    <strong>Video that autoplays and cannot be scrubbed.</strong> Product video
                    works when it answers a question on demand. As an unskippable header it
                    mostly costs page weight.
                  </>,
                  <>
                    <strong>Another trust badge.</strong> Past the first two, badges are
                    decoration. If payment security is genuinely the objection, the fix is the
                    checkout, not the product page.
                  </>,
                ]}
              />
              <p className="artnine-body-text">
                None of these are indefensible. They are simply the things we most often find
                teams building instead of finishing the nine above.
              </p>
            </div>

            <div className="artnine-block" id="art-above-the-fold-is-a-budget-not-a-location">
              <h2>Above the fold is a budget, not a location</h2>
              <p className="artnine-body-text">
                On a phone the first screen holds roughly one image, one title, one price, one
                line of reassurance and one button. That is the whole budget. Every badge,
                banner and announcement bar is spending it on something that is not the
                decision.
              </p>
              <p className="artnine-body-text">
                The useful exercise is to write those five things down in priority order, then
                open the live page and count what is actually there. Most pages we review spend
                a third of the first screen on navigation and promotional furniture.
              </p>
              <div className="artnine-figure">
                <Image
                  src="/images/artnine-figure.webp"
                  alt="Customer reviewing a product page on a laptop next to delivered parcels"
                  width={1600}
                  height={1028}
                />
                <p className="artnine-caption">
                  The comparison is rarely between your page and a competitor. It is between your
                  page and the visitor deciding to think about it later.
                </p>
              </div>
            </div>

            <div className="artnine-block" id="art-sequencing-the-work">
              <h2>Sequencing the work</h2>
              <div className="artnine-table-wrap">
                <DivTable
                  head={["Priority", "What to change", "Typical effort"]}
                  rows={SEQ_ROWS}
                />
              </div>
              <p className="artnine-body-text">
                Effort bands assume a standard Shopify, WooCommerce or BigCommerce theme.
                Heavily customised builds move everything one band higher.
              </p>
              <div className="artnine-expert">
                <p className="artnine-expert-label">EXPERT VIEW</p>
                <p className="artnine-expert-quote">
                  “Almost every store we audit has tested a button colour and never written down
                  its delivery promise. The unglamorous work is where the conversion is.”
                </p>
                <p className="artnine-expert-attr">
                  <strong>Dazzle Commerce</strong> · Conversion team
                </p>
              </div>
              <div className="artnine-strip">
                <p className="artnine-strip-text">
                  If you would rather have the top twenty pages scored against this standard than
                  do it yourself, that is where our conversion work starts.
                </p>
                <Link className="artnine-btn-outline" href="/conversion-rate-optimization/">
                  How our CRO programme works
                </Link>
              </div>
            </div>

            <div className="artnine-block" id="art-measuring-it-honestly">
              <h2>Measuring it honestly</h2>
              <p className="artnine-body-text">
                Product page changes are easy to over-claim. Three rules keep the reporting
                defensible:
              </p>
              <ul className="artnine-bullets">
                <li>
                  <strong>Measure at the template, not the site.</strong> Site-wide conversion
                  moves for a dozen reasons; the product template is the surface you actually
                  changed.
                </li>
                <li>
                  <strong>Watch returns alongside conversion.</strong> Better fit information
                  should raise conversion and lower returns. If both rose, you sold uncertainty
                  rather than removing it.
                </li>
                <li>
                  <strong>Give each change its own window.</strong> Four changes shipped in a
                  fortnight produce one number and no learning.
                </li>
              </ul>
              <Callout label="THE ONE NUMBER TO PAIR IT WITH">
                If conversion improved and returns improved with it, the page got clearer. If
                conversion improved and returns rose, the page got more persuasive. Only one of
                those is worth keeping.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artnine-deeper" id="pdp-resources">
        <div className="container">
          <div className="artnine-head">
            <p className="artnine-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artnine-head-lead">
              Three services that turn a product page standard into shipped pages.
            </p>
          </div>
          <div className="artnine-service-grid">
            {SERVICES.map((s) => (
              <div className="artnine-service-card" key={s.title}>
                <div className="artnine-service-top">
                  <span className="artnine-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artnine-service-copy">{s.copy}</p>
                <p className="artnine-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artnine-author" id="pdp-author">
        <div className="container">
          <div className="artnine-author-card">
            <div className="artnine-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artnine-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artnine-author-text">
              <p className="artnine-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artnine-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artnine-author-bio">
                Dazzle Commerce runs conversion programmes across Shopify, WooCommerce,
                BigCommerce, Adobe Commerce and marketplace catalogues. The list below comes from
                the product page standard we apply when we take over a store.
              </p>
              <div className="artnine-author-pills">
                <Link className="artnine-author-pill" href="/conversion-rate-optimization/">
                  Conversion optimisation
                </Link>
                <Link className="artnine-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artnine-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artnine-related" id="pdp-related">
        <div className="container">
          <div className="artnine-head">
            <p className="artnine-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artnine-head-lead">
              More from the conversion and operations side of the practice.
            </p>
          </div>
          <div className="artnine-related-grid">
            {RELATED.map((r) => (
              <div className="artnine-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artnine-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artnine-related-btn">
            <Link className="artnine-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artnine-cta">
        <div className="container">
          <div className="artnine-cta-panel">
            <h2>Want your top twenty product pages reviewed?</h2>
            <p className="artnine-cta-lead">
              We will score them against this standard and send you a ranked list of what to
              change first. You keep the review whether or not we work together.
            </p>
            <div className="artnine-cta-btns">
              <Link className="artnine-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a page review
              </Link>
              <Link className="artnine-btn-ghost" href="/conversion-rate-optimization/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How our CRO works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

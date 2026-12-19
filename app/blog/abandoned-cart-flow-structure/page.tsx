import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "The abandoned cart sequence structure that recovers meaningful revenue, including timing, message order and the mistakes that flatten results.";

export const metadata: Metadata = {
  title: "The Abandoned Cart Flow That Recovers 12-18%",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/blog/abandoned-cart-flow-structure/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/blog/abandoned-cart-flow-structure/",
    siteName: "Dazzle Commerce",
    title: "The Abandoned Cart Flow That Recovers 12-18%",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "The Abandoned Cart Flow That Recovers 12-18%",
    description: DESC,
  },
  other: {
    "twitter:label1": "Written by",
    "twitter:data1": "Dazzle Commerce",
  },
};

const TOC = [
  ["#art-what-the-recovery-number-actually-means", "What the number means"],
  ["#art-the-sequence", "The sequence"],
  ["#art-why-the-first-message-should-not-contain-a-discount", "The discount question"],
  ["#art-browse-and-checkout-abandonment-are-different-flows", "Browse vs checkout"],
  ["#art-the-five-things-that-flatten-results", "What flattens results"],
  ["#art-measuring-recovery-without-double-counting", "Measuring it"],
];

const STATS = [
  ["12–18%", "of abandoned value recovered", "The band we see once holdouts are accounted for"],
  ["3 messages", "in the core sequence", "A fourth helps rarely; a fifth almost never"],
  ["0 discounts", "in message one", "Discounting the interrupted is paying for orders you had"],
];

const ROWS = [
  ["45–90 minutes", "Cart contents, delivery date, one link back", "Catches the interruption while the intent is still live"],
  ["20–24 hours", "The objection answered: returns, sizing, stock, support", "Removes the reason they went to think about it"],
  ["48–72 hours", "Social proof, and only now an incentive if the margin allows", "Converts genuine hesitation without discounting the first two"],
  ["Optional, 5–7 days", "Back-in-stock or price-change trigger only", "Event-driven, not scheduled — and only if something changed"],
];

const SERVICES = [
  {
    icon: "fa-envelope-open-text",
    title: "Email & Retention Marketing",
    href: "/email-retention-marketing/",
    copy: "Lifecycle flows, segmentation, holdout testing and the reporting that keeps recovery honest.",
  },
  {
    icon: "fa-chart-line",
    title: "Conversion Rate Optimisation",
    href: "/conversion-rate-optimization/",
    copy: "Removing the objection before the cart exists, which beats recovering it afterwards.",
  },
  {
    icon: "fa-bullhorn",
    title: "eCommerce Marketing",
    href: "/ecommerce-marketing/",
    copy: "The wider programme the cart flow has to be suppressed against and measured inside.",
  },
];

const RELATED = [
  {
    cat: "Conversion",
    title: "Nine Product Page Elements That Move Conversion",
    href: "https://dazzlecommerce.com/blog/nine-product-page-elements-that-move-conversion/",
    copy: "Most cart abandonment is caused earlier, on the page that failed to answer the question.",
    img: "/images/gdx-pdp.webp",
    alt: "Shopper comparing product details on a laptop while browsing an online store",
  },
  {
    cat: "Operations",
    title: "Why Your Agency ROAS Report Is Hiding a Margin Problem",
    href: "https://dazzlecommerce.com/blog/why-roas-reports-hide-margin-problems/",
    copy: "The same double-counting problem, one layer up in the reporting.",
    img: "/images/tbr-roas.webp",
    alt: "Hands working through margin calculations with charts and a calculator",
  },
  {
    cat: "Operations",
    title: "The 12-Point eCommerce Growth Assessment",
    href: "https://dazzlecommerce.com/ecommerce-growth-assessment/",
    copy: "Where lifecycle coverage sits in the wider order of operations.",
    img: "/images/ecommerce-audit-hero.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
  },
];

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="artcart-callout">
      <p className="artcart-callout-label">{label}</p>
      <p className="artcart-callout-text">{children}</p>
    </div>
  );
}

function Numbered({ items }: { items: React.ReactNode[] }) {
  return (
    <div className="artcart-numbered">
      {items.map((item, i) => (
        <div className="artcart-numbered-row" key={i}>
          <span className="artcart-badge">{i + 1}</span>
          <p className="artcart-body-text">{item}</p>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <main className="artcart-page">
      <section className="artcart-hero" id="cart-hero">
        <div className="container artcart-hero-inner">
          <p className="artcart-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/blog/">Insights</Link> &nbsp;›&nbsp;{" "}
            <Link href="/category/retention/">Retention</Link> &nbsp;›&nbsp;{" "}
            <span>Abandoned cart flows</span>
          </p>
          <div className="artcart-pill-wrap">
            <Link className="artcart-pill" href="/category/retention/">
              Retention
            </Link>
          </div>
          <h1>The Abandoned Cart Flow Structure That Recovers 12 to 18% of Lost Revenue</h1>
          <p className="artcart-standfirst">
            Cart recovery is the most over-discounted flow in eCommerce. Most of the revenue is
            recoverable without a code at all — if the timing, the order of the messages and the
            definition of “recovered” are right. Here is the structure we build, and the mistakes
            that flatten it.
          </p>
          <div className="artcart-meta">
            <div className="artcart-meta-author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artcart-brand-mark"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={46}
                height={46}
              />
              <p className="artcart-meta-text">
                <strong>The Dazzle Commerce Team</strong>
                <br />
                eCommerce Management &amp; Marketing
              </p>
            </div>
            <p className="artcart-meta-text">
              <strong>Updated</strong>
              <br />5 September 2026
            </p>
            <p className="artcart-meta-text">
              <strong>Reading time</strong>
              <br />7 min read
            </p>
          </div>
          <div className="artcart-hero-media">
            <Image
              src="/images/tvd-checkout.webp"
              alt="Laptop with glasses and payment cards representing an abandoned online checkout"
              width={1600}
              height={1000}
              priority
            />
          </div>
          <p className="artcart-caption">
            Most abandoned carts are not a pricing objection. They are an interruption.
          </p>
        </div>
      </section>

      <section className="artcart-body" id="cart-body">
        <div className="container artcart-body-row">
          <aside className="artcart-toc-col">
            <div className="artcart-toc">
              <p className="artcart-toc-label">ON THIS PAGE</p>
              <ol className="artcart-toc-list">
                {TOC.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="artcart-article">
            <p className="artcart-body-text">
              Almost every store has an abandoned cart email. Far fewer have an abandoned cart
              flow, and the difference between the two is usually worth several per cent of
              revenue.
            </p>
            <p className="artcart-body-text">
              The single email version assumes the shopper decided not to buy. Most did not decide
              anything. They were interrupted, they wanted to check the delivery date, they were
              on a train, or they wanted to think about it for a day. Those are four different
              problems, and one message cannot address them all.
            </p>
            <Callout label="KEY TAKEAWAY">
              The first job of a cart flow is not persuasion. It is putting the shopper back where
              they were, with the question that stopped them already answered.
            </Callout>

            <div className="artcart-block" id="art-what-the-recovery-number-actually-means">
              <h2>What the recovery number actually means</h2>
              <p className="artcart-body-text">
                The twelve to eighteen per cent range in the title is the band we see across the
                programmes we run, and it needs a definition attached or it means nothing. We
                count it as: revenue from orders placed by shoppers who abandoned a cart and then
                returned through a flow message, within the attribution window, minus the orders
                those shoppers would have placed anyway.
              </p>
              <p className="artcart-body-text">
                That last clause is where most reported figures fall apart. A shopper who was
                always coming back tomorrow will click your email on the way, and a naive report
                will credit the whole order to the flow. Any number that has not been tested
                against a holdout is a ceiling, not a result.
              </p>
              <div className="artcart-stats-wrap">
                <div className="artcart-stats">
                  {STATS.map(([fig, label, note]) => (
                    <div className="artcart-stat" key={fig}>
                      <h4>{fig}</h4>
                      <p className="artcart-stat-label">{label}</p>
                      <p className="artcart-stat-note">{note}</p>
                    </div>
                  ))}
                </div>
                <p className="artcart-footnote">
                  Figures reflect Dazzle Commerce engagements and depend heavily on category, price
                  point and how recovery is defined. They are not industry benchmarks.
                </p>
              </div>
            </div>

            <div className="artcart-block" id="art-the-sequence">
              <h2>The sequence</h2>
              <p className="artcart-body-text">
                Three messages, each with a different job. The timing matters more than the copy.
              </p>
              <div className="artcart-table-wrap">
                <div className="artcart-table">
                  <div className="artcart-tr artcart-tr-head">
                    <div className="artcart-td artcart-td-first">Timing</div>
                    <div className="artcart-td artcart-td-mid">Message</div>
                    <div className="artcart-td artcart-td-mid">The job it does</div>
                  </div>
                  {ROWS.map((row, i) => (
                    <div
                      className={`artcart-tr${i % 2 === 1 ? " artcart-tr-pale" : ""}${
                        i === ROWS.length - 1 ? " artcart-tr-last" : ""
                      }`}
                      key={row[0]}
                    >
                      <div className="artcart-td artcart-td-first artcart-td-strong">{row[0]}</div>
                      <div className="artcart-td artcart-td-mid">{row[1]}</div>
                      <div className="artcart-td artcart-td-mid">{row[2]}</div>
                    </div>
                  ))}
                </div>
                <p className="artcart-footnote">
                  Windows are starting points. High-consideration and higher-priced categories
                  stretch the whole sequence; impulse categories compress it.
                </p>
              </div>
            </div>

            <div
              className="artcart-block"
              id="art-why-the-first-message-should-not-contain-a-discount"
            >
              <h2>Why the first message should not contain a discount</h2>
              <p className="artcart-body-text">
                It is the single most common structural mistake, and it costs money in three
                separate ways.
              </p>
              <Numbered
                items={[
                  "You discount the people who were coming back anyway. In most carts they are the largest group in the flow.",
                  "You train the behaviour. Shoppers learn quickly that abandoning produces a code, and a measurable slice of them start doing it deliberately.",
                  "You spend your only lever first. If the third message has nothing new to say, the sequence has no reason to exist.",
                ]}
              />
            </div>

            <div
              className="artcart-block"
              id="art-browse-and-checkout-abandonment-are-different-flows"
            >
              <h2>Browse and checkout abandonment are different flows</h2>
              <p className="artcart-body-text">
                They get collapsed into one programme constantly, and they are not the same event.
                Someone who reached payment and stopped has a specific, usually solvable objection.
                Someone who looked at three products has not decided anything yet.
              </p>
              <ul className="artcart-bullets">
                <li>
                  <strong>Checkout abandonment</strong> — short window, high urgency, answer the
                  objection. Delivery cost, delivery date, returns, payment options.
                </li>
                <li>
                  <strong>Cart abandonment</strong> — the sequence above. Intent is real but
                  softer, and reassurance does more than urgency.
                </li>
                <li>
                  <strong>Browse abandonment</strong> — slower, lighter, helpful. Guidance and
                  comparison, not a countdown. Sending a cart-style message here reads as
                  surveillance.
                </li>
              </ul>
              <div className="artcart-figure">
                <Image
                  src="/images/resx-cart.webp"
                  alt="Shopper pausing mid-purchase with a payment card and laptop at home"
                  width={1600}
                  height={1028}
                />
                <p className="artcart-caption">
                  A shopper who stops at payment has a question. A shopper who stops at the grid
                  has not finished deciding. The same email cannot serve both.
                </p>
              </div>
            </div>

            <div className="artcart-block" id="art-the-five-things-that-flatten-results">
              <h2>The five things that flatten results</h2>
              <Numbered
                items={[
                  <>
                    <strong>No suppression against the rest of the programme.</strong> A cart
                    message landing in the same hour as a campaign send halves both.
                  </>,
                  <>
                    <strong>A generic subject line.</strong> The item name in the subject reliably
                    outperforms the word “cart”, because it tells the reader what this is about.
                  </>,
                  <>
                    <strong>Sending to a stale cart.</strong> If the item is out of stock or the
                    price changed, the message needs to say so or you have created a support
                    ticket.
                  </>,
                  <>
                    <strong>Ignoring the SMS and push versions.</strong> The 45-minute message is
                    often better as a push notification than an email, where you have consent for
                    it.
                  </>,
                  <>
                    <strong>Never rebuilding it.</strong> Cart flows decay. The objection your copy
                    answers today is not the one shoppers had eighteen months ago.
                  </>,
                ]}
              />
              <div className="artcart-expert">
                <p className="artcart-expert-label">EXPERT VIEW</p>
                <p className="artcart-expert-quote">
                  “The best cart flow improvement we made last year was not an email at all. It
                  was putting the delivery date on the product page, which removed the objection
                  before the cart existed.”
                </p>
                <p className="artcart-expert-attr">
                  <strong>Dazzle Commerce</strong> · Retention team
                </p>
              </div>
              <div className="artcart-strip">
                <p className="artcart-strip-text">
                  If the flow, the suppression rules and the holdout testing are more than the team
                  has time for, that is the shape of our retention work.
                </p>
                <Link className="artcart-btn-outline" href="/email-retention-marketing/">
                  How our retention programme works
                </Link>
              </div>
            </div>

            <div className="artcart-block" id="art-measuring-recovery-without-double-counting">
              <h2>Measuring recovery without double counting</h2>
              <p className="artcart-body-text">
                Three rules keep the number defensible in front of a finance team:
              </p>
              <ul className="artcart-bullets">
                <li>
                  <strong>Hold out five to ten per cent of the audience.</strong> Permanently. The
                  difference between the two groups is your real recovery rate.
                </li>
                <li>
                  <strong>Use one attribution window and write it down.</strong> Flows and
                  campaigns claiming the same order is the most common reporting error in
                  retention.
                </li>
                <li>
                  <strong>Report contribution, not revenue.</strong> A recovery driven by a 20%
                  code on a 30% margin product is a much smaller win than the revenue line
                  suggests.
                </li>
              </ul>
              <Callout label="THE TEST THAT SETTLES IT">
                If your cart flow reports a recovery rate but has never run a holdout, you do not
                have a recovery rate. You have an upper bound with a discount attached.
              </Callout>
            </div>
          </article>
        </div>
      </section>

      <section className="artcart-deeper" id="cart-resources">
        <div className="container">
          <div className="artcart-head">
            <p className="artcart-eyebrow">
              <i className="fa-solid fa-forward" aria-hidden="true" />
              <span>Go deeper</span>
            </p>
            <h2>Where this work sits in the practice</h2>
            <p className="artcart-head-lead">
              Three services that turn a cart sequence into a lifecycle programme.
            </p>
          </div>
          <div className="artcart-service-grid">
            {SERVICES.map((s) => (
              <div className="artcart-service-card" key={s.title}>
                <div className="artcart-service-top">
                  <span className="artcart-service-icon">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p className="artcart-service-copy">{s.copy}</p>
                <p className="artcart-service-more">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="artcart-author" id="cart-author">
        <div className="container">
          <div className="artcart-author-card">
            <div className="artcart-author-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="artcart-brand-mark-lg"
                src="/images/logo.svg"
                alt="Dazzle Commerce brand mark"
                width={96}
                height={96}
              />
            </div>
            <div className="artcart-author-text">
              <p className="artcart-author-label">WRITTEN BY</p>
              <h2>The Dazzle Commerce Team</h2>
              <p className="artcart-author-role">eCommerce Management &amp; Marketing</p>
              <p className="artcart-author-bio">
                Dazzle Commerce builds lifecycle and retention programmes alongside acquisition,
                which is the only way to tell whether a flow recovered revenue or simply took
                credit for it. The structure below is the one we start every cart programme from.
              </p>
              <div className="artcart-author-pills">
                <Link className="artcart-author-pill" href="/email-retention-marketing/">
                  Email &amp; retention
                </Link>
                <Link className="artcart-author-pill" href="/case-studies/">
                  Case studies
                </Link>
                <Link className="artcart-author-pill" href="/contact/">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="artcart-related" id="cart-related">
        <div className="container">
          <div className="artcart-head">
            <p className="artcart-eyebrow">
              <i className="fa-solid fa-signs-post" aria-hidden="true" />
              <span>Keep reading</span>
            </p>
            <h2>Related articles</h2>
            <p className="artcart-head-lead">
              More from the retention and conversion side of the practice.
            </p>
          </div>
          <div className="artcart-related-grid">
            {RELATED.map((r) => (
              <div className="artcart-related-card" key={r.title}>
                <Image src={r.img} alt={r.alt} width={800} height={500} />
                <h4>{r.cat}</h4>
                <h3>
                  <a href={r.href}>{r.title}</a>
                </h3>
                <p className="artcart-related-copy">{r.copy}</p>
              </div>
            ))}
          </div>
          <div className="artcart-related-btn">
            <Link className="artcart-btn-outline" href="/blog/">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <section className="artcart-cta">
        <div className="container">
          <div className="artcart-cta-panel">
            <h2>Want your cart flow rebuilt properly?</h2>
            <p className="artcart-cta-lead">
              We will review your current sequence against this structure and show you where the
              recovery is being left behind or double counted.
            </p>
            <div className="artcart-cta-btns">
              <Link className="artcart-btn-white" href="/contact/">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                Request a flow review
              </Link>
              <Link className="artcart-btn-ghost" href="/email-retention-marketing/">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                How retention works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

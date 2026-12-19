import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Cart Abandonment Calculator | Free, No Email",
  description:
    "Work out what your abandoned checkouts are worth and what a realistic recovery is actually worth in contribution, not just revenue. Free, no email required.",
  alternates: { canonical: "/tools/cart-abandonment-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Cart Abandonment Calculator | Free, No Email",
    description:
      "Work out what your abandoned checkouts are worth and what a realistic recovery is actually worth in contribution, not just revenue. Free, no email required.",
    url: "/tools/cart-abandonment-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cart Abandonment Calculator | Free, No Email",
    description:
      "Work out what your abandoned checkouts are worth and what a realistic recovery is actually worth in contribution, not just revenue. Free, no email required.",
  },
  other: { label1: "Time to read", data1: "Less than a minute" },
};

function SectionHead({
  eyebrow,
  h2,
  lead,
}: {
  eyebrow: { icon: string; text: string };
  h2: string;
  lead?: string;
}) {
  return (
    <div className="tcb-head">
      <p className="tcb-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tcb-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a normal cart abandonment rate?",
    a: "The most defensible benchmark is 70.22%, averaged by Baymard Institute across 49 separate studies. It is the default in the calculator above. Anything quoted without a source and a sample size should be treated as marketing rather than data.",
  },
  {
    q: "Should I measure from add-to-basket or from checkout?",
    a: "From checkout started. Basket abandonment includes browsing behaviour and produces a much worse number that cannot be compared to any published benchmark. Measuring the wrong one is the most common mistake with this metric.",
  },
  {
    q: "How much improvement is realistic?",
    a: "Around three percentage points over a focused year, from cost transparency, fewer checkout steps, guest checkout and more payment options. Claims of ten or twenty points usually come from a site that was broken rather than merely average.",
  },
  {
    q: "Why does the tool ask for contribution margin?",
    a: "Because recovered revenue is not recovered money. A recovered order still carries its cost of goods, its delivery cost and its return risk. The contribution figure is the one that belongs in a business case.",
  },
  {
    q: "Will abandonment emails fix this?",
    a: "They recover some of it, and they will also take credit for customers who were coming back anyway. Run a holdout so you know which is which — most stores have never done this and are overstating the flow’s value substantially.",
  },
  {
    q: "What actually reduces abandonment most?",
    a: (
      <>
        Showing the full cost, including delivery, before the final step.
        Unexpected extra cost is the most frequently stated reason people
        abandon.{" "}
        <Link href="/testimonials/verdano-foods-review/">
          Verdano Foods
        </Link>{" "}
        is the worked example, and their conversion rose after the quoted
        delivery window got longer.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-basket-shopping",
    title: "Measuring from basket additions",
    body: "Basket-to-order abandonment runs far higher than checkout-to-order, because adding to a basket is browsing behaviour. Use it and your rate looks alarming and your benchmark comparison becomes meaningless.",
  },
  {
    icon: "fa-solid fa-sack-dollar",
    title: "Treating revenue at stake as recoverable",
    body: "It is the ceiling, not the target. Presenting it as the opportunity is the single most common overstatement in conversion proposals, including ones we have been asked to compete with.",
  },
  {
    icon: "fa-solid fa-percent",
    title: "Reporting revenue instead of contribution",
    body: "A recovered order still carries cost of goods, delivery and a return risk. On a thin-margin catalogue the difference between the two figures on this page is the difference between a good project and a pointless one.",
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Crediting recovery emails with everything",
    body: "An abandonment flow gets the credit for customers who were returning anyway. Without a holdout you cannot separate the two, and the flow will look two or three times more effective than it is.",
  },
];

const nextCards = [
  {
    img: "/images/tcb-stats.webp",
    alt: "Hands on a laptop showing an online shopping basket",
    width: 1200,
    height: 750,
    kicker: "STATISTICS",
    title: "Cart abandonment statistics",
    href: "/resources/statistics/cart-abandonment/",
    body: "The rate, every stated reason, and what each costs to fix — each figure with its original source and year.",
  },
  {
    img: "/images/tcb-cro.webp",
    alt: "Laptop showing an online checkout form during a conversion review",
    width: 1200,
    height: 750,
    kicker: "CHECKLIST",
    title: "eCommerce CRO checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "Forty checks across product page, basket, checkout, trust and measurement.",
  },
  {
    img: "/images/tcn-hero.webp",
    alt: "Shopper navigating an online store on a laptop, the sessions a conversion rate is measured across",
    width: 1920,
    height: 1280,
    kicker: "CALCULATOR",
    title: "Conversion rate calculator",
    href: "/tools/conversion-rate-calculator/",
    body: "The step before this one: your headline rate plus the four step rates underneath it, so you can see whether the cart is really where you are losing people.",
  },
];

export default function CartAbandonmentCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tcb-hero">
        <div className="container">
          <p className="tcb-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Cart abandonment
          </p>
          <div className="tcb-hero-pills">
            <Link className="tcb-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tcb-hero-pill"
              href="/conversion-rate-optimization/"
            >
              Conversion
            </Link>
          </div>
          <h1>Cart Abandonment Calculator</h1>
          <p className="tcb-hero-intro">
            An abandonment rate on its own is a statistic. What matters is
            the revenue sitting behind it, and what a realistic few points
            of recovery is worth once margin is taken into account. This
            calculates both, and defaults to the published benchmark
            rather than a flattering one.
          </p>
          <div className="tcb-stats">
            <div className="tcb-stat">
              <p className="tcb-stat-label">INPUTS</p>
              <p className="tcb-stat-value">Five</p>
            </div>
            <div className="tcb-stat">
              <p className="tcb-stat-label">DEFAULT RATE</p>
              <p className="tcb-stat-value">70.22% (cited)</p>
            </div>
            <div className="tcb-stat">
              <p className="tcb-stat-label">EMAIL REQUIRED</p>
              <p className="tcb-stat-value">No</p>
            </div>
            <div className="tcb-stat">
              <p className="tcb-stat-label">FORMULA</p>
              <p className="tcb-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tcb-hero-btns">
            <Link className="tcb-btn" href="#tc-calc">
              Go to the calculator
            </Link>
            <Link className="tcb-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tcb-hero-img">
            <Image
              src="/images/tcb-hero.webp"
              alt="Laptop with glasses and payment cards representing an abandoned online checkout"
              width={1600}
              height={900}
            />
            <p className="tcb-hero-summary">
              Recovering three points of abandonment is a realistic year
              of work. Recovering thirty is a sales pitch.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tcb-page tcb-calculator" id="tc-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What are your abandoned checkouts worth?"
            lead="Measured from checkouts started, not basket additions — the two produce very different numbers and only one of them is comparable to the benchmark."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tcb-page tcb-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The revenue at stake is not the prize"
          />
          <div className="tcb-split">
            <div className="tcb-split-text">
              <p>
                The two large numbers on this page mean very different
                things, and conflating them is how abandonment projects
                get approved and then disappoint.
              </p>
              <p>
                Revenue at stake is the gross value of every checkout that
                did not complete. It is a big, satisfying number and
                almost none of it is available. People abandon because
                they were comparing, because they were never going to buy,
                because they were checking delivery cost, or because they
                intended to come back on a laptop. No amount of
                optimisation recovers that.
              </p>
              <p>
                What is available is a few percentage points. Three is a
                realistic outcome for a focused year of work on cost
                transparency, checkout length and payment options. The
                recovered contribution figure — not the revenue figure —
                is the one that belongs in a business case, because it is
                the only one that survives cost of goods and delivery.
              </p>
              <ul className="tcb-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Measure from checkout started, or the rate is not
                  comparable
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Compare against 70.22%, the published average, not an
                  industry blog
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Judge the project on contribution, not on revenue at
                  stake
                </li>
              </ul>
            </div>
            <div className="tcb-split-img">
              <Image
                src="/images/tcb-read.webp"
                alt="Online checkout screen on a laptop against a plain background"
                width={1200}
                height={900}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tcb-page tcb-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways this gets overstated"
            lead="All four inflate the business case, which is why abandonment projects so often underdeliver against their approval."
          />
          <div className="tcb-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tcb-wrong-card" key={card.title}>
                <div className="tcb-wrong-head">
                  <span className="tcb-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tcb-closing">
            The stated reasons people give for abandoning — and how often
            each is given — are published with their source on our{" "}
            <Link href="/resources/statistics/cart-abandonment/">
              cart abandonment statistics
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tcb-page tcb-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Cart abandonment FAQs"
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tcb-page tcb-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tcb-grid-cards">
            {nextCards.map((card) => (
              <div className="tcb-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                />
                <h4>{card.kicker}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tcb-guides">
            <Link className="tcb-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tcb-page tcb-cta">
        <div className="container">
          <div className="tcb-head tcb-cta-head">
            <h2>Know the number. Now find out why.</h2>
            <p className="tcb-lead">
              The calculator sizes the problem. Finding which step is
              losing people, and whether it is worth the engineering, is
              what the free audit does in five working days.
            </p>
          </div>
          <div className="tcb-cta-btns">
            <Link className="tcb-cta-btn-white" href="/ecommerce-audit/">
              Request the Free Audit
            </Link>
            <Link
              className="tcb-cta-btn-ghost"
              href="/ecommerce-growth-assessment/"
            >
              Run the Assessment Yourself
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

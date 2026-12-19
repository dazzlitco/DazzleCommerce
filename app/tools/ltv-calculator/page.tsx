import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "LTV Calculator: Cohort & Retention Curve | Free",
  description:
    "Project lifetime value from your repeat purchase rate instead of an assumed lifespan. LTV at any horizon, how much lands early, and the LTV to CAC ratio.",
  alternates: { canonical: "/tools/ltv-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "LTV Calculator: Cohort & Retention Curve | Free",
    description:
      "Project lifetime value from your repeat purchase rate instead of an assumed lifespan. LTV at any horizon, how much lands early, and the LTV to CAC ratio.",
    url: "/tools/ltv-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "LTV Calculator: Cohort & Retention Curve | Free",
    description:
      "Project lifetime value from your repeat purchase rate instead of an assumed lifespan. LTV at any horizon, how much lands early, and the LTV to CAC ratio.",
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
    <div className="tlv-head">
      <p className="tlv-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tlv-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is the difference between this and your customer lifetime value calculator?",
    a: (
      <>
        Two different starting points for the same idea. The{" "}
        <Link href="/tools/customer-lifetime-value-calculator/">
          customer lifetime value calculator
        </Link>{" "}
        asks you for a lifespan and an order frequency, then discounts the
        result to present value — the right tool when you already know how
        long customers stay and you need the finance-grade number. This one
        asks only for a repeat rate and derives the number of orders from the
        retention curve, which is the right tool when the lifespan is exactly
        the thing you cannot honestly state. Use this to find the shape, that
        one to price it.
      </>
    ),
  },
  {
    q: "What is a good repeat rate?",
    a: "Across eCommerce as a whole, somewhere between 20% and 30% of customers place a second order, but the spread by category is enormous. Consumables and subscriptions run far higher; considered one-off purchases such as furniture or mattresses run in single digits and are not unhealthy for it. The comparison that means something is your own rate, by cohort and by acquisition channel, over time.",
  },
  {
    q: "Why does a small change in repeat rate move LTV so much?",
    a: "Because expected orders is 1 ÷ (1 − r), and that function accelerates. Going from 50% to 60% takes expected orders from 2.0 to 2.5, a 25% gain. Going from 80% to 90% takes it from 5 to 10. The practical consequence is that retention work gets more valuable the better you already are at it, which is the opposite of how most acquisition channels behave.",
  },
  {
    q: "Should I discount future value?",
    a: (
      <>
        If you are making a financing decision, yes — and the{" "}
        <Link href="/tools/customer-lifetime-value-calculator/">
          customer lifetime value calculator
        </Link>{" "}
        does that. This tool deliberately leaves it out and gives you the
        horizon tile instead, because for most planning conversations the
        useful question is not “what is this worth in today’s money” but “how
        much of it will I have collected before I need to spend it again”.
      </>
    ),
  },
  {
    q: "How does this compare to a predictive LTV model?",
    a: "Honestly, it is a simplification. Proper probabilistic models estimate a separate purchase rate and dropout probability per customer and will beat a constant-rate geometric series on accuracy. What this gives you is the same shape from one number you can calculate in a spreadsheet in ten minutes, which is enough to decide whether retention deserves the next quarter of effort.",
  },
  {
    q: "Can I use it for a subscription business?",
    a: "Yes, and it fits neatly: set the period to your billing cycle and the repeat rate to one minus your churn rate for that cycle. Expected orders then becomes expected billing periods, and the half-life tile tells you the median subscriber lifetime in months.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-users-line",
    title: "Measuring across all customers at once",
    body: "Customers acquired last week have not had time to reorder, so including them drags the rate down. Take one cohort, give it a full period, and measure only that cohort.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Picking the period from the average gap",
    body: "A handful of customers who reorder after two years pull the mean well past anything typical. The median gap between first and second order is the number that belongs in the period field.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Assuming the rate stays flat forever",
    body: "It does not. The share who reorder rises with each repeat, because people who have bought four times are far likelier to buy a fifth. A constant rate is a safe planning assumption and a pessimistic one.",
  },
  {
    icon: "fa-solid fa-money-bill-trend-up",
    title: "Counting revenue instead of contribution",
    body: "Lifetime revenue is not lifetime value. Only the contribution belongs to you, and on a 40% margin the difference between the two is a factor of two and a half.",
  },
];

const nextCards = [
  {
    img: "/images/tlv-tv.webp",
    alt: "Desk with a calculator and planning documents, modelling what a customer is worth over time",
    kicker: "CALCULATOR",
    title: "Customer lifetime value calculator",
    href: "/tools/customer-lifetime-value-calculator/",
    body: "The finance-grade version: lifespan and frequency in, present value and payback months out.",
  },
  {
    img: "/images/tlv-tc.webp",
    alt: "Working through acquisition cost figures on paper with a calculator and pen",
    kicker: "CALCULATOR",
    title: "Customer acquisition cost calculator",
    href: "/tools/customer-acquisition-cost-calculator/",
    body: "The other side of the ratio: blended and paid CAC, and the break-even your margin supports.",
  },
  {
    img: "/images/tlv-ret.webp",
    alt: "Store owner packing repeat customer orders beside a laptop in a small eCommerce workspace",
    kicker: "GUIDE",
    title: "Retention and email guide",
    href: "/guides/customer-retention/",
    body: "Cohort tables, flows and campaign cadence — how to move the repeat rate this calculator runs on.",
  },
];

export default function LtvCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tlv-hero">
        <div className="container">
          <p className="tlv-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › LTV
          </p>
          <div className="tlv-hero-pills">
            <Link className="tlv-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tlv-hero-pill"
              href="/email-retention-marketing/"
            >
              Retention
            </Link>
          </div>
          <h1>Cohort LTV Calculator</h1>
          <p className="tlv-hero-intro">
            Most lifetime value models ask you to pick a customer lifespan,
            and almost nobody has measured one. This works the other way
            round: give it the share of customers who order again, and it
            derives the expected number of orders from the retention curve
            itself — then shows how much of that value actually lands inside
            a horizon you can finance.
          </p>
          <div className="tlv-stats">
            <div className="tlv-stat">
              <p className="tlv-stat-label">INPUTS</p>
              <p className="tlv-stat-value">Six</p>
            </div>
            <div className="tlv-stat">
              <p className="tlv-stat-label">RUNS IN</p>
              <p className="tlv-stat-value">Your browser</p>
            </div>
            <div className="tlv-stat">
              <p className="tlv-stat-label">EMAIL REQUIRED</p>
              <p className="tlv-stat-value">No</p>
            </div>
            <div className="tlv-stat">
              <p className="tlv-stat-label">FORMULA</p>
              <p className="tlv-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tlv-hero-btns">
            <Link className="tlv-btn" href="#lv-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tlv-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tlv-hero-img">
            <Image
              src="/images/tlv-hero.webp"
              alt="Returning customer shopping online at home, the repeat purchase a retention curve is built from"
              width={1920}
              height={1280}
            />
            <p className="tlv-hero-summary">
              Lifetime value you collect in year four is a forecast. Lifetime
              value you collect in year one is cash.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tlv-page tlv-calculator" id="lv-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Lifetime value from a retention curve, not a guess"
            lead="The one input that matters is the repeat rate — the share of customers who place another order in the next period. Everything else follows from it."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tlv-page tlv-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The repeat rate does almost all the work"
            lead="Small changes in one input move the answer more than everything else combined."
          />
          <div className="tlv-split">
            <div className="tlv-split-text">
              <p>
                Expected orders is one divided by one minus the repeat rate,
                and that curve is steep. At a 40% repeat rate a customer
                places 1.67 orders. At 55% it is 2.22. At 70% it is 3.33, and
                at 80% it is five. Which means a ten point improvement in
                repeat purchasing is worth more than almost any change you can
                make to average order value — and it is the single number most
                stores have never measured properly.
              </p>
              <p>
                The horizon tile is the one finance cares about. A lifetime
                value of sixty-two dollars is only useful if you can wait for
                it; if you are funding acquisition from cash flow, what
                matters is the fifty-six dollars that arrives inside twelve
                months. When the share collected drops below half, the model
                is telling you that most of the value you are counting on sits
                beyond any period you can reasonably plan or borrow against.
              </p>
              <ul className="tlv-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Measure the repeat rate from a real cohort, not from all
                  customers at once
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Use the median gap between orders as the period, not the
                  mean
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Run it per acquisition channel — the cheapest channel often
                  repeats worst
                </li>
              </ul>
            </div>
            <div className="tlv-split-img">
              <Image
                src="/images/tlv-read.webp"
                alt="Line chart on a laptop screen showing a cohort retention curve flattening over time"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tlv-page tlv-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a retention curve gets mismeasured"
            lead="The model is only as good as the repeat rate, and the repeat rate is easy to calculate wrongly."
          />
          <div className="tlv-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tlv-wrong-card" key={card.title}>
                <div className="tlv-wrong-head">
                  <span className="tlv-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tlv-closing">
            Our{" "}
            <Link href="/guides/customer-retention/">
              retention and email guide
            </Link>{" "}
            covers building cohort tables and reading a retention curve, which
            is where the repeat rate in this calculator should come from.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tlv-page tlv-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="LTV FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tlv-page tlv-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tlv-grid-cards">
            {nextCards.map((card) => (
              <div className="tlv-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                />
                <h4>{card.kicker}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tlv-guides">
            <Link className="tlv-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tlv-page tlv-cta">
        <div className="container">
          <div className="tlv-head tlv-cta-head">
            <h2>Using a repeat rate nobody has measured?</h2>
            <p className="tlv-lead">
              Most stores are. The free audit builds the cohort table from
              your own order history and tells you what the curve actually
              looks like, by channel and by first product bought.
            </p>
          </div>
          <div className="tlv-cta-btns">
            <Link className="tlv-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tlv-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

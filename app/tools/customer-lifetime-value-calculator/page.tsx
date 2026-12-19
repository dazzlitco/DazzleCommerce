import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Customer Lifetime Value Calculator | Free, No Email",
  description:
    "Work out lifetime contribution, its present value, the LTV to CAC ratio and how long acquisition takes to pay back. Free, no email, formula on the page.",
  alternates: { canonical: "/tools/customer-lifetime-value-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Customer Lifetime Value Calculator | Free, No Email",
    description:
      "Work out lifetime contribution, its present value, the LTV to CAC ratio and how long acquisition takes to pay back. Free, no email, formula on the page.",
    url: "/tools/customer-lifetime-value-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Lifetime Value Calculator | Free, No Email",
    description:
      "Work out lifetime contribution, its present value, the LTV to CAC ratio and how long acquisition takes to pay back. Free, no email, formula on the page.",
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
    <div className="tcl-head">
      <p className="tcl-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tcl-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "Is LTV the same as CLV?",
    a: "Yes. Lifetime value and customer lifetime value are the same idea, and both are used interchangeably in eCommerce. What matters far more than the initials is whether the figure is quoted in revenue or in contribution, because those two answers differ by the whole margin structure of the business.",
  },
  {
    q: "What is a good LTV to CAC ratio?",
    a: "Three to one is the convention, borrowed from software businesses, and it is a rule of thumb rather than a law. What actually matters is whether the ratio is above one on contribution, and whether you can finance the payback period. A 2:1 ratio with a four-month payback is a healthier business than a 4:1 ratio with a three-year one.",
  },
  {
    q: "Where do I get the lifespan figure?",
    a: "From your own order data. Group customers by the month of their first order and look at when purchasing stops in each cohort. Most stores that measure it for the first time find the honest number is considerably shorter than the one they had been quoting.",
  },
  {
    q: "Should I discount future contribution?",
    a: "If the money is material and arrives more than a year out, yes. Discounting answers a real question: what is a stream of future contribution worth to the business today, given that cash is finite and has alternative uses. Set the rate to zero if you would rather see the undiscounted figure.",
  },
  {
    q: "Why does the present value tile turn amber?",
    a: "Because the discounted lifetime contribution has fallen below what you paid to acquire the customer. The undiscounted ratio can still look acceptable while that is true, which is exactly the situation the tile exists to surface.",
  },
  {
    q: "How does this connect to acquisition cost?",
    a: (
      <>
        Directly. Lifetime value sets the ceiling on what you can afford
        to pay for a customer, and the{" "}
        <Link href="/tools/customer-acquisition-cost-calculator/">
          CAC calculator
        </Link>{" "}
        works out what you are actually paying. Running both on the same
        period is the point.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-money-bill-trend-up",
    title: "Quoting it in revenue",
    body: "The most common error by a distance. Lifetime revenue is not lifetime value; only the contribution is yours, and the gap is the whole margin structure of the business.",
  },
  {
    icon: "fa-solid fa-hourglass-half",
    title: "Assuming the lifespan",
    body: "A number nobody measured, usually rounded up. If your cohort data shows most customers stop after eighteen months, using three years doubles the answer.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Averaging across everybody",
    body: "A blended lifetime value across one-time buyers and subscribers describes neither. Segment by acquisition channel first — the cheapest channel often delivers the worst cohort.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Ignoring when the money arrives",
    body: "A three-year payback is a financing decision. The present value and payback tiles exist so that decision is taken deliberately rather than discovered later.",
  },
];

const nextCards = [
  {
    img: "/images/tlv-tc.webp",
    alt: "Working through acquisition cost figures on paper with a calculator and pen",
    kicker: "CALCULATOR",
    title: "Customer acquisition cost calculator",
    href: "/tools/customer-acquisition-cost-calculator/",
    body: "The other half of the ratio: blended CAC, paid CAC and the break-even your margin supports.",
  },
  {
    img: "/images/tdp-margin.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    kicker: "CALCULATOR",
    title: "Profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "Works out the contribution margin this calculator asks for, from your price and cost lines.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us check the numbers",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether your cohort data supports the lifespan you are using.",
  },
];

export default function CustomerLifetimeValueCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tcl-hero">
        <div className="container">
          <p className="tcl-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Lifetime value
          </p>
          <div className="tcl-hero-pills">
            <Link className="tcl-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tcl-hero-pill" href="/guides/customer-retention/">
              Retention
            </Link>
          </div>
          <h1>Customer Lifetime Value Calculator</h1>
          <p className="tcl-hero-intro">
            Lifetime value is usually quoted in revenue, over a lifespan
            nobody measured, without discounting money that arrives in two
            years. This works it out in contribution, shows what that
            stream is worth today, and puts it next to what you pay to
            acquire a customer.
          </p>
          <div className="tcl-stats">
            <div className="tcl-stat">
              <p className="tcl-stat-label">INPUTS</p>
              <p className="tcl-stat-value">Six</p>
            </div>
            <div className="tcl-stat">
              <p className="tcl-stat-label">RUNS IN</p>
              <p className="tcl-stat-value">Your browser</p>
            </div>
            <div className="tcl-stat">
              <p className="tcl-stat-label">EMAIL REQUIRED</p>
              <p className="tcl-stat-value">No</p>
            </div>
            <div className="tcl-stat">
              <p className="tcl-stat-label">FORMULA</p>
              <p className="tcl-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tcl-hero-btns">
            <Link className="tcl-btn" href="#tv-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tcl-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tcl-hero-img">
            <Image
              src="/images/tlv-tv.webp"
              alt="Desk with a calculator and planning documents, modelling what a customer is worth over time"
              width={1920}
              height={1280}
            />
            <p className="tcl-hero-summary">
              A lifetime value you cannot finance is a forecast, not an
              asset.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tcl-page tcl-calculator" id="tv-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-calculator", text: "The calculator" }}
            h2="What a customer is worth, in contribution"
            lead="Six inputs. Change any of them and every figure updates as you type."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tcl-page tcl-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Why most LTV calculator results are too big"
            lead="Three assumptions do almost all the damage, and two of them are usually never measured."
          />
          <div className="tcl-split">
            <div className="tcl-split-text">
              <p>
                The first is revenue instead of contribution. A lifetime
                value quoted in revenue describes money that passed through
                the business, not money it kept, and on a 30% margin it
                overstates the real figure by more than three times. The
                second is lifespan: five years is the number people reach
                for, and almost nobody has checked it against their own
                cohorts.
              </p>
              <p>
                The third is time. Contribution arriving in year three is
                worth less than contribution arriving now, and if you are
                funding acquisition from cash flow it may be worth a great
                deal less. That is what the discount rate is for, and why
                the present value tile turns amber when it falls below what
                you paid to acquire the customer — a perfectly
                healthy-looking ratio can hide a payback you cannot finance.
              </p>
              <ul className="tcl-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Measure lifespan from cohorts rather than assuming it
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Use contribution margin, never gross margin or revenue
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Read the payback months alongside the ratio, not instead
                  of it
                </li>
              </ul>
            </div>
            <div className="tcl-split-img">
              <Image
                src="/images/tcl-read.webp"
                alt="Accountant working through repeat purchase figures with a calculator and documents"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tcl-page tcl-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways lifetime value gets inflated"
            lead="Each of these makes a customer look more valuable than the accounts will ever show."
          />
          <div className="tcl-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tcl-wrong-card" key={card.title}>
                <div className="tcl-wrong-head">
                  <span className="tcl-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tcl-closing">
            Our{" "}
            <Link href="/guides/customer-retention/">retention guide</Link>{" "}
            covers measuring repeat behaviour by cohort, which is where the
            lifespan and frequency inputs should come from. If you cannot
            state a lifespan honestly, the{" "}
            <Link href="/tools/ltv-calculator/">LTV calculator</Link>{" "}
            derives the order count from a repeat rate instead.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tcl-page tcl-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Lifetime value FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tcl-page tcl-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tcl-grid-cards">
            {nextCards.map((card) => (
              <div className="tcl-card" key={card.title}>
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
          <div className="tcl-guides">
            <Link className="tcl-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tcl-page tcl-cta">
        <div className="container">
          <div className="tcl-head tcl-cta-head">
            <h2>Lifetime value built on an assumed lifespan?</h2>
            <p className="tcl-lead">
              It usually is, and the honest figure is usually shorter. The
              free audit rebuilds it from your own cohorts rather than from
              a number somebody picked.
            </p>
          </div>
          <div className="tcl-cta-btns">
            <Link className="tcl-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tcl-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

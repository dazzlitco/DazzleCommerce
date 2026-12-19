import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Customer Acquisition Cost Calculator | Free, No Email",
  description:
    "Work out blended and paid CAC, the break-even CAC your margin supports on one order and over a year, and whether you have headroom left to spend.",
  alternates: { canonical: "/tools/customer-acquisition-cost-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Customer Acquisition Cost Calculator | Free, No Email",
    description:
      "Work out blended and paid CAC, the break-even CAC your margin supports on one order and over a year, and whether you have headroom left to spend.",
    url: "/tools/customer-acquisition-cost-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Acquisition Cost Calculator | Free, No Email",
    description:
      "Work out blended and paid CAC, the break-even CAC your margin supports on one order and over a year, and whether you have headroom left to spend.",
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
    <div className="tca-head">
      <p className="tca-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tca-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is the difference between blended CAC and paid CAC?",
    a: "Blended CAC divides every marketing cost by every new customer, including those acquired organically. Paid CAC divides media spend by the customers the ad platforms claim. Blended is the honest business number; paid is useful for steering a channel. The calculator shows both because the gap between them is itself information.",
  },
  {
    q: "What is a good CAC?",
    a: "There is no universal answer and this tool deliberately does not print one. The only benchmark that means anything is your own break-even, which comes out of your contribution per order and your repeat rate. A $60 CAC is excellent on a $90 contribution and ruinous on a $20 one.",
  },
  {
    q: "Should CAC include agency fees and creative?",
    a: "Yes, if you want the number to match reality. Anything you would not be spending if you were not acquiring customers belongs in the total. Media-only CAC is a channel metric, not a business one, and the difference between the two is usually large enough to change decisions.",
  },
  {
    q: "Is CAC the same as cost per acquisition?",
    a: "Not usually. Cost per acquisition in an ad platform counts conversions, which include repeat buyers and sometimes non-purchase events. CAC counts first-time customers only. Using them interchangeably is the fastest way to understate what you are paying.",
  },
  {
    q: "Can I spend above my first-order break-even?",
    a: "Yes, if the repeat rate is real and the cash is there. That is exactly what the twelve-month break-even column is for. The orders-to-payback figure tells you how long the money is tied up, which is a financing question as much as a marketing one.",
  },
  {
    q: "How does this relate to lifetime value?",
    a: (
      <>
        Directly. CAC is what you pay; lifetime value is what you get back.
        The{" "}
        <Link href="/tools/customer-lifetime-value-calculator/">
          lifetime value calculator
        </Link>{" "}
        works out the other half and prints the LTV to CAC ratio that puts
        the two together.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-user-plus",
    title: "Dividing by orders instead of customers",
    body: "A repeat order is not an acquisition. Counting it as one can halve the reported CAC on a store with decent retention, which is precisely the store that needs the number to be right.",
  },
  {
    icon: "fa-solid fa-file-invoice-dollar",
    title: "Leaving out everything that is not media",
    body: "Agency retainers, creative production, photography, influencer fees and tooling are all costs of acquiring a customer. Excluding them is the most common reason CAC and the P&L disagree.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Using platform-attributed customers",
    body: "Every platform claims customers other channels reached first. Paid CAC built on those numbers is always the flattering version.",
  },
  {
    icon: "fa-solid fa-hourglass-half",
    title: "Judging against twelve-month break-even without the cash",
    body: "Spending to a twelve-month payback is defensible only if you can fund the gap. The orders-to-payback output is there to make that decision explicit.",
  },
];

const nextCards = [
  {
    img: "/images/tdp-margin.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    kicker: "CALCULATOR",
    title: "Profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "Works out the contribution per order this calculator asks for, from your price and cost lines.",
  },
  {
    img: "/images/tca-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    kicker: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The same margin expressed as the return on ad spend a campaign has to beat.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us check the numbers",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether reported CAC reconciles to the accounts.",
  },
];

export default function CustomerAcquisitionCostCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tca-hero">
        <div className="container">
          <p className="tca-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › CAC
          </p>
          <div className="tca-hero-pills">
            <Link className="tca-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tca-hero-pill" href="/resources/">
              Marketing
            </Link>
          </div>
          <h1>Customer Acquisition Cost Calculator</h1>
          <p className="tca-hero-intro">
            What you pay for a customer only means something next to what
            that customer is worth. This works out blended CAC and paid CAC
            side by side, then compares both against the break-even your
            margin supports on the first order and across a year.
          </p>
          <div className="tca-stats">
            <div className="tca-stat">
              <p className="tca-stat-label">INPUTS</p>
              <p className="tca-stat-value">Six</p>
            </div>
            <div className="tca-stat">
              <p className="tca-stat-label">RUNS IN</p>
              <p className="tca-stat-value">Your browser</p>
            </div>
            <div className="tca-stat">
              <p className="tca-stat-label">EMAIL REQUIRED</p>
              <p className="tca-stat-value">No</p>
            </div>
            <div className="tca-stat">
              <p className="tca-stat-label">FORMULA</p>
              <p className="tca-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tca-hero-btns">
            <Link className="tca-btn" href="#tc-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tca-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tca-hero-img">
            <Image
              src="/images/tlv-tc.webp"
              alt="Working through acquisition cost figures on paper with a calculator and pen"
              width={1920}
              height={1280}
            />
            <p className="tca-hero-summary">
              Paid CAC flatters. Blended CAC is the number the bank
              statement agrees with.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tca-page tca-calculator" id="tc-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-calculator", text: "The calculator" }}
            h2="What a customer costs, and what one is worth"
            lead="Six inputs from a single period. Change any of them and every figure updates as you type."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tca-page tca-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Why the two CAC figures disagree"
            lead="Paid CAC is the number in the platform. Blended CAC is the number the bank statement agrees with."
          />
          <div className="tca-split">
            <div className="tca-split-text">
              <p>
                Paid CAC divides media spend by the customers the platforms
                claim. It excludes agency fees, creative and tooling, and
                it counts customers who would have found you anyway.
                Blended CAC divides every marketing cost by every new
                customer, including the ones organic search and word of
                mouth brought in. The first is useful for steering a
                channel; the second is what the business actually paid.
              </p>
              <p>
                The gap between them is worth watching over time rather
                than in a single month. Widening usually means paid is
                buying customers organic would have delivered anyway;
                narrowing usually means paid is genuinely reaching new
                people. Neither is visible if you only ever look at one of
                the two.
              </p>
              <ul className="tca-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Count new customers, not orders — repeat orders are not
                  acquisitions
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Put agency fees and creative in the total, or blended CAC
                  is fiction
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Compare against break-even from your own margin, never a
                  benchmark
                </li>
              </ul>
            </div>
            <div className="tca-split-img">
              <Image
                src="/images/tca-read.webp"
                alt="Team reviewing marketing spend and new customer numbers together at a desk"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tca-page tca-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways CAC gets understated"
            lead="Each of these makes acquisition look cheaper than it is, which is the direction that keeps budgets growing."
          />
          <div className="tca-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tca-wrong-card" key={card.title}>
                <div className="tca-wrong-head">
                  <span className="tca-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tca-closing">
            Our{" "}
            <Link href="/guides/ecommerce-marketing/">marketing guide</Link>{" "}
            covers where CAC sits among the numbers that decide what a
            channel can afford.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tca-page tca-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="CAC FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tca-page tca-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tca-grid-cards">
            {nextCards.map((card) => (
              <div className="tca-card" key={card.title}>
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
          <div className="tca-guides">
            <Link className="tca-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tca-page tca-cta">
        <div className="container">
          <div className="tca-head tca-cta-head">
            <h2>Blended CAC above break-even?</h2>
            <p className="tca-lead">
              It is more common than platform reporting suggests, and it is
              usually invisible until somebody puts the non-media costs in.
              The free audit reconciles acquisition cost against what the
              business actually spent.
            </p>
          </div>
          <div className="tca-cta-btns">
            <Link className="tca-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tca-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "PPC Budget Calculator: Spend to Hit Target | Free",
  description:
    "Work backwards from a revenue target to the paid media budget it needs, with the daily spend, cost per order and the break-even ROAS your margin has to beat.",
  alternates: { canonical: "/tools/ppc-budget-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "PPC Budget Calculator: Spend to Hit Target | Free",
    description:
      "Work backwards from a revenue target to the paid media budget it needs, with the daily spend, cost per order and the break-even ROAS your margin has to beat.",
    url: "/tools/ppc-budget-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Budget Calculator: Spend to Hit Target | Free",
    description:
      "Work backwards from a revenue target to the paid media budget it needs, with the daily spend, cost per order and the break-even ROAS your margin has to beat.",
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
    <div className="tpb-head">
      <p className="tpb-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tpb-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "How much should I spend on Google Ads?",
    a: "Enough to buy the orders your target needs at the cost per order your margin can carry — which is what this calculator works out rather than guesses at. Percentage-of-revenue rules of thumb are popular because they are easy, but they ignore conversion rate, order value and click price entirely, and those three decide the answer. Start from the target, check the implied ROAS against break-even, and only then compare the figure to what you spent last year.",
  },
  {
    q: "What is the difference between this and the PPC budget template?",
    a: (
      <>
        This calculator sizes the budget. The{" "}
        <Link href="/resources/templates/ppc-budget-template/">
          PPC budget template
        </Link>{" "}
        is a spreadsheet that takes a budget you have already agreed and paces
        it — splitting it by channel and campaign, tracking spend against plan
        week by week, and flagging when a campaign is running hot. Size it
        here, pace it there.
      </>
    ),
  },
  {
    q: "Should I use a thirty-day month for the daily budget?",
    a: "It is the convention and it is what platforms use for a monthly cap, which is why this calculator does the same. If you are planning an actual calendar month, divide the total by the real number of days instead — the difference between 28 and 31 days is more than ten per cent of daily spend, which is enough to matter at the end of February.",
  },
  {
    q: "What if the implied ROAS is below break-even?",
    a: (
      <>
        Then the plan loses money on first purchase, and you have three honest
        options: raise the conversion rate, raise average order value, or
        accept the loss deliberately because the customer is worth more than
        one order. Our{" "}
        <Link href="/tools/ltv-calculator/">LTV calculator</Link> tells you
        whether the third option is real for your repeat rate, rather than a
        hope.
      </>
    ),
  },
  {
    q: "Does this cover Meta, Amazon or Microsoft Ads?",
    a: "Yes. The arithmetic is platform-agnostic — any channel where you have a cost per click, a conversion rate and an order value fits the same model. Run it once per channel rather than once blended, because the click prices and conversion rates usually differ by more than the budget split does.",
  },
  {
    q: "Why is my budget so much bigger than last year for the same target?",
    a: "Almost always the click price. Cost per order is cost per click divided by conversion rate, so a 30% rise in click price puts 30% on the budget with nothing else changing. Enter last year’s cost per click alongside this year’s and the gap between the two budgets is the auction inflation you are absorbing.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-chart-simple",
    title: "Using sitewide conversion rate",
    body: "Paid traffic converts differently from email, direct and organic, usually worse. Planning a paid budget on a blended rate understates the clicks needed, often by a third, and the overspend appears in week two.",
  },
  {
    icon: "fa-solid fa-arrow-trend-up",
    title: "Assuming the click price holds at scale",
    body: "Doubling the budget does not buy twice the clicks at the same price. You buy the cheap inventory first, and the marginal click gets steadily dearer. Any large increase should be modelled at a higher cost per click than today.",
  },
  {
    icon: "fa-solid fa-crosshairs",
    title: "Setting the budget before the target",
    body: "A budget chosen first is a number with no argument behind it. Working back from revenue at least makes the assumptions visible, so the conversation becomes about whether the conversion rate is real rather than whether the budget feels big.",
  },
  {
    icon: "fa-solid fa-people-arrows",
    title: "Ignoring what paid takes from organic",
    body: "Some share of paid orders would have arrived through organic or direct anyway. Without a holdout test that share is unknowable, so treat the contribution figure here as the optimistic end of the range.",
  },
];

const nextCards = [
  {
    img: "/images/tli-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    kicker: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The margin side in detail: the return on ad spend a campaign has to beat before it makes money.",
  },
  {
    img: "/images/tpb-template.webp",
    alt: "Overhead view of a laptop showing paid media performance charts",
    kicker: "TEMPLATE",
    title: "PPC budget template",
    href: "/resources/templates/ppc-budget-template/",
    body: "Takes the budget this page sizes and paces it across a quarter by channel, with variance flagged weekly.",
  },
  {
    img: "/images/tpb-guide.webp",
    alt: "Marketer reviewing an eCommerce paid advertising performance dashboard on a laptop",
    kicker: "GUIDE",
    title: "eCommerce PPC guide",
    href: "/guides/ecommerce-ppc/",
    body: "Account structure, bidding, feeds and measurement — how the budget gets spent once it is agreed.",
  },
];

export default function PpcBudgetCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tpb-hero">
        <div className="container">
          <p className="tpb-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › PPC budget
          </p>
          <div className="tpb-hero-pills">
            <Link className="tpb-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tpb-hero-pill" href="/ecommerce-ppc/">
              Paid media
            </Link>
          </div>
          <h1>PPC Budget Calculator</h1>
          <p className="tpb-hero-intro">
            Most paid media budgets are set by taking last month and adding a
            bit. This does it the other way round: start with the revenue the
            business needs, work back through order value, conversion rate and
            cost per click, and find out what the plan actually costs — and
            whether the margin behind it can carry the answer.
          </p>
          <div className="tpb-stats">
            <div className="tpb-stat">
              <p className="tpb-stat-label">INPUTS</p>
              <p className="tpb-stat-value">Six</p>
            </div>
            <div className="tpb-stat">
              <p className="tpb-stat-label">RUNS IN</p>
              <p className="tpb-stat-value">Your browser</p>
            </div>
            <div className="tpb-stat">
              <p className="tpb-stat-label">EMAIL REQUIRED</p>
              <p className="tpb-stat-value">No</p>
            </div>
            <div className="tpb-stat">
              <p className="tpb-stat-label">FORMULA</p>
              <p className="tpb-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tpb-hero-btns">
            <Link className="tpb-btn" href="#pb-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tpb-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tpb-hero-img">
            <Image
              src="/images/tli-ppc.webp"
              alt="Calculator, banknotes and a notebook laid out for a paid media budget plan"
              width={1920}
              height={1280}
            />
            <p className="tpb-hero-summary">
              A budget is a consequence of a target, a conversion rate and a
              click price. It is not a starting point.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tpb-page tpb-calculator" id="pb-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What the target costs, before anyone commits to it"
            lead="Start with the revenue number the business has already agreed, then let the account data decide what it takes to get there. Six inputs, all of which you either know or can pull in five minutes."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tpb-page tpb-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The budget is an output, and the click price is the risk"
            lead="Two of these six inputs decide almost everything, and only one of them is under your control."
          />
          <div className="tpb-split">
            <div className="tpb-split-text">
              <p>
                Cost per order is cost per click divided by conversion rate,
                which means the budget scales linearly with the click price
                and inversely with the conversion rate. Take the defaults: at
                a 3.2% conversion rate and 85 cents a click, an order costs
                $26.56 and the plan works comfortably. Let the click price
                drift to $1.20 and the same target needs $23,800 — a 41%
                increase in budget for exactly the same revenue, with nothing
                having changed on the site at all.
              </p>
              <p>
                That asymmetry is why conversion rate work usually beats bid
                work. A move from 3.2% to 3.8% cuts the required budget by
                about sixteen per cent and keeps cutting it every month
                afterwards, while a bid reduction that wins you a lower click
                price is competitive and temporary. Run the plan at both your
                current conversion rate and a realistic improved one before
                signing off the number — the gap between them is the business
                case for the CRO work.
              </p>
              <ul className="tpb-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Use paid-traffic conversion rate and order value, not
                  sitewide figures
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Model a 20% higher click price as well — auctions do not
                  stay still
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Check the answer against what the account can actually
                  spend at that price
                </li>
              </ul>
            </div>
            <div className="tpb-split-img">
              <Image
                src="/images/tpb-read.webp"
                alt="Notebook and office supplies on a desk set out for quarterly budget planning"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tpb-page tpb-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a PPC budget goes wrong on paper"
            lead="Each of these produces a plan that is internally consistent and undeliverable."
          />
          <div className="tpb-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tpb-wrong-card" key={card.title}>
                <div className="tpb-wrong-head">
                  <span className="tpb-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tpb-closing">
            Our{" "}
            <Link href="/tools/break-even-roas-calculator/">
              break-even ROAS calculator
            </Link>{" "}
            works the margin side in more detail, and the{" "}
            <Link href="/resources/templates/ppc-budget-template/">
              PPC budget template
            </Link>{" "}
            takes the answer from this page and paces it across a quarter by
            channel. Running it the other way — from the traffic you already
            have to the revenue it produces — is the{" "}
            <Link href="/tools/ecommerce-revenue-calculator/">
              eCommerce revenue calculator
            </Link>
            {"."}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tpb-page tpb-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="PPC budget FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tpb-page tpb-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tpb-grid-cards">
            {nextCards.map((card) => (
              <div className="tpb-card" key={card.title}>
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
          <div className="tpb-guides">
            <Link className="tpb-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tpb-page tpb-cta">
        <div className="container">
          <div className="tpb-head tpb-cta-head">
            <h2>Budget agreed, confidence low?</h2>
            <p className="tpb-lead">
              The gap is usually the conversion rate the plan assumes. The
              free audit checks whether paid traffic converts the way the
              spreadsheet says before the money goes out of the door.
            </p>
          </div>
          <div className="tpb-cta-btns">
            <Link className="tpb-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tpb-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Discount & Profit Calculator: Margin Impact | Free",
  description:
    "See what a discount does to your margin, how many extra units you need to stand still, and the deepest discount your expected uplift can support.",
  alternates: { canonical: "/tools/discount-profit-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Discount & Profit Calculator: Margin Impact | Free",
    description:
      "See what a discount does to your margin, how many extra units you need to stand still, and the deepest discount your expected uplift can support.",
    url: "/tools/discount-profit-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discount & Profit Calculator: Margin Impact | Free",
    description:
      "See what a discount does to your margin, how many extra units you need to stand still, and the deepest discount your expected uplift can support.",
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
    <div className="tdp-head">
      <p className="tdp-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tdp-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "How do I work out profit after a discount?",
    a: "Take the discounted price, subtract the landed cost of goods and every variable cost per unit, and what is left is the contribution that sale produces. Multiply by the units you expect to sell. The mistake is subtracting the discount from the margin percentage instead of from the price — the discount reduces revenue while every cost stays exactly where it was, so it lands entirely on contribution.",
  },
  {
    q: "How much extra volume does a discount need?",
    a: "More than people expect. The formula is full-price contribution divided by discounted contribution, minus one. At the defaults here that is 80% more units to break even on a 20% discount. As a rule of thumb, the thinner the starting margin the steeper the required uplift, and below about a 25% margin most double-digit discounts cannot be rescued by volume at all.",
  },
  {
    q: "What discount can I actually afford?",
    a: (
      <>
        The{" "}
        <strong>deepest discount your uplift supports</strong> tile answers
        exactly that: it solves for the discount at which the extra volume
        you entered exactly replaces the margin you gave away. If that
        figure comes back below the discount you were planning, the
        promotion loses money at your own uplift estimate — before any
        fixed costs.
      </>
    ),
  },
  {
    q: "Should I use gross margin or contribution margin?",
    a: "Contribution, every time. Gross margin stops at cost of goods and ignores payment fees, pick and pack and delivery, all of which you still pay on a discounted order. Using gross margin will tell you a promotion is affordable when it is not, and the gap widens as the discount deepens.",
  },
  {
    q: "Does this handle buy-one-get-one or free shipping offers?",
    a: "Indirectly, and usefully. A BOGO is a 50% discount across two units — enter it that way. Free shipping is not a discount at all: leave the price alone and move the delivery cost into the variable cost line, which shows you the same contribution damage without pretending the customer paid less.",
  },
  {
    q: "What about the customers who would have bought anyway?",
    a: "This calculator deliberately does not model that, because nobody can measure it without a holdout group. It matters a great deal though: if half your promotional volume would have converted at full price, the real result is materially worse than the profit change shown here. Treat that tile as the optimistic case.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-percent",
    title: "Confusing discount off price with margin lost",
    body: "Twenty per cent off the price is almost never twenty per cent off the profit. On a 45% margin it removes about 44% of the contribution per unit, and on a thin margin it can remove all of it.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Discounting people who would have paid full price",
    body: "A sitewide code goes to everyone, including the customers already in the checkout. Most promotions lose more to that than they gain in new demand, and a targeted code costs a fraction as much.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Using a blended catalogue margin",
    body: "Across a range with a three-to-one margin spread, one discount rate produces one profitable half and one unprofitable half. Price the promotion per product, or at least per margin tier.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Forgetting returns on discounted stock",
    body: "Promotional orders are returned more often in most categories, and a returned discounted unit costs the outbound delivery and the payment fee against a contribution that was already smaller.",
  },
];

const nextCards = [
  {
    img: "/images/tdp-margin.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    kicker: "CALCULATOR",
    title: "Profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "Works out the full-price contribution this tool starts from, including fees, delivery and returns.",
  },
  {
    img: "/images/tdp-cro.webp",
    alt: "Shopper navigating an online store on a laptop, the sessions a conversion rate is measured across",
    kicker: "CALCULATOR",
    title: "Conversion rate calculator",
    href: "/tools/conversion-rate-calculator/",
    body: "Before discounting to fix demand, check whether the problem is actually a step in the funnel.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us price the promotion",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including what your last four promotions actually earned once returns were settled.",
  },
];

export default function DiscountProfitCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tdp-hero">
        <div className="container">
          <p className="tdp-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Discount &amp; profit
          </p>
          <div className="tdp-hero-pills">
            <Link className="tdp-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tdp-hero-pill"
              href="/ecommerce-management/"
            >
              Pricing
            </Link>
          </div>
          <h1>Discount and Profit Calculator</h1>
          <p className="tdp-hero-intro">
            A twenty per cent discount rarely costs twenty per cent. It
            comes out of contribution, not price, so the margin damage is
            usually two or three times what it looks like — and the extra
            volume needed to cover it is larger than almost anyone guesses.
            This prices the discount before you run it.
          </p>
          <div className="tdp-stats">
            <div className="tdp-stat">
              <p className="tdp-stat-label">INPUTS</p>
              <p className="tdp-stat-value">Six</p>
            </div>
            <div className="tdp-stat">
              <p className="tdp-stat-label">RUNS IN</p>
              <p className="tdp-stat-value">Your browser</p>
            </div>
            <div className="tdp-stat">
              <p className="tdp-stat-label">EMAIL REQUIRED</p>
              <p className="tdp-stat-value">No</p>
            </div>
            <div className="tdp-stat">
              <p className="tdp-stat-label">FORMULA</p>
              <p className="tdp-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tdp-hero-btns">
            <Link className="tdp-btn" href="#dp-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tdp-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tdp-hero-img">
            <Image
              src="/images/tav-sale.webp"
              alt="Hand holding red and white sale tags, the discount decision this calculator prices"
              width={1920}
              height={1280}
            />
            <p className="tdp-hero-summary">
              The question is never what the discount costs. It is how much
              more you have to sell to get it back.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tdp-page tdp-calculator" id="dp-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What the discount costs, and what it has to earn back"
            lead="Six inputs for one product or one promotion. The last one is your honest guess at the uplift — everything else is on your P&L already."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tdp-page tdp-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Discounts come out of contribution, not price"
            lead="That one sentence explains why almost every promotion underperforms the plan it was approved on."
          />
          <div className="tdp-split">
            <div className="tdp-split-text">
              <p>
                At the defaults the product sells for $60 against $33 of
                landed cost and variable cost, so each sale contributes $27.
                Take 20% off and the price falls by $12 — but the costs do
                not move, so contribution falls from $27 to $15. That is a
                44% cut in profit per unit for a 20% cut in price, and it is
                the reason a promotion that felt modest in the meeting shows
                up as a hole in the month.
              </p>
              <p>
                The volume required to repair that is the part nobody
                estimates well. Standing still needs 80% more units, not
                20%. Most discounts do not move volume anywhere near that
                much, which is why the honest reason to run one is usually
                something other than profit this month: clearing stock
                before it ages, winning a first order from a customer you
                intend to keep, or defending a position over a trading
                weekend. Those are all defensible. They are just not the
                same as the promotion paying for itself.
              </p>
              <ul className="tdp-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Decide what the discount is buying before deciding how
                  deep it goes
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Run the numbers per product, never on a blended catalogue
                  margin
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Measure the uplift against a comparable period, not
                  against the forecast
                </li>
              </ul>
            </div>
            <div className="tdp-split-img">
              <Image
                src="/images/tdp-read.webp"
                alt="Sale cards arranged on a plain background, representing a planned promotion calendar"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tdp-page tdp-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a promotion quietly loses money"
            lead="Each of these is invisible in the revenue line and obvious in the contribution line."
          />
          <div className="tdp-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tdp-wrong-card" key={card.title}>
                <div className="tdp-wrong-head">
                  <span className="tdp-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tdp-closing">
            Our{" "}
            <Link href="/tools/ecommerce-profit-margin-calculator/">
              profit margin calculator
            </Link>{" "}
            works out the contribution figure this tool asks for, including
            the returns model — run that first if you are not sure what a
            full-price unit actually leaves behind.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tdp-page tdp-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Discount and profit FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tdp-page tdp-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tdp-grid-cards">
            {nextCards.map((card) => (
              <div className="tdp-card" key={card.title}>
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
          <div className="tdp-guides">
            <Link className="tdp-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tdp-page tdp-cta">
        <div className="container">
          <div className="tdp-head tdp-cta-head">
            <h2>Discounting because demand is soft?</h2>
            <p className="tdp-lead">
              It is the fastest lever and the most expensive one. The free
              audit looks at whether the traffic, the product pages or the
              checkout are the real constraint before you give away the
              margin.
            </p>
          </div>
          <div className="tdp-cta-btns">
            <Link className="tdp-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tdp-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

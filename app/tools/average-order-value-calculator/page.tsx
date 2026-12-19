import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Average Order Value Calculator (AOV) | Free, No Email",
  description:
    "Work out your average order value, items per order and average item price, then price what a ten per cent lift would add at your own contribution margin.",
  alternates: { canonical: "/tools/average-order-value-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Average Order Value Calculator (AOV) | Free, No Email",
    description:
      "Work out your average order value, items per order and average item price, then price what a ten per cent lift would add at your own contribution margin.",
    url: "/tools/average-order-value-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Average Order Value Calculator (AOV) | Free, No Email",
    description:
      "Work out your average order value, items per order and average item price, then price what a ten per cent lift would add at your own contribution margin.",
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
    <div className="tav-head">
      <p className="tav-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tav-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "How do you calculate average order value?",
    a: (
      <>
        Revenue divided by number of orders over the same period. Use
        merchandise revenue net of discounts and returns, and exclude any
        delivery charged to the customer — including it inflates the figure
        on every single order. Per customer rather than per order is a
        different measure entirely; for that, the{" "}
        <Link href="/tools/ltv-calculator/">LTV calculator</Link> is the
        right tool.
      </>
    ),
  },
  {
    q: "What is a good average order value?",
    a: "There is no useful cross-category benchmark, because AOV is mostly a function of what you sell. A supplements brand at $45 and a furniture retailer at $900 can be equally healthy. The comparisons that mean something are your own AOV by channel, by device and against the same period last year — and the relationship between AOV and what it costs you to acquire an order.",
  },
  {
    q: "Should I raise basket size or item price?",
    a: "Read items per order first. Below roughly 1.5 items, the opportunity is almost always basket size: bundles, cross-sells and a threshold placed correctly. Above about three items, baskets are already full and further work there produces very little, so the way up is range architecture — better products at higher price points, and merchandising that puts them in front of people.",
  },
  {
    q: "Where should I set my free delivery threshold?",
    a: "Somewhere between eight and twenty-five per cent above your current average order value, which is the band this calculator flags green. Below AOV it is cleared by most baskets already and changes nothing; far above it and customers stop trying rather than add items. Then check the margin: the delivery you are giving away has to cost less than the contribution on whatever the threshold persuades people to add.",
  },
  {
    q: "Does raising AOV always increase profit?",
    a: (
      <>
        No, and this is the most common trap. A basket grown with a 20%
        discount code can lift the average while lowering contribution per
        order. That is why the calculator prices the uplift in contribution
        rather than revenue, and why any threshold or bundle offer should be
        run through the{" "}
        <Link href="/tools/discount-profit-calculator/">
          discount and profit calculator
        </Link>{" "}
        first.
      </>
    ),
  },
  {
    q: "How does AOV affect what I can spend on advertising?",
    a: "Directly and proportionally. Contribution per order is average order value times contribution margin, and that figure is the ceiling on what you can pay to acquire an order. A ten per cent lift in AOV raises the acquisition cost you can afford by ten per cent, on every campaign, permanently — which is why it usually beats bidding harder.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-tags",
    title: "Buying the uplift with a discount",
    body: "Spend $100 and get 20% off raises AOV and lowers contribution at the same time. Any threshold offer has to be worth less than the margin on the item it persuades people to add, which is why this calculator prices the lift in contribution.",
  },
  {
    icon: "fa-solid fa-chart-column",
    title: "Reading the mean when the spread is wide",
    body: "A handful of trade or bulk orders drags the average well above anything a typical customer spends. If your median order is a long way below your mean, the average is describing a customer you do not really have.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Counting delivery income in revenue",
    body: "Including shipping charged to the customer inflates AOV by a few dollars on every order and makes threshold changes look more effective than they were. Use merchandise revenue, net of discounts and returns.",
  },
  {
    icon: "fa-solid fa-code-branch",
    title: "Blending every channel into one figure",
    body: "Email and returning customers buy larger baskets than cold paid traffic almost everywhere. A blended AOV moves whenever the traffic mix moves, so a figure can rise in a month where no customer behaved differently.",
  },
];

const nextCards = [
  {
    img: "/images/tav-def.webp",
    alt: "Calculator, glasses and folders on a desk used for order value calculations",
    kicker: "DEFINITION",
    title: "What is average order value?",
    href: "/resources/glossary/average-order-value/",
    body: "The formula, the three levers and when raising it costs more than it returns.",
  },
  {
    img: "/images/tav-sale.webp",
    alt: "Hand holding red and white sale tags, the discount decision this calculator prices",
    kicker: "CALCULATOR",
    title: "Discount and profit calculator",
    href: "/tools/discount-profit-calculator/",
    body: "Price any threshold or bundle offer before you run it — discounts come out of contribution, not price.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us check the threshold",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether your delivery threshold sits anywhere near the right level.",
  },
];

export default function AverageOrderValueCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tav-hero">
        <div className="container">
          <p className="tav-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Average order value
          </p>
          <div className="tav-hero-pills">
            <Link className="tav-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tav-hero-pill"
              href="/conversion-rate-optimization/"
            >
              Conversion
            </Link>
          </div>
          <h1>Average Order Value Calculator</h1>
          <p className="tav-hero-intro">
            Average order value is revenue divided by orders, which takes
            about four seconds and tells you nothing on its own. What matters
            is the two numbers underneath it — how many items go in a basket
            and what each one costs — because those are the levers, and
            whether your delivery threshold is placed where it can actually
            pull one of them.
          </p>
          <div className="tav-stats">
            <div className="tav-stat">
              <p className="tav-stat-label">INPUTS</p>
              <p className="tav-stat-value">Six</p>
            </div>
            <div className="tav-stat">
              <p className="tav-stat-label">RUNS IN</p>
              <p className="tav-stat-value">Your browser</p>
            </div>
            <div className="tav-stat">
              <p className="tav-stat-label">EMAIL REQUIRED</p>
              <p className="tav-stat-value">No</p>
            </div>
            <div className="tav-stat">
              <p className="tav-stat-label">FORMULA</p>
              <p className="tav-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tav-hero-btns">
            <Link className="tav-btn" href="#av-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tav-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tav-hero-img">
            <Image
              src="/images/tsp-aov.webp"
              alt="Shopping trolley filled with goods, the basket size an average order value measures"
              width={1920}
              height={1280}
            />
            <p className="tav-hero-summary">
              AOV is the one growth lever that costs nothing in media and
              compounds against every campaign you run.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tav-page tav-calculator" id="av-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="The average, the two levers under it, and what a lift is worth"
            lead="Five figures from one reporting period plus the uplift you want to test. Everything recalculates as you type and nothing leaves your browser."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tav-page tav-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="One average, two completely different levers"
          />
          <div className="tav-split">
            <div className="tav-split-text">
              <p>
                Most AOV programmes fail because they pick the lever that
                suits the tactic rather than the one the data points at.
              </p>
              <p>
                At the defaults, $80 of average order value is 1.8 items at
                $44.44 each. Whether that is a basket problem or a price
                problem changes everything about what you do next. A store
                selling 1.2 items per order has an obvious cross-sell
                opportunity and almost nothing to gain from range work. A
                store already at 3.4 items has the opposite problem: baskets
                are full and the way up is through better products at higher
                price points, not another bundle.
              </p>
              <p>
                The delivery threshold is the cheapest lever of the lot and
                the most commonly misplaced. Set below your average order
                value it does nothing at all, because the baskets that reach
                it were always going to. Set far above it and customers stop
                trying. Somewhere between eight and twenty-five per cent
                above AOV, it reliably moves a meaningful share of baskets,
                and the calculator flags whether yours is in that band.
              </p>
              <ul className="tav-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Read items per order before deciding what work to commission
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Check AOV by channel — paid traffic usually buys smaller
                  baskets
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Judge every AOV tactic on contribution, not on the average
                  itself
                </li>
              </ul>
            </div>
            <div className="tav-split-img">
              <Image
                src="/images/tav-read.webp"
                alt="Counter in a styled clothing store where basket-building merchandising decisions are made"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tav-page tav-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways average order value misleads"
            lead="Each of these raises the average while leaving the business no better off."
          />
          <div className="tav-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tav-wrong-card" key={card.title}>
                <div className="tav-wrong-head">
                  <span className="tav-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tav-closing">
            Our{" "}
            <Link href="/resources/glossary/average-order-value/">
              average order value definition
            </Link>{" "}
            covers the formula and the three levers in more depth, and the{" "}
            <Link href="/tools/discount-profit-calculator/">
              discount and profit calculator
            </Link>{" "}
            prices any threshold offer before you run it.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tav-page tav-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Average order value FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tav-page tav-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tav-grid-cards">
            {nextCards.map((card) => (
              <div className="tav-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1024}
                  height={640}
                />
                <h4>{card.kicker}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tav-guides">
            <Link className="tav-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tav-page tav-cta">
        <div className="container">
          <div className="tav-head tav-cta-head">
            <h2>Average order value flat for a year?</h2>
            <p className="tav-lead">
              It usually means the basket levers have never been tested
              properly. The free audit looks at threshold placement,
              cross-sell position and range architecture, and says which of
              the three is worth the effort.
            </p>
          </div>
          <div className="tav-cta-btns">
            <Link className="tav-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tav-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

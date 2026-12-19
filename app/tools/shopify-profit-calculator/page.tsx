import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopify Profit Calculator: Fees & Break-Even | Free | Dazzle Commerce",
  description:
    "Work out contribution per order after payment fees, fulfilment and marketing, then find how many orders a month it takes to cover your plan and apps.",
  alternates: {
    canonical: "https://dazzlecommerce.com/tools/shopify-profit-calculator/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/shopify-profit-calculator/",
    siteName: "Dazzle Commerce",
    title: "Shopify Profit Calculator: Fees & Break-Even | Free | Dazzle Commerce",
    description:
      "Work out contribution per order after payment fees, fulfilment and marketing, then find how many orders a month it takes to cover your plan and apps.",
    modifiedTime: "2026-09-23T08:24:43-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Profit Calculator: Fees & Break-Even | Free | Dazzle Commerce",
    description:
      "Work out contribution per order after payment fees, fulfilment and marketing, then find how many orders a month it takes to cover your plan and apps.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string | null; text: string };

function SectionHead({
  eyebrow,
  h2,
  lead,
}: {
  eyebrow: Eyebrow;
  h2: string;
  lead?: string;
}) {
  return (
    <div className="tsp-head">
      <p className="tsp-eyebrow">
        {eyebrow.icon ? (
          <i className={eyebrow.icon} aria-hidden="true" />
        ) : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tsp-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good profit margin on Shopify?",
    a: "Contribution margin of 25% or better after payment fees, fulfilment and marketing is a comfortable place to run a store, which is where this calculator turns the tile green. Below 10% there is not enough left to absorb a bad delivery month or a rise in click prices. Bear in mind this is contribution, not net: the fixed-cost tiles exist precisely because contribution margin can look healthy while the monthly stack eats all of it.",
  },
  {
    q: "What fees does Shopify charge?",
    a: "A monthly plan fee, payment processing on every order through Shopify Payments, and an additional transaction fee if you use a third-party gateway instead. Then there is everything Shopify does not charge but the store still pays: app subscriptions, themes, and whatever your fulfilment actually costs. In our experience the app stack is larger than the plan fee at almost every store past a few hundred orders a month.",
  },
  {
    q: "How many orders do I need to break even on Shopify?",
    a: "Fixed costs divided by contribution per order. At the defaults here — $2,400 a month against $17.59 of contribution — it is 137 orders, or about $8,050 of revenue. That is the number worth writing on a wall, because it converts an abstract monthly bill into a daily order target: 137 orders is roughly four and a half a day.",
  },
  {
    q: "Should I include my own salary in fixed costs?",
    a: "If you want the figure to describe a business rather than a hobby, yes. Any retained cost that arrives whether or not you sell anything belongs in that field — your own draw, a part-time VA, a retained agency. Leaving them out is how a store appears to break even for two years without ever paying anybody.",
  },
  {
    q: "How is this different from your profit margin calculator?",
    a: (
      <>
        Cost shape. The{" "}
        <Link href="/tools/ecommerce-profit-margin-calculator/">
          eCommerce profit margin calculator
        </Link>{" "}
        is platform-agnostic, works per unit and models returns in detail. This
        one works per order, uses the Shopify fee structure, and adds the
        monthly fixed-cost stack and break-even volume, which is the part of
        Shopify economics that actually catches people out.
      </>
    ),
  },
  {
    q: "Does this work for WooCommerce or BigCommerce?",
    a: "Yes, unchanged. Any hosted or self-hosted store has the same shape: a payment rate per order, fulfilment per order, marketing per order and a monthly stack of platform, hosting, plugins and people. Only the labels differ, and the break-even arithmetic is identical.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-puzzle-piece",
    title: "Forgetting the app stack",
    body: "Apps are billed monthly, arrive one at a time and never get reviewed together. Most stores we audit are paying for at least one app nobody uses and two that overlap. It belongs in fixed costs, in full.",
  },
  {
    icon: "fa-solid fa-truck",
    title: "Treating delivery as covered by the customer",
    body: "Shipping income rarely covers shipping cost once free-delivery thresholds and returns are counted. Put the net figure in the fulfilment field — what you actually pay, after whatever the customer contributed.",
  },
  {
    icon: "fa-solid fa-credit-card",
    title: "Using the headline processing rate",
    body: "The advertised percentage excludes the fixed fee per transaction, which matters enormously on small baskets: 30 cents on a $20 order is another 1.5 points. It also excludes the extra charge Shopify applies when you use a third-party gateway.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    title: "Dividing marketing by paid orders only",
    body: "Marketing spend is paid out of the whole business, not the share a platform claims credit for. Divide total spend by total orders, or the per-order figure will look far better than the bank statement.",
  },
];

const nextCards = [
  {
    img: "/images/tef-tm.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    kicker: "CALCULATOR",
    title: "eCommerce profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "The platform-agnostic version, per unit, with returns modelled properly for categories that need it.",
  },
  {
    img: "/images/tsp-aov.webp",
    alt: "Shopping trolley filled with goods, the basket size an average order value measures",
    kicker: "CALCULATOR",
    title: "Average order value calculator",
    href: "/tools/average-order-value-calculator/",
    body: "Raise the first input on this page: basket size, item price and whether your delivery threshold is placed usefully.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us read the P&L",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including which apps are earning their subscription and which are not.",
  },
];

export default function ShopifyProfitCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tsp-hero">
        <div className="container">
          <p className="tsp-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Shopify profit
          </p>
          <div className="tsp-hero-pills">
            <Link className="tsp-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tsp-hero-pill" href="/shopify-agency/">
              Shopify
            </Link>
          </div>
          <h1>Shopify Profit Calculator</h1>
          <p className="tsp-hero-intro">
            Shopify charges very little per order and a surprising amount per
            month. That is the opposite shape to a marketplace, and it means
            the question is not really “what does this order make” but “how
            many of them does the plan, the apps and the team need before the
            store pays for itself”. This answers both from six inputs.
          </p>
          <div className="tsp-stats">
            <div className="tsp-stat">
              <p className="tsp-stat-label">INPUTS</p>
              <p className="tsp-stat-value">Six</p>
            </div>
            <div className="tsp-stat">
              <p className="tsp-stat-label">RUNS IN</p>
              <p className="tsp-stat-value">Your browser</p>
            </div>
            <div className="tsp-stat">
              <p className="tsp-stat-label">EMAIL REQUIRED</p>
              <p className="tsp-stat-value">No</p>
            </div>
            <div className="tsp-stat">
              <p className="tsp-stat-label">FORMULA</p>
              <p className="tsp-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tsp-hero-btns">
            <Link className="tsp-btn" href="#sp-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tsp-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tsp-hero-img">
            <Image
              src="/images/tsp-hero.webp"
              alt="Merchant packing a customer order into a carton, the fulfilment cost a Shopify store carries itself"
              width={1024}
              height={640}
            />
            <p className="tsp-hero-summary">
              On Shopify the dangerous costs are the ones that arrive monthly
              whether you sell anything or not.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tsp-page tsp-calculator" id="sp-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Contribution per order, and the volume your fixed costs demand"
            lead="Five per-order figures and one monthly one. The last field is the whole point — on Shopify it is usually larger than owners expect once every app is counted."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tsp-page tsp-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The payment fee is not the problem"
          />
          <div className="tsp-split">
            <div className="tsp-split-text">
              <p>
                Shopify store owners spend a great deal of energy on the
                smallest number on this page.
              </p>
              <p>
                On a $59 order at 3.4%, payment processing costs $2.01.
                Fulfilment costs $6.40 and marketing costs $12 — nine times
                the payment fee. Shaving twenty basis points off a processing
                rate saves about twelve cents an order; taking two dollars out
                of packaging and delivery saves sixteen times as much, and
                improving conversion so the marketing cost per order falls is
                larger again. The fee everyone negotiates is the one that
                matters least.
              </p>
              <p>
                The line that does bite is the monthly one. At $2,400 of plan,
                apps and tools, this store needs 137 orders a month before it
                earns a penny — roughly $8,050 of revenue gone before profit
                starts. App stacks accumulate quietly: a review app, a bundles
                app, a subscriptions app, a page builder and an email platform
                is a four-figure monthly bill that nobody signed off in one
                go. Run this number, then go and look at the bill.
              </p>
              <ul className="tsp-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Add up every app subscription before filling in the fixed
                  costs field
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Divide marketing by all orders, including organic and email
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Re-run it at your slowest month, not your best one
                </li>
              </ul>
            </div>
            <div className="tsp-split-img">
              <Image
                src="/images/tsp-read.webp"
                alt="Laptop open on a desk where a store owner reviews plan, app and payment costs"
                width={1024}
                height={658}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tsp-page tsp-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways Shopify profit gets overstated"
            lead="Each of these leaves a cost out of the per-order figure, and each is easy to do."
          />
          <div className="tsp-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tsp-wrong-card" key={card.title}>
                <div className="tsp-wrong-head">
                  <span className="tsp-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tsp-closing">
            Our{" "}
            <Link href="/tools/ecommerce-profit-margin-calculator/">
              eCommerce profit margin calculator
            </Link>{" "}
            models returns properly if your category needs it, and the{" "}
            <Link href="/tools/average-order-value-calculator/">
              average order value calculator
            </Link>{" "}
            checks whether your delivery threshold is placed where it can lift
            the basket.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tsp-page tsp-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Shopify profit FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tsp-page tsp-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tsp-grid-cards">
            {nextCards.map((card) => (
              <div className="tsp-card" key={card.title}>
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
          <div className="tsp-guides">
            <Link className="tsp-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tsp-page tsp-cta">
        <div className="container">
          <div className="tsp-head tsp-cta-head">
            <h2>Revenue up, bank balance flat?</h2>
            <p className="tsp-lead">
              On Shopify that is almost always the fixed-cost stack rather
              than the margin. The free audit reads the app bill against what
              each one actually does and says what can go.
            </p>
          </div>
          <div className="tsp-cta-btns">
            <Link className="tsp-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tsp-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

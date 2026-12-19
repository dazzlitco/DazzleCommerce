import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Revenue Calculator & Forecast | Free",
  description:
    "Build revenue from sessions, conversion rate and average order value, then project it forward at your growth rate. Revenue per session and contribution included.",
  alternates: { canonical: "/tools/ecommerce-revenue-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "eCommerce Revenue Calculator & Forecast | Free",
    description:
      "Build revenue from sessions, conversion rate and average order value, then project it forward at your growth rate. Revenue per session and contribution included.",
    url: "/tools/ecommerce-revenue-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Revenue Calculator & Forecast | Free",
    description:
      "Build revenue from sessions, conversion rate and average order value, then project it forward at your growth rate. Revenue per session and contribution included.",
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
    <div className="trv-head">
      <p className="trv-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="trv-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "How do you calculate eCommerce revenue?",
    a: "Sessions multiplied by conversion rate multiplied by average order value, over the same period for all three. Writing it as three terms rather than one number is the point: it makes every revenue plan state which term is supposed to move, and by how much. A target that quietly requires all three to improve simultaneously is usually a target that has not been checked against anything.",
  },
  {
    q: "What growth rate should I use?",
    a: "Your own, measured over the last twelve months rather than taken from the plan. Compute it as the twelfth root of this month divided by the same month last year, minus one. If that produces a number you do not like, the honest response is to change what the business does rather than the cell — a forecast built on a rate nobody has hit is just a longer way of writing a wish.",
  },
  {
    q: "Why is revenue per session the important number?",
    a: "Because it is the only figure here you can compare directly against what traffic costs. At $1.80 a session, any channel priced above that loses money before a single overhead is counted. It also improves for free every time conversion rate or order value rises, which is what makes CRO and merchandising compound in a way that buying more traffic never does.",
  },
  {
    q: "Does this forecast handle seasonality?",
    a: "No, deliberately. A smooth compound curve through a November peak is worse than useless, because the first quiet month afterwards reads as a failure. Run the calculator on a normalised month, plan peak trading separately, and compare actuals to the same month last year rather than to the curve.",
  },
  {
    q: "How is this different from the PPC budget calculator?",
    a: "Opposite directions. This one starts with the traffic and conversion you have and tells you what revenue they produce. The PPC budget calculator starts with a revenue target and tells you what paid media it would take to get there. Use this one to find a realistic number, that one to cost it.",
  },
  {
    q: "Should I forecast in revenue or contribution?",
    a: "Both, which is why the last tile exists. Revenue sets the operational plan — stock, staffing, fulfilment capacity — while contribution is what actually funds the business. If you only ever look at one of them in a planning meeting, look at contribution, because revenue grown below the cost of acquiring it is how a store gets larger and less solvent at the same time.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-arrow-up-right-dots",
    title: "Compounding a growth rate nobody achieved",
    body: "Three per cent a month is 43% a year, and five per cent is 80%. Rates that look modest in a cell become heroic over twelve. Take the rate from your own last twelve months before you take it from the plan.",
  },
  {
    icon: "fa-solid fa-snowflake",
    title: "Ignoring seasonality entirely",
    body: "A November that does three times an average month makes a smooth compound curve meaningless. Run the forecast on a normalised month and treat peak separately, or the first quarter will look like a miss that never was.",
  },
  {
    icon: "fa-solid fa-filter-circle-dollar",
    title: "Assuming bought traffic converts like current traffic",
    body: "The sessions you have now are the cheapest and best-qualified you will ever get. Doubling volume almost always lowers the blended conversion rate, so a forecast that holds it constant overstates the answer twice over.",
  },
  {
    icon: "fa-solid fa-receipt",
    title: "Forecasting revenue and calling it profit",
    body: "Revenue growth bought at a contribution margin thinner than the cost of acquiring it is how stores get bigger and poorer at the same time. The contribution tile is here so the two numbers stay in the same view.",
  },
];

const nextCards = [
  {
    img: "/images/tli-cro.webp",
    alt: "Hands on a laptop showing an online store, used to plan a conversion rate improvement",
    kicker: "CALCULATOR",
    title: "Conversion rate calculator",
    href: "/tools/conversion-rate-calculator/",
    body: "The middle term, broken into four funnel steps so you can see which one is holding revenue down.",
  },
  {
    img: "/images/tli-ppc.webp",
    alt: "A calculator, rolled banknotes, a notebook and a pen on a desk, used to plan a PPC budget",
    kicker: "CALCULATOR",
    title: "PPC budget calculator",
    href: "/tools/ppc-budget-calculator/",
    body: "The same equation run backwards: start from a revenue target and find the paid media it needs.",
  },
  {
    img: "/images/trv-growth.webp",
    alt: "A laptop showing dark analytics dashboards beside stacked cardboard boxes in a warehouse",
    kicker: "GUIDE",
    title: "eCommerce growth guide",
    href: "/guides/ecommerce-growth/",
    body: "The growth equation, the stages, cash and forecasting cadence — the management view behind this number.",
  },
];

export default function EcommerceRevenueCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="trv-hero">
        <div className="container">
          <p className="trv-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Revenue
          </p>
          <div className="trv-hero-pills">
            <Link className="trv-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="trv-hero-pill"
              href="/ecommerce-growth-assessment/"
            >
              Growth
            </Link>
          </div>
          <h1>eCommerce Revenue Calculator</h1>
          <p className="trv-hero-intro">
            Online revenue is three numbers multiplied together: sessions,
            conversion rate and average order value. Writing it that way is
            what turns a target into a plan, because it forces you to say
            which of the three is supposed to move — and a target that needs
            all three to improve at once is usually a target nobody has
            checked.
          </p>
          <div className="trv-stats">
            <div className="trv-stat">
              <p className="trv-stat-label">INPUTS</p>
              <p className="trv-stat-value">Six</p>
            </div>
            <div className="trv-stat">
              <p className="trv-stat-label">RUNS IN</p>
              <p className="trv-stat-value">Your browser</p>
            </div>
            <div className="trv-stat">
              <p className="trv-stat-label">EMAIL REQUIRED</p>
              <p className="trv-stat-value">No</p>
            </div>
            <div className="trv-stat">
              <p className="trv-stat-label">FORMULA</p>
              <p className="trv-stat-value">Printed below</p>
            </div>
          </div>
          <div className="trv-hero-btns">
            <Link className="trv-btn" href="#rv-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="trv-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="trv-hero-img">
            <Image
              src="/images/trv-hero.webp"
              alt="A desk workspace with a tablet showing candlestick trading charts under pink and blue neon lighting"
              width={1024}
              height={640}
            />
            <p className="trv-hero-summary">
              Sessions times conversion rate times order value. Every revenue
              plan is a claim about one of those three.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section trv-page trv-calculator" id="rv-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Revenue built from its parts, then projected forward"
            lead="The first three inputs produce this month. The next three turn it into a forecast you can argue with. Everything recalculates as you type and nothing leaves your browser."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section trv-page trv-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Three inputs, and only one of them is cheap to move"
            lead="The equation is simple. Deciding which term the plan depends on is the whole job."
          />
          <div className="trv-split">
            <div className="trv-split-text">
              <p>
                Sessions, conversion rate and order value each produce
                revenue in exactly the same proportion — ten per cent on any
                of the three is ten per cent on the top line. What differs
                enormously is what each costs to get. Sessions are bought and
                stop the moment you stop paying. Conversion rate and order
                value are earned once and then apply to every session you
                ever buy afterwards, including the ones you already paid for.
              </p>
              <p>
                That is why revenue per session is the tile worth watching.
                At the defaults it is $1.80, which means any traffic costing
                more than that per visit loses money before a single fixed
                cost is counted. Raise conversion from 2.2% to 2.5% and
                revenue per session becomes $2.05, and every channel that was
                marginal becomes viable. A plan that reaches its target by
                adding sessions alone is the most expensive version of the
                same number.
              </p>
              <ul className="trv-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Write the target as all three terms before agreeing to it
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Sense-check the growth rate against the last twelve months,
                  not the plan
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Model a flat month as well — compound forecasts hide a lot
                </li>
              </ul>
            </div>
            <div className="trv-split-img">
              <Image
                src="/images/trv-read.webp"
                alt="A hand holding a red credit card over a laptop keyboard while ordering online"
                width={1024}
                height={577}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section trv-page trv-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a revenue forecast stops being useful"
            lead="Each of these produces a number that compounds neatly and describes nothing."
          />
          <div className="trv-wrong-grid">
            {wrongCards.map((card) => (
              <div className="trv-wrong-card" key={card.title}>
                <div className="trv-wrong-head">
                  <span className="trv-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="trv-closing">
            Our{" "}
            <Link href="/tools/conversion-rate-calculator/">
              conversion rate calculator
            </Link>{" "}
            shows which funnel step is holding the middle term down, and the{" "}
            <Link href="/tools/average-order-value-calculator/">
              average order value calculator
            </Link>{" "}
            does the same for the third.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section trv-page trv-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Revenue forecast FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section trv-page trv-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="trv-grid-cards">
            {nextCards.map((card) => (
              <div className="trv-card" key={card.title}>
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
          <div className="trv-guides">
            <Link className="trv-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue trv-page trv-cta">
        <div className="container">
          <div className="trv-head trv-cta-head">
            <h2>Forecast built, confidence low?</h2>
            <p className="trv-lead">
              It usually comes down to whether the growth rate and the
              conversion rate are real. The free audit checks both against
              your own twelve months before the plan gets committed to.
            </p>
          </div>
          <div className="trv-cta-btns">
            <Link className="trv-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="trv-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

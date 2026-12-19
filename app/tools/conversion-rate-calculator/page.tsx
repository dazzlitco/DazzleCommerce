import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Conversion Rate Calculator: Full Funnel | Free, No Email",
  description:
    "Conversion rate and the four step rates underneath it — product view, add to cart, checkout start and checkout finish — plus what a 10% lift is worth on your own traffic.",
  alternates: { canonical: "/tools/conversion-rate-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Conversion Rate Calculator: Full Funnel | Free, No Email",
    description:
      "Conversion rate and the four step rates underneath it — product view, add to cart, checkout start and checkout finish — plus what a 10% lift is worth on your own traffic.",
    url: "/tools/conversion-rate-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversion Rate Calculator: Full Funnel | Free, No Email",
    description:
      "Conversion rate and the four step rates underneath it — product view, add to cart, checkout start and checkout finish — plus what a 10% lift is worth on your own traffic.",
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
    <div className="tcn-head">
      <p className="tcn-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tcn-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good eCommerce conversion rate?",
    a: "Most eCommerce stores sit between 1% and 3%, but the range inside any single category is far wider than the gap between categories. High-consideration goods with a long research cycle convert below 1% and are perfectly healthy; low-price repeat-purchase categories can pass 5%. The useful comparison is your own rate, by device and by channel, against the same period last quarter — a benchmark cannot tell you whether 1.8% is good for a store selling what you sell at the price you sell it.",
  },
  {
    q: "Should I divide by sessions or by users?",
    a: "Sessions is the default in most analytics platforms and the convention this calculator follows. Dividing by users produces a higher number because one person may visit several times before buying, and neither is wrong — but mixing them is. Record which denominator you use, keep it constant, and never compare a session-based rate with a user-based one.",
  },
  {
    q: "Why do my four step rates not multiply back exactly?",
    a: "They will if all five session counts come from the same date range and the same segment. Small gaps usually mean one figure was pulled from a different report, a different attribution window, or includes sessions the others exclude — bot traffic and internal IPs are the common culprits. Rebuild all six numbers in one report before acting on them.",
  },
  {
    q: "Is a 10% lift realistic?",
    a: "As a relative improvement over several months, yes, and it is a deliberately modest target — a store at 1.8% moving to 1.98%. Programmes that fix a genuinely broken step often do considerably better in the first quarter and then slow. The tile exists to make the revenue case concrete before any work is commissioned.",
  },
  {
    q: "Should I measure conversion rate by channel?",
    a: "Yes, and it is usually the most revealing cut after device. Paid search, organic, email and social arrive with different intent, so a blended rate moves whenever the mix moves even if every individual channel is flat. Run the calculator once per channel and the picture changes quickly.",
  },
  {
    q: "Does this handle a subscription or multi-step funnel?",
    a: "The five-step structure follows a standard retail funnel. If yours differs — a quote request, a trial, a subscription sign-up — the arithmetic still holds: put the sessions reaching each stage in order and read the drop between them. Only the labels change.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-code-branch",
    title: "Mixing the denominators",
    body: "Orders divided by users is not orders divided by sessions, and the two can differ by a third. Pick one denominator, write it down, and never compare a rate built on sessions with one built on users.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Reading one blended number",
    body: "Mobile usually converts at half the desktop rate. A blended figure moves whenever the traffic mix moves, so a rate can fall in a week where nothing on the site changed at all.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Chasing a published benchmark",
    body: "Benchmarks average across categories, price points and business models that have nothing to do with yours. Your own rate last quarter, by device and by channel, is the only comparison that means anything.",
  },
  {
    icon: "fa-solid fa-flask",
    title: "Calling a two-day test a result",
    body: "A rate calculated on a few hundred sessions moves on noise. Give any change at least two full weeks, and check the step rate you intended to move rather than only the headline.",
  },
];

const nextCards = [
  {
    img: "/images/tcn-cart.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    kicker: "CALCULATOR",
    title: "Cart abandonment calculator",
    href: "/tools/cart-abandonment-calculator/",
    body: "Goes deeper on the two weakest steps here — what abandoned carts and checkouts are costing you each month.",
  },
  {
    img: "/images/tcn-cro.webp",
    alt: "Shopper entering card details at an online store checkout, the step where most eCommerce conversion is lost",
    kicker: "GUIDE",
    title: "eCommerce CRO guide",
    href: "/guides/ecommerce-cro/",
    body: "Research, hypotheses, prioritisation and testing in order, once you know which step is leaking.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us find the leak",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including a session-recording pass over whichever step your numbers point at.",
  },
];

export default function ConversionRateCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tcn-hero">
        <div className="container">
          <p className="tcn-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Conversion rate
          </p>
          <div className="tcn-hero-pills">
            <Link className="tcn-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tcn-hero-pill"
              href="/conversion-rate-optimization/"
            >
              Conversion
            </Link>
          </div>
          <h1>Conversion Rate Calculator</h1>
          <p className="tcn-hero-intro">
            One conversion rate tells you almost nothing about where you are
            losing people. This works out the headline number and the four
            step rates underneath it, so the biggest drop is visible — and
            prices what a ten per cent improvement would be worth on your own
            traffic. Once you have your number, the{" "}
            <Link href="/resources/statistics/ecommerce-conversion-rate/">
              published benchmarks by industry
            </Link>{" "}
            will tell you whether it is unusual.
          </p>
          <div className="tcn-stats">
            <div className="tcn-stat">
              <p className="tcn-stat-label">INPUTS</p>
              <p className="tcn-stat-value">Six</p>
            </div>
            <div className="tcn-stat">
              <p className="tcn-stat-label">RUNS IN</p>
              <p className="tcn-stat-value">Your browser</p>
            </div>
            <div className="tcn-stat">
              <p className="tcn-stat-label">EMAIL REQUIRED</p>
              <p className="tcn-stat-value">No</p>
            </div>
            <div className="tcn-stat">
              <p className="tcn-stat-label">FORMULA</p>
              <p className="tcn-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tcn-hero-btns">
            <Link className="tcn-btn" href="#tn-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tcn-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tcn-hero-img">
            <Image
              src="/images/tcn-hero.webp"
              alt="Shopper navigating an online store on a laptop, the sessions a conversion rate is measured across"
              width={1920}
              height={1280}
            />
            <p className="tcn-hero-summary">
              The average is the number that hid the problem. The step rates
              are the number that finds it.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tcn-page tcn-calculator" id="tn-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Your conversion rate, step by step"
            lead="Pull six numbers from your analytics for the same date range — a full month is steadier than a week. Everything recalculates as you type, and nothing leaves your browser."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tcn-page tcn-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The average rate is the one that hides the problem"
            lead="A single percentage tells you that something is wrong. The four step rates tell you where."
          />
          <div className="tcn-split">
            <div className="tcn-split-text">
              <p>
                A store at 1.8% looks ordinary next to the usual benchmarks,
                and that is exactly why the number is dangerous: it averages
                four separate behaviours into one figure and none of them are
                visible. Half of all sessions never reach a product page at
                all — that is a navigation and landing-page problem, and no
                amount of checkout work will touch it.
              </p>
              <p>
                Read the four tiles in order and find the one that is
                furthest below where it should be. Product view rates below
                40% usually mean traffic is landing somewhere it cannot act.
                Add-to-cart under 10% points at price, photography or stock.
                A checkout start rate under half says the cart page is doing
                the rejecting; a completion rate under 40% says the checkout
                itself is. Fix the worst step first, then re-measure.
              </p>
              <ul className="tcn-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Use one date range of at least four weeks for all six inputs
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Segment by device before you act — mobile and desktop
                  rarely leak at the same step
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Compare each step against itself last quarter, not against
                  a published benchmark
                </li>
              </ul>
            </div>
            <div className="tcn-split-img">
              <Image
                src="/images/tcn-read.webp"
                alt="Customer browsing an online shopping site on a laptop before deciding to buy"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tcn-page tcn-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a conversion rate misleads"
            lead="Each of these produces a number that is technically correct and practically useless."
          />
          <div className="tcn-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tcn-wrong-card" key={card.title}>
                <div className="tcn-wrong-head">
                  <span className="tcn-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tcn-closing">
            Our{" "}
            <Link href="/guides/ecommerce-cro/">
              conversion rate optimization guide
            </Link>{" "}
            covers research, prioritisation and testing in order — this
            calculator is the measurement step that comes before all of it.
            If you want the same three terms rolled into a revenue number,
            the{" "}
            <Link href="/tools/ecommerce-revenue-calculator/">
              eCommerce revenue calculator
            </Link>{" "}
            multiplies them out and projects them forward.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tcn-page tcn-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Conversion rate FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tcn-page tcn-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tcn-grid-cards">
            {nextCards.map((card) => (
              <div className="tcn-card" key={card.title}>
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
          <div className="tcn-guides">
            <Link className="tcn-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tcn-page tcn-cta">
        <div className="container">
          <div className="tcn-head tcn-cta-head">
            <h2>Know which step is leaking but not why?</h2>
            <p className="tcn-lead">
              That is the harder half. The free audit watches real sessions
              through the step your numbers point at and comes back with the
              specific reasons people are stopping.
            </p>
          </div>
          <div className="tcn-cta-btns">
            <Link className="tcn-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tcn-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

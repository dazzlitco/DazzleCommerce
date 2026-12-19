import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce ROI Calculator | Free, No Email",
  description:
    "Work out the real return on a marketing investment using contribution rather than revenue, and see how far it sits from the ROAS the platform reports.",
  alternates: { canonical: "/tools/ecommerce-roi-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "eCommerce ROI Calculator | Free, No Email",
    description:
      "Work out the real return on a marketing investment using contribution rather than revenue, and see how far it sits from the ROAS the platform reports.",
    url: "/tools/ecommerce-roi-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce ROI Calculator | Free, No Email",
    description:
      "Work out the real return on a marketing investment using contribution rather than revenue, and see how far it sits from the ROAS the platform reports.",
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
    <div className="tri-head">
      <p className="tri-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tri-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is the difference between ROI and ROAS?",
    a: "ROAS is revenue divided by media spend. ROI is what you keep, minus everything you spent, as a share of what you spent. A campaign can have an excellent ROAS and a negative ROI if the margin is thin or the non-media costs are large. The calculator shows both so the difference is visible on your own numbers.",
  },
  {
    q: "What counts as the investment?",
    a: "Everything you would not have spent without the campaign: media, agency fees, creative production, photography, tooling, and internal time if you are costing it. Leaving the non-media items out is the most common reason a reported ROI does not survive contact with the finance team.",
  },
  {
    q: "Should I use gross margin or contribution margin?",
    a: (
      <>
        Contribution. Gross margin stops at the cost of the goods and
        ignores payment fees, pick and pack, delivery and returns — all of
        which come out before marketing does. Our{" "}
        <Link href="/tools/ecommerce-profit-margin-calculator/">
          profit margin calculator
        </Link>{" "}
        works it out if you do not have the figure.
      </>
    ),
  },
  {
    q: "What is a good ROI for eCommerce marketing?",
    a: "There is no universal figure, which is why this tool does not print one. What matters is whether the return clears the cost of the capital funding it and beats the next best use of that money. A positive ROI on a campaign that ties up cash for six months is not automatically a good decision.",
  },
  {
    q: "Why is the twelve-month figure so much higher?",
    a: "Because repeat orders carry contribution without a second acquisition cost. That is real, and it is also the assumption most likely to be wrong. Set orders per customer to 1 to see the honest first-order result, then raise it only as far as your cohort data supports.",
  },
  {
    q: "Can I use this for a whole channel rather than a campaign?",
    a: "Yes, and it is usually more honest at that level, because channel-level revenue is easier to reconcile against the accounts than campaign-level attributed revenue. Blended is better still — total marketing cost against total contribution.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-coins",
    title: "Using revenue instead of contribution",
    body: "The single biggest error. Revenue is not a return; it is a number that has to have goods, delivery and returns taken out of it before anything is left.",
  },
  {
    icon: "fa-solid fa-file-invoice-dollar",
    title: "Counting media spend as the whole investment",
    body: "Retainers, creative, freelancers and software are part of what you put in. Excluding them can double the reported ROI on a small campaign.",
  },
  {
    icon: "fa-solid fa-clone",
    title: "Double-counting attributed revenue",
    body: "If every platform claims the same order, summing their reported revenue produces a total larger than the business took. Reconcile to the accounts first.",
  },
  {
    icon: "fa-solid fa-hourglass-half",
    title: "Assuming repeat revenue that has not happened",
    body: "Twelve-month ROI is a forecast, not a result. It is defensible with cohort data behind it and wishful without.",
  },
];

const nextCards = [
  {
    img: "/images/tdp-margin.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    kicker: "CALCULATOR",
    title: "Profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "Work out the contribution margin this calculator asks for, from your price and cost lines.",
  },
  {
    img: "/images/tca-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    kicker: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The floor a campaign has to clear before any of this return exists at all.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us check the numbers",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether reported returns reconcile to the accounts.",
  },
];

export default function EcommerceRoiCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tri-hero">
        <div className="container">
          <p className="tri-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › ROI
          </p>
          <div className="tri-hero-pills">
            <Link className="tri-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tri-hero-pill"
              href="/guides/ecommerce-marketing/"
            >
              Marketing
            </Link>
          </div>
          <h1>eCommerce ROI Calculator</h1>
          <p className="tri-hero-intro">
            Return on investment and return on ad spend answer different
            questions, and only one of them is about money you keep. This
            works out both from the same five inputs, so the gap between
            them is visible on your own numbers rather than argued about
            in a meeting.
          </p>
          <div className="tri-stats">
            <div className="tri-stat">
              <p className="tri-stat-label">INPUTS</p>
              <p className="tri-stat-value">Five</p>
            </div>
            <div className="tri-stat">
              <p className="tri-stat-label">RUNS IN</p>
              <p className="tri-stat-value">Your browser</p>
            </div>
            <div className="tri-stat">
              <p className="tri-stat-label">EMAIL REQUIRED</p>
              <p className="tri-stat-value">No</p>
            </div>
            <div className="tri-stat">
              <p className="tri-stat-label">FORMULA</p>
              <p className="tri-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tri-hero-btns">
            <Link className="tri-btn" href="#ti-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tri-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tri-hero-img">
            <Image
              src="/images/tro-roi.webp"
              alt="Calculator resting on a campaign performance report, working out marketing return on investment"
              width={1920}
              height={1280}
            />
            <p className="tri-hero-summary">
              A 5x ROAS on a 32% margin is a 33% return. Both numbers are
              true; only one pays the wages.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tri-page tri-calculator" id="ti-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What did the investment actually return?"
            lead="Five inputs. Change any of them and every figure updates as you type."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tri-page tri-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Why ROI and ROAS disagree"
            lead="They are not two ways of saying the same thing. One counts revenue, the other counts what you keep."
          />
          <div className="tri-split">
            <div className="tri-split-text">
              <p>
                ROAS divides revenue by media spend. It ignores the cost
                of the goods, the delivery, the returns and everything you
                paid that was not media. On a healthy-looking 5x ROAS at a
                32% contribution margin, the return on investment is about
                a third — real, but nothing like the impression the first
                number leaves.
              </p>
              <p>
                The gap widens as margin falls and as the non-media costs
                grow. That is why an agency retainer, creative production
                and tooling belong in the second input: leaving them out
                produces a number that flatters the arrangement rather
                than describing it. ROAS is a steering metric for a
                campaign; ROI is how the investment is judged.
              </p>
              <ul className="tri-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Use contribution margin, not gross margin, or the answer
                  is still too flattering
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Count every cost you would not have had without the
                  campaign
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Judge the first-order ROI before relying on the
                  twelve-month one
                </li>
              </ul>
            </div>
            <div className="tri-split-img">
              <Image
                src="/images/tri-read.webp"
                alt="Two marketers checking campaign figures against the accounts with a calculator"
                width={1920}
                height={1440}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tri-page tri-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways ROI gets overstated"
            lead="Each of these makes the return look larger than it is, which is the direction that gets budgets approved."
          />
          <div className="tri-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tri-wrong-card" key={card.title}>
                <div className="tri-wrong-head">
                  <span className="tri-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tri-closing">
            The{" "}
            <Link href="/guides/ecommerce-marketing/">
              marketing guide
            </Link>{" "}
            covers the reporting model that keeps these four out of a board
            pack.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tri-page tri-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="eCommerce ROI FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tri-page tri-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tri-grid-cards">
            {nextCards.map((card) => (
              <div className="tri-card" key={card.title}>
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
          <div className="tri-guides">
            <Link className="tri-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tri-page tri-cta">
        <div className="container">
          <div className="tri-head tri-cta-head">
            <h2>ROAS healthy, ROI thin?</h2>
            <p className="tri-lead">
              That gap is usually margin, non-media cost, or revenue being
              counted twice. The free audit reconciles reported performance
              against what the business actually took.
            </p>
          </div>
          <div className="tri-cta-btns">
            <Link className="tri-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tri-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Break-Even ROAS Calculator | Free, No Email",
  description:
    "Work out the return on ad spend you actually need to break even, after margin, delivery and returns. Free, no email, and the formula is printed on the page.",
  alternates: { canonical: "/tools/break-even-roas-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Break-Even ROAS Calculator | Free, No Email",
    description:
      "Work out the return on ad spend you actually need to break even, after margin, delivery and returns. Free, no email, and the formula is printed on the page.",
    url: "/tools/break-even-roas-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Break-Even ROAS Calculator | Free, No Email",
    description:
      "Work out the return on ad spend you actually need to break even, after margin, delivery and returns. Free, no email, and the formula is printed on the page.",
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
    <div className="tbr-head">
      <p className="tbr-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tbr-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good ROAS?",
    a: "There is no universal answer, which is the point of this tool. A 3x ROAS is excellent on a 70% margin catalogue and loss-making on a 25% one. The only meaningful benchmark is your own break-even, and the only useful target is comfortably above it.",
  },
  {
    q: "Should I use gross or net revenue in my ROAS?",
    a: (
      <>
        Net, wherever you can. Ad platforms report gross, which counts
        returned orders as wins. On categories with meaningful return
        rates that difference reorders which campaigns look best — see
        our{" "}
        <Link href="/resources/glossary/roas/">ROAS definition</Link>.
      </>
    ),
  },
  {
    q: "Does this account for repeat purchases?",
    a: "No. This is a first-order calculation on a single sale. If your second-purchase rate is reliable you can justify running below first-order break-even, but that decision needs cohort data rather than a calculator.",
  },
  {
    q: "Why is my platform ROAS higher than my real one?",
    a: "Usually three reasons compounding: modelled conversions, view-through attribution, and gross rather than net revenue. None of them are dishonest on the platform’s part; all of them make the number larger than what reached your bank account.",
  },
  {
    q: "What if my margin varies a lot by product?",
    a: "Run the calculator once for each margin tier and set separate targets. A blended input produces a blended answer that is wrong at both ends of the catalogue, which is the most common structural problem we find in paid accounts.",
  },
  {
    q: "Is break-even ROAS the same as break-even ACoS?",
    a: (
      <>
        They are the same idea inverted. ACoS is cost as a percentage of
        sales, ROAS is sales divided by cost. On Amazon the fee structure
        differs, so use the{" "}
        <Link href="/tools/break-even-acos-calculator/">
          break-even ACoS calculator
        </Link>{" "}
        instead.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-truck",
    title: "Leaving delivery out",
    body: "Carriage and packaging come out of contribution before advertising does. On a heavy or low-value catalogue this single omission can move break-even by a third.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Ignoring returns",
    body: "A returned order still counted as revenue on the way out. On apparel, a gross ROAS figure flatters every campaign that sells the wrong size.",
  },
  {
    icon: "fa-solid fa-receipt",
    title: "Using invoice cost as landed cost",
    body: "Duty, inbound freight and payment processing all sit between the invoice and the real margin. Most stores overstate gross margin by several points here.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Blending a wide catalogue",
    body: "One target across a $40 accessory and a $900 item guarantees overpaying for one and underspending on the other. Segment by margin tier and run this for each.",
  },
];

const nextCards = [
  {
    img: "/images/tpm-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    width: 1920,
    height: 1200,
    kicker: "CALCULATOR",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "The Amazon equivalent, after referral fees and FBA, plus what it implies for TACoS.",
  },
  {
    img: "/images/tbr-roas.webp",
    alt: "Analytics workspace showing eCommerce performance charts",
    width: 1600,
    height: 1000,
    kicker: "DEFINITION",
    title: "What is ROAS?",
    href: "/resources/glossary/roas/",
    body: "The formula, break-even from margin, and why platform figures double-count.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    width: 1920,
    height: 1280,
    kicker: "FREE AUDIT",
    title: "Have us check the account",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether your targets sit above break-even.",
  },
];

export default function BreakEvenRoasCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tbr-hero">
        <div className="container">
          <p className="tbr-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Break-even ROAS
          </p>
          <div className="tbr-hero-pills">
            <Link className="tbr-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tbr-hero-pill" href="/ecommerce-ppc/">
              Paid media
            </Link>
          </div>
          <h1>Break-Even ROAS Calculator</h1>
          <p className="tbr-hero-intro">
            Return on ad spend only means something next to the margin
            underneath it. Enter what you keep on a sale and this tells
            you the ROAS a campaign has to beat before it is contributing
            rather than just turning over money.
          </p>
          <div className="tbr-stats">
            <div className="tbr-stat">
              <p className="tbr-stat-label">INPUTS</p>
              <p className="tbr-stat-value">Four</p>
            </div>
            <div className="tbr-stat">
              <p className="tbr-stat-label">RUNS IN</p>
              <p className="tbr-stat-value">Your browser</p>
            </div>
            <div className="tbr-stat">
              <p className="tbr-stat-label">EMAIL REQUIRED</p>
              <p className="tbr-stat-value">No</p>
            </div>
            <div className="tbr-stat">
              <p className="tbr-stat-label">FORMULA</p>
              <p className="tbr-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tbr-hero-btns">
            <Link className="tbr-btn" href="#tr-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tbr-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tbr-hero-img">
            <Image
              src="/images/tbr-hero.webp"
              alt="Laptop showing paid media performance analytics"
              width={1600}
              height={1067}
            />
            <p className="tbr-hero-summary">
              Most accounts optimise toward a target set before anyone
              checked where break-even actually was.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tbr-page tbr-calculator" id="tr-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What ROAS do you actually need?"
            lead="Four inputs. Change any of them and every figure updates as you type."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tbr-page tbr-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="What the number actually tells you"
            lead="Break-even is a floor, not a target. Confusing the two is how accounts end up scaling losses efficiently."
          />
          <div className="tbr-split">
            <div className="tbr-split-text">
              <p>
                Break-even ROAS is the point where the sale stops costing
                you money. It is not a goal — a campaign sitting exactly
                on it generates revenue and zero contribution, which pays
                for neither your overheads nor your time. The fourth
                output shows what you would need to leave thirty per cent
                of contribution as actual profit.
              </p>
              <p>
                The more useful discovery is usually the gap between this
                figure and the target your account is currently optimising
                toward. Most targets were set years ago from a blended
                number, and margins have moved since. If your platform
                target is below the break-even this calculator returns,
                the account is buying revenue at a loss and reporting it
                as success.
              </p>
              <ul className="tbr-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  A single catalogue-wide target hides both ends of the range
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Platform ROAS counts gross revenue, including what comes back
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Run this per margin tier, not once for everything you sell
                </li>
              </ul>
            </div>
            <div className="tbr-split-img">
              <Image
                src="/images/tbr-read.webp"
                alt="Analyst pointing at pricing and margin graphs on a monitor"
                width={1600}
                height={900}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tbr-page tbr-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways this number gets miscalculated"
            lead="Each of these makes break-even look lower than it is, which is the direction that costs money."
          />
          <div className="tbr-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tbr-wrong-card" key={card.title}>
                <div className="tbr-wrong-head">
                  <span className="tbr-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tbr-closing">
            If you are not sure which of these applies to you, the{" "}
            <Link href="/ecommerce-growth-assessment/">
              growth assessment
            </Link>{" "}
            checks the margin model as its second point.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tbr-page tbr-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Break-even ROAS FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="tbr-faq-note">
            Looking for the measurement version rather than the target?
            Our{" "}
            <Link href="/tools/roas-calculator/">ROAS calculator</Link>{" "}
            works out channel, combined and blended ROAS from revenue and
            spend you already have. Sizing the spend rather than judging
            it? The{" "}
            <Link href="/tools/ppc-budget-calculator/">
              PPC budget calculator
            </Link>{" "}
            works back from a revenue target to the budget it needs.
          </p>
        </div>
      </section>

      {/* Next */}
      <section className="section tbr-page tbr-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tbr-grid-cards">
            {nextCards.map((card) => (
              <div className="tbr-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                />
                <h4>{card.kicker}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tbr-guides">
            <Link className="tbr-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tbr-page tbr-cta">
        <div className="container">
          <div className="tbr-head tbr-cta-head">
            <h2>Target below break-even?</h2>
            <p className="tbr-lead">
              It is more common than you would think, and it is usually
              invisible in platform reporting. The free audit checks
              margin-priced bidding as one of its twelve points.
            </p>
          </div>
          <div className="tbr-cta-btns">
            <Link className="tbr-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link
              className="tbr-cta-btn-ghost"
              href="/book-a-strategy-call/"
            >
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

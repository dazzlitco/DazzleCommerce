import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "ROAS Calculator: Channel and Blended | Free, No Email",
  description:
    "Work out ROAS per channel, across paid together, and blended against the revenue the business actually took.",
  alternates: { canonical: "/tools/roas-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "ROAS Calculator: Channel and Blended | Free, No Email",
    description:
      "Calculate ROAS per channel, combined paid ROAS and blended ROAS against total store revenue, and see how much of your revenue is being counted twice.",
    url: "/tools/roas-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "ROAS Calculator: Channel and Blended | Free, No Email",
    description:
      "Work out ROAS per channel, across paid together, and blended against the revenue the business actually took.",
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
    <div className="tro-head">
      <p className="tro-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tro-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is the ROAS formula?",
    a: (
      <>
        Revenue attributed to advertising divided by the cost of that
        advertising, expressed as a multiple. A 4x ROAS means four dollars
        of reported revenue for every dollar of media. Our{" "}
        <Link href="/resources/glossary/roas/">ROAS definition</Link>{" "}
        covers the variations and where each is used.
      </>
    ),
  },
  {
    q: "What is the difference between ROAS and blended ROAS?",
    a: "ROAS uses revenue the platform attributes to itself. Blended ROAS, often called MER, uses your total store revenue over your total media spend. The first can be double-counted across platforms; the second cannot, because the revenue figure comes from your own system.",
  },
  {
    q: "What is a good ROAS?",
    a: (
      <>
        Whatever sits comfortably above your break-even, which depends
        entirely on your margin. This calculator deliberately does not
        print a benchmark. Work out the floor first with the{" "}
        <Link href="/tools/break-even-roas-calculator/">
          break-even ROAS calculator
        </Link>
        , then set a target above it.
      </>
    ),
  },
  {
    q: "Why is the paid share over 100%?",
    a: "Because the platforms are claiming more revenue between them than the store took. It is normal for the figure to be high when several channels run together, and anything over 100% is proof that at least some orders are being counted twice.",
  },
  {
    q: "Should I use ROAS or ROI?",
    a: (
      <>
        Both, for different jobs. ROAS steers a campaign day to day; ROI
        tells you whether the investment paid. The{" "}
        <Link href="/tools/ecommerce-roi-calculator/">ROI calculator</Link>{" "}
        works out the second from the same revenue and spend figures plus
        your margin.
      </>
    ),
  },
  {
    q: "Does this work for Amazon or other marketplaces?",
    a: (
      <>
        The arithmetic does, but marketplace fees change the margin
        underneath it, so the target has to be set differently. Use the{" "}
        <Link href="/tools/break-even-acos-calculator/">
          break-even ACoS calculator
        </Link>{" "}
        for the Amazon version, where cost is expressed as a share of sales
        rather than the other way round.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-clone",
    title: "Summing platform revenue",
    body: "Two platforms claiming the same order produce a total larger than the business took. The paid share output flags it the moment it goes over 100%.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Counting gross revenue",
    body: "Platforms report the order at checkout, not after the return. On a category with meaningful returns this reorders which campaigns look best.",
  },
  {
    icon: "fa-solid fa-percent",
    title: "Judging ROAS without margin",
    body: "A 4x return is excellent on a 40% contribution margin and loss-making on an 18% one. The number means nothing on its own.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Comparing prospecting to retargeting",
    body: "Retargeting re-converts people other campaigns already reached, so it always wins on ROAS. Holding prospecting to that target is how growing accounts stop growing.",
  },
];

const nextCards = [
  {
    img: "/images/tca-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    kicker: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "Sets the floor: the ROAS a campaign has to beat before it contributes anything at all.",
  },
  {
    img: "/images/tro-roi.webp",
    alt: "Calculator resting on a campaign performance report, working out marketing return on investment",
    kicker: "CALCULATOR",
    title: "eCommerce ROI calculator",
    href: "/tools/ecommerce-roi-calculator/",
    body: "The same revenue and spend, judged on what you keep rather than what you turned over.",
  },
  {
    img: "/images/tro-analytics.webp",
    alt: "Analytics workspace showing eCommerce performance charts",
    kicker: "DEFINITION",
    title: "What is ROAS?",
    href: "/resources/glossary/roas/",
    body: "The formula, the variations, and why platform figures double-count.",
  },
];

export default function RoasCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tro-hero">
        <div className="container">
          <p className="tro-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › ROAS
          </p>
          <div className="tro-hero-pills">
            <Link className="tro-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tro-hero-pill" href="/ecommerce-ppc/">
              Paid media
            </Link>
          </div>
          <h1>ROAS Calculator</h1>
          <p className="tro-hero-intro">
            Every platform reports its own ROAS and every platform claims
            the same orders. This works out the return per channel, across
            paid together, and blended against the revenue the business
            actually took — which is the only one of the three that cannot
            be double-counted.
          </p>
          <div className="tro-stats">
            <div className="tro-stat">
              <p className="tro-stat-label">INPUTS</p>
              <p className="tro-stat-value">Six</p>
            </div>
            <div className="tro-stat">
              <p className="tro-stat-label">RUNS IN</p>
              <p className="tro-stat-value">Your browser</p>
            </div>
            <div className="tro-stat">
              <p className="tro-stat-label">EMAIL REQUIRED</p>
              <p className="tro-stat-value">No</p>
            </div>
            <div className="tro-stat">
              <p className="tro-stat-label">FORMULA</p>
              <p className="tro-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tro-hero-btns">
            <Link className="tro-btn" href="#tz-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tro-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tro-hero-img">
            <Image
              src="/images/tro-hero.webp"
              alt="Calculating return on ad spend at a desk beside channel performance charts"
              width={1920}
              height={1280}
            />
            <p className="tro-hero-summary">
              If the channels together claim more revenue than the store
              took, at least one of them is being paid for somebody else’s
              work.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tro-page tro-calculator" id="tz-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Channel ROAS, combined and blended"
            lead="Two channels, your total store revenue and a target. Add a third channel by folding it into channel B."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tro-page tro-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Which of these three to trust"
            lead="Channel ROAS steers a campaign. Blended ROAS tells you whether the business got better."
          />
          <div className="tro-split">
            <div className="tro-split-text">
              <p>
                Each platform decides for itself which orders it caused,
                using its own attribution window and its own modelling.
                Neither is dishonest, and both will happily claim the same
                order. That is why the fifth output matters: if the
                channels together claim more revenue than the store
                actually took, the combined figure is inflated by however
                much they overlap.
              </p>
              <p>
                Blended ROAS — total store revenue over total media spend,
                sometimes called MER — cannot be double-counted, because
                the numerator comes from your own back office. It is a
                blunter instrument, and it includes revenue the advertising
                had nothing to do with, but it moves when the business
                moves. Use channel figures to steer and the blended figure
                to judge.
              </p>
              <ul className="tro-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  ROAS on its own says nothing until you know the margin
                  underneath it
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Platform revenue is gross — it counts orders that were
                  later returned
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Watch blended ROAS over time rather than any single month
                  in isolation
                </li>
              </ul>
            </div>
            <div className="tro-split-img">
              <Image
                src="/images/tro-read.webp"
                alt="Channel-reported revenue printouts laid out beside a laptop showing the store total"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tro-page tro-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways ROAS misleads"
            lead="Each of these makes a campaign look better than the bank statement does."
          />
          <div className="tro-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tro-wrong-card" key={card.title}>
                <div className="tro-wrong-head">
                  <span className="tro-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tro-closing">
            Our{" "}
            <Link href="/guides/ecommerce-ppc/">PPC guide</Link> covers the
            measurement model these four come out of, including running an
            incrementality test without a data team.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tro-page tro-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="ROAS FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tro-page tro-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tro-grid-cards">
            {nextCards.map((card) => (
              <div className="tro-card" key={card.title}>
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
          <div className="tro-guides">
            <Link className="tro-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tro-page tro-cta">
        <div className="container">
          <div className="tro-head tro-cta-head">
            <h2>Channels claiming more than the store took?</h2>
            <p className="tro-lead">
              It is the most common reporting problem in paid media and it
              survives for years. The free audit reconciles
              platform-reported revenue against what the business actually
              banked.
            </p>
          </div>
          <div className="tro-cta-btns">
            <Link className="tro-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tro-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

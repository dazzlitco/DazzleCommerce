import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Break-Even ACoS Calculator for Amazon | Free",
  description:
    "Find your Amazon break-even ACoS after referral fees, FBA and returns, and what it means for a TACoS target. Free, no email, formula printed on the page.",
  alternates: { canonical: "/tools/break-even-acos-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Break-Even ACoS Calculator for Amazon | Free",
    description:
      "Find your Amazon break-even ACoS after referral fees, FBA and returns, and what it means for a TACoS target. Free, no email, formula printed on the page.",
    url: "/tools/break-even-acos-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Break-Even ACoS Calculator for Amazon | Free",
    description:
      "Find your Amazon break-even ACoS after referral fees, FBA and returns, and what it means for a TACoS target. Free, no email, formula printed on the page.",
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
    <div className="tba-head">
      <p className="tba-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tba-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good ACoS on Amazon?",
    a: "Any ACoS comfortably below your break-even, which the calculator above works out from your own fee structure. There is no category benchmark worth using: two sellers in the same category with different cost prices have completely different answers.",
  },
  {
    q: "What is the difference between ACoS and TACoS?",
    a: "ACoS is ad spend divided by ad-attributed sales. TACoS is the same spend divided by total sales, including organic. TACoS falls as organic rank improves, which makes it the better measure of whether advertising is building anything durable.",
  },
  {
    q: "Should I ever run above break-even ACoS?",
    a: "Yes, deliberately and with an end date. Launches, new variations and category entries all buy rank at a planned loss. The mistake is drifting above break-even without noticing, which is what an unattended campaign does.",
  },
  {
    q: "Do I include storage and long-term fees?",
    a: "Not in this calculation, because they are not per-unit at the point of sale. Track them separately — on slow-moving inventory they can exceed the advertising cost entirely.",
  },
  {
    q: "Why does the calculator ask for organic share?",
    a: "Only to convert break-even ACoS into break-even TACoS. If sixty per cent of your sales are organic, the same ad spend represents a much smaller share of total revenue, and the TACoS figure shows you that ceiling.",
  },
  {
    q: "How does this differ from break-even ROAS?",
    a: (
      <>
        Same idea, inverted, with Amazon fees in the middle. If you also
        advertise on your own storefront, the{" "}
        <Link href="/tools/break-even-roas-calculator/">
          break-even ROAS calculator
        </Link>{" "}
        handles that side.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-receipt",
    title: "Forgetting the referral fee",
    body: "It comes out before advertising does. Using a storefront gross margin on an Amazon calculation typically overstates affordable ACoS by fifteen points.",
  },
  {
    icon: "fa-solid fa-box-open",
    title: "Underestimating fulfilment",
    body: "Weight handling, oversize bands and storage all sit on top of the pick and pack fee. Read it from a settlement report rather than the fee estimator.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Treating returns as free",
    body: "On a returned unit you lose the fulfilment fee and frequently the unit itself. A six per cent return rate is not a six per cent problem.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Judging launches on ACoS",
    body: "A launch buys rank and is expected to run above break-even for a period. Killing it on ACoS at week three is how sellers pay for the expensive part and then skip the payoff.",
  },
];

const nextCards = [
  {
    img: "/images/tro-analytics.webp",
    alt: "Analytics workspace showing eCommerce performance charts",
    kicker: "DEFINITION",
    title: "What is ACoS?",
    href: "/resources/glossary/acos/",
    body: "The formula, ACoS against TACoS, and why break-even equals contribution margin.",
  },
  {
    img: "/images/tba-checklist.webp",
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    kicker: "CHECKLIST",
    title: "Amazon listing checklist",
    href: "/resources/checklists/amazon-listing-checklist/",
    body: "Thirty-eight checks across catalogue data, copy, imagery, keywords and conversion.",
  },
  {
    img: "/images/tba-read.webp",
    alt: "Seller packing marketplace orders beside a laptop showing account performance",
    kicker: "CASE STUDY",
    title: "Vac & Vacuums on Amazon",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    body: "Buy-box share up 44% and returns down 17%, after one catalogue problem was found behind both.",
  },
];

export default function BreakEvenAcosCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tba-hero">
        <div className="container">
          <p className="tba-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Break-even ACoS
          </p>
          <div className="tba-hero-pills">
            <Link className="tba-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tba-hero-pill" href="/amazon-agency/">
              Marketplace
            </Link>
          </div>
          <h1>Break-Even ACoS Calculator</h1>
          <p className="tba-hero-intro">
            Break-even ACoS is not a rule of thumb, it is your
            contribution margin. Enter your price, cost, referral fee and
            fulfilment and this returns the advertising cost of sale at
            which a campaign stops making money — plus what that implies
            for a total ACoS target across the account.
          </p>
          <div className="tba-stats">
            <div className="tba-stat">
              <p className="tba-stat-label">INPUTS</p>
              <p className="tba-stat-value">Six</p>
            </div>
            <div className="tba-stat">
              <p className="tba-stat-label">RUNS IN</p>
              <p className="tba-stat-value">Your browser</p>
            </div>
            <div className="tba-stat">
              <p className="tba-stat-label">EMAIL REQUIRED</p>
              <p className="tba-stat-value">No</p>
            </div>
            <div className="tba-stat">
              <p className="tba-stat-label">FORMULA</p>
              <p className="tba-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tba-hero-btns">
            <Link className="tba-btn" href="#ta-calc">
              <i className="fa-solid fa-percent" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tba-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tba-hero-img">
            <Image
              src="/images/tpm-acos.webp"
              alt="Laptop showing an advertising analytics dashboard used to manage Amazon ACoS"
              width={1920}
              height={1200}
            />
            <p className="tba-hero-summary">
              On Amazon the fees come out before advertising does, which
              is why a storefront margin figure will mislead you here.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tba-page tba-calculator" id="ta-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="What ACoS can you actually afford?"
            lead="Six inputs, all of which you can read off a settlement report. Everything updates as you type."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tba-page tba-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Break-even ACoS is your contribution margin"
            lead="Not a benchmark, not a category average, and not the number your competitor quoted at a conference."
          />
          <div className="tba-split">
            <div className="tba-split-text">
              <p>
                The two figures are the same thing expressed differently.
                If a unit leaves you 32% of the selling price after cost,
                referral fee, fulfilment and returns, then 32% is exactly
                the ACoS at which advertising consumes all of it. There is
                no industry answer to what ACoS you should target, because
                the answer is a property of your product and your fee
                structure.
              </p>
              <p>
                The TACoS figure matters more than most sellers treat it.
                ACoS only counts sales the ads claimed. TACoS measures the
                same spend against everything you sold, so it falls as
                organic rank improves even when campaign efficiency has
                not changed — which is why it is the better number to
                steer a whole account by.
              </p>
              <ul className="tba-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Run it per ASIN, not once for the catalogue
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Launch periods deliberately run above break-even to buy
                  rank
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  A falling TACoS with flat ACoS means organic is doing
                  more work
                </li>
              </ul>
            </div>
            <div className="tba-split-img">
              <Image
                src="/images/tba-read.webp"
                alt="Seller packing marketplace orders beside a laptop showing account performance"
                width={1792}
                height={1344}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tba-page tba-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways sellers miscalculate this"
            lead="Each of these makes the affordable ACoS look higher than it is."
          />
          <div className="tba-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tba-wrong-card" key={card.title}>
                <div className="tba-wrong-head">
                  <span className="tba-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tba-closing">
            What ACoS and TACoS each measure, and when to use which, is
            set out on our{" "}
            <Link href="/resources/glossary/acos/">ACoS definition</Link>.
            The{" "}
            <Link href="/tools/amazon-tacos-calculator/">
              Amazon TACoS calculator
            </Link>{" "}
            works out the account-wide version of the same measure,
            against total sales rather than ad sales. If you need the
            contribution figure this calculator asks for, the{" "}
            <Link href="/tools/amazon-fba-profit-calculator/">
              Amazon FBA profit calculator
            </Link>{" "}
            builds it from the fee preview.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tba-page tba-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Break-even ACoS FAQs"
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tba-page tba-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tba-grid-cards">
            {nextCards.map((card) => (
              <div className="tba-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1792}
                  height={1344}
                />
                <h4>{card.kicker}</h4>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tba-guides">
            <Link className="tba-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tba-page tba-cta">
        <div className="container">
          <div className="tba-head tba-cta-head">
            <h2>Spending above break-even without meaning to?</h2>
            <p className="tba-lead">
              It is the most common thing we find on marketplace accounts,
              and it rarely shows up in the campaign report. The free
              audit covers account health, catalogue and pricing policy in
              five working days.
            </p>
          </div>
          <div className="tba-cta-btns">
            <Link className="tba-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tba-cta-btn-ghost" href="/amazon-agency/">
              Amazon Management
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Amazon TACoS Calculator: Total Ad Cost of Sale | Free",
  description:
    "TACoS, ACoS and organic share from the same period, with the break-even TACoS your contribution margin can actually carry.",
  alternates: { canonical: "/tools/amazon-tacos-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Amazon TACoS Calculator: Total Ad Cost of Sale | Free",
    description:
      "TACoS, ACoS and organic share from the same period, with the break-even TACoS your contribution margin can actually carry.",
    url: "/tools/amazon-tacos-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon TACoS Calculator: Total Ad Cost of Sale | Free",
    description:
      "TACoS, ACoS and organic share from the same period, with the break-even TACoS your contribution margin can actually carry.",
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
    <div className="tta-head">
      <p className="tta-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tta-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good TACoS on Amazon?",
    a: "Most established sellers sit somewhere between 5% and 15%, but the range is wide enough that the midpoint is not advice. A brand launching new ASINs will run considerably higher on purpose, and a mature catalogue with strong organic rank can run below 5%. The honest ceiling is your contribution margin, which this calculator prints as break-even TACoS — above that line the account is losing money no matter how good the individual campaign reports look.",
  },
  {
    q: "What is the difference between TACoS and ACoS?",
    a: "ACoS divides ad spend by the sales advertising was credited with. TACoS divides the same spend by total sales, organic included. ACoS answers whether a campaign paid for itself; TACoS answers whether the brand is becoming less dependent on advertising. The two move independently, which is the whole reason to read them together: ACoS can improve while TACoS worsens if organic sales are falling faster than ad sales are growing.",
  },
  {
    q: "Should TACoS go up or down?",
    a: "Down, if total sales are flat or rising — that is advertising converting into organic rank. Up, if you have deliberately launched something, because you are paying for a position you do not hold yet. The combination to worry about is TACoS rising while total sales stay flat, which usually means you are paying more for the same demand.",
  },
  {
    q: "Does TACoS include Sponsored Brands and Display?",
    a: "It should. TACoS is meant to capture every advertising dollar against every sales dollar, so leaving out Display or Brands understates it and makes the trend look better than it is. If you also run off-Amazon traffic to your listings, that spend belongs in the numerator too.",
  },
  {
    q: "Can I use this for Walmart or another marketplace?",
    a: "Yes. The arithmetic is identical wherever you have ad spend, ad-attributed sales and total sales for the same period — only the fee structure behind your contribution margin changes. We manage the same measure on Walmart and several regional marketplaces.",
  },
  {
    q: "Why is my organic share negative?",
    a: "It cannot be, which is why the tile shows a dash instead. It means ad-attributed sales came out higher than total sales, and that almost always traces to two different date ranges, two different attribution windows, or a report that includes returns in one figure and not the other. Rebuild both numbers from the same report before reading anything else.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-layer-group",
    title: "Reading it across the whole account",
    body: "A single account-level TACoS averages a mature bestseller against a product launched last month. The launch drags the number up, the bestseller hides it, and neither gets the decision it needed. Run it per ASIN or per brand.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Treating it as a target to hit",
    body: "TACoS is an outcome, not a lever. Driving it down by cutting spend works right up until organic rank follows it. Set targets on the contribution the account produces and let TACoS report what happened.",
  },
  {
    icon: "fa-solid fa-calendar-week",
    title: "Comparing unlike periods",
    body: "A Prime week against an ordinary week, or a 31-day month against a 28-day one, moves the number for reasons that have nothing to do with the advertising. Match the day count and the season before drawing a conclusion.",
  },
  {
    icon: "fa-solid fa-tag",
    title: "Ignoring branded search",
    body: "A large share of ad-attributed sales on your own brand name flatters both figures, because most of those buyers were coming anyway. Split branded from non-branded before deciding whether TACoS is doing its job.",
  },
];

const nextCards = [
  {
    img: "/images/tta-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    kicker: "CALCULATOR",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "The campaign-level ceiling: the ACoS your margin supports after referral fees and FBA, and what it costs to beat it.",
  },
  {
    img: "/images/tta-pack.webp",
    alt: "Team packing marketplace orders together in a small eCommerce fulfilment workspace",
    kicker: "GUIDE",
    title: "Marketplace selling guide",
    href: "/guides/marketplace-selling/",
    body: "Listing, advertising and inventory on Amazon and the marketplaces beyond it, in the order they actually matter.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us read the account",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including a per-ASIN split of where the advertising is buying rank and where it is renting sales.",
  },
];

export default function AmazonTacosCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tta-hero">
        <div className="container">
          <p className="tta-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Amazon TACoS
          </p>
          <div className="tta-hero-pills">
            <Link className="tta-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tta-hero-pill" href="/amazon-agency/">
              Amazon
            </Link>
          </div>
          <h1>Amazon TACoS Calculator</h1>
          <p className="tta-hero-intro">
            ACoS tells you whether a campaign paid for itself. TACoS tells
            you whether the brand is getting healthier — whether
            advertising is buying organic rank or just renting sales. This
            works out both from one period of data, puts the organic share
            beside them, and prints the break-even TACoS your margin can
            actually carry.
          </p>
          <div className="tta-stats">
            <div className="tta-stat">
              <p className="tta-stat-label">INPUTS</p>
              <p className="tta-stat-value">Six</p>
            </div>
            <div className="tta-stat">
              <p className="tta-stat-label">RUNS IN</p>
              <p className="tta-stat-value">Your browser</p>
            </div>
            <div className="tta-stat">
              <p className="tta-stat-label">EMAIL REQUIRED</p>
              <p className="tta-stat-value">No</p>
            </div>
            <div className="tta-stat">
              <p className="tta-stat-label">FORMULA</p>
              <p className="tta-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tta-hero-btns">
            <Link className="tta-btn" href="#ta-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tta-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tta-hero-img">
            <Image
              src="/images/tli-tacos.webp"
              alt="Cartons loaded in a delivery truck at a fulfilment warehouse, the shipments Amazon advertising spend is measured against"
              width={1920}
              height={1280}
            />
            <p className="tta-hero-summary">
              A falling TACoS on rising sales is the only version of this
              number worth celebrating.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tta-page tta-calculator" id="ta-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="TACoS, ACoS and what the gap between them means"
            lead="Six figures from one reporting period, and the same two from the period before it so the direction is visible. Everything recalculates as you type and nothing leaves your browser."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tta-page tta-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="The direction matters more than the number"
            lead="A single TACoS reading tells you almost nothing. Two readings, next to what sales did, tell you everything."
          />
          <div className="tta-split">
            <div className="tta-split-text">
              <p>
                TACoS falling while total sales rise is the reading everyone
                is after: advertising is winning rank and reviews, organic
                sales are picking up the slack, and each incremental dollar
                of revenue needs less ad support than the last. TACoS
                falling while sales fall is the opposite story with the same
                arithmetic — you have simply stopped spending, and the
                organic base is eroding underneath.
              </p>
              <p>
                Rising TACoS is not automatically bad either. A launch, a
                new ASIN or a deliberate push into a new category should
                raise it for a quarter, because you are paying for a
                position you do not yet hold. What matters is whether you
                decided to do that. An unexplained rise usually means
                competitors have bid up your own branded terms, or an auto
                campaign has quietly found a keyword that converts badly and
                never stops spending.
              </p>
              <ul className="tta-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Read TACoS and total sales on the same chart, never
                  separately
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Track it per ASIN or per brand, not once across the whole
                  account
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Compare like periods — the same number of days, away from
                  Prime events
                </li>
              </ul>
            </div>
            <div className="tta-split-img">
              <Image
                src="/images/tta-read.webp"
                alt="Chart on a computer screen tracking an advertising cost of sale trend across months"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tta-page tta-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways TACoS gets misread"
            lead="Each of these produces a number that is arithmetically correct and tells you the wrong thing."
          />
          <div className="tta-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tta-wrong-card" key={card.title}>
                <div className="tta-wrong-head">
                  <span className="tta-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tta-closing">
            Our{" "}
            <Link href="/tools/break-even-acos-calculator/">
              break-even ACoS calculator
            </Link>{" "}
            works out the campaign-level ceiling your margin supports after
            referral and FBA fees, which is the number to set bids against
            once TACoS has told you the direction. Per-unit economics
            before any advertising — referral fee, fulfilment, inbound and
            storage — are on the{" "}
            <Link href="/tools/amazon-fba-profit-calculator/">
              Amazon FBA profit calculator
            </Link>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tta-page tta-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="TACoS FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tta-page tta-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tta-grid-cards">
            {nextCards.map((card) => (
              <div className="tta-card" key={card.title}>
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
          <div className="tta-guides">
            <Link className="tta-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tta-page tta-cta">
        <div className="container">
          <div className="tta-head tta-cta-head">
            <h2>TACoS creeping up and nobody can say why?</h2>
            <p className="tta-lead">
              It is usually one auto campaign, one competitor bidding on
              your brand, or organic rank quietly slipping. The free audit
              reads the account per ASIN and tells you which of the three
              it is.
            </p>
          </div>
          <div className="tta-cta-btns">
            <Link className="tta-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tta-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

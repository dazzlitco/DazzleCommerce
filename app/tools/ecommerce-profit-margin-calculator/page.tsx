import "./page.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion, { type Faq } from "@/components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Profit Margin Calculator | Free, No Email",
  description:
    "Work out gross margin, contribution margin and net profit per order after fees, fulfilment, returns and marketing. Free, no email, formula printed on the page.",
  alternates: { canonical: "/tools/ecommerce-profit-margin-calculator/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "eCommerce Profit Margin Calculator | Free, No Email",
    description:
      "Work out gross margin, contribution margin and net profit per order after fees, fulfilment, returns and marketing. Free, no email, formula printed on the page.",
    url: "/tools/ecommerce-profit-margin-calculator/",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Profit Margin Calculator | Free, No Email",
    description:
      "Work out gross margin, contribution margin and net profit per order after fees, fulfilment, returns and marketing. Free, no email, formula printed on the page.",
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
    <div className="tpm-head">
      <p className="tpm-eyebrow">
        <i className={eyebrow.icon} aria-hidden="true" />
        {eyebrow.text}
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tpm-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is the difference between gross margin and contribution margin?",
    a: "Gross margin is price minus the landed cost of the goods. Contribution margin also subtracts the variable costs of actually selling and delivering that order — payment fees, pick and pack, carriage and returns. Gross margin tells you whether you bought well; contribution tells you what is left to pay for everything else.",
  },
  {
    q: "Is margin the same as markup?",
    a: "No, and the confusion is expensive. Markup is profit as a share of cost; margin is profit as a share of price. A 50% markup is a 33% margin. The last output tile shows both so the difference is visible on your own numbers.",
  },
  {
    q: "What is a good profit margin for eCommerce?",
    a: "There is no useful universal figure, which is why this tool does not print one. A 20% contribution margin can be a strong business on a high-frequency consumable and an unworkable one on a single-purchase durable. The benchmark that matters is whether contribution covers your acquisition cost and your overheads.",
  },
  {
    q: "Should marketing cost be in the margin calculation?",
    a: "Not in contribution margin, which is why it sits in the last two outputs rather than the middle ones. Keeping marketing separate is what lets you use contribution to decide how much marketing you can afford, rather than assuming the current spend is correct.",
  },
  {
    q: "How do I handle returns properly?",
    a: "This calculator assumes returned goods come back resellable and that you lose the outbound delivery and the payment fee. If your category writes returns off, or you pay to inspect and repack them, add that cost to the goods or delivery input and the contribution figure will drop accordingly.",
  },
  {
    q: "Where does this number get used?",
    a: (
      <>
        Everywhere. Contribution per order is your break-even cost to
        acquire a customer, it sets the ROAS a campaign has to beat, and
        it decides whether a product should be listed on a marketplace
        after fees. The{" "}
        <Link href="/tools/break-even-roas-calculator/">
          break-even ROAS calculator
        </Link>{" "}
        takes it as its main input.
      </>
    ),
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-file-invoice",
    title: "Using the invoice price as cost of goods",
    body: "Duty, inbound freight and inspection all sit between the invoice and the landed cost. Most stores overstate gross margin by several points on this alone.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Treating returns as a refund only",
    body: "A return costs you the outbound delivery and usually the payment fee as well, and that is before anybody handles the parcel at your end.",
  },
  {
    icon: "fa-solid fa-percent",
    title: "Confusing markup with margin",
    body: "A 50% markup on cost is a 33% margin on price. The two get used interchangeably in pricing conversations and the gap is where a plan quietly stops working.",
  },
  {
    icon: "fa-solid fa-layer-group",
    title: "Blending the whole catalogue",
    body: "One margin figure across a $12 accessory and a $600 item describes neither. Run this per group and set targets per group.",
  },
];

const nextCards = [
  {
    img: "/images/tca-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    kicker: "CALCULATOR",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "Take the contribution figure above and find the ROAS a campaign has to beat before it earns anything.",
  },
  {
    img: "/images/tpm-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    kicker: "CALCULATOR",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "The marketplace version, after referral and fulfilment fees have changed the margin.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    kicker: "FREE AUDIT",
    title: "Have us check the numbers",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including whether your margin model holds up.",
  },
];

export default function EcommerceProfitMarginCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tpm-hero">
        <div className="container">
          <p className="tpm-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Profit margin
          </p>
          <div className="tpm-hero-pills">
            <Link className="tpm-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link
              className="tpm-hero-pill"
              href="/guides/ecommerce-growth/"
            >
              Margin
            </Link>
          </div>
          <h1>eCommerce Profit Margin Calculator</h1>
          <p className="tpm-hero-intro">
            Most stores know their gross margin and almost none know what
            is left after payment fees, fulfilment, returns and marketing.
            This works out all three layers from the same six inputs, so
            you can see which one your business is actually run on.
          </p>
          <div className="tpm-stats">
            <div className="tpm-stat">
              <p className="tpm-stat-label">INPUTS</p>
              <p className="tpm-stat-value">Six</p>
            </div>
            <div className="tpm-stat">
              <p className="tpm-stat-label">RUNS IN</p>
              <p className="tpm-stat-value">Your browser</p>
            </div>
            <div className="tpm-stat">
              <p className="tpm-stat-label">EMAIL REQUIRED</p>
              <p className="tpm-stat-value">No</p>
            </div>
            <div className="tpm-stat">
              <p className="tpm-stat-label">FORMULA</p>
              <p className="tpm-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tpm-hero-btns">
            <Link className="tpm-btn" href="#tm-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tpm-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tpm-hero-img">
            <Image
              src="/images/tdp-margin.webp"
              alt="Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order"
              width={1920}
              height={1280}
            />
            <p className="tpm-hero-summary">
              Gross margin pays for nothing. Contribution is the pool
              everything else comes out of.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tpm-page tpm-calculator" id="tm-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="A gross margin calculator and a contribution calculator in one"
            lead="Use it as a gross margin calculator if that is all you need, then read the two figures underneath it. Change any input and every figure updates as you type. Nothing leaves your browser."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tpm-page tpm-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Which of the three you are actually run on"
            lead="Gross margin is the one everybody quotes. Contribution is the one that decides what you can afford."
          />
          <div className="tpm-split">
            <div className="tpm-split-text">
              <p>
                Gross margin is a merchandising number. It tells you
                whether you bought well, and almost nothing about whether
                the business works, because the costs that sit between a
                sale and your bank account — fees, packing, carriage, the
                parcel that comes back — all fall outside it.
              </p>
              <p>
                Contribution is the pool that has to cover marketing,
                overheads and profit. It is the number to use when setting
                an acquisition target, deciding whether a product belongs
                on a marketplace, or judging whether a discount is
                affordable. If you hold only one of these three figures in
                your head, hold this one.
              </p>
              <ul className="tpm-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Run it per product group — a blended answer is wrong at
                  both ends of the range
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Margin and markup are different numbers; the last tile
                  shows both
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Contribution per order is also your break-even cost to
                  acquire a customer
                </li>
              </ul>
            </div>
            <div className="tpm-split-img">
              <Image
                src="/images/tpm-read.webp"
                alt="Hand working through cost lines with a calculator and notebook to find contribution per order"
                width={1920}
                height={1440}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tpm-page tpm-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways this number gets overstated"
            lead="Each of these makes margin look better than it is, which is the direction that costs money."
          />
          <div className="tpm-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tpm-wrong-card" key={card.title}>
                <div className="tpm-wrong-head">
                  <span className="tpm-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tpm-closing">
            If you want the wider version of this, our{" "}
            <Link href="/guides/ecommerce-growth/">growth guide</Link>{" "}
            treats contribution margin as one of the five terms a business
            can actually move. If the question is what a promotion does to
            that margin, the{" "}
            <Link href="/tools/discount-profit-calculator/">
              discount and profit calculator
            </Link>{" "}
            takes the contribution figure from here and prices the
            discount. The other half of contribution per order is basket
            size, which the{" "}
            <Link href="/tools/average-order-value-calculator/">
              average order value calculator
            </Link>{" "}
            breaks into its two levers. On a specific platform, the{" "}
            <Link href="/tools/shopify-profit-calculator/">Shopify</Link>{" "}
            and{" "}
            <Link href="/tools/amazon-fba-profit-calculator/">
              Amazon FBA calculators
            </Link>{" "}
            use each one’s own fee structure instead.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tpm-page tpm-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="Profit margin FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tpm-page tpm-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tpm-grid-cards">
            {nextCards.map((card) => (
              <div className="tpm-card" key={card.title}>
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
          <div className="tpm-guides">
            <Link className="tpm-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tpm-page tpm-cta">
        <div className="container">
          <div className="tpm-head tpm-cta-head">
            <h2>Contribution thinner than you expected?</h2>
            <p className="tpm-lead">
              It usually is the first time somebody puts the delivery and
              returns lines in. The free audit checks the margin model as
              one of its twelve points.
            </p>
          </div>
          <div className="tpm-cta-btns">
            <Link className="tpm-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tpm-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

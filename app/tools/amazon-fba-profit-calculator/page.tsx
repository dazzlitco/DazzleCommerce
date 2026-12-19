import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Amazon FBA Profit Calculator: Fees & Margin | Free | Dazzle Commerce",
  description:
    "Work out real profit on an FBA unit after referral fee, fulfilment, inbound shipping and advertising, plus your break-even ACoS and return on cost.",
  alternates: {
    canonical: "https://dazzlecommerce.com/tools/amazon-fba-profit-calculator/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/amazon-fba-profit-calculator/",
    siteName: "Dazzle Commerce",
    title: "Amazon FBA Profit Calculator: Fees & Margin | Free | Dazzle Commerce",
    description:
      "Work out real profit on an FBA unit after referral fee, fulfilment, inbound shipping and advertising, plus your break-even ACoS and return on cost.",
    modifiedTime: "2026-09-23T08:22:35-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon FBA Profit Calculator: Fees & Margin | Free | Dazzle Commerce",
    description:
      "Work out real profit on an FBA unit after referral fee, fulfilment, inbound shipping and advertising, plus your break-even ACoS and return on cost.",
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
    <div className="tfb-head">
      <p className="tfb-eyebrow">
        {eyebrow.icon ? (
          <i className={eyebrow.icon} aria-hidden="true" />
        ) : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tfb-lead">{lead}</p> : null}
    </div>
  );
}

const faqs: Faq[] = [
  {
    q: "What is a good profit margin on Amazon FBA?",
    a: "Most established sellers aim for 15–25% net after advertising, and this calculator turns the tile green at 20%. Below 10% there is almost no room to absorb a fee increase, a competitor price cut or a bad return month, which is why the tile goes amber there. The figure that matters alongside it is return on cost: a 15% margin on cheap stock that turns six times a year is often a better business than a 30% margin on stock that turns twice.",
  },
  {
    q: "What fees does Amazon charge FBA sellers?",
    a: "Four that matter per unit: the referral fee, a percentage of the sale price that is 15% in most categories; the FBA fulfilment fee, a flat amount per unit set by size tier and shipping weight; monthly storage, charged by cubic foot and far higher in the last quarter; and long-term storage surcharges on stock that ages. On top of those sit the $39.99 monthly professional plan and, if you use them, prep and labelling services.",
  },
  {
    q: "How do I calculate break-even ACoS on Amazon?",
    a: "Contribution before advertising divided by the selling price. At the defaults here that is $13.45 on a $34.99 unit, or 38.4% — the point at which advertising exactly consumes the profit. A target ACoS is break-even minus whatever margin you actually want to keep, which is why a 38% break-even usually implies a target somewhere in the low twenties rather than anywhere near the break-even line.",
  },
  {
    q: "Should I include the monthly seller plan in per-unit costs?",
    a: "Not in this calculator, because it is a fixed cost rather than a per-unit one and allocating it distorts comparisons between products. If you want the all-in figure, divide the $39.99 by your monthly units and add it to the inbound and storage field — on any meaningful volume it is a few cents.",
  },
  {
    q: "Does this work for FBM or Seller Fulfilled Prime?",
    a: "Yes, with one substitution. Replace the FBA fulfilment fee with your own pick, pack and delivery cost per order and leave everything else alone; the referral fee is charged either way. FBM usually wins on bulky low-value items where the FBA fee is punitive, and loses on anything small and light.",
  },
  {
    q: "How is this different from your profit margin calculator?",
    a: "Fee model. The eCommerce profit margin calculator is platform-agnostic and models returns properly, which makes it the right tool for your own store. This one is shaped around Amazon specifically — referral percentage, a flat fulfilment fee by size tier, inbound and storage — and prints break-even ACoS, which only means anything on a marketplace.",
  },
];

const wrongCards = [
  {
    icon: "fa-solid fa-ruler-combined",
    title: "Guessing the size tier",
    body: "A quarter of an inch or a few ounces moves a unit into the next tier and adds a dollar or more to every single sale. Weigh and measure the packed unit, then read the fee from the preview rather than estimating it.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    title: "Dividing ad spend by advertised units",
    body: "Advertising is paid out of the whole product, not just the units a campaign was credited with. Dividing by attributed units flatters the per-unit figure badly on products where organic sales are strong.",
  },
  {
    icon: "fa-solid fa-boxes-stacked",
    title: "Leaving out inbound, prep and storage",
    body: "Freight into the network, labelling, polybagging and monthly storage are real per-unit costs that never appear on the fee preview. Slow movers carry storage for months and the surcharge on ageing stock is brutal.",
  },
  {
    icon: "fa-solid fa-rotate-left",
    title: "Ignoring returns entirely",
    body: "A returned FBA unit costs the outbound fulfilment fee and often the return processing, and it may come back unsellable. On apparel and electronics that alone can remove several points of margin from the figure above.",
  },
];

const nextCards = [
  {
    img: "/images/tsp-read.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    kicker: "CALCULATOR",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "The advertising ceiling in more depth, and what a target ACoS should be once you want to keep something.",
  },
  {
    img: "/images/tfb-team.webp",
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
    title: "Have us check the catalogue",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including a per-ASIN read of which products are earning their storage.",
  },
];

export default function AmazonFbaProfitCalculatorPage() {
  return (
    <main>
      {/* Hero */}
      <section className="tfb-hero">
        <div className="container">
          <p className="tfb-crumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/resources/">Resources</Link> ›{" "}
            <Link href="/tools/">Tools</Link> › Amazon FBA profit
          </p>
          <div className="tfb-hero-pills">
            <Link className="tfb-hero-pill" href="/tools/">
              Calculator
            </Link>
            <Link className="tfb-hero-pill" href="/amazon-agency/">
              Amazon
            </Link>
          </div>
          <h1>Amazon FBA Profit Calculator</h1>
          <p className="tfb-hero-intro">
            Amazon takes its cut in four separate places, and sellers
            routinely discover the fourth one after the stock is already in
            the network. This puts referral fee, fulfilment, inbound and
            advertising against the same unit, then prints the two numbers
            that decide whether the product is worth listing at all —
            break-even ACoS, and return on the cash each unit ties up.
          </p>
          <div className="tfb-stats">
            <div className="tfb-stat">
              <p className="tfb-stat-label">INPUTS</p>
              <p className="tfb-stat-value">Six</p>
            </div>
            <div className="tfb-stat">
              <p className="tfb-stat-label">RUNS IN</p>
              <p className="tfb-stat-value">Your browser</p>
            </div>
            <div className="tfb-stat">
              <p className="tfb-stat-label">EMAIL REQUIRED</p>
              <p className="tfb-stat-value">No</p>
            </div>
            <div className="tfb-stat">
              <p className="tfb-stat-label">FORMULA</p>
              <p className="tfb-stat-value">Printed below</p>
            </div>
          </div>
          <div className="tfb-hero-btns">
            <Link className="tfb-btn" href="#fb-calc">
              <i className="fa-solid fa-calculator" aria-hidden="true" />
              Go to the calculator
            </Link>
            <Link className="tfb-btn-outline" href="/tools/">
              All tools
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tfb-hero-img">
            <Image
              src="/images/tfb-hero.webp"
              alt="Cartons stacked on racking inside a fulfilment centre, where FBA storage and picking fees are incurred"
              width={1024}
              height={640}
            />
            <p className="tfb-hero-summary">
              A product that clears 25% before advertising is a business. One
              that clears 8% is a hobby with storage costs.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="section tfb-page tfb-calculator" id="fb-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "The calculator" }}
            h2="Every fee against the same unit"
            lead="Six figures from a single ASIN. Take the fee numbers from the Seller Central fee preview rather than from memory — they change, and the size tier boundaries are unforgiving."
          />
          <Calculator />
        </div>
      </section>

      {/* Reading it */}
      <section className="section tfb-page tfb-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-book-open", text: "Reading it" }}
            h2="Margin decides whether to list. Return on cost decides what to reorder."
          />
          <div className="tfb-split">
            <div className="tfb-split-text">
              <p>
                Two products on identical margins can have completely
                different claims on your cash. Margin says whether a sale is
                worth making; return on cost says whether the stock behind it
                is worth buying again. The tiles above print both, and the one
                to act on depends on what is scarce: if shelf space is the
                constraint, protect margin; if cash is, protect return on
                cost.
              </p>
              <p>
                At the defaults, a $34.99 unit gives up $10.94 to Amazon
                before a single cost of your own is counted — nearly a third
                of the price. Add $10.60 of landed cost and inbound, and
                $13.45 is left to cover advertising and profit. Spend the
                default $4.20 a unit on ads and you keep $9.25, a 26% net
                margin. That is a healthy product, and the number that made it
                healthy is the price point rather than the cost price.
              </p>
              <p>
                Return on cost is the tile experienced sellers read first. At
                87% it means every dollar of stock comes back with 87 cents
                of profit within one turn, which is what tells you whether to
                put the next reorder into this product or a different one. A
                product on the same 26% margin but a $22 landed cost returns
                far less per dollar committed, and in a business where cash
                is the constraint rather than shelf space, that difference
                decides the range.
              </p>
              <ul className="tfb-check">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Pull fee figures from the Seller Central fee preview, never
                  from memory
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Divide ad spend by total units sold, not by advertised
                  units
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Re-run it after any size tier or fee change — both move
                  more often than prices do
                </li>
              </ul>
            </div>
            <div className="tfb-split-img">
              <Image
                src="/images/tfb-prep.webp"
                alt="Hands taping a cardboard carton closed during prep before an inbound shipment to Amazon"
                width={1024}
                height={658}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting it wrong */}
      <section className="section tfb-page tfb-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways FBA profit gets overstated"
            lead="Every one of these makes a product look listable when it is not."
          />
          <div className="tfb-wrong-grid">
            {wrongCards.map((card) => (
              <div className="tfb-wrong-card" key={card.title}>
                <div className="tfb-wrong-head">
                  <span className="tfb-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>{card.title}</h3>
                </div>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
          <p className="tfb-closing">
            Our{" "}
            <Link href="/tools/break-even-acos-calculator/">
              break-even ACoS calculator
            </Link>{" "}
            works the advertising side in more depth, and the{" "}
            <Link href="/tools/amazon-tacos-calculator/">
              Amazon TACoS calculator
            </Link>{" "}
            shows whether the account as a whole is becoming less dependent
            on ads.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section tfb-page tfb-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-circle-question", text: "Questions" }}
            h2="FBA profit FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* Next */}
      <section className="section tfb-page tfb-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-solid fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tfb-grid-cards">
            {nextCards.map((card) => (
              <div className="tfb-card" key={card.title}>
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
          <div className="tfb-guides">
            <Link className="tfb-btn-outline" href="/guides/">
              All guides
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-blue tfb-page tfb-cta">
        <div className="container">
          <div className="tfb-head tfb-cta-head">
            <h2>Half the catalogue barely breaking even?</h2>
            <p className="tfb-lead">
              That is normal, and the fix is rarely the fee structure. The
              free audit reads profitability per ASIN and says which products
              deserve the next reorder and which should be wound down.
            </p>
          </div>
          <div className="tfb-cta-btns">
            <Link className="tfb-cta-btn-white" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Request the Free Audit
            </Link>
            <Link className="tfb-cta-btn-ghost" href="/book-a-strategy-call/">
              Book a Strategy Call
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

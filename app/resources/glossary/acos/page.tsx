import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "What Is ACoS? Formula, TACoS & Break-Even | Dazzle",
  description:
    "ACoS explained: the formula, how it differs from TACoS and ROAS, how to calculate break-even ACoS from your margin, and what to do when it is too high.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/glossary/acos/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/glossary/acos/",
    siteName: "Dazzle Commerce",
    title: "What Is ACoS? Formula, TACoS & Break-Even | Dazzle",
    description:
      "ACoS explained: the formula, how it differs from TACoS and ROAS, how to calculate break-even ACoS from your margin, and what to do when it is too high.",
    modifiedTime: "2026-09-11T11:53:17-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "What Is ACoS? Formula, TACoS & Break-Even | Dazzle",
    description:
      "ACoS explained: the formula, how it differs from TACoS and ROAS, how to calculate break-even ACoS from your margin, and what to do when it is too high.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

function SectionHead({
  icon,
  eyebrow,
  h2,
  lead,
}: {
  icon: string;
  eyebrow: string;
  h2: string;
  lead: string;
}) {
  return (
    <div className="glacos-head">
      <p className="glacos-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="glacos-lead">{lead}</p>
    </div>
  );
}

const formulaCards = [
  {
    title: "Ad spend",
    body: "What you paid the platform over the period. Amazon reports this directly in the advertising console, so unlike ROAS there is little ambiguity about the numerator.",
  },
  {
    title: "Ad revenue",
    body: "Sales attributed to those ads within the attribution window, which on Amazon is typically seven or fourteen days depending on the campaign type.",
  },
  {
    title: "The relationship to ROAS",
    body: "ACoS and ROAS are reciprocals. A 25% ACoS is a ROAS of 4. A 50% ACoS is a ROAS of 2. Amazon reports ACoS; most other platforms report ROAS.",
  },
];

const tableRows: [string, string, string][] = [
  ["Selling price", "40.00", "40.00"],
  ["Ad-attributed sales", "20,000", "20,000"],
  ["Ad spend", "5,000", "5,000"],
  ["ACoS", "25%", "25%"],
  ["Cost of goods", "12.00", "20.00"],
  ["Amazon referral fee", "6.00", "6.00"],
  ["FBA fulfilment fee", "5.20", "7.40"],
  ["Contribution margin before ads", "41.9%", "16.5%"],
  ["Break-even ACoS", "41.9%", "16.5%"],
  ["Verdict at 25% ACoS", "Profitable", "Loss-making"],
];

const breakevenCards = [
  {
    title: "Why they are equal",
    body: "At the point where advertising cost equals the contribution the sale generates, the two percentages are the same number. A product contributing 30% can sustain a 30% ACoS before it stops making money.",
  },
  {
    title: "What to include in margin",
    body: "Cost of goods, referral fee, fulfilment fee, storage and expected returns. Leave any of them out and your break-even ACoS comes out flatteringly high.",
  },
  {
    title: "Where to aim",
    body: "Below break-even for profitability, above it deliberately and temporarily when launching a product and buying sales velocity for rank.",
  },
];

const tacosChecks = [
  "TACoS = ad spend ÷ total sales, including organic",
  "Falling TACoS over months means organic is carrying more of the load",
  "Rising TACoS with flat sales means you are buying the same revenue for more",
  "Very low TACoS on a mature product can mean you are underinvesting",
  "Neither number means anything without the margin underneath",
];

const readingCards = [
  {
    icon: "fa-percent",
    title: "It is a cost ratio, not a verdict",
    bullets: [
      "Compare it to your break-even, never to a published average",
      "The same ACoS is excellent on one product and fatal on another",
      "Category fee structures change break-even substantially",
      "Returns belong in the margin calculation",
    ],
  },
  {
    icon: "fa-seedling",
    title: "Launch ACoS should be high",
    bullets: [
      "Sales velocity drives rank, and rank drives organic sales",
      "A deliberate loss during launch buys a position",
      "Set a time limit and a spend cap before you start",
      "Review at the end of it rather than drifting",
    ],
  },
  {
    icon: "fa-magnifying-glass-dollar",
    title: "Low ACoS can mean underinvestment",
    bullets: [
      "The lowest ACoS usually comes from branded terms only",
      "Those shoppers were often going to find you anyway",
      "Cutting spend raises ACoS efficiency and shrinks the business",
      "Judge on contribution in currency, not on the ratio",
    ],
  },
  {
    icon: "fa-list-check",
    title: "It multiplies listing quality",
    bullets: [
      "ACoS is conversion rate wearing a different hat",
      "A listing converting badly makes every campaign expensive",
      "Fixing images often moves ACoS further than bid changes",
      "Check the listing before rebuilding the campaigns",
    ],
  },
];

const mistakeCards = [
  {
    icon: "fa-scissors",
    title: "Cutting spend to hit an ACoS target",
    body: "It works immediately and costs you rank. Sales velocity falls, organic position slips, and three months later the same ACoS target requires even more efficient spend to reach. Target contribution instead.",
  },
  {
    icon: "fa-ruler-horizontal",
    title: "Using one target across the whole catalogue",
    body: "Break-even ACoS varies product by product because cost of goods and fulfilment fees vary product by product. A single account-wide target overspends on thin-margin lines and underspends on the profitable ones.",
  },
  {
    icon: "fa-eye-slash",
    title: "Ignoring TACoS entirely",
    body: "ACoS alone cannot tell you whether advertising is building the organic base or substituting for it. A product whose ACoS is stable while TACoS climbs is quietly becoming dependent on paid traffic.",
  },
];

const termCards: { title: string; href: string | null; body: string }[] = [
  {
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "Return on ad spend, the reciprocal of ACoS. A 25% ACoS is a ROAS of 4.",
  },
  {
    title: "TACoS",
    href: null,
    body: "Total advertising cost of sale: ad spend divided by total sales including organic. The better strategic trend.",
  },
  {
    title: "Sales velocity",
    href: null,
    body: "How fast a product sells over a period. A major marketplace ranking input, and what launch advertising is buying.",
  },
  {
    title: "Buy box",
    href: null,
    body: "The purchase panel on a listing. Advertising to a listing you do not hold the buy box on sends your budget to another seller.",
  },
  {
    title: "Contribution margin",
    href: null,
    body: "What remains after goods, fees and fulfilment. Your break-even ACoS is this number.",
  },
  {
    title: "Average order value",
    href: "/resources/glossary/average-order-value/",
    body: "Revenue per order. Raising it lowers ACoS at constant spend without touching a single bid.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is a good ACoS?",
    a: "Anything comfortably below your break-even ACoS, which equals your contribution margin on that product. A 30% ACoS is healthy on a product contributing 45% and loss-making on one contributing 20%. Published averages are not a useful target because they average across categories with very different fee structures.",
  },
  {
    q: "How do I calculate break-even ACoS?",
    a: "Work out contribution per unit: selling price minus cost of goods, referral fee, fulfilment fee, storage and expected returns. Divide that by the selling price. The resulting percentage is both your contribution margin and your break-even ACoS.",
  },
  {
    q: "What is the difference between ACoS and TACoS?",
    a: "ACoS divides ad spend by advertising-attributed sales only. TACoS divides the same spend by total sales including organic. ACoS tells you how the campaigns are performing; TACoS tells you whether advertising is building the business or propping it up.",
  },
  {
    q: "How is ACoS different from ROAS?",
    a: (
      <>
        They are the same relationship inverted. <Link href="/resources/glossary/roas/">ROAS</Link>{" "}
        is revenue divided by spend, expressed as a multiple; ACoS is spend divided by revenue,
        expressed as a percentage. Amazon reports ACoS, and most other advertising platforms report
        ROAS.
      </>
    ),
  },
  {
    q: "Should ACoS be high when launching a product?",
    a: "Usually yes, deliberately. Early sales velocity drives organic rank, and rank drives the sales that eventually make the product profitable without advertising. Set a budget cap and an end date before you start, so the launch phase ends rather than becomes the permanent state.",
  },
  {
    q: "My ACoS is rising. What should I check first?",
    a: "The listing, before the campaigns. ACoS is conversion rate in disguise, so a change in images, price, reviews or buy box ownership moves it faster than any bid adjustment. Then check for new competitors on your main terms.",
  },
  {
    q: "Does a lower ACoS always mean more profit?",
    a: "No. The easiest way to lower ACoS is to spend only on branded and highly specific terms, which reaches people already looking for you. Efficiency improves, volume falls, and contribution in currency — the number the business actually banks — usually falls with it.",
  },
  {
    q: "Can you work out our break-even ACoS per product?",
    a: (
      <>
        Yes. It is included in the marketplace section of the{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link>, and it is usually the
        calculation that changes how a seller sets budgets.
      </>
    ),
  },
];

const relatedCards = [
  {
    img: "/images/tpm-acos.webp",
    width: 1920,
    height: 1200,
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    label: "INSIGHT",
    title: "Cutting Amazon ACoS with campaign architecture",
    href: "/blog/cut-amazon-acos-campaign-architecture/",
    body: "How to bring advertising cost down on a mature account without giving up the volume it is buying.",
  },
  {
    img: "/images/tvv-warehouse.webp",
    width: 1920,
    height: 1280,
    alt: "Operations worker checking catalogue details against a clipboard beside packed cartons",
    label: "CHECKLIST",
    title: "Amazon Listing Checklist",
    href: "/resources/checklists/amazon-listing-checklist/",
    body: "Thirty-eight checks to run before advertising, because listing quality multiplies everything you spend.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "DEFINITION",
    title: "ROAS",
    href: "/resources/glossary/roas/",
    body: "The same relationship expressed as a return rather than a cost, and how to calculate break-even ROAS.",
  },
];

export default function GlossaryAcosPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="glacos-page glacos-hero" id="glossary-acos-hero">
        <div className="container">
          <p className="glacos-breadcrumb">
            <Link href="/">Home</Link> &nbsp;›&nbsp; <Link href="/resources/">Resources</Link>{" "}
            &nbsp;›&nbsp; <Link href="/resources/glossary/">Glossary</Link> &nbsp;›&nbsp;{" "}
            <span>ACoS</span>
          </p>
          <div className="glacos-hero-pills">
            <Link href="/resources/glossary/" className="glacos-hero-pill">
              Definition
            </Link>
            <Link href="/amazon-agency/" className="glacos-hero-pill">
              Marketplaces
            </Link>
          </div>
          <h1>What Is ACoS? Advertising Cost of Sale Explained</h1>
          <div className="glacos-definition">
            <p className="glacos-definition-label">DEFINITION</p>
            <p className="glacos-definition-body">
              So what is ACoS? Advertising cost of sale is advertising spend divided by the
              revenue that advertising produced, expressed as a percentage. An ACoS of 25% means
              you spent 25p in advertising for every pound of advertising-attributed sales.
            </p>
          </div>
          <p className="glacos-hero-support">
            ACoS is the headline advertising metric on Amazon, and the one sellers most often
            chase in the wrong direction. A low ACoS is easy to achieve by spending almost
            nothing, and the sellers with the lowest ACoS figures are frequently the ones growing
            slowest.
          </p>
          <div className="glacos-hero-btns">
            <a href="#glacos-formula" className="glacos-btn">
              <i className="fa-solid fa-square-root-variable" aria-hidden="true" /> See the
              formula
            </a>
            <a href="#glacos-breakeven" className="glacos-btn-outline">
              Break-even ACoS <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="glacos-hero-img-col">
            <Image
              src="/images/tpm-acos.webp"
              width={1920}
              height={1200}
              alt="Laptop showing an advertising analytics dashboard used to manage Amazon ACoS"
              priority
            />
            <p className="glacos-caption">
              ACoS only becomes actionable once you know the level your own margin can carry.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Formula */}
      <section className="section glacos-page glacos-formula" id="glacos-formula">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The formula"
            h2="How ACoS is calculated"
            lead="The inverse of ROAS, expressed as a cost rather than a return."
          />
          <div className="glacos-formula-panel">
            <p className="glacos-formula-label">FORMULA</p>
            <h2>ACoS = ( Ad spend ÷ Ad revenue ) × 100</h2>
          </div>
          <div className="glacos-card-grid">
            {formulaCards.map((c) => (
              <article className="glacos-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glacos-note">
            A lower ACoS is not automatically better. Spending nothing produces an undefined ACoS
            and no sales.
          </p>
        </div>
      </section>

      {/* §3 Worked example */}
      <section className="section glacos-page glacos-worked" id="glossary-acos-worked">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Worked example"
            h2="The same ACoS on two different products"
            lead="Identical advertising performance, opposite commercial outcomes, because the margin underneath is different."
          />
          <div className="glacos-table-wrap">
            <div className="glacos-table">
              <div className="glacos-table-row glacos-table-head">
                <p>Line</p>
                <p>Product A</p>
                <p>Product B</p>
              </div>
              {tableRows.map((r, i) => (
                <div
                  className={`glacos-table-row${i % 2 === 1 ? " glacos-table-alt" : ""}${
                    i === tableRows.length - 1 ? " glacos-table-last" : ""
                  }`}
                  key={r[0]}
                >
                  <p className="glacos-table-line">{r[0]}</p>
                  <p>{r[1]}</p>
                  <p>{r[2]}</p>
                </div>
              ))}
            </div>
            <p className="glacos-caption">
              Illustrative figures chosen so the arithmetic is visible. The fee structure is real
              in shape; the amounts are not a quotation of current Amazon rates, which vary by
              category and change.
            </p>
          </div>
        </div>
      </section>

      {/* §4 Break-even */}
      <section className="section glacos-page glacos-breakeven" id="glacos-breakeven">
        <div className="container">
          <SectionHead
            icon="fa-chart-simple"
            eyebrow="The number that matters"
            h2="Break-even ACoS"
            lead="Unlike ROAS, break-even ACoS has a pleasingly simple relationship to margin: it is your contribution margin."
          />
          <div className="glacos-formula-panel">
            <p className="glacos-formula-label">FORMULA</p>
            <h2>Break-even ACoS = Contribution margin %</h2>
          </div>
          <div className="glacos-card-grid">
            {breakevenCards.map((c) => (
              <article className="glacos-mini-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glacos-note">
            Launch campaigns that run above break-even ACoS are a legitimate investment in rank.
            Campaigns that have done so for a year are a legitimate problem.
          </p>
        </div>
      </section>

      {/* §5 TACoS */}
      <section className="section glacos-page glacos-tacos" id="glossary-acos-tacos">
        <div className="container">
          <SectionHead
            icon="fa-chart-simple"
            eyebrow="The other number"
            h2="ACoS tells you about ads. TACoS tells you about the business"
            lead="Total advertising cost of sale divides ad spend by total sales, including the organic ones, which makes it the more useful trend to watch."
          />
          <div className="glacos-tacos-row">
            <div className="glacos-tacos-img-col">
              <Image
                src="/images/international-ecommerce-expansion-marketplace-eu-warehouse.webp"
                width={1920}
                height={1280}
                alt="A warehouse of boxes and pallets"
              />
              <p className="glacos-caption">
                Advertising that builds organic rank shows up in TACoS long before it shows up in
                ACoS.
              </p>
            </div>
            <div className="glacos-tacos-text">
              <p className="glacos-tacos-body">
                A product with rising ACoS and falling TACoS is usually healthy: advertising is
                becoming less efficient in isolation while total sales grow faster than spend,
                which is what happens when organic rank is building. The reverse combination is
                the one to worry about.
              </p>
              <ul className="glacos-checks glacos-checks-green">
                {tacosChecks.map((t) => (
                  <li key={t}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="glacos-tacos-closing">
                Watch ACoS at campaign level for optimisation decisions, and TACoS at product
                level for strategic ones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 Reading it properly */}
      <section className="section glacos-page glacos-reading" id="glossary-acos-reading">
        <div className="container">
          <SectionHead
            icon="fa-book-open"
            eyebrow="Reading it properly"
            h2="What ACoS does and does not tell you"
            lead="Four things worth holding in mind before you act on the number."
          />
          <div className="glacos-reading-grid">
            {readingCards.map((c) => (
              <article className="glacos-icon-card glacos-reading-card" key={c.title}>
                <span className="glacos-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <ul className="glacos-checks glacos-checks-blue">
                  {c.bullets.map((b) => (
                    <li key={b}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="glacos-note glacos-note-lg">
            The{" "}
            <Link href="/resources/checklists/amazon-listing-checklist/">
              Amazon listing checklist
            </Link>{" "}
            covers the conversion side, which is usually the cheaper half of an ACoS problem.
          </p>
        </div>
      </section>

      {/* §7 Common mistakes */}
      <section className="section glacos-page glacos-mistakes" id="glossary-acos-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-triangle-exclamation"
            eyebrow="Common mistakes"
            h2="Three ways ACoS gets misused"
            lead="Each appears regularly in accounts we take over."
          />
          <div className="glacos-mistake-grid">
            {mistakeCards.map((c) => (
              <article className="glacos-icon-card glacos-mistake-card" key={c.title}>
                <span className="glacos-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="glacos-note">
            How to bring ACoS down without losing volume, using campaign architecture rather than
            bid cuts:{" "}
            <Link href="/blog/cut-amazon-acos-campaign-architecture/">read the full article</Link>.
          </p>
        </div>
      </section>

      {/* §8 Related terms */}
      <section className="section glacos-page glacos-terms" id="glossary-acos-terms">
        <div className="container">
          <SectionHead
            icon="fa-signs-post"
            eyebrow="Related terms"
            h2="Terms that travel with this one"
            lead="ACoS only makes sense alongside these."
          />
          <div className="glacos-term-grid">
            {termCards.map((c) => (
              <article className="glacos-term-card" key={c.title}>
                <h3>{c.href ? <Link href={c.href}>{c.title}</Link> : c.title}</h3>
                <p>{c.body}</p>
                {c.href ? (
                  <p className="glacos-card-link">
                    <Link href={c.href}>Full definition →</Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="glacos-centre-btn">
            <Link href="/resources/glossary/" className="glacos-btn-outline">
              The full glossary <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section glacos-page glacos-faq" id="glossary-acos-faq">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="ACoS FAQs"
            lead="What sellers ask most often about the number."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related resources */}
      <section className="section glacos-page glacos-related" id="glossary-acos-related">
        <div className="container">
          <SectionHead
            icon="fa-forward"
            eyebrow="Keep reading"
            h2="Related resources"
            lead="Where to go once you know your break-even figure."
          />
          <div className="glacos-related-grid">
            {relatedCards.map((c) => (
              <article className="glacos-related-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <h3 className="glacos-related-label">{c.label}</h3>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="glacos-centre-btn">
            <Link href="/guides/" className="glacos-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue glacos-page glacos-cta" id="glossary-acos-cta">
        <div className="container">
          <div className="glacos-head">
            <h2>Chasing an ACoS target nobody calculated?</h2>
            <p className="glacos-lead">
              A free eCommerce audit works out break-even ACoS per product from your real cost of
              goods and fees, then tells you which campaigns are above it and why.
            </p>
            <div className="glacos-cta-btns">
              <Link href="/ecommerce-audit/" className="glacos-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/amazon-agency/" className="glacos-cta-btn-ghost">
                See our Amazon services <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

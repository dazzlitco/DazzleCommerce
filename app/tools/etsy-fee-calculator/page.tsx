import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import Calculator from "./Calculator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Etsy Fee Calculator 2026 | Free | Dazzle Commerce",
  description:
    "Free Etsy fee calculator. Works out listing, transaction, payment processing, regulatory and Offsite Ads fees by country, and what profit is left.",
  alternates: {
    canonical: "https://dazzlecommerce.com/tools/etsy-fee-calculator/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/etsy-fee-calculator/",
    siteName: "Dazzle Commerce",
    title: "Etsy Fee Calculator 2026 | Free | Dazzle Commerce",
    description:
      "Free Etsy fee calculator. Works out listing, transaction, payment processing, regulatory and Offsite Ads fees by country, and what profit is left.",
    modifiedTime: "2026-10-10T20:08:26-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Etsy Fee Calculator 2026 | Free | Dazzle Commerce",
    description:
      "Free Etsy fee calculator. Works out listing, transaction, payment processing, regulatory and Offsite Ads fees by country, and what profit is left.",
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
    <div className="tef-head">
      <p className="tef-eyebrow">
        {eyebrow.icon ? (
          <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        ) : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tef-lead">{lead}</p> : null}
    </div>
  );
}

const heroStats = [
  { label: "INPUTS", value: "Seven" },
  { label: "RUNS IN", value: "Your browser" },
  { label: "EMAIL REQUIRED", value: "No" },
  { label: "FORMULA", value: "Shown line by line" },
];

// Checklist item 3 renders literally as "&dollar;10k" on live (the served
// HTML double-escapes the entity). Kept verbatim as a JS string so React
// renders the literal characters.
const checklist = [
  "Put gift wrap and personalisation charges in the shipping field — Etsy's fees apply to them",
  "Use what the label actually costs you, not what you charged the buyer",
  "Re-run it with Offsite Ads on, because past &dollar;10k you cannot turn it off",
];

const wrongCards = [
  {
    icon: "fa-puzzle-piece",
    title: "Forgetting that fees apply to shipping",
    body: "The 6.5% transaction fee, the payment processing percentage and any regulatory operating fee all apply to the item price plus the shipping you charged, including gift wrap and personalisation. Sellers who work out fees on the item price alone understate them every single time.",
  },
  {
    icon: "fa-truck",
    title: "Treating shipping as covered by the buyer",
    body: "What you charge for postage and what the label costs are different numbers, and on heavier items the gap is where the margin went. Put both in above: what you charged in the shipping field, what it costs you in the cost field.",
  },
  {
    icon: "fa-credit-card",
    title: "Ignoring the listing fee on items that never sell",
    body: "The 20 cents is charged when you list and again every four months when the listing renews, whether or not anything sold. A shop with 200 listings and a 2% sell-through is paying for 196 renewals to get four sales. The calculator above charges it once per order, which is the optimistic reading — divide your real monthly listing spend by your real monthly orders if you want the honest one.",
  },
  {
    icon: "fa-chart-pie",
    title: "Forgetting your own time",
    body: "Handmade sellers routinely price materials and postage and value their labour at zero. If an item takes forty minutes to make and pack, put something in the other-cost field for it. A margin that only works because nobody is paid is not a margin.",
  },
];

const nextCards = [
  {
    img: "/images/tef-tm.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    cat: "COMPARISON",
    title: "Etsy SEO tools compared",
    href: "/guides/comparisons/etsy-seo-tools/",
    body: "Six Etsy tools on what they cost and what each is good at, with prices checked and no affiliate links.",
  },
  {
    img: "/images/tef-listing.webp",
    alt: "Seller preparing and photographing products for a marketplace listing",
    cat: "GUIDE",
    title: "The Etsy SEO guide",
    href: "/guides/etsy-seo/",
    body: "If the answer above is that your margin is fine but your volume is not, this is the other half of the problem.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    cat: "FREE AUDIT",
    title: "Have us run the shop",
    href: "/etsy-shop-management/",
    body: "Listing optimisation, pricing, Etsy Ads and the weekly routine, run by the team that built this calculator.",
  },
];

const faqs: Faq[] = [
  {
    q: "How much does Etsy take per sale?",
    a: "For a US seller with no Offsite Ads, roughly 10 to 11% of the order total: a 20 cent listing fee, 6.5% transaction fee, and 3% plus 25 cents payment processing. A UK seller pays about 11 to 12%, because processing is 4% plus 20p and there is a 0.48% regulatory operating fee on top. Add Offsite Ads and it jumps to 25% or more. The calculator above gives your own figure rather than an average.",
  },
  {
    q: "What are all the Etsy seller fees?",
    a: "Six on a typical order: a $0.20 listing fee per listing, a 6.5% transaction fee, payment processing that varies by country, a regulatory operating fee in nine countries, a 2.5% currency conversion fee if your listing and payment currencies differ, and Offsite Ads at 15% or 12% on attributed orders. Outside the order there is Etsy Ads if you run them, shipping labels, Etsy Plus at $10 a month, Pattern at $15 a month, and in some places tax on the fees themselves.",
  },
  {
    q: "Does Etsy charge fees on shipping?",
    a: "Yes, and this is the one that catches people. The 6.5% transaction fee, your payment processing percentage and any regulatory operating fee all apply to the item price plus the shipping you charged, including gift wrap and personalisation. Free shipping does not avoid it either — it just moves the same amount into the item price, where the same percentages apply.",
  },
  {
    q: "Can I avoid the Offsite Ads fee?",
    a: "Only while your shop is small. Shops under $10,000 USD in sales over the previous 365 days can opt out in Shop Manager. Once you cross that threshold the 15% rate drops to 12% but participation becomes mandatory, and Etsy states the 12% rate then applies for the life of the shop even if sales fall back. Etsy caps the fee at $100 on any single attributed order. Plan for it rather than hope to avoid it.",
  },
  {
    q: "What is the regulatory operating fee?",
    a: "A percentage Etsy charges in countries where it faces digital services taxes or similar costs, applied to the item price plus shipping. As of 11 October 2026 Etsy lists it for nine countries: Canada 0.50%, France 1.14%, Hungary 1.97%, India 0.05%, Italy 0.80%, Spain 0.88%, Türkiye 1.67%, the UK 0.48% and Vietnam 1.24%. Pick your country above and it is applied automatically. Etsy has changed these rates more than once, so check before you rely on them.",
  },
  {
    // Live renders this question literally with "&dollar;" (served HTML
    // double-escapes the entity). Kept verbatim as a JS string.
    q: "Is Etsy Plus worth &dollar;10 a month?",
    a: "It depends entirely on your listing count. Etsy Plus is $10 a month and includes 15 listing credits, which Etsy values at $3, plus $5 of Etsy Ads credit. So you are paying $10 for about $8 of credits and some shop customisation. If you would have spent that on listings and ads anyway it roughly washes; if you would not, it is a $120-a-year cost for features you did not need. It sits outside this calculator because it is monthly rather than per order.",
  },
];

export default function EtsyFeeCalculatorPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tef-page tef-hero" id="tef-hero">
        <div className="container">
          <p className="tef-crumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/resources/">Resources</Link>{" "}
            <span aria-hidden="true">›</span>{" "}
            <Link href="/tools/">Tools</Link> <span aria-hidden="true">›</span>{" "}
            <span>Etsy fees</span>
          </p>
          <div className="tef-hero-pills">
            <Link href="/tools/" className="tef-hero-pill">
              Calculator
            </Link>
            <Link
              href="/etsy-shop-management/"
              className="tef-hero-pill"
            >
              Etsy
            </Link>
          </div>
          <h1>Etsy Fee Calculator</h1>
          <p className="tef-hero-intro">
            Etsy takes money in six separate ways on a single order, and most
            sellers only remember two of them. This works out all six from
            what you charge and where your bank account is, then tells you
            what is actually left after the materials, the label and the
            packaging. Rates checked against Etsy&apos;s own fee pages on 11
            October 2026.
          </p>
          <div className="tef-stats">
            {heroStats.map((s) => (
              <div className="tef-stat" key={s.label}>
                <p className="tef-stat-label">{s.label}</p>
                <p className="tef-stat-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="tef-hero-btns">
            <Link href="#sp-calc" className="tef-btn">
              <i className="fa-solid fa-calculator" aria-hidden="true" /> Go to
              the calculator
            </Link>
            <Link href="/tools/" className="tef-btn-outline">
              All tools <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tef-hero-img">
            <Image
              src="/images/tef-hero.webp"
              alt="Two people packing and labelling parcels for marketplace fulfilment in a sunlit workspace"
              width={1920}
              height={1280}
            />
            <p className="tef-hero-summary">
              On Etsy the fee that surprises people is never the listing fee.
              It is the 6.5% transaction fee applying to the shipping you
              charged as well as the item.
            </p>
          </div>
        </div>
      </section>

      {/* §2 The calculator */}
      <section className="section tef-page tef-calculator" id="sp-calc">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The calculator" }}
            h2="What Etsy takes, line by line"
            lead="Seven inputs. The country field is the one that matters most — it sets both your payment processing rate and whether you pay a regulatory operating fee at all."
          />
          <Calculator />
        </div>
      </section>

      {/* §3 Reading it */}
      <section className="section tef-page tef-reading" id="tef-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-book-open", text: "Reading it" }}
            h2="The listing fee is not the problem"
            lead="Sellers fixate on the 20 cents and ignore the percentage that applies to the shipping they charged."
          />
          <div className="tef-split">
            <div className="tef-split-text">
              <p>
                On a $30 item with $6 shipping, the listing fee is $0.20 —
                about half a percent of the order. The transaction fee is
                $2.34, because 6.5% applies to the $36 total and not just the
                item. Payment processing adds $1.33. So Etsy takes $3.87, and
                the listing fee everyone complains about is 5% of that.
                Raising your price by a dollar earns you more than obsessing
                over listing renewals ever will.
              </p>
              <p>
                The line that does bite is Offsite Ads. At 15% of the whole
                order it is larger than every other Etsy fee put together, and
                once your shop passes $10,000 in sales over 365 days you
                cannot opt out — the rate drops to 12% and stays there for
                the life of the shop. On a $36 order that is $5.40 on top of
                the $3.87 you were already paying. Etsy caps it at $100 per
                order, which only helps if you sell expensive things. Tick the
                Offsite Ads box above and watch the margin move; that is the
                number worth planning around.
              </p>
              <ul className="tef-check">
                {checklist.map((item) => (
                  <li key={item}>
                    <i
                      className="fa-solid fa-circle-check"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="tef-split-img">
              <Image
                src="/images/tef-read.webp"
                alt="Laptop open on a desk where a store owner reviews plan, app and payment costs"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section tef-page tef-wrong" id="tef-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways Etsy profit gets overstated"
            lead="Each of these leaves a cost out of the per-order figure, and each is easy to do."
          />
          <div className="tef-wrong-grid">
            {wrongCards.map((c) => (
              <article className="tef-wrong-card" key={c.title}>
                <div className="tef-wrong-head">
                  <span className="tef-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="tef-closing">
            Our{" "}
            <Link href="/tools/ecommerce-profit-margin-calculator/">
              eCommerce profit margin calculator
            </Link>{" "}
            handles the same question across a whole catalogue rather than one
            order, and the{" "}
            <Link href="/tools/average-order-value-calculator/">
              average order value calculator
            </Link>{" "}
            helps if the answer is that you need bigger baskets rather than
            higher prices.
          </p>
        </div>
      </section>

      {/* §5 FAQ */}
      <section className="section tef-page tef-faq" id="tef-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Etsy fee FAQs"
            lead="The questions this calculator usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §6 Next */}
      <section className="section tef-page tef-next" id="tef-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tef-grid-cards">
            {nextCards.map((c) => (
              <article className="tef-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="tef-guides">
            <Link href="/guides/" className="tef-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §7 Final CTA */}
      <section className="section final-cta-blue tef-page tef-cta" id="tef-cta">
        <div className="container">
          <div className="tef-head">
            <h2>Selling well and still not making money?</h2>
            <p className="tef-lead">
              On Etsy that is usually pricing that never accounted for the
              shipping percentage, or Offsite Ads arriving at 15% once a shop
              starts working. The free audit reads your real numbers and says
              which it is.
            </p>
          </div>
          <div className="tef-cta-btns">
            <Link href="/ecommerce-audit/" className="tef-cta-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Request the Free Audit
            </Link>
            <Link
              href="/book-a-strategy-call/"
              className="tef-cta-btn-ghost"
            >
              Book a Strategy Call{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

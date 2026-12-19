import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Free eCommerce Tools & Calculators | Dazzle",
  description:
    "Seventeen free eCommerce calculators for FBA and Shopify profit, revenue, margin, ROAS, TACoS, order value, lifetime value and PPC budgets. No email.",
  alternates: { canonical: "https://dazzlecommerce.com/tools/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/",
    siteName: "Dazzle Commerce",
    title: "Free eCommerce Tools & Calculators | Dazzle",
    description:
      "Seventeen free eCommerce calculators for FBA and Shopify profit, revenue, margin, ROAS, TACoS, order value, lifetime value and PPC budgets. No email.",
    modifiedTime: "2026-09-12T11:00:51-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free eCommerce Tools & Calculators | Dazzle",
    description:
      "Seventeen free eCommerce calculators for FBA and Shopify profit, revenue, margin, ROAS, TACoS, order value, lifetime value and PPC budgets. No email.",
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tli-head">
      <p className="tli-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tli-lead">{lead}</p>
    </div>
  );
}

const heroStats = [
  { label: "TOOLS LIVE", value: "Twenty" },
  { label: "COST", value: "Free" },
  { label: "EMAIL REQUIRED", value: "No" },
  { label: "FORMULAS SHOWN", value: "On every calculator" },
];

type ToolCard = {
  img: string;
  alt: string;
  cat: string;
  title: string;
  href: string;
  body: string;
};

const tools: ToolCard[] = [
  {
    img: "/images/tli-margin.webp",
    alt: "Calculator beside a margin spreadsheet on a desk, working out eCommerce profit per order",
    cat: "MARGIN",
    title: "eCommerce profit margin calculator",
    href: "/tools/ecommerce-profit-margin-calculator/",
    body: "Price and cost lines in — gross margin, contribution per order and net profit after marketing out, with markup shown alongside margin.",
  },
  {
    img: "/images/tli-roas.webp",
    alt: "Laptop showing paid media performance analytics",
    cat: "PAID MEDIA",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "Enter your gross margin and find the return on ad spend you have to beat before a campaign contributes anything.",
  },
  {
    img: "/images/tli-roas2.webp",
    alt: "Calculating return on ad spend at a desk beside channel performance charts",
    cat: "PAID MEDIA",
    title: "ROAS calculator",
    href: "/tools/roas-calculator/",
    body: "Channel, combined and blended ROAS from revenue and spend, plus how much of your revenue the platforms are counting twice.",
  },
  {
    img: "/images/tli-roi.webp",
    alt: "Calculator resting on a campaign performance report, working out marketing return on investment",
    cat: "MARKETING",
    title: "eCommerce ROI calculator",
    href: "/tools/ecommerce-roi-calculator/",
    body: "The same revenue and spend judged on what you keep, with the ROAS for those numbers printed next to it for contrast.",
  },
  {
    img: "/images/tvd-checkout.webp",
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    cat: "CONVERSION",
    title: "Cart abandonment recovery calculator",
    href: "/tools/cart-abandonment-calculator/",
    body: "Sessions, abandonment rate and average order value in — the revenue at stake and what a recovery flow is worth out.",
  },
  {
    img: "/images/tli-acos.webp",
    alt: "Laptop showing an advertising analytics dashboard used to manage Amazon ACoS",
    cat: "MARKETPLACE",
    title: "Break-even ACoS calculator",
    href: "/tools/break-even-acos-calculator/",
    body: "Your Amazon break-even advertising cost of sale, after referral fees and FBA, plus what it implies for TACoS.",
  },
  {
    img: "/images/tli-cac.webp",
    alt: "Working through acquisition cost figures on paper with a calculator and pen",
    cat: "ACQUISITION",
    title: "Customer acquisition cost calculator",
    href: "/tools/customer-acquisition-cost-calculator/",
    body: "Blended and paid CAC side by side, the break-even your contribution margin actually supports, and how many orders it takes to pay a customer back.",
  },
  {
    img: "/images/tli-ltv.webp",
    alt: "Desk with a calculator and planning documents, modelling what a customer is worth over time",
    cat: "RETENTION",
    title: "Customer lifetime value calculator",
    href: "/tools/customer-lifetime-value-calculator/",
    body: "Lifetime value on contribution rather than revenue, discounted to today, with the LTV to CAC ratio and payback in months.",
  },
  {
    img: "/images/tli-cro.webp",
    alt: "Shopper navigating an online store on a laptop, the sessions a conversion rate is measured across",
    cat: "CONVERSION",
    title: "Conversion rate calculator",
    href: "/tools/conversion-rate-calculator/",
    body: "The headline rate plus the four step rates underneath it, so the step that is actually leaking becomes visible — and what a 10% lift is worth.",
  },
  {
    img: "/images/tli-tacos.webp",
    alt: "Cartons loaded in a delivery truck at a fulfilment warehouse, the shipments Amazon advertising spend is measured against",
    cat: "MARKETPLACE",
    title: "Amazon TACoS calculator",
    href: "/tools/amazon-tacos-calculator/",
    body: "Total advertising cost of sale beside ACoS and organic share, with the break-even TACoS your contribution margin can carry.",
  },
  {
    img: "/images/tli-discount.webp",
    alt: "Hand holding red and white sale tags, the discount decision this calculator prices",
    cat: "PRICING",
    title: "Discount and profit calculator",
    href: "/tools/discount-profit-calculator/",
    body: "What a discount costs in margin, how many extra units it takes to stand still, and the deepest discount your uplift supports.",
  },
  {
    img: "/images/tli-ltv2.webp",
    alt: "Returning customer shopping online at home, the repeat purchase a retention curve is built from",
    cat: "RETENTION",
    title: "LTV calculator",
    href: "/tools/ltv-calculator/",
    body: "Lifetime value projected from your repeat purchase rate rather than an assumed lifespan, and how much of it lands inside your horizon.",
  },
  {
    img: "/images/tli-ppc.webp",
    alt: "Calculator, banknotes and a notebook laid out for a paid media budget plan",
    cat: "PAID MEDIA",
    title: "PPC budget calculator",
    href: "/tools/ppc-budget-calculator/",
    body: "The budget a revenue target actually needs, worked back through order value, conversion rate and cost per click.",
  },
  {
    img: "/images/tli-aov.webp",
    alt: "Shopping trolley filled with goods, the basket size an average order value measures",
    cat: "CONVERSION",
    title: "Average order value calculator",
    href: "/tools/average-order-value-calculator/",
    body: "AOV plus the two levers underneath it — items per order and item price — and whether your delivery threshold is placed where it can pull one.",
  },
  {
    img: "/images/tli-revenue.webp",
    alt: "Desk with screens of charts used to model an online store revenue forecast",
    cat: "GROWTH",
    title: "eCommerce revenue calculator",
    href: "/tools/ecommerce-revenue-calculator/",
    body: "Revenue built from sessions, conversion rate and order value, projected forward at your own growth rate with contribution alongside.",
  },
  {
    img: "/images/tli-fba.webp",
    alt: "Cartons stacked on racking inside a fulfilment centre, where FBA storage and picking fees are incurred",
    cat: "MARKETPLACE",
    title: "Amazon FBA profit calculator",
    href: "/tools/amazon-fba-profit-calculator/",
    body: "Profit per FBA unit after referral fee, fulfilment, inbound and advertising, with break-even ACoS and return on cost.",
  },
  {
    img: "/images/tli-shopify.webp",
    alt: "Merchant packing a customer order into a carton, the fulfilment cost a Shopify store carries itself",
    cat: "PLATFORM",
    title: "Shopify profit calculator",
    href: "/tools/shopify-profit-calculator/",
    body: "Contribution per order after payment fees, fulfilment and marketing, and the monthly orders your plan and apps demand.",
  },
  {
    img: "/images/tli-etsy.webp",
    alt: "Two people packing and labelling parcels for marketplace fulfilment in a sunlit workspace",
    cat: "MARKETPLACE",
    title: "Etsy fee calculator",
    href: "/tools/etsy-fee-calculator/",
    body: "All six Etsy fees worked out by country, including Offsite Ads and the regulatory operating fee, and what profit is actually left.",
  },
  {
    img: "/images/tli-meta.webp",
    alt: "A notebook and pen open on a desk next to a laptop, used for drafting page descriptions",
    cat: "SEO",
    title: "Meta description generator",
    href: "/tools/meta-description-generator/",
    body: "Five drafts per run from six inputs, with a character count, a pixel-width estimate and a Google snippet preview on each.",
  },
  {
    img: "/images/tli-product.webp",
    alt: "Merchant photographing a product for an online store product page",
    cat: "CONTENT",
    title: "Product description generator",
    href: "/tools/product-description-generator/",
    body: "A listing title measured against Amazon, Etsy or eBay limits, plus bullet points and two description lengths, from facts you type yourself.",
  },
];

type BeforeCard = {
  icon: string;
  title: string;
  href: string | null;
  bullets: string[];
};

const beforeCards: BeforeCard[] = [
  {
    icon: "fa-percent",
    title: "Gross margin, after everything",
    href: null,
    bullets: [
      "Selling price minus landed cost, not minus invoice cost",
      "Include duty, freight inbound and payment processing",
      "Use the blended figure for the range the ads actually push",
    ],
  },
  {
    icon: "fa-truck",
    title: "What delivery really costs you",
    href: null,
    bullets: [
      "Carriage and packaging per order, not per parcel rate card",
      "Weighted for the zones your orders actually travel to",
      "Include the free-delivery orders in the average",
    ],
  },
  {
    icon: "fa-rotate-left",
    title: "Your refund and return rate",
    href: null,
    bullets: [
      "Measured as a share of units shipped, not of revenue",
      "Split by category if one range distorts the blend",
      "Leaving this at zero flatters every result on this page",
    ],
  },
  {
    icon: "fa-chart-line",
    title: "A conversion rate you trust",
    href: "/tools/conversion-rate-calculator/",
    bullets: [
      "From analytics that reconciles to your store within about 5%",
      "Measured on the traffic the calculation is about",
      "If it does not reconcile, fix that before modelling anything",
    ],
  },
];

type LimitItem = { icon: string; title: string; body: React.ReactNode };

const limits: LimitItem[] = [
  {
    icon: "fa-clock-rotate-left",
    title: "Account for lifetime value",
    body: (
      <>
        Every other figure here is first-order. A campaign below break-even on the
        first purchase can still be right if the second purchase is reliable — which
        is what the{" "}
        <Link href="/tools/customer-lifetime-value-calculator/">
          lifetime value calculator
        </Link>{" "}
        is for, and it needs cohort data the rest of these tools never ask you for.
      </>
    ),
  },
  {
    icon: "fa-diagram-project",
    title: "Resolve attribution",
    body: "The numbers you feed in come from platforms that each claim the same sale. These tools do the arithmetic honestly; they cannot fix a measurement layer that double-counts.",
  },
  {
    icon: "fa-chart-pie",
    title: "Model incrementality",
    body: "Spend you would have converted anyway is still counted as spend that worked. Only a holdout answers that, and none of these run one.",
  },
  {
    icon: "fa-boxes-stacked",
    title: "Handle catalogue spread",
    body: "A blended margin across a catalogue with a three-to-one spread produces a blended answer. If your range is that wide, run each calculator per margin tier instead of once.",
  },
  {
    icon: "fa-floppy-disk",
    title: "Store anything",
    body: "The maths runs in your browser. Nothing is sent to us, nothing is saved, and closing the tab clears it. That is also why there is no email field.",
  },
];

type ComingCard = {
  img: string;
  alt: string;
  cat: string;
  title: string;
  body: string;
};

const coming: ComingCard[] = [
  {
    img: "/images/tli-assessment.webp",
    alt: "Comparing a printed report against a laptop",
    cat: "ASSESSMENT",
    title: "Interactive growth assessment",
    body: "A scored version of the twelve-point framework, using exactly the thresholds already published on the assessment page.",
  },
  {
    img: "/images/tli-feed.webp",
    alt: "Tablet showing an eCommerce web analytics dashboard",
    cat: "PAID MEDIA",
    title: "Shopping feed budget split",
    body: "Splitting spend across margin tiers rather than one blended target for the whole catalogue.",
  },
  {
    img: "/images/tli-ab.webp",
    alt: "Screen showing eCommerce performance data visualisation",
    cat: "CONVERSION",
    title: "A/B test duration and confidence",
    body: "How long a test needs to run at your traffic before the result means anything.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do I have to give you an email?",
    a: "No. There is no form, no gate and no results held back. The calculation runs in your browser and finishes on the page you are already on. If a free tool asks for an email before showing a result, the tool is the lead magnet rather than the point.",
  },
  {
    q: "Is my data sent to you?",
    a: "No. Everything runs client-side in JavaScript, nothing is transmitted, and nothing is stored. Close the tab and it is gone. We could not see your margins even if we wanted to.",
  },
  {
    q: "How accurate are the results?",
    a: "The arithmetic is exact. The answer is only as good as the inputs, which is why each tool prints its formula and lists what it assumes. Feed it a margin that ignores carriage and it will confidently tell you the wrong thing.",
  },
  {
    q: "Why is break-even ROAS different from my target ROAS?",
    a: (
      <>
        Break-even is where a campaign stops losing money on the sale. A target is
        break-even plus whatever profit you need. Most accounts optimise toward a
        target that was set before anyone checked where break-even actually was — the{" "}
        <Link href="/resources/glossary/roas/">ROAS definition</Link> covers why.
      </>
    ),
  },
  {
    q: "Can I use these for a whole catalogue at once?",
    a: "Only if your margins are reasonably uniform. Across a catalogue with a wide spread, a blended input gives a blended answer that is wrong for both ends. Run the calculator once per margin tier instead.",
  },
  {
    q: "Do these account for repeat purchases?",
    a: (
      <>
        One of them does. The{" "}
        <Link href="/tools/customer-lifetime-value-calculator/">
          lifetime value calculator
        </Link>{" "}
        takes repeat purchase behaviour and discounts it back to today. Everything
        else here is deliberately first-order, on the first sale, because mixing the
        two hides which assumption actually moved the answer.
      </>
    ),
  },
  {
    q: "Can I embed these on my own site?",
    a: "Not currently. If that would be useful, say so and we will look at it — the maths is not the valuable part and we would rather it was used than hoarded.",
  },
  {
    q: "Where do the benchmark figures come from?",
    a: (
      <>
        Any benchmark used as a default is cited on our{" "}
        <Link href="/resources/statistics/">statistics pages</Link> with its original
        source, year and sample. Nothing here uses a number we cannot point at.
      </>
    ),
  },
];

type ElsewhereCard = {
  img: string;
  alt: string;
  cat: string;
  title: string;
  href: string;
  body: string;
};

const elsewhere: ElsewhereCard[] = [
  {
    img: "/images/tli-checklists.webp",
    alt: "A written checklist on a clipboard beside a laptop during eCommerce planning",
    cat: "CHECKLISTS",
    title: "eCommerce checklists",
    href: "/resources/checklists/",
    body: "Working checklists for SEO, conversion and Amazon listings, each check stating the action first and the reason second.",
  },
  {
    img: "/images/tli-templates.webp",
    alt: "Workspace with folders and a laptop showing an eCommerce reporting template",
    cat: "TEMPLATES",
    title: "eCommerce templates",
    href: "/resources/templates/",
    body: "Actual downloadable files with working formulas — not articles with the word template in the title.",
  },
  {
    img: "/images/tli-stats.webp",
    alt: "Printed performance charts and a laptop used to review eCommerce market data",
    cat: "STATISTICS",
    title: "eCommerce statistics",
    href: "/resources/statistics/",
    body: "Every figure carrying its original source, publication year and sample, so you can check it rather than trust it.",
  },
];

const whyChecks = [
  "No email, no signup, no results held back behind a form",
  "The formula printed under every calculator",
  "Assumptions and limits stated, not buried",
  "Nothing sent anywhere — the maths runs in your browser",
];

export default function ToolsIndexPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tli-page tli-hero" id="tli-hero">
        <div className="container">
          <p className="tli-crumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/resources/">Resources</Link> <span aria-hidden="true">›</span>{" "}
            <span>Tools</span>
          </p>
          <div className="tli-hero-pills">
            <span className="tli-hero-pill">
              <Link href="/resources/">Resources</Link>
            </span>
            <span className="tli-hero-pill">Free · nothing gated</span>
          </div>
          <h1>Free eCommerce Tools and Calculators</h1>
          <p className="tli-hero-intro">
            Twenty free tools that answer the questions most stores get wrong: what an
            FBA unit really earns after every Amazon fee, how many Shopify orders your
            app stack needs before the store pays for itself, what Etsy keeps from a
            sale once Offsite Ads are counted, and what return on ad spend you need to
            break even. Seventeen are calculators that print the formula they used;
            three are generators that draft copy in your browser. Nothing asks for an
            email.
          </p>
          <div className="tli-stats">
            {heroStats.map((s) => (
              <div className="tli-stat" key={s.label}>
                <p className="tli-stat-label">{s.label}</p>
                <p className="tli-stat-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="tli-hero-btns">
            <Link href="#tl-index" className="tli-btn">
              <i className="fa-solid fa-calculator" aria-hidden="true" /> See the tools
            </Link>
            <Link href="/resources/" className="tli-btn-outline">
              All resources <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tli-hero-img">
            <Image
              src="/images/tli-hero.webp"
              alt="Calculator, glasses and folders on a desk used for order value calculations"
              width={1920}
              height={1280}
            />
            <p className="tli-hero-caption">
              A calculator is only useful if you can see what it assumed. Each of these
              shows the formula and states its limits.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why */}
      <section className="section tli-page tli-why" id="tli-why">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-award", text: "Why these three" }}
            h2="Calculators that argue with you"
            lead="Most free tools online exist to capture an email. These exist because a handful of specific numbers get misread often enough to cost real money."
          />
          <div className="tli-split">
            <div className="tli-split-text">
              <p>
                A return-on-spend figure means nothing without the margin behind it. An
                abandonment rate means nothing without the revenue behind it. An ACoS
                target means nothing without the contribution margin behind it. In each
                case the number everyone reports is the one that does not decide
                anything.
              </p>
              <p>
                So each of these takes the inputs people usually leave out, prints the
                formula it used, and tells you what it has assumed. Where a tool cannot
                know something — your true landed cost, your refund rate — it says so
                rather than quietly defaulting it to zero.
              </p>
              <ul className="tli-checks">
                {whyChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tli-split-img">
              <Image
                src="/images/tli-why.webp"
                alt="Analyst pointing at pricing and margin graphs on a monitor"
                width={1920}
                height={1080}
              />
            </div>
          </div>
        </div>
      </section>

      {/* §3 Tools listing */}
      <section className="section tli-page tli-tools" id="tl-index">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-screwdriver-wrench", text: "The tools" }}
            h2="Twenty tools, live now"
            lead="Each calculator sits next to the glossary or statistics page that explains the number it produces, and prints its own formula underneath itself. The generators run entirely in your browser and send nothing anywhere."
          />
          <div className="tli-grid">
            {tools.map((t) => (
              <article className="tli-card" key={t.href}>
                <Image src={t.img} alt={t.alt} width={1920} height={1280} />
                <h4>{t.cat}</h4>
                <h3>
                  <Link href={t.href}>{t.title}</Link>
                </h3>
                <p>{t.body}</p>
              </article>
            ))}
          </div>
          <div className="tli-guides">
            <Link href="/guides/" className="tli-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §4 Before you start */}
      <section className="section tli-page tli-before" id="tli-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Before you start" }}
            h2="Four numbers worth getting right first"
            lead="Every calculator here is only as honest as what you put into it. These four are the ones people estimate badly."
          />
          <div className="tli-before-grid">
            {beforeCards.map((c) => (
              <article className="tli-before-card" key={c.title}>
                <span className="tli-icon-tile">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>
                  {c.href ? <Link href={c.href}>{c.title}</Link> : c.title}
                </h3>
                <ul className="tli-bullets">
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
          <p className="tli-closing">
            If two or more of these are guesses, the{" "}
            <Link href="/ecommerce-growth-assessment/">growth assessment</Link> is a
            better use of forty minutes than any calculator.
          </p>
        </div>
      </section>

      {/* §5 Limits */}
      <section className="section tli-page tli-limits" id="tli-limits">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Limits" }}
            h2="What these tools will not do"
            lead="A calculator that pretends to more certainty than the inputs allow is worse than no calculator."
          />
          <div className="tli-limits-grid">
            {limits.map((l) => (
              <article className="tli-limit" key={l.title}>
                <span className="tli-icon-tile">
                  <i className={`fa-solid ${l.icon}`} aria-hidden="true" />
                </span>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </article>
            ))}
          </div>
          <p className="tli-closing">
            Each tool repeats its own specific limits underneath itself, so nobody has
            to come back to this page to find them.
          </p>
        </div>
      </section>

      {/* §6 In production */}
      <section className="section tli-page tli-coming" id="tli-coming">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-box-open", text: "In production" }}
            h2="What is coming next"
            lead="Named here so you know what exists and what does not. None of these are linked, because none of them are built yet."
          />
          <div className="tli-grid">
            {coming.map((c) => (
              <article className="tli-card tli-coming-card" key={c.title}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <p className="tli-coming-cat">{c.cat}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <p className="tli-status">In production — not yet published</p>
              </article>
            ))}
          </div>
          <p className="tli-closing">
            When one of these goes live it appears in the section above with the formula
            printed, the same as the other three.
          </p>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section tli-page tli-faq" id="tli-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Tools FAQs"
            lead="What people ask before trusting a number a website gave them."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Elsewhere */}
      <section className="section tli-page tli-elsewhere" id="tli-elsewhere">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-signs-post", text: "Elsewhere in resources" }}
            h2="Four other branches"
            lead="The tools tell you the size of a problem. These help you do something about it."
          />
          <div className="tli-grid">
            {elsewhere.map((c) => (
              <article className="tli-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="tli-guides">
            <Link href="/guides/" className="tli-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue tli-page tli-cta" id="tli-cta">
        <div className="container">
          <div className="tli-head">
            <h2>The calculator found the number. Now what?</h2>
            <p className="tli-lead">
              If a result here surprised you, that is usually the constraint showing
              itself. The free audit puts evidence behind it in five working days, or
              run the twelve-point assessment yourself in forty minutes.
            </p>
          </div>
          <div className="tli-cta-btns">
            <Link href="/ecommerce-audit/" className="tli-cta-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
              Free Audit
            </Link>
            <Link
              href="/ecommerce-growth-assessment/"
              className="tli-cta-btn-ghost"
            >
              Run the Assessment Yourself{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

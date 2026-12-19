import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free market selection scorecard: six weighted criteria and eleven cost inputs that produce contribution margin and break-even ROAS for each candidate market.";
const DOWNLOAD =
  "/downloads/dazzle-international-expansion-template.xlsx";

export const metadata: Metadata = {
  title: "International Expansion Template (XLSX, free)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/international-expansion-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/international-expansion-template/",
    siteName: "Dazzle Commerce",
    title: "International Expansion Template (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "International Expansion Template (XLSX, free)",
    description: DESC,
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
  lead?: string;
}) {
  return (
    <div className="tplin-head">
      <p className="tplin-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplin-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplin-checks ${green ? "tplin-checks-green" : "tplin-checks-blue"}`}>
      {items.map((c) => (
        <li key={c}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

const heroMeta: [string, string][] = [
  ["FORMAT", "XLSX"],
  ["CONTAINS", "4 tabs"],
  ["LAST UPDATED", "September 2026"],
  ["LICENCE", "Free, unrestricted"],
];

const whyChecks = [
  "Six criteria, weighted before you look at any market",
  "Contribution per order with returns and duty taken out",
  "Break-even ROAS per market, from that margin",
  "A verdict of Shortlist, Investigate, Park or Not viable",
  "A method tab stating where every number comes from",
];

const tableRows: [string, string, string, string][] = [
  [
    "Demand",
    "25%",
    "Search volume, marketplace sales and unsolicited orders you already receive from this market",
    "You are guessing, or the guess rests on one enquiry",
  ],
  [
    "Weak competition",
    "15%",
    "Few established sellers in your category, none with a strong local brand",
    "Amazon, a dominant local retailer and three funded challengers",
  ],
  [
    "Ease of operating",
    "20%",
    "Existing carrier reach, predictable transit, no customs paperwork",
    "New freight lanes, unpredictable clearance, and a returns address you do not have",
  ],
  [
    "Light compliance",
    "15%",
    "No registration at your volume, product rules identical to home",
    "Tax registration, a local entity, labelling changes and a compliance calendar",
  ],
  [
    "Payment fit",
    "15%",
    "The methods people expect are ones you already accept",
    "Local wallets, instalments or cash on delivery you cannot support yet",
  ],
  [
    "Light localisation",
    "10%",
    "Same language, same conventions, no translation",
    "Full translation, right-to-left layout, local support hours, rewritten product data",
  ],
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Eight counters, ending with the tension that is the whole decision.",
    checks: [
      "Markets assessed, and how many are fully scored",
      "Counts for Shortlist, Investigate, Park and Not viable",
      "Best weighted score and best contribution margin, which are usually different markets",
    ],
  },
  {
    icon: "fa-earth-europe",
    title: "Markets",
    body: "Twelve candidate markets across twenty columns, five of them calculated per row.",
    checks: [
      "Six criteria scored one to five, with a weighted total",
      "Eleven cost inputs from AOV through to payment fees",
      "Contribution per order, contribution margin and break-even ROAS",
      "A verdict that reads both halves rather than just the score",
    ],
  },
  {
    icon: "fa-sliders",
    title: "Weights",
    body: "The six criteria with default weights, a total that checks itself, and a description of what a five and a one look like.",
    checks: [
      "Weights totalling 100, with a check that says so",
      "Guidance on when to reweight for your category",
      "The thresholds behind each verdict, stated plainly",
    ],
  },
  {
    icon: "fa-clipboard-check",
    title: "Method",
    body: "Where each of the eleven cost inputs comes from, the trap under each, and how contribution is calculated.",
    checks: [
      "Why a rate card average is the wrong delivery number",
      "What the contribution formula includes and excludes",
      "Why you should open one market rather than three",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Set the weights before you look at any market",
    body: "On the Weights tab, in a room, with whoever owns the budget. Weights set after the scoring are weights chosen to justify a market somebody had already picked.",
  },
  {
    num: "02",
    title: "List four to eight candidates, no more",
    body: "Include the market you already receive unsolicited orders from, and at least one you consider too small. The small one frequently wins, because ease of operating carries more weight than people expect.",
  },
  {
    num: "03",
    title: "Get a real delivery quote for a real parcel",
    body: "Not a rate card average. Rate cards exclude fuel, remote-area and customs handling surcharges, and those are what turn a viable market into a marginal one.",
  },
  {
    num: "04",
    title: "Ask your accountant about compliance before you score it",
    body: "Distance-selling thresholds are the part everybody knows about. Labelling, product standards and local representative requirements catch more people and cost more to fix late.",
  },
  {
    num: "05",
    title: "Assume a higher return rate than at home",
    body: "Cross-border returns run higher and cost more per unit. Using your domestic rate is the single most common reason a market model looks better on paper than in the accounts.",
  },
  {
    num: "06",
    title: "Read the verdict, then open one market",
    body: "Not three. Operational load does not add, it compounds, and the second market is usually what makes the first one fail.",
  },
];

const mistakes = [
  {
    icon: "fa-chart-column",
    title: "Choosing on demand alone",
    body: "The largest market is usually the one with the worst landed margin and the strongest incumbents. Demand is one of six criteria here for a reason.",
  },
  {
    icon: "fa-truck-fast",
    title: "Delivery costed from a rate card",
    body: "Averages exclude fuel, remote-area and customs handling surcharges. Send three real parcels to three real addresses before you score this.",
  },
  {
    icon: "fa-rotate-left",
    title: "Domestic return rates applied abroad",
    body: "Cross-border returns run higher and cost more per unit. In some apparel markets the return rate alone decides whether the market works.",
  },
  {
    icon: "fa-box-open",
    title: "Duty treated as the customer problem",
    body: "Delivered-duty-unpaid parcels get refused at the door, and a refusal costs you both legs plus the goods sitting in a foreign depot.",
  },
  {
    icon: "fa-globe",
    title: "Opening three markets at once",
    body: "Operational load compounds rather than adds. The second market is usually what makes the first one fail.",
  },
  {
    icon: "fa-language",
    title: "Translating the site and not the product data",
    body: "The product page is where the sale happens. A translated homepage above English product specifications converts worse than doing neither.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Markets, Weights, Method"],
  ["FORMULAS", "70, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How is contribution per order calculated?",
    a: "Kept orders earn AOV minus cost of goods, delivery, duty and payment fees. Returned orders earn nothing and still cost the outbound delivery. It deliberately excludes return postage and restocking because those vary by policy, and it excludes marketing entirely, which is the point of the break-even ROAS column beside it.",
  },
  {
    q: "What do the verdicts mean?",
    a: "Shortlist is a weighted score of 3.5 or better with a contribution margin of 20 per cent or better. Park is a score under 2.5 or a margin under 10 per cent. Not viable means contribution per order is negative. Everything else is Investigate, which is the honest answer for most markets most of the time.",
  },
  {
    q: "Should I change the weights?",
    a: "Yes, and before you score anything. A fashion brand should weight returns and localisation far higher than a spare-parts business; a heavy, low-value product should weight ease of operating above demand. Changing them afterwards is how a decision gets reverse-engineered.",
  },
  {
    q: "Why does the score stay blank on some rows?",
    a: "Because all six criteria have to be filled. A partly scored market would rank against fully scored ones on incomplete information, which is worse than showing nothing.",
  },
  {
    q: "How many markets should I assess?",
    a: "Four to eight. Include the market you already get unsolicited orders from, and at least one you think is too small — small markets win more often than people expect, because ease of operating carries real weight.",
  },
  {
    q: "Is this a launch plan?",
    a: (
      <>
        No, and deliberately so. It ends with a ranked shortlist. Choosing the wrong
        market carefully is the expensive mistake, and it is made before any launch work
        starts. For the launch itself, the{" "}
        <Link href="/resources/checklists/ecommerce-launch-checklist/">
          launch checklist
        </Link>{" "}
        applies to a new market as much as to a new store.
      </>
    ),
  },
  {
    q: "Does it cover marketplaces as an entry route?",
    a: (
      <>
        Not directly. Selling into a market via its marketplace is a different decision
        with a different cost structure, and the{" "}
        <Link href="/blog/marketplace-expansion-checklist/">
          marketplace expansion checklist
        </Link>{" "}
        covers it.
      </>
    ),
  },
  {
    q: "Does it work in Google Sheets?",
    a: "Yes. SUM, COUNT, COUNTA, COUNTIF, MAX and IF behave identically. Upload the XLSX to Drive and open it with Sheets.",
  },
];

const related = [
  {
    img: "/images/international-ecommerce-expansion-localization.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing a world map while planning localised store experiences",
    label: "SERVICE",
    title: "International eCommerce expansion",
    href: "/international-ecommerce-expansion/",
    body: "What running a market looks like once you have chosen it: localisation, logistics, tax and channel mix.",
  },
  {
    img: "/images/tvv-warehouse.webp",
    width: 1920,
    height: 1280,
    alt: "Warehouse team preparing marketplace orders for dispatch",
    label: "CHECKLIST",
    title: "Marketplace expansion checklist",
    href: "/blog/marketplace-expansion-checklist/",
    body: "Entering a market through its marketplace is a different decision with a different cost structure.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "TOOL",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "The same arithmetic as the last column here, for a single market or a single product line.",
  },
];

export default function InternationalExpansionTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplin-page tplin-hero" id="tplin-hero">
        <div className="container">
          <p className="tplin-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>International Expansion Template</span>
          </p>
          <div className="tplin-hero-pills">
            <Link href="/resources/templates/" className="tplin-hero-pill">
              Template
            </Link>
            <Link href="/international-ecommerce-expansion/" className="tplin-hero-pill">
              International
            </Link>
          </div>
          <h1>International Expansion Template</h1>
          <p className="tplin-hero-intro">
            Most international expansion goes wrong at the choice of market, not at the
            execution. A market with an eight per cent contribution margin needs a 12.5x
            return on ad spend to break even, which no acquisition channel will deliver —
            and no amount of enthusiasm about demand changes that arithmetic. This
            scorecard runs it before you commit.
          </p>
          <div className="tplin-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplin-meta-cell" key={label}>
                <p className="tplin-meta-label">{label}</p>
                <p className="tplin-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplin-hero-btns">
            <a href={DOWNLOAD} className="tplin-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplin-contents" className="tplin-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplin-hero-media">
            <Image
              src="/images/international-ecommerce-expansion-hero.webp"
              width={2352}
              height={1008}
              alt="Container port at sunrise representing cross-border eCommerce trade"
              priority
            />
            <p className="tplin-caption">
              The market with the most demand is rarely the market with the best landed
              margin.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplin-page tplin-section tplin-pale" id="tplin-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Demand picks the market. Margin decides whether it works."
            lead="The two rarely point at the same country, and the tension between them is the actual decision."
          />
          <div className="tplin-why-row">
            <div className="tplin-why-media">
              <Image
                src="/images/international-ecommerce-expansion-research.webp"
                width={1920}
                height={1280}
                alt="Marking target markets with pins on a world map during expansion planning"
              />
              <p className="tplin-caption">
                A market is not viable because it is large. It is viable because an order
                from it leaves money behind.
              </p>
            </div>
            <div className="tplin-why-text">
              <p className="tplin-body">
                The usual sequence is that somebody notices unsolicited orders from a large
                market, the demand looks obvious, and the launch plan starts. Six months
                later the market is running at a contribution margin nobody modelled,
                because delivery, duty, payment fees and a return rate double the domestic
                one were each reasonable on their own and devastating together.
              </p>
              <p className="tplin-body">
                So the sheet has two halves that can disagree. Six weighted criteria
                produce a score out of five. Eleven cost inputs produce contribution per
                order and the break-even ROAS the market can actually support. The verdict
                column reads both, and a market with strong demand and thin margin comes
                out as Investigate rather than Shortlist.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplin-closing-left">
                Set the weights before you look at the markets. Setting them afterwards is
                how somebody justifies the market they had already chosen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The six criteria */}
      <section className="section tplin-page tplin-section tplin-white" id="tplin-criteria">
        <div className="container">
          <SectionHead
            icon="fa-list-check"
            eyebrow="The six criteria"
            h2="What a five looks like, and what a one looks like"
            lead="Default weights shown. They are a starting point and you should argue with them."
          />
          <div className="tplin-table">
            <div className="tplin-table-row tplin-table-head">
              <div className="tplin-table-cell tplin-cell-first">Criterion</div>
              <div className="tplin-table-cell">Weight</div>
              <div className="tplin-table-cell">A five looks like</div>
              <div className="tplin-table-cell">A one looks like</div>
            </div>
            {tableRows.map(([a, b, c, d]) => (
              <div className="tplin-table-row" key={a}>
                <div className="tplin-table-cell tplin-cell-first">{a}</div>
                <div className="tplin-table-cell">{b}</div>
                <div className="tplin-table-cell">{c}</div>
                <div className="tplin-table-cell">{d}</div>
              </div>
            ))}
          </div>
          <p className="tplin-table-note">
            A fashion brand should weight returns and localisation far higher. A heavy,
            low-value product should weight ease of operating above everything, because
            delivery cost will decide the answer before demand gets a vote.
          </p>
        </div>
      </section>

      {/* §4 What is inside */}
      <section className="section tplin-page tplin-section tplin-white" id="tplin-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="One scores, one weights, one calculates, one keeps you honest."
          />
          <div className="tplin-tabs-grid">
            {tabs.map((t) => (
              <article className="tplin-tab-card" key={t.title}>
                <div className="tplin-icon-head">
                  <span className="tplin-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplin-footer-line">
            The contribution formula excludes return postage and restocking, because those
            vary enormously by policy. The Method tab says so and tells you how to fold
            them in.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplin-page tplin-section tplin-pale" id="tplin-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="From a list of countries to one decision"
            lead="A week of real work, most of it getting delivery and duty numbers that are true."
          />
          <div className="tplin-steps-grid">
            {steps.map((s) => (
              <article className="tplin-step-card" key={s.num}>
                <p className="tplin-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="tplin-footer-line">
            Re-run it after six months in your first market. Half the numbers you guessed
            will have been replaced by numbers you know, and the ranking usually changes.
          </p>
        </div>
      </section>

      {/* §6 Getting it wrong */}
      <section className="section tplin-page tplin-section tplin-white" id="tplin-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways expansion decisions go wrong"
            lead="Five of them happen before anything is launched."
          />
          <div className="tplin-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplin-mistake-card" key={m.title}>
                <div className="tplin-icon-head">
                  <span className="tplin-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplin-footer-line">
            If the model says a market needs a 12x return on ad spend to break even, that
            is not a marketing challenge. It is the answer.
          </p>
        </div>
      </section>

      {/* §7 Download */}
      <section className="section tplin-page tplin-section tplin-white" id="tplin-download">
        <div className="container">
          <div className="tplin-download-panel">
            <p className="tplin-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplin-download-h2">Market Selection Scorecard — XLSX</h2>
            <p className="tplin-download-body">
              Twelve candidate markets scored on six weighted criteria, with eleven cost
              inputs producing contribution per order, contribution margin and the
              break-even ROAS each market can support. A verdict column that reads
              Shortlist, Investigate, Park or Not viable.
            </p>
            <div className="tplin-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplin-meta-cell" key={label}>
                  <p className="tplin-meta-label">{label}</p>
                  <p className="tplin-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplin-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplin-download-note">
              No email address, no sign-up and no watermark. Three worked example markets
              sit at the top of the Markets tab, each labelled, and the spread between
              them is instructive.
            </p>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section tplin-page tplin-section tplin-white tplin-faq" id="tplin-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Market selection FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related */}
      <section className="section tplin-page tplin-section tplin-white" id="tplin-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading and tools" />
          <div className="tplin-related-grid">
            {related.map((r) => (
              <article className="tplin-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplin-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplin-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplin-related-btn">
            <Link href="/guides/" className="tplin-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue tplin-page tplin-section tplin-cta">
        <div className="container">
          <div className="tplin-head tplin-cta-head">
            <h2>Shortlisted a market and want the numbers checked?</h2>
            <p className="tplin-lead tplin-cta-lead">
              A strategy call is an hour spent on whether the landed margin survives
              contact with real carrier quotes, rather than on whether the opportunity
              looks big.
            </p>
            <div className="tplin-cta-btns">
              <Link href="/book-a-strategy-call/" className="tplin-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a
                Strategy Call
              </Link>
              <Link href="/international-ecommerce-expansion/" className="tplin-cta-btn-ghost">
                See International Expansion{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

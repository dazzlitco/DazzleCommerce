import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free email calendar template: a send plan with results beside it, a nine-flow lifecycle inventory, and the cadence rules that decide how often you can send.";
const DOWNLOAD =
  "/downloads/dazzle-email-calendar-template.xlsx";

export const metadata: Metadata = {
  title: "Email Calendar Template for eCommerce (XLSX, free)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/email-calendar-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/email-calendar-template/",
    siteName: "Dazzle Commerce",
    title: "Email Calendar Template for eCommerce (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Email Calendar Template for eCommerce (XLSX, free)",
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
    <div className="tplem-head">
      <p className="tplem-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplem-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplem-checks ${green ? "tplem-checks-green" : "tplem-checks-blue"}`}>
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
  "Nine lifecycle flows with triggers, timing and what each is for",
  "Subject and preview character counts, live as you type",
  "Five results columns, four calculated rates, no open rate",
  "Eight cadence rules agreed before anything is scheduled",
  "Revenue per delivered as the headline number",
];

const whereCards = [
  {
    num: "01",
    label: "ALL CHANNELS",
    title: "Plan the quarter",
    body: "Fifty-two dated weeks across every channel, with the trading dates worked out. It has one Email row per item; this file is what that row expands into.",
    link: "Content calendar →",
    href: "/resources/templates/ecommerce-content-calendar/",
  },
  {
    num: "02",
    label: "THE INBOX",
    title: "Plan the sends and the flows",
    body: "Segments, subject lines, cadence limits, flow inventory and results. Everything that only matters because email has a permission budget.",
    link: "You are here →",
    href: "/resources/templates/email-calendar-template/",
  },
  {
    num: "03",
    label: "ONE FLOW IN DEPTH",
    title: "Fix the cart sequence",
    body: "What goes in each of the three emails, why the timing works, and what the recovery rate realistically looks like.",
    link: "Read the article →",
    href: "/blog/abandoned-cart-flow-structure/",
  },
  {
    num: "04",
    label: "WANT IT RUN",
    title: "Have us do it",
    body: "Flows built, campaigns planned and sent, and a cadence somebody is accountable for.",
    link: "See email and retention →",
    href: "/email-retention-marketing/",
  },
];

const tableRows: [string, string, string, string][] = [
  [
    "Welcome",
    "Signed up, no purchase",
    "Immediate, +2 days, +5 days",
    "Sets expectations and makes the first purchase easy. Usually the highest revenue per recipient you have.",
  ],
  [
    "Abandoned cart",
    "Added to basket, no order",
    "+1 hour, +24 hours, +72 hours",
    "Recovers an order somebody had already decided to place. The most valuable three emails on most stores.",
  ],
  [
    "Abandoned browse",
    "Viewed a product, no basket",
    "+4 hours, +48 hours",
    "Earlier intent, lower recovery. Worth having, not worth three emails.",
  ],
  [
    "Post-purchase",
    "Order placed",
    "Immediate, on dispatch, on delivery",
    "Reduces support volume and sets up the review request. Read far more than any campaign.",
  ],
  [
    "Review request",
    "Delivered, plus usage time",
    "+7 to +21 days by category",
    "Reviews are the asset every product page needs. Time it to when the thing has actually been used.",
  ],
  [
    "Replenishment",
    "Consumable purchased",
    "At 70 to 80 per cent of expected usage",
    "Only for categories that genuinely run out. On the right catalogue, the most profitable flow you own.",
  ],
  [
    "Winback",
    "No order in N days",
    "At 1.5× your median repurchase gap",
    "Set N from your own data. The gap differs enormously between a coffee brand and a furniture brand.",
  ],
  [
    "Back in stock",
    "Signed up on an out-of-stock variant",
    "On restock",
    "Captures demand you would otherwise lose entirely, and tells you what to reorder.",
  ],
  [
    "Sunset",
    "No open or click in N days",
    "Before removal",
    "The flow nobody builds. It protects deliverability for everything else you send.",
  ],
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "Nine counters, headed by the number worth arguing about.",
    checks: [
      "Sends logged and sent, total delivered and total revenue",
      "Revenue per delivered, and overall unsubscribe rate",
      "Subjects over 50 characters and previews over 90",
      "Flows marked live, out of nine",
    ],
  },
  {
    icon: "fa-paper-plane",
    title: "Sends",
    body: "Thirty rows and twenty-three columns. Plan on the left, results on the right, rates calculated between them.",
    checks: [
      "Segment, offer, subject, preview, CTA and landing page",
      "Character counts that update as you type",
      "Delivered, clicks, orders, revenue, unsubscribes",
      "Click rate, order rate, revenue per delivered, unsub rate",
    ],
  },
  {
    icon: "fa-diagram-project",
    title: "Flows",
    body: "All nine lifecycle flows with trigger, email count, timing and purpose, and a column for whether yours is live.",
    checks: [
      "Welcome, cart, browse, post-purchase, review request",
      "Replenishment, winback, back in stock, sunset",
      "A last-reviewed column, because flows rot quietly",
    ],
  },
  {
    icon: "fa-gauge",
    title: "Cadence",
    body: "Eight rules to set before you schedule anything, plus why there is no open rate anywhere in the file.",
    checks: [
      "Weekly send limits by engagement segment",
      "Sunset threshold, and suppress rather than delete",
      "Minimum gap between a flow email and a campaign",
      "A discount frequency ceiling, decided in advance",
    ],
  },
];

const steps = [
  {
    num: "01",
    title: "Audit the nine flows before planning a single campaign",
    body: "Go down the Flows tab and mark honestly which are live. Three missing flows is a more valuable quarter of work than twelve well-planned campaigns, and it is work that keeps earning after you stop.",
  },
  {
    num: "02",
    title: "Set the cadence rules while nobody is under pressure",
    body: "Maximum sends per week by segment, the engagement window, the sunset threshold, the discount ceiling. Agreed in October these are policy; agreed in late November they are an argument.",
  },
  {
    num: "03",
    title: "Plan campaigns against trading dates, not against Mondays",
    body: null,
  },
  {
    num: "04",
    title: "Write the subject line in the sheet, not in the platform",
    body: "The character counts are there so the decision happens while you can still change the angle, rather than in a preview pane twenty minutes before send.",
  },
  {
    num: "05",
    title: "Log five numbers after every send",
    body: "Delivered, clicks, orders, revenue, unsubscribes. Five numbers, two minutes, and after a quarter you have something worth reviewing rather than a folder of platform screenshots.",
  },
  {
    num: "06",
    title: "Review revenue per delivered monthly",
    body: "Not per send. Individual sends are noisy and the temptation is to chase the good ones. The monthly figure tells you whether cadence and targeting are moving in the right direction together.",
  },
];

const mistakes = [
  {
    icon: "fa-bolt",
    title: "All campaigns, no flows",
    body: "Campaigns need somebody to write them every week. Flows are built once and triggered by the customer. A programme that is all campaigns is a programme that stops the moment somebody goes on holiday.",
  },
  {
    icon: "fa-envelope-open",
    title: "Reporting open rate",
    body: "Mail privacy protection pre-loads images for a large share of recipients. The number moves, it looks like performance, and it means almost nothing. Report clicks, orders and revenue.",
  },
  {
    icon: "fa-tags",
    title: "Discounting on a schedule",
    body: "A list trained to expect a discount every fortnight will wait for it. That is very hard to untrain, and it is usually done by accident rather than by decision.",
  },
  {
    icon: "fa-users-slash",
    title: "Never sunsetting",
    body: "Sending to people who have not opened in two years quietly damages delivery to the people who do. The sunset flow is the one nobody builds and everybody needs.",
  },
  {
    icon: "fa-layer-group",
    title: "Sending a flow email and a campaign the same morning",
    body: "Two emails in one morning is one too many, regardless of how good both are. A minimum gap costs nothing and prevents the complaint.",
  },
  {
    icon: "fa-chart-line",
    title: "Judging the calendar on total revenue",
    body: "Total revenue always rises when you send more. Revenue per delivered is the number that tells you whether the extra send was worth the permission it spent.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Sends, Flows, Cadence"],
  ["FORMULAS", "189, all working"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "How is this different from the content calendar?",
    a: (
      <>
        Scope. The{" "}
        <Link href="/resources/templates/ecommerce-content-calendar/">
          content calendar
        </Link>{" "}
        plans every channel a week at a time and has one row per email. This file is what
        that row expands into: segment, subject, cadence limits, flow inventory and
        results. Most teams keep both open.
      </>
    ),
  },
  {
    q: "Why is there no open rate column?",
    a: "Because mail privacy protection pre-loads images for a large share of recipients, registering opens nobody performed. Open rate is still useful for deliverability monitoring and engagement segments, where relative movement means something. It is not a performance number, so it is not in the results block.",
  },
  {
    q: "How many emails a week should I send?",
    a: "Two to three to an engaged segment suits most catalogues, and at most one to everybody else. But the honest answer is that your unsubscribe rate and your revenue per delivered will tell you, which is why both are calculated.",
  },
  {
    q: "Which flows should I build first?",
    a: "Welcome, abandoned cart and post-purchase. On most stores those three close the majority of the gap, and each of them earns without anybody writing anything next week.",
  },
  {
    q: "What is a reasonable unsubscribe rate?",
    a: "Below roughly 0.3 per cent per send. Above that consistently and the problem is cadence or targeting rather than creative, and sending better emails will not fix it.",
  },
  {
    q: "Should I delete unengaged subscribers?",
    a: "Suppress rather than delete. A suppressed address stops costing you deliverability but stays out of the way; a deleted one gets re-imported by accident the next time somebody uploads a list.",
  },
  {
    q: "Does it replace Klaviyo or Mailchimp reporting?",
    a: "No. It is the planning layer and a place where flows, campaigns and cadence sit in one view. Platform reporting will always know more about a single send; it will not tell you that three flows are missing.",
  },
  {
    q: "Do I have to give you an email address to download it?",
    a: "No, which would be a particularly poor joke on this page. The file downloads directly and nothing is added to a list.",
  },
];

const related = [
  {
    img: "/images/how-we-work-strategy-board.webp",
    width: 1920,
    height: 1280,
    alt: "Planning board covered in notes during an eCommerce growth strategy session",
    label: "TEMPLATE",
    title: "eCommerce content calendar",
    href: "/resources/templates/ecommerce-content-calendar/",
    body: "Fifty-two dated weeks across every channel, with the trading dates already worked out.",
  },
  {
    img: "/images/tcb-hero.webp",
    width: 1600,
    height: 900,
    alt: "Laptop with glasses and payment cards representing an abandoned online checkout",
    label: "ARTICLE",
    title: "The abandoned cart flow structure",
    href: "/blog/abandoned-cart-flow-structure/",
    body: "What goes in each of the three emails, the timing, and what recovery realistically looks like.",
  },
  {
    img: "/images/uk-insight-strategy.webp",
    width: 1920,
    height: 1280,
    alt: "Marketer reviewing eCommerce performance data on a tablet",
    label: "SERVICE",
    title: "Email and retention marketing",
    href: "/email-retention-marketing/",
    body: "Flows built, campaigns sent, and a cadence somebody is accountable for.",
  },
];

export default function EmailCalendarTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplem-page tplem-hero" id="tplem-hero">
        <div className="container">
          <p className="tplem-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Email Calendar Template</span>
          </p>
          <div className="tplem-hero-pills">
            <Link href="/resources/templates/" className="tplem-hero-pill">
              Template
            </Link>
            <Link href="/email-retention-marketing/" className="tplem-hero-pill">
              Retention
            </Link>
          </div>
          <h1>Email Calendar Template</h1>
          <p className="tplem-hero-intro">
            Every other channel is limited by budget or by ideas. Email is limited by
            permission, which is why an email calendar has to plan two things at once: what
            you are going to send, and how much you are allowed to send before the list
            stops listening. This one plans both, and tracks the flows that quietly earn
            more than either.
          </p>
          <div className="tplem-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplem-meta-cell" key={label}>
                <p className="tplem-meta-label">{label}</p>
                <p className="tplem-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplem-hero-btns">
            <a href={DOWNLOAD} className="tplem-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplem-contents" className="tplem-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplem-hero-media">
            <Image
              src="/images/tli-stats.webp"
              width={1920}
              height={1280}
              alt="Printed performance charts beside a laptop keyboard during planning"
              priority
            />
            <p className="tplem-caption">
              Sending more raises revenue and lowers revenue per delivered. Managing that
              trade is the job.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplem-page tplem-section tplem-pale" id="tplem-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="Campaigns get the attention. Flows earn the money."
            lead="Most stores run four of the nine lifecycle flows and then wonder why the calendar has to be so busy."
          />
          <div className="tplem-why-row">
            <div className="tplem-why-media">
              <Image
                src="/images/uk-insight-retention.webp"
                width={1920}
                height={1280}
                alt="Customer opening a repeat online order at home"
              />
              <p className="tplem-caption">
                The second purchase is worth more than the first and costs almost nothing to
                ask for.
              </p>
            </div>
            <div className="tplem-why-text">
              <p className="tplem-body">
                A campaign is sent once and earns once. A flow is built once and earns every
                day, triggered by something the customer did rather than by something in
                your calendar. On most eCommerce lists the flows produce a disproportionate
                share of email revenue from a small fraction of the effort — and they are
                the part nobody schedules, because they are not a send.
              </p>
              <p className="tplem-body">
                So this file inventories all nine flows alongside the send plan, and puts
                their numbers in the same table as the campaigns competing for the same
                inbox. If three rows in that inventory are blank, that is the quarter
                planned for you.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplem-closing-left">
                There is no open rate column, and that is deliberate. Mail privacy
                protection pre-loads images for a large share of recipients, registering
                opens nobody performed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Where this sits */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where this sits"
            h2="This is not the content calendar"
            lead="The two are complementary, and using the wrong one wastes a planning session."
          />
          <div className="tplem-where-grid">
            {whereCards.map((c) => (
              <article className="tplem-where-card" key={c.num}>
                <p className="tplem-step-num">{c.num}</p>
                <p className="tplem-where-label">{c.label}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p className="tplem-where-body">{c.body}</p>
                <Link href={c.href} className="tplem-where-link">
                  {c.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §4 The flows */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-structure">
        <div className="container">
          <SectionHead
            icon="fa-envelope-open-text"
            eyebrow="The flows"
            h2="Nine flows, with what each is actually for"
            lead="Timing figures are starting points. Replace them once you can see your own repurchase gap."
          />
          <div className="tplem-table">
            <div className="tplem-table-row tplem-table-head">
              <div className="tplem-table-cell tplem-cell-first">Flow</div>
              <div className="tplem-table-cell">Trigger</div>
              <div className="tplem-table-cell">Timing</div>
              <div className="tplem-table-cell">What it is for</div>
            </div>
            {tableRows.map(([a, b, c, d]) => (
              <div className="tplem-table-row" key={a}>
                <div className="tplem-table-cell tplem-cell-first">{a}</div>
                <div className="tplem-table-cell">{b}</div>
                <div className="tplem-table-cell">{c}</div>
                <div className="tplem-table-cell">{d}</div>
              </div>
            ))}
          </div>
          <p className="tplem-table-note">
            Suppress rather than delete when you sunset. A suppressed address stops costing
            you deliverability; a deleted one can be re-imported by accident.
          </p>
        </div>
      </section>

      {/* §5 What is inside */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="One plans, one inventories, one constrains, one summarises."
          />
          <div className="tplem-tabs-grid">
            {tabs.map((t) => (
              <article className="tplem-tab-card" key={t.title}>
                <div className="tplem-icon-head">
                  <span className="tplem-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplem-footer-line">
            Nothing is locked. If your category supports a heavier cadence than the notes
            suggest, change the notes.
          </p>
        </div>
      </section>

      {/* §6 How to use it */}
      <section className="section tplem-page tplem-section tplem-pale" id="tplem-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="Flows first, cadence second, campaigns last"
            lead="The order matters more here than in any other calendar, because the first two decide what the third is allowed to do."
          />
          <div className="tplem-steps-grid">
            {steps.map((s) => (
              <article className="tplem-step-card" key={s.num}>
                <p className="tplem-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                {s.body ? (
                  <p>{s.body}</p>
                ) : (
                  <p>
                    Take the dates from the{" "}
                    <Link href="/resources/templates/ecommerce-content-calendar/">
                      content calendar
                    </Link>{" "}
                    and work backwards. A gifting campaign that lands in December has missed
                    the demand it was written for.
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="tplem-footer-line">
            If the unsubscribe rate climbs while revenue stays flat, you are borrowing next
            quarter revenue to make this one look better.
          </p>
        </div>
      </section>

      {/* §7 Getting it wrong */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six ways email programmes stall"
            lead="Four of them are cadence. Two of them are measurement."
          />
          <div className="tplem-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplem-mistake-card" key={m.title}>
                <div className="tplem-icon-head">
                  <span className="tplem-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplem-footer-line">
            If you recognise the first one, start with welcome, cart and post-purchase.
            Those three cover most of the gap on most stores.
          </p>
        </div>
      </section>

      {/* §8 Download */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-download">
        <div className="container">
          <div className="tplem-download-panel">
            <p className="tplem-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplem-download-h2">Email Calendar — XLSX</h2>
            <p className="tplem-download-body">
              Thirty send rows with live subject and preview character counts, five results
              columns and four calculated rates. A nine-flow lifecycle inventory with
              triggers and timing. Eight cadence rules to set before you schedule anything.
            </p>
            <div className="tplem-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplem-meta-cell" key={label}>
                  <p className="tplem-meta-label">{label}</p>
                  <p className="tplem-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplem-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplem-download-note">
              No email address required, which would be a poor joke on this page in
              particular. Three worked example sends sit at the top of the Sends tab, each
              labelled.
            </p>
          </div>
        </div>
      </section>

      {/* §9 FAQ */}
      <section className="section tplem-page tplem-section tplem-white tplem-faq" id="tplem-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Email calendar FAQs"
            lead="What people ask before downloading it."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §10 Related */}
      <section className="section tplem-page tplem-section tplem-white" id="tplem-related">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Keep going"
            h2="Related templates and reading"
          />
          <div className="tplem-related-grid">
            {related.map((r) => (
              <article className="tplem-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplem-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplem-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplem-related-btn">
            <Link href="/guides/" className="tplem-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §11 Final CTA */}
      <section className="section final-cta-blue tplem-page tplem-section tplem-cta">
        <div className="container">
          <div className="tplem-head tplem-cta-head">
            <h2>Three flows short and no time to build them?</h2>
            <p className="tplem-lead tplem-cta-lead">
              Welcome, cart and post-purchase are a fortnight of work that keeps earning
              afterwards. That is usually the highest-return fortnight available to an
              eCommerce team.
            </p>
            <div className="tplem-cta-btns">
              <Link href="/email-retention-marketing/" className="tplem-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> See Email and
                Retention
              </Link>
              <Link href="/book-a-strategy-call/" className="tplem-cta-btn-ghost">
                Book a Strategy Call{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

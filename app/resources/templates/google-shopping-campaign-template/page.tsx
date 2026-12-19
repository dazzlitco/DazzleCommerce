import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "A free Google Shopping campaign template: six structure options, a build sheet, a naming convention and the five negative lists to create first. Working XLSX.";
const DOWNLOAD =
  "/downloads/dazzle-google-shopping-campaign-template.xlsx";

export const metadata: Metadata = {
  title: "Google Shopping Campaign Template (XLSX, free)",
  description: DESC,
  alternates: {
    canonical:
      "https://dazzlecommerce.com/resources/templates/google-shopping-campaign-template/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/google-shopping-campaign-template/",
    siteName: "Dazzle Commerce",
    title: "Google Shopping Campaign Template (XLSX, free)",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "Google Shopping Campaign Template (XLSX, free)",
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
    <div className="tplgsc-head">
      <p className="tplgsc-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tplgsc-lead">{lead}</p> : null}
    </div>
  );
}

function Checks({ items, green = false }: { items: string[]; green?: boolean }) {
  return (
    <ul className={`tplgsc-checks ${green ? "tplgsc-checks-green" : "tplgsc-checks-blue"}`}>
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
  "Six structures, each with what it costs you stated plainly",
  "A build sheet you complete before opening Google Ads",
  "A naming convention agreed before the first campaign is typed",
  "The five negative lists worth building as shared lists",
  "Five checks that say whether a campaign is ready to build",
];

const tabs = [
  {
    icon: "fa-circle-info",
    title: "Read me",
    body: "The five-step order for filling it in, and five counters that read the Build tab and tell you what is not ready yet.",
    checks: [
      "Campaigns planned, total daily budget, approximate monthly",
      "Count of campaigns with no target set",
      "Count of campaigns with no negative list applied",
    ],
  },
  {
    icon: "fa-table-columns",
    title: "Build",
    body: "Eleven columns per campaign, pre-filled with a worked eight-campaign structure covering margin tiers, manual control and a second market.",
    checks: [
      "Name, type, priority, daily budget",
      "Ad group or asset group, and the product group it subdivides",
      "Bid strategy, target, negatives applied",
      "What this campaign is for, in a sentence, and its status",
    ],
  },
  {
    icon: "fa-sitemap",
    title: "Structures",
    body: "Six structures with how each one splits, when to use it, and what it costs you. The last column is the one most comparisons leave out.",
    checks: [
      "Single campaign, margin tier, category, bestsellers",
      "Priority ladder for Standard Shopping",
      "By market, and when that is worth the thinner data",
      "How to choose between Performance Max and Standard Shopping",
    ],
  },
  {
    icon: "fa-tag",
    title: "Naming",
    body: "A four-segment naming convention with worked examples, and the five negative lists to build as shared lists before launch.",
    checks: [
      "Type, market, intent, detail",
      "Brand exclusion, junk terms, competitors, out of scope, wrong market",
      "Why renaming later breaks more than it fixes",
    ],
  },
];

const tableRows: [string, string, string, string][] = [
  [
    "Single campaign",
    "One Performance Max campaign, all products",
    "You are starting out, or the catalogue has similar margin throughout and fewer than about two hundred products",
    "No control. You cannot spend differently on products that earn differently, and you cannot see which half is working.",
  ],
  [
    "By margin tier",
    "Three or four campaigns split on a custom label carrying the margin band",
    "Margin varies meaningfully across the catalogue, which on most stores it does",
    "You have to maintain the custom label. If the margin data is wrong, the entire structure is wrong.",
  ],
  [
    "By category",
    "One campaign per category or department",
    "Categories have genuinely different customers, seasonality or buying cycles",
    "Thinner conversion data per campaign. Small categories may never leave the learning period.",
  ],
  [
    "Bestsellers separated",
    "One campaign for the products that carry revenue, one for the rest",
    "A small number of products produce most of the sales, which is usual",
    "Needs reviewing quarterly. This year bestsellers are not next year bestsellers.",
  ],
  [
    "Priority ladder",
    "Three Standard Shopping campaigns at High, Medium and Low priority, steered by negatives",
    "You want explicit control over which query buys which product, and somebody to run it",
    "Labour, and a person who understands how priority and negatives interact. It works; it is not free.",
  ],
  [
    "By market",
    "One campaign per country or currency",
    "Delivery cost, margin or competitive intensity differs by market",
    "More campaigns, thinner data. Only split markets you would genuinely budget separately.",
  ],
];

const steps = [
  {
    num: "01",
    title: "Work out your margin bands before anything else",
    body: null,
  },
  {
    num: "02",
    title: "Pick one structure and write down why",
    body: "The Structures tab states what each one costs you. Choose against your catalogue rather than against what worked on somebody else. Put the reason in the sheet, because in six months nobody will remember it.",
  },
  {
    num: "03",
    title: "Agree the naming convention before you type a campaign name",
    body: "Four segments: type, market, intent, detail. Renaming later keeps the history in Google Ads and breaks every saved report and dashboard that referenced the old name.",
  },
  {
    num: "04",
    title: "Fill the Build tab and check the counters",
    body: "Eleven columns per campaign. A campaign with no target and no negative list applied is not ready, and the Read me tab counts both for you.",
  },
  {
    num: "05",
    title: "Create the shared negative lists first",
    body: "Five lists, built at account level so there is one place to edit them. Brand exclusion is the one that matters most, because without it you cannot separate acquisition from defence afterwards.",
  },
  {
    num: "06",
    title: "Build it, then leave it alone long enough to learn",
    body: "Decide the review window before launch, not after the first bad week. Editing targets during the learning period restarts it, and an account edited weekly never produces data worth reading.",
  },
];

const mistakes = [
  {
    icon: "fa-layer-group",
    title: "One campaign for the whole catalogue",
    body: "The campaign is the unit of budget, so a single campaign spends the same on a 60 per cent margin product and an 8 per cent one. No bid adjustment inside it can fix that.",
  },
  {
    icon: "fa-scissors",
    title: "Splitting on everything",
    body: "The opposite failure. Twenty campaigns across a catalogue that converts forty times a month means no campaign ever leaves the learning period.",
  },
  {
    icon: "fa-tag",
    title: "Leaving brand inside acquisition",
    body: "Brand converts at rates acquisition cannot approach. Mixed together, the average describes neither, and the account looks healthier than it is.",
  },
  {
    icon: "fa-pen",
    title: "Naming campaigns as you go",
    body: "Three months later nobody can filter the account. Renaming keeps the history in Google Ads and breaks every report built on the old names.",
  },
  {
    icon: "fa-percent",
    title: "Setting targets before knowing break-even",
    body: "A target ROAS chosen because it sounds ambitious is a decision to buy revenue at an unknown margin. Break-even ROAS is one divided by gross margin, after returns.",
  },
  {
    icon: "fa-rotate",
    title: "Restructuring in stages",
    body: "Each stage resets learning. If the structure is wrong, change it once, accept a fortnight of noise, and then read the data.",
  },
];

const downloadMeta: [string, string][] = [
  ["FORMAT", "XLSX spreadsheet"],
  ["TABS", "Read me, Build, Structures, Naming"],
  ["STRUCTURES", "6, with trade-offs"],
  ["LICENCE", "Free, commercial use"],
];

const faqs: Faq[] = [
  {
    q: "What is the best Google Shopping campaign structure?",
    a: "There is no single best one, and the honest answer is a rule rather than a structure: split on anything you would budget differently, and on nothing else. For most stores that means margin tiers, because margin is the thing that actually varies and the thing that decides what you can afford to pay for a customer.",
  },
  {
    q: "Should I use Performance Max or Standard Shopping?",
    a: "Performance Max for most of the catalogue, with brand excluded so you can measure it. Standard Shopping where you want explicit control over which query buys which product, or where you are judging a campaign on units rather than return, such as clearance. Running both is normal.",
  },
  {
    q: "How many campaigns should I have?",
    a: "As few as your budget decisions require. A useful test: if you would never move money between two campaigns, they should probably be one. Splitting divides the conversion data automated bidding needs, and thin campaigns never leave the learning period.",
  },
  {
    q: "Do I still need the priority ladder?",
    a: "Only if you want manual control and have somebody to run it. It is a Standard Shopping technique using High, Medium and Low priority with negatives to steer traffic, and it still works. It is labour, not magic, and most accounts do better putting that labour into the feed.",
  },
  {
    q: "How do I split by margin if I do not have margin data?",
    a: "Get the margin data first. Landed cost rather than invoice cost, with returns taken out. Until then any structure you build is guessing, and so is every target in it.",
  },
  {
    q: "Why does the naming convention matter so much?",
    a: "Because it is the only filter you get. Campaign names are what you segment reports by, and renaming later keeps the history inside Google Ads while breaking every saved report, dashboard and filter built on the old names.",
  },
  {
    q: "How long before I judge a new structure?",
    a: "Two to four weeks on most eCommerce accounts, and decide the window before you launch rather than after the first bad week. Changing targets during the learning period restarts it.",
  },
  {
    q: "Does this replace feed work?",
    a: (
      <>
        No, and if you only have time for one, do the feed. In Shopping the feed is the
        ad; campaign structure is a budget instruction. The{" "}
        <Link href="/blog/feed-optimisation-google-shopping/">
          feed optimisation guide
        </Link>{" "}
        covers the other half.
      </>
    ),
  },
];

const related = [
  {
    img: "/images/tvv-flatlay.webp",
    width: 1920,
    height: 1280,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    label: "GUIDE",
    title: "Google Shopping feed optimisation",
    href: "/blog/feed-optimisation-google-shopping/",
    body: "The other half of Shopping, and the half worth doing first. Titles, attributes and structure.",
  },
  {
    img: "/images/tli-roas.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing paid media performance analytics",
    label: "CHECKLIST",
    title: "eCommerce PPC checklist",
    href: "/resources/checklists/ecommerce-ppc-checklist/",
    body: "Forty-two checks for auditing an account that already exists, starting with whether the numbers are true.",
  },
  {
    img: "/images/tbr-roas.webp",
    width: 1600,
    height: 1000,
    alt: "Hands working through margin calculations with charts and a calculator",
    label: "TOOL",
    title: "Break-even ROAS calculator",
    href: "/tools/break-even-roas-calculator/",
    body: "Turns each margin band into the target you enter in the Build tab.",
  },
];

export default function GoogleShoppingCampaignTemplatePage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplgsc-page tplgsc-hero" id="tplgsc-hero">
        <div className="container">
          <p className="tplgsc-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <Link href="/resources/templates/">Templates</Link> <span>›</span>{" "}
            <span>Google Shopping Campaign Template</span>
          </p>
          <div className="tplgsc-hero-pills">
            <Link href="/resources/templates/" className="tplgsc-hero-pill">
              Template
            </Link>
            <Link href="/ecommerce-ppc/" className="tplgsc-hero-pill">
              Paid media
            </Link>
          </div>
          <h1>Google Shopping Campaign Template</h1>
          <p className="tplgsc-hero-intro">
            Restructuring a live Shopping account costs you the learning period twice, so
            the cheapest place to change your mind about campaign structure is a
            spreadsheet. This one holds the six structures worth considering, what each
            one costs you, and a build sheet you complete before anything is created in
            the account.
          </p>
          <div className="tplgsc-meta-bar">
            {heroMeta.map(([label, value]) => (
              <div className="tplgsc-meta-cell" key={label}>
                <p className="tplgsc-meta-label">{label}</p>
                <p className="tplgsc-meta-value">{value}</p>
              </div>
            ))}
          </div>
          <div className="tplgsc-hero-btns">
            <a href={DOWNLOAD} className="tplgsc-btn">
              <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
            </a>
            <a href="#tplgsc-contents" className="tplgsc-btn-outline">
              See what is inside <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
          <div className="tplgsc-hero-media">
            <Image
              src="/images/tvv-flatlay.webp"
              width={1920}
              height={1280}
              alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
              priority
            />
            <p className="tplgsc-caption">
              Every structure decision is a decision about what you will be able to see
              later.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Why this one */}
      <section className="section tplgsc-page tplgsc-section tplgsc-pale" id="tplgsc-why">
        <div className="container">
          <SectionHead
            icon="fa-award"
            eyebrow="Why this one"
            h2="The structure decision is made once and paid for repeatedly"
            lead="Most Shopping accounts are structured around a theory nobody present can still explain."
          />
          <div className="tplgsc-why-row">
            <div className="tplgsc-why-media">
              <Image
                src="/images/gdx-feed.webp"
                width={1408}
                height={938}
                alt="Workspace with a laptop, camera and product materials used to prepare catalogue data"
              />
              <p className="tplgsc-caption">
                Shopping is the one channel where the ad is your catalogue data and the
                campaign is a budget instruction.
              </p>
            </div>
            <div className="tplgsc-why-text">
              <p className="tplgsc-body">
                Campaign structure decides what you can see and what you can control. A
                single campaign covering the whole catalogue will spend the same acquiring
                a customer for a product at 60 per cent margin as one at 8 per cent, and
                no amount of bid management inside that campaign can fix it, because the
                campaign is the unit of budget.
              </p>
              <p className="tplgsc-body">
                The opposite failure is splitting on everything, which divides conversion
                data so thinly that automated bidding never leaves the learning period.
                One rule resolves both: split on anything you would budget differently,
                and nothing else.
              </p>
              <Checks items={whyChecks} green />
              <p className="tplgsc-closing-left">
                It covers both Performance Max and Standard Shopping, because most accounts
                run both and the interesting question is which one you expect to win the
                auction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 What is inside */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white" id="tplgsc-contents">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="What is inside"
            h2="Four tabs"
            lead="Small on purpose. A build sheet nobody finishes is worse than no build sheet."
          />
          <div className="tplgsc-tabs-grid">
            {tabs.map((t) => (
              <article className="tplgsc-tab-card" key={t.title}>
                <div className="tplgsc-icon-head">
                  <span className="tplgsc-icon-tile">
                    <i className={`fa-solid ${t.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{t.title}</h3>
                </div>
                <p>{t.body}</p>
                <Checks items={t.checks} />
              </article>
            ))}
          </div>
          <p className="tplgsc-footer-line">
            Nothing in the file is locked or protected. If a structure does not suit your
            catalogue, change it.
          </p>
        </div>
      </section>

      {/* §4 The six structures */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white" id="tplgsc-structure">
        <div className="container">
          <SectionHead
            icon="fa-diagram-project"
            eyebrow="The six structures"
            h2="What each one costs you"
            lead="Every structure buys control and pays for it in data density. The last column is the part most comparisons leave out."
          />
          <div className="tplgsc-table">
            <div className="tplgsc-table-row tplgsc-table-head">
              <div className="tplgsc-table-cell tplgsc-cell-first">Structure</div>
              <div className="tplgsc-table-cell">How it splits</div>
              <div className="tplgsc-table-cell">Use it when</div>
              <div className="tplgsc-table-cell">What it costs you</div>
            </div>
            {tableRows.map(([a, b, c, d]) => (
              <div className="tplgsc-table-row" key={a}>
                <div className="tplgsc-table-cell tplgsc-cell-first">{a}</div>
                <div className="tplgsc-table-cell">{b}</div>
                <div className="tplgsc-table-cell">{c}</div>
                <div className="tplgsc-table-cell">{d}</div>
              </div>
            ))}
          </div>
          <p className="tplgsc-table-note">
            The rule underneath all six: split on anything you would budget differently,
            and on nothing else.
          </p>
        </div>
      </section>

      {/* §5 How to use it */}
      <section className="section tplgsc-page tplgsc-section tplgsc-pale" id="tplgsc-howto">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How to use it"
            h2="From blank sheet to built account"
            lead="Half a day for the planning, which is considerably less than a fortnight of relearning."
          />
          <div className="tplgsc-steps-grid">
            {steps.map((s) => (
              <article className="tplgsc-step-card" key={s.num}>
                <p className="tplgsc-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                {s.body ? (
                  <p>{s.body}</p>
                ) : (
                  <p>
                    Most of the structures on the Structures tab split on margin, and none
                    of them work if the margin data is guessed. Landed cost, not invoice
                    cost, and returns taken out. The{" "}
                    <Link href="/tools/break-even-roas-calculator/">
                      break-even ROAS calculator
                    </Link>{" "}
                    turns each band into the target you will actually enter.
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="tplgsc-footer-line">
            If you are restructuring rather than building new, change the structure once.
            Doing it in stages costs you the learning period at every stage.
          </p>
        </div>
      </section>

      {/* §6 Getting it wrong */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white" id="tplgsc-mistakes">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Getting it wrong"
            h2="Six structural mistakes"
            lead="All six are cheap to avoid on a spreadsheet and expensive to fix in a live account."
          />
          <div className="tplgsc-mistakes-grid">
            {mistakes.map((m) => (
              <article className="tplgsc-mistake-card" key={m.title}>
                <div className="tplgsc-icon-head">
                  <span className="tplgsc-icon-tile">
                    <i className={`fa-solid ${m.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <p className="tplgsc-footer-line">
            If more than two of these apply, plan the whole structure on the Build tab
            before changing anything in the account.
          </p>
        </div>
      </section>

      {/* §7 Download */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white" id="tplgsc-download">
        <div className="container">
          <div className="tplgsc-download-panel">
            <p className="tplgsc-download-eyebrow">DOWNLOAD</p>
            <h2 className="tplgsc-download-h2">
              Google Shopping Campaign Template — XLSX
            </h2>
            <p className="tplgsc-download-body">
              Six structure options with the trade-off stated for each, a build sheet
              pre-filled with a worked margin-tier structure, a four-segment naming
              convention, five negative lists to create first, and five checks that tell
              you whether a campaign is ready to build.
            </p>
            <div className="tplgsc-download-meta">
              {downloadMeta.map(([label, value]) => (
                <div className="tplgsc-meta-cell" key={label}>
                  <p className="tplgsc-meta-label">{label}</p>
                  <p className="tplgsc-meta-value">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <a href={DOWNLOAD} className="tplgsc-btn">
                <i className="fa-solid fa-download" aria-hidden="true" /> Download the XLSX
              </a>
            </div>
            <p className="tplgsc-download-note">
              No email address, no sign-up and no watermark. Eight worked example rows sit
              at the top of the Build tab and should be deleted before you start.
            </p>
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white tplgsc-faq" id="tplgsc-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="Shopping campaign structure FAQs"
            lead="What people ask before rebuilding an account."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Related */}
      <section className="section tplgsc-page tplgsc-section tplgsc-white" id="tplgsc-related">
        <div className="container">
          <SectionHead icon="fa-layer-group" eyebrow="Keep going" h2="Related reading" />
          <div className="tplgsc-related-grid">
            {related.map((r) => (
              <article className="tplgsc-related-card" key={r.title}>
                <Image src={r.img} width={r.width} height={r.height} alt={r.alt} />
                <p className="tplgsc-related-label">{r.label}</p>
                <h3>
                  <Link href={r.href}>{r.title}</Link>
                </h3>
                <p className="tplgsc-related-body">{r.body}</p>
              </article>
            ))}
          </div>
          <div className="tplgsc-related-btn">
            <Link href="/guides/" className="tplgsc-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §10 Final CTA */}
      <section className="section final-cta-blue tplgsc-page tplgsc-section tplgsc-cta">
        <div className="container">
          <div className="tplgsc-head tplgsc-cta-head">
            <h2>Planned the structure and want it checked?</h2>
            <p className="tplgsc-lead tplgsc-cta-lead">
              The free audit covers the account and the feed with the specialists who
              manage eCommerce paid media daily, plus five other disciplines, ranked into
              one constraint.
            </p>
            <div className="tplgsc-cta-btns">
              <Link href="/ecommerce-audit/" className="tplgsc-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Request the
                Free Audit
              </Link>
              <Link href="/book-a-strategy-call/" className="tplgsc-cta-btn-ghost">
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

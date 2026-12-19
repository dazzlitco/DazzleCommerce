import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Checklists | Dazzle Commerce",
  description:
    "Working eCommerce checklists for SEO, conversion and marketplace listings. Every check states the action and why it matters, so your team can run it today.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/checklists/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/checklists/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Checklists | Dazzle Commerce",
    description:
      "Working eCommerce checklists for SEO, conversion and marketplace listings. Every check states the action and why it matters, so your team can run it today.",
    modifiedTime: "2026-09-11T11:16:33-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Checklists | Dazzle Commerce",
    description:
      "Working eCommerce checklists for SEO, conversion and marketplace listings. Every check states the action and why it matters, so your team can run it today.",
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
    <div className="chkx-head">
      <p className="chkx-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="chkx-lead">{lead}</p>
    </div>
  );
}

const heroChecks = [
  "Every check says what to do and why it matters",
  "Written from the audits we run on client accounts",
  "Free, ungated, and printable without an email address",
];

const howChecks = [
  "Each check is an action, stated in the imperative, not a topic",
  "Each check carries one line on why it matters, so it can be argued for internally",
  "Checks are grouped in the order you should work through them",
  "Where a check needs judgement rather than a yes or no, we say so",
  "Every checklist ends by telling you what to do with the findings",
];

type Card = {
  img: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  href: string;
  body: string;
  checks: string[];
};

const library: Card[] = [
  {
    img: "/images/tba-checklist.webp",
    width: 1792,
    height: 1344,
    alt: "Printed analytics sheets and a laptop used for an eCommerce SEO review",
    title: "eCommerce SEO Checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "The technical, category, product and content checks we run before recommending any SEO work on a store.",
    checks: [
      "Five sections, run in order",
      "Platform-agnostic, works on any store",
      "Routes on to eCommerce SEO and the audit",
    ],
  },
  {
    img: "/images/tcb-cro.webp",
    width: 1200,
    height: 750,
    alt: "Laptop showing an online checkout form during a conversion review",
    title: "eCommerce CRO Checklist",
    href: "/resources/checklists/ecommerce-cro-checklist/",
    body: "What to check on product pages, basket and checkout before you spend anything on testing tools.",
    checks: [
      "Ordered by where revenue leaks first",
      "Includes the checks people skip",
      "Routes on to CRO and the audit",
    ],
  },
  {
    img: "/images/epp-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Operations worker checking catalogue details against a clipboard beside packed cartons",
    title: "Amazon Listing Checklist",
    href: "/resources/checklists/amazon-listing-checklist/",
    body: "Everything a listing needs before you put advertising behind it, from catalogue data to imagery and reviews.",
    checks: [
      "Compliance, content and conversion checks",
      "Written from live seller accounts",
      "Routes on to Amazon management",
    ],
  },
  {
    img: "/images/gdx-shopseo.webp",
    width: 1792,
    height: 1344,
    alt: "Store owner managing orders and product data for an online Shopify store",
    title: "Shopify SEO Checklist",
    href: "/resources/checklists/shopify-seo-checklist/",
    body: "The Shopify-specific subset: collection URLs, duplicate paths, theme templates and the constraints you cannot change.",
    checks: [
      "42 checks in six ordered groups",
      "Shopify-specific, not generic SEO advice",
      "Routes on to Shopify SEO and the guide",
    ],
  },
  {
    img: "/images/bigcommerce-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Online store owner checking a parcel beside a laptop and packed orders",
    title: "eCommerce Launch Checklist",
    href: "/resources/checklists/ecommerce-launch-checklist/",
    body: "What has to be true before a new store takes its first order, from tax and shipping to analytics and support.",
    checks: [
      "42 checks in six ordered groups",
      "Starts with the commercial model, not the catalogue",
      "Routes on to development and the assessment",
    ],
  },
  {
    img: "/images/ecommerce-development-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Developer editing code on a laptop screen",
    title: "eCommerce Migration Checklist",
    href: "/resources/checklists/ecommerce-migration-checklist/",
    body: "The redirect, structure and data work that decides whether a replatform keeps its organic traffic.",
    checks: [
      "42 checks in six ordered groups",
      "The redirect map gets a group of its own",
      "Routes on to development and the audit",
    ],
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    title: "Website Audit Checklist",
    href: "/resources/checklists/website-audit-checklist/",
    body: "Technical site health in one pass: crawlability, indexation, performance, redirects, markup and whether your measurement can be trusted.",
    checks: [
      "42 checks in six ordered groups",
      "Technical site health only, by design",
      "Routes on to the growth assessment",
    ],
  },
  {
    img: "/images/gdx-pdp.webp",
    width: 1792,
    height: 1344,
    alt: "Shopper comparing product details on a laptop while browsing an online store",
    title: "Product Page Optimization Checklist",
    href: "/resources/checklists/product-page-optimization-checklist/",
    body: "The one template where the decision to buy is actually made: the buying decision, imagery, copy, variants, reviews and how the page gets found.",
    checks: [
      "42 checks in six ordered groups",
      "Covers conversion and search together",
      "Routes on to CRO and the SEO checklist",
    ],
  },
  {
    img: "/images/tli-roas.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing paid media performance analytics",
    title: "eCommerce PPC Checklist",
    href: "/resources/checklists/ecommerce-ppc-checklist/",
    body: "A Google Ads account audit that starts with whether the conversion numbers are true, because every judgement after that inherits the answer.",
    checks: [
      "42 checks in six ordered groups",
      "Starts with measurement, not settings",
      "Routes on to PPC and the feed guide",
    ],
  },
];

const anatomy = [
  {
    icon: "fa-list-ol",
    title: "Ordered sections",
    checks: [
      "Checks grouped by the job they belong to",
      "Sequenced so earlier work does not get undone later",
      "A count of checks per section, so you can plan the time",
      "A sticky index, so a long list stays navigable",
    ],
  },
  {
    icon: "fa-circle-question",
    title: "A reason per check",
    checks: [
      "One line on what leaving it undone actually costs",
      "Enough to justify the work to somebody who holds the budget",
      "No jargon that needs a second tab open to decode",
      "Judgement calls flagged as judgement calls",
    ],
  },
  {
    icon: "fa-triangle-exclamation",
    title: "The common mistakes",
    checks: [
      "What teams usually get wrong on this particular job",
      "The checks that look optional and are not",
      "The ones that are genuinely optional for most stores",
      "Where following the checklist too literally causes harm",
    ],
  },
  {
    icon: "fa-route",
    title: "A route out",
    checks: [
      "How to turn a list of failures into a ranked plan",
      "Which findings are worth fixing first, and why",
      "Links to the guide that explains the reasoning",
      "Links to the service, if you would rather not do it yourself",
    ],
  },
];

const steps = [
  {
    num: "01",
    label: "STEP ONE",
    title: "Run the checklist",
    href: "/resources/checklists/ecommerce-seo-checklist/",
    body: "Work through it against the live store with somebody who can actually see the analytics and the admin.",
    link: "Open a checklist →",
  },
  {
    num: "02",
    label: "STEP TWO",
    title: "Read the guide behind it",
    href: "/guides/",
    body: "Where a check needs more than one line of explanation, the matching guide works through the reasoning in full.",
    link: "Browse the guides →",
  },
  {
    num: "03",
    label: "STEP THREE",
    title: "Rank the findings",
    href: "/ecommerce-growth-assessment/",
    body: "Score what you found by revenue impact against effort, so the plan starts with the work that pays first.",
    link: "See how we rank →",
  },
  {
    num: "04",
    label: "STEP FOUR",
    title: "Hand it over, or not",
    href: "/ecommerce-audit/",
    body: "A free audit will tell you whether your list matches ours, and which findings we would act on first.",
    link: "Request an audit →",
  },
];

const services = [
  {
    icon: "fa-magnifying-glass-chart",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Category architecture, product page content and the technical work behind the SEO checklist.",
  },
  {
    icon: "fa-arrow-up-right-dots",
    title: "Conversion rate optimization",
    href: "/conversion-rate-optimization/",
    body: "Research-led testing across product, basket and checkout, starting from what the CRO checklist found.",
  },
  {
    icon: "fa-shop",
    title: "Marketplace management",
    href: "/marketplace-management-marketing/",
    body: "Listing quality, catalogue data and advertising across Amazon, Walmart and the regional marketplaces.",
  },
];

const faqs: Faq[] = [
  {
    q: "Are these free, and do I have to give you my email?",
    a: "They are free and there is no email wall anywhere on this site. Nothing here is gated, including the guides, the comparisons and the audit itself. If a checklist is useful, we would rather you used it and remembered where it came from.",
  },
  {
    q: "Can I print a checklist or share it with my team?",
    a: "Yes. Each checklist is a single page with the checks laid out in order and an empty box against each one, so it prints cleanly from the browser. Downloadable spreadsheet versions are being added as we finish them.",
  },
  {
    q: "Do these apply to my platform?",
    a: "The checklists are written to be platform-agnostic, so they apply on Shopify, WooCommerce, BigCommerce, Adobe Commerce or a custom build. Where a check only applies on one platform, or is impossible on one, we say which and why. Platform-specific checklists are being added separately.",
  },
  {
    q: "How often are they updated?",
    a: "Each carries a last-updated date. We revise them when practice changes rather than on a schedule, and a checklist that has not needed changing is not out of date. Anything superseded is rewritten rather than quietly left up.",
  },
  {
    q: "What if I fail most of the checks?",
    a: "That is the normal outcome on a store nobody has audited before, and it is not a crisis. The final section of each checklist explains how to rank findings by revenue impact against effort, so you start with the few that pay rather than the forty that do not.",
  },
  {
    q: "Who writes them?",
    a: "The team that runs the accounts. Each checklist is drawn from findings that repeat across client audits, which is also why the reasons attached to each check are specific rather than general advice.",
  },
  {
    q: "Is a checklist a substitute for an audit?",
    a: "For a small store with a straightforward catalogue, often yes. An audit adds the things a checklist cannot: your actual numbers, the interactions between channels, and a judgement on which findings matter for your margin rather than in general.",
  },
  {
    q: "Can you run a checklist on our store for us?",
    a: (
      <>
        Yes, and that is essentially what the{" "}
        <Link href="/ecommerce-audit/">free eCommerce audit</Link> is. It covers every
        discipline represented here, and you keep the findings regardless of what happens
        next.
      </>
    ),
  },
];

export default function ChecklistsIndexPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="chkx-page chkx-hero" id="checklists-hero">
        <div className="container">
          <p className="chkx-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <span>Checklists</span>
          </p>
          <div className="chkx-hero-row">
            <div className="chkx-hero-text">
              <p className="chkx-eyebrow">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                <span>Checklist library</span>
              </p>
              <h1>eCommerce Checklists You Can Run This Week</h1>
              <p className="chkx-hero-intro">
                A checklist is a working document, not an article with bullet points. Every
                check here states the action first and the reason second, so somebody on your
                team can pick one up, run it against a live store and come out with a list of
                things to fix.
              </p>
              <ul className="chkx-checks chkx-checks-green">
                {heroChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="chkx-hero-btns">
                <Link
                  href="/resources/checklists/ecommerce-seo-checklist/"
                  className="chkx-btn"
                >
                  <i className="fa-solid fa-scale-balanced" aria-hidden="true" /> Start with
                  the SEO checklist
                </Link>
                <Link href="/resources/" className="chkx-btn-outline">
                  All resources <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="chkx-hero-img-col">
              <Image
                src="/images/tli-checklists.webp"
                width={1920}
                height={1280}
                alt="A written checklist on a clipboard beside a laptop during eCommerce planning"
              />
              <p className="chkx-caption">
                Checklists earn their place when they change what somebody does on Monday
                morning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 How we write them */}
      <section className="section chkx-page chkx-how" id="checklists-how">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="How we write them"
            h2="A checklist is only useful if it survives contact with a real store"
            lead="Most published checklists are a list of nouns. Ours are a list of decisions, because a check nobody can act on is just a reminder that you might have a problem."
          />
          <div className="chkx-how-row">
            <div className="chkx-how-img-col">
              <Image
                src="/images/chkx-howto.webp"
                width={1920}
                height={1280}
                alt="Working through a printed checklist with a pen in an office"
              />
              <p className="chkx-caption">
                Run a checklist against a live store, not from memory. The gap between the
                two is the point.
              </p>
            </div>
            <div className="chkx-how-text">
              <p className="chkx-how-body">
                Every item on every checklist here started as a finding in a real audit. If a
                check appears, it is because leaving it undone has cost one of our clients
                money, and we can say what it cost. Nothing is included to round a list up to
                a memorable number.
              </p>
              <ul className="chkx-checks chkx-checks-green">
                {howChecks.map((c) => (
                  <li key={c}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="chkx-how-body">
                If a checklist tells you something is wrong and gives you no route to fixing
                it, it has wasted your afternoon. Each one here links on to the guide, the
                service and the audit that follow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 The library */}
      <section className="section chkx-page chkx-library" id="checklists-library">
        <div className="container">
          <SectionHead
            icon="fa-book-open"
            eyebrow="The library"
            h2="Published checklists"
            lead="All nine are live and written in full. Each states the action first and the reason second, so you can argue for it internally without having read the guide it came from."
          />
          <div className="chkx-lib-grid">
            {library.map((c) => (
              <article className="chkx-lib-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <p className="chkx-tag">Published</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
                <ul className="chkx-checks chkx-checks-blue">
                  {c.checks.map((x) => (
                    <li key={x}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className="chkx-card-link">
                  <Link href={c.href}>Open the checklist →</Link>
                </p>
              </article>
            ))}
          </div>
          <p className="chkx-closing">
            Want one of the unpublished checklists sooner?{" "}
            <Link href="/contact/">Tell us which</Link> and we will prioritise it.
          </p>
        </div>
      </section>

      {/* §4 The anatomy */}
      <section className="section chkx-page chkx-anatomy" id="checklists-anatomy">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The anatomy"
            h2="What every checklist here contains"
            lead="The same four things, every time, so you can move between them without relearning the format."
          />
          <div className="chkx-anatomy-grid">
            {anatomy.map((c) => (
              <article className="chkx-icon-card" key={c.title}>
                <div className="chkx-icon-head">
                  <span className="chkx-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <ul className="chkx-checks chkx-checks-blue">
                  {c.checks.map((x) => (
                    <li key={x}>
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="chkx-closing chkx-closing-lg">
            If a checklist here is missing any of the four, it is not finished and we have
            not published it.
          </p>
        </div>
      </section>

      {/* §5 The sequence */}
      <section className="section chkx-page chkx-sequence" id="checklists-sequence">
        <div className="container">
          <SectionHead
            icon="fa-calendar-days"
            eyebrow="The sequence"
            h2="From checklist to plan to work"
            lead="A checklist produces a list of failures. That is only useful if the next three steps are obvious."
          />
          <div className="chkx-step-grid">
            {steps.map((s) => (
              <article className="chkx-step-card" key={s.num}>
                <div className="chkx-step-top">
                  <p className="chkx-step-num">{s.num}</p>
                  <p className="chkx-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="chkx-card-link">
                  <Link href={s.href}>{s.link}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 Where to start */}
      <section className="section chkx-page chkx-where" id="checklists-where">
        <div className="container">
          <SectionHead
            icon="fa-globe"
            eyebrow="Where to start"
            h2="Which checklist should you run?"
            lead="If you are not sure which one answers your question, start from the situation that sounds most like yours."
          />
          <div className="chkx-table">
            <div className="chkx-row chkx-row-head">
              <div className="chkx-cell-a">
                <h4>Your situation</h4>
              </div>
              <div className="chkx-cell-b">
                <h4>Where to start</h4>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>Organic traffic has stalled and you do not know why</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/resources/checklists/ecommerce-seo-checklist/">
                    eCommerce SEO checklist
                  </Link>
                  . It covers indexation, category structure, product content and the
                  technical checks in the order that usually finds the problem fastest.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>Traffic is fine and the conversion rate is not</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/resources/checklists/ecommerce-cro-checklist/">
                    eCommerce CRO checklist
                  </Link>
                  , which works through product page, basket and checkout in the order
                  revenue tends to leak.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>Your Amazon listings are live but advertising is not paying</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/resources/checklists/amazon-listing-checklist/">
                    Amazon listing checklist
                  </Link>{" "}
                  before touching campaigns. Advertising a listing that cannot convert is
                  the most expensive mistake on the channel.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>Shoppers reach the product page and leave</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/resources/checklists/product-page-optimization-checklist/">
                    product page optimization checklist
                  </Link>
                  . Forty-two checks on the one template where the decision is made,
                  covering the buying decision and how the page is found.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>Paid media is spending and the account does not feel profitable</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Run the{" "}
                  <Link href="/resources/checklists/ecommerce-ppc-checklist/">
                    eCommerce PPC checklist
                  </Link>
                  . It starts with whether the conversion numbers are true, then works
                  through structure, search terms, the feed and break-even.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>You are about to replatform or launch</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Both are now live: the{" "}
                  <Link href="/resources/checklists/ecommerce-launch-checklist/">
                    launch checklist
                  </Link>{" "}
                  and the{" "}
                  <Link href="/resources/checklists/ecommerce-migration-checklist/">
                    migration checklist
                  </Link>
                  . The{" "}
                  <Link href="/guides/comparisons/shopify-vs-woocommerce/">
                    platform comparison
                  </Link>{" "}
                  covers choosing between them.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>You want the whole store reviewed, not one discipline</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  Read{" "}
                  <Link href="/ecommerce-growth-assessment/">
                    the 12-point growth assessment
                  </Link>
                  , which is the full-store version of this work and explains how the
                  twelve points relate to each other.
                </p>
              </div>
            </div>
            <div className="chkx-row">
              <div className="chkx-cell-a">
                <h4>You would rather somebody else ran it</h4>
              </div>
              <div className="chkx-cell-b">
                <p>
                  A <Link href="/ecommerce-audit/">free eCommerce audit</Link> covers every
                  discipline on this page, ranked by revenue impact, and you keep the
                  findings whether or not you work with us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Services */}
      <section className="section chkx-page chkx-services" id="checklists-services">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="Once you have run one"
            h2="Services that pick up where the checklist stops"
            lead="A checklist tells you what is wrong. These are the teams that fix it."
          />
          <div className="chkx-service-grid">
            {services.map((s) => (
              <article className="chkx-service-card" key={s.title}>
                <div className="chkx-icon-head">
                  <span className="chkx-icon-tile">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>{s.body}</p>
                <p className="chkx-card-link">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §8 FAQ */}
      <section className="section chkx-page chkx-faq" id="checklists-faq">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="About these checklists"
            lead="What people ask before they spend an afternoon working through one."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §9 Final CTA */}
      <section className="section final-cta-blue chkx-page chkx-cta" id="checklists-cta">
        <div className="container">
          <div className="chkx-head">
            <h2>Would you rather we ran the checklist?</h2>
            <p className="chkx-lead">
              A free eCommerce audit covers everything on this page against your actual
              store and numbers, ranked by revenue impact. You keep the findings whether or
              not you work with us.
            </p>
            <div className="chkx-cta-btns">
              <Link href="/ecommerce-audit/" className="chkx-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/contact/" className="chkx-cta-btn-ghost">
                Talk to our team <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

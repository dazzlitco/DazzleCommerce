import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "eCommerce Templates | Dazzle Commerce",
  description:
    "Free eCommerce templates you can actually use: keyword research, KPI reporting and product description files in Excel and Word, with no email wall.",
  alternates: { canonical: "https://dazzlecommerce.com/resources/templates/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/resources/templates/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Templates | Dazzle Commerce",
    description:
      "Free eCommerce templates you can actually use: keyword research, KPI reporting and product description files in Excel and Word, with no email wall.",
    modifiedTime: "2026-09-11T11:37:30-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Templates | Dazzle Commerce",
    description:
      "Free eCommerce templates you can actually use: keyword research, KPI reporting and product description files in Excel and Word, with no email wall.",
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
    <div className="tplx-head">
      <p className="tplx-eyebrow">
        <i className={`fa-solid ${icon}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tplx-lead">{lead}</p>
    </div>
  );
}

function Checks({ items, blue = false }: { items: string[]; blue?: boolean }) {
  return (
    <ul className={`tplx-checks ${blue ? "tplx-checks-blue" : "tplx-checks-green"}`}>
      {items.map((c) => (
        <li key={c}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{c}</span>
        </li>
      ))}
    </ul>
  );
}

const heroChecks = [
  "Real XLSX and DOCX files, not screenshots of one",
  "Formulas that work and example rows you delete",
  "No email wall, no sign-up, no watermark",
];

const standardChecks = [
  "Real file formats: XLSX for spreadsheets, DOCX for documents",
  "Working formulas, so the calculated columns calculate",
  "A read-me tab or section that explains the thinking in five lines",
  "Example rows marked as examples, so you can see the intended use",
  "Nothing gated, tracked or watermarked — download and use it",
];

type TemplateCard = {
  img: string;
  width: number;
  height: number;
  alt: string;
  badge: string;
  title: string;
  href: string;
  body: string;
  checks: string[];
};

const templates: TemplateCard[] = [
  {
    img: "/images/chkx-howto.webp",
    width: 1920,
    height: 1280,
    alt: "Writing notes beside a laptop while working through keyword research",
    badge: "XLSX · live",
    title: "Keyword Research Template",
    href: "/resources/templates/keyword-research-template/",
    body: "Four tabs: keyword list with an opportunity score, page map, cluster view and a read-me that explains the one-keyword-one-page rule.",
    checks: [
      "Opportunity scoring built in",
      "Page map that exposes cannibalisation",
      "Cluster view showing demand with no page",
    ],
  },
  {
    img: "/images/tlm-dashboard.webp",
    width: 1920,
    height: 1280,
    alt: "Laptop showing an eCommerce performance dashboard on a clean desk",
    badge: "XLSX · live",
    title: "eCommerce KPI Dashboard Template",
    href: "/resources/templates/ecommerce-kpi-dashboard-template/",
    body: "Monthly trading, channel mix and a definitions tab, calculating through to contribution margin rather than stopping at revenue and ROAS.",
    checks: [
      "Twelve months of trading metrics",
      "Channel mix with ROAS and CAC per channel",
      "Contribution margin, calculated properly",
    ],
  },
  {
    img: "/images/chkpdp-template.webp",
    width: 1920,
    height: 1280,
    alt: "Notepad and pens laid out for drafting product descriptions",
    badge: "DOCX · live",
    title: "Product Description Template",
    href: "/resources/templates/product-description-template/",
    body: "A structured brief for product copy, in the order a shopper reads, with specification and SEO fields built in.",
    checks: [
      "Specification table with reasons",
      "An objection section most copy skips",
      "Meta fields and a pre-publish check",
    ],
  },
  {
    img: "/images/ecommerce-audit-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    badge: "XLSX · live",
    title: "eCommerce Audit Template",
    href: "/resources/templates/ecommerce-audit-template/",
    body: "Not another list of things to check. The workbook findings go into, so that forty observations become a ranked list somebody can act on.",
    checks: [
      "4 tabs, 65 working formulas",
      "Severity, confidence and effort scoring",
      "Records what you did not audit",
    ],
  },
  {
    img: "/images/gdx-shopseo.webp",
    width: 1792,
    height: 1344,
    alt: "Merchant photographing a product for an online store product page",
    badge: "DOCX · live",
    title: "Product Page Brief Template",
    href: "/resources/templates/product-page-brief-template/",
    body: "Written before anybody writes copy or books a photographer, so the writer, the photographer and the developer are building the same page.",
    checks: [
      "10 sections, 8 tables",
      "A shot list stating what each image must prove",
      "12 acceptance criteria before it ships",
    ],
  },
  {
    img: "/images/cmp-strategy.webp",
    width: 1600,
    height: 1067,
    alt: "Planning board covered in notes during an eCommerce growth strategy session",
    badge: "XLSX · live",
    title: "eCommerce Content Calendar",
    href: "/resources/templates/ecommerce-content-calendar/",
    body: "Fifty-two dated weeks, the trading dates already worked out, and a pillar structure that stops the calendar filling up with whatever was easiest to make.",
    checks: [
      "4 tabs, 156 pre-dated rows",
      "17 trading dates, moveable ones calculated",
      "Six counters that read your status column",
    ],
  },
  {
    img: "/images/ecommerce-seo-hero.webp",
    width: 1920,
    height: 1280,
    alt: "Overhead view of a laptop showing paid media performance charts",
    badge: "XLSX · live",
    title: "PPC Budget Template",
    href: "/resources/templates/ppc-budget-template/",
    body: "Campaign-level pacing that answers one question weekly: given what has been spent, where does this land at month end, and is that what we agreed?",
    checks: [
      "4 tabs, 188 working formulas",
      "Projected month end and variance per campaign",
      "Break-even ROAS beside target ROAS",
    ],
  },
  {
    img: "/images/ecommerce-audit-ux.webp",
    width: 1920,
    height: 1280,
    alt: "Shopper using a store on a laptop while a merchandiser reviews the experience",
    badge: "XLSX · live",
    title: "CRO Testing Template",
    href: "/resources/templates/cro-testing-template/",
    body: "A test log with the arithmetic built in: sample size before you start, a two-proportion z test afterwards, and a verdict that refuses to call an underpowered test.",
    checks: [
      "4 tabs, 193 working formulas",
      "Required sample size and estimated days",
      "A prioritised test backlog",
    ],
  },
  {
    img: "/images/tli-stats.webp",
    width: 1920,
    height: 1280,
    alt: "Printed performance charts beside a laptop keyboard during planning",
    badge: "XLSX · live",
    title: "Email Calendar Template",
    href: "/resources/templates/email-calendar-template/",
    body: "A send plan with the results beside it, a nine-flow lifecycle inventory, and the cadence rules that decide how often you are allowed to send.",
    checks: [
      "4 tabs, 189 working formulas",
      "Live subject and preview character counts",
      "Revenue per delivered, not open rate",
    ],
  },
  {
    img: "/images/tvv-warehouse.webp",
    width: 1920,
    height: 1280,
    alt: "Warehouse team preparing marketplace orders for dispatch",
    badge: "XLSX · live",
    title: "Marketplace Listing Template",
    href: "/resources/templates/marketplace-listing-template/",
    body: "A drafting sheet with the character limits checked as you type, and every limit editable in one place when a marketplace moves it.",
    checks: [
      "4 tabs, 287 working formulas",
      "14 checks per listing, live as you type",
      "Amazon, eBay, Walmart and Etsy limits",
    ],
  },
  {
    img: "/images/how-we-work-report.webp",
    width: 1920,
    height: 1280,
    alt: "Comparing a printed report against a laptop",
    badge: "XLSX · live",
    title: "Competitor Analysis Template",
    href: "/resources/templates/competitor-analysis-template/",
    body: "A benchmarking sheet that ends in a decision rather than a wall of observations, with a gap tab that ranks what is worth closing.",
    checks: [
      "4 tabs, 34 working formulas",
      "Best in set calculated per dimension",
      "Priority as matters divided by effort",
    ],
  },
  {
    img: "/images/international-ecommerce-expansion-hero.webp",
    width: 2352,
    height: 1008,
    alt: "Container port at sunrise representing cross-border eCommerce trade",
    badge: "XLSX · live",
    title: "International Expansion Template",
    href: "/resources/templates/international-expansion-template/",
    body: "A market selection scorecard that ends in a ranked shortlist, with contribution margin and break-even ROAS worked out per market.",
    checks: [
      "4 tabs, 70 working formulas",
      "Six weighted criteria, eleven cost inputs",
      "Shortlist, Investigate, Park or Not viable",
    ],
  },
  {
    img: "/images/resx-feed.webp",
    width: 1536,
    height: 1024,
    alt: "Flat lay of consumer products and packaging representing an eCommerce product catalogue",
    badge: "XLSX · live",
    title: "Google Shopping Campaign Template",
    href: "/resources/templates/google-shopping-campaign-template/",
    body: "Six structure options with what each one costs you, a build sheet you complete before touching the account, and a naming convention agreed in advance.",
    checks: [
      "4 tabs, 6 structures compared",
      "Build sheet with a worked example",
      "Five negative lists to create first",
    ],
  },
  {
    img: "/images/ecommerce-marketing-hero.webp",
    width: 1920,
    height: 1280,
    alt: "eCommerce team discussing strategy and reporting around a meeting table",
    badge: "DOCX + XLSX · live",
    title: "eCommerce Marketing Plan Template",
    href: "/resources/templates/ecommerce-marketing-plan-template/",
    body: "Nine sections including the one most plans leave out, plus a budget workbook that turns your own ROAS targets into the revenue they commit you to.",
    checks: [
      "Two files: plan document and budget",
      "Three objectives maximum, with baselines",
      "A section for what you are not doing",
    ],
  },
  {
    img: "/images/ecommerce-audit-seo.webp",
    width: 1920,
    height: 1280,
    alt: "Performance charts open on a laptop during an eCommerce SEO audit",
    badge: "DOCX · live",
    title: "SEO Audit Template",
    href: "/resources/templates/seo-audit-template/",
    body: "The deliverable rather than the working file. Eight sections written to be read by somebody who did not run the audit and will decide whether to fund the work.",
    checks: [
      "8 sections, 11 tables",
      "Five findings rather than forty",
      "A ninety-day sequence with named owners",
    ],
  },
];

const rules = [
  {
    icon: "fa-file-lines",
    title: "It has to be a file",
    checks: [
      "XLSX for anything with calculation in it",
      "DOCX where the output is written rather than counted",
      "Opens in Excel, Google Sheets, Numbers or LibreOffice",
      "No macros, so nothing is blocked by your IT policy",
    ],
  },
  {
    icon: "fa-calculator",
    title: "The formulas have to work",
    checks: [
      "Calculated columns calculate on open",
      "Errors are handled, so a blank row does not show an error",
      "Totals and derived metrics included where they matter",
      "No hidden sheets doing something you cannot inspect",
    ],
  },
  {
    icon: "fa-book-open",
    title: "It has to explain itself",
    checks: [
      "A read-me tab or opening section, five lines or fewer",
      "Example rows clearly marked, so the intent is obvious",
      "Column headings that say what to put in them",
      "A note on the mistake people usually make with it",
    ],
  },
  {
    icon: "fa-gift",
    title: "It has to be free to use",
    checks: [
      "No email address required to download",
      "No watermark, tracking pixel or locked cells",
      "Use it commercially, for clients, inside your own products",
      "Remove our name if you would rather it were yours",
    ],
  },
];

const fit = [
  {
    num: "01",
    label: "TO UNDERSTAND",
    title: "Guides",
    href: "/guides/",
    body: "Chapter-length explanations of how something works and why. Read once, refer back occasionally.",
    linkLabel: "Browse the guides →",
  },
  {
    num: "02",
    label: "TO ASSESS",
    title: "Checklists",
    href: "/resources/checklists/",
    body: "Run against a live store to produce a list of findings. Repeatable, quarterly or after a change.",
    linkLabel: "Browse the checklists →",
  },
  {
    num: "03",
    label: "TO DO THE WORK",
    title: "Templates",
    href: "/resources/templates/",
    body: "The files you work inside once you know what needs doing. Used weekly rather than read.",
    linkLabel: "You are here →",
  },
  {
    num: "04",
    label: "TO GET IT DONE FOR YOU",
    title: "Free eCommerce audit",
    href: "/ecommerce-audit/",
    body: "We run the assessment, fill in the templates with your numbers and hand you the findings.",
    linkLabel: "Request an audit →",
  },
];

const services = [
  {
    icon: "fa-magnifying-glass-chart",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Keyword research, page mapping and the architecture work the keyword template is built for.",
  },
  {
    icon: "fa-chart-line",
    title: "eCommerce management",
    href: "/ecommerce-management/",
    body: "Trading, reporting and the contribution margin work behind the KPI dashboard template.",
  },
  {
    icon: "fa-pen-nib",
    title: "Creative & content",
    href: "/ecommerce-creative-content/",
    body: "Product copy, photography and catalogue content produced at volume from briefs like these.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do I have to give you my email address?",
    a: "No. Nothing on this site is gated. The download links go straight to the file, there is no form in front of them, and we do not know who downloaded what.",
  },
  {
    q: "Can I use these commercially, or for my clients?",
    a: "Yes. Use them for your own business, for client work, inside an agency, or as the starting point for something you sell. Remove our name if you prefer. We would rather the work was useful than attributed.",
  },
  {
    q: "Will these open in Google Sheets or Numbers?",
    a: "Yes. The spreadsheets are standard XLSX with no macros, so Google Sheets, Numbers and LibreOffice all open them, and the formulas carry across. The documents are standard DOCX and open in Word, Google Docs and Pages.",
  },
  {
    q: "Why are there example rows in the files?",
    a: "Because a blank template is harder to use than it looks. The examples show what belongs in each column, and every one is marked so you can delete them in a single pass before you start.",
  },
  {
    q: "Are these the same files you use internally?",
    a: "They are simplified versions of them. Our working files carry client data, integrations and reporting connections that would not transfer. The structure and the formulas are the same.",
  },
  {
    q: "What if I find a mistake in a formula?",
    a: (
      <>
        Tell us through the <Link href="/contact/">contact page</Link> and we will fix it
        and re-publish. A template with a broken calculation is worse than no template,
        because it produces confident wrong answers.
      </>
    ),
  },
  {
    q: "Will you build a template we need but you have not published?",
    a: "Often, yes. The in-production list is ordered partly by what people ask for, so telling us moves it up. If it is specific to your business it is probably a piece of consulting rather than a template, and we will say so.",
  },
  {
    q: "Do you offer these in Notion or Google Sheets format?",
    a: "Not yet. XLSX and DOCX import cleanly into both, which covers most of the need. If demand for native versions is real we will add them rather than assume.",
  },
];

export default function TemplatesIndexPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tplx-page tplx-hero" id="tpl-hero">
        <div className="container">
          <p className="tplx-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <Link href="/resources/">Resources</Link>{" "}
            <span>›</span> <span>Templates</span>
          </p>
          <div className="tplx-hero-row">
            <div className="tplx-hero-text">
              <p className="tplx-eyebrow">
                <i className="fa-solid fa-file-lines" aria-hidden="true" />
                <span>Template library</span>
              </p>
              <h1>eCommerce Templates That Are Actual Files</h1>
              <p className="tplx-hero-intro">
                Most things published as eCommerce templates are a long article with the
                word template in the title. These are working files: spreadsheets with
                formulas that calculate, documents with fields to fill, downloadable
                without giving us an email address.
              </p>
              <Checks items={heroChecks} />
              <div className="tplx-hero-btns">
                <Link
                  href="/resources/templates/keyword-research-template/"
                  className="tplx-btn"
                >
                  Keyword research template
                </Link>
                <Link href="/resources/" className="tplx-btn-outline">
                  All resources
                </Link>
              </div>
            </div>
            <div className="tplx-hero-img-col">
              <Image
                src="/images/tli-templates.webp"
                width={1920}
                height={1280}
                alt="Workspace with folders and a laptop showing an eCommerce reporting template"
              />
              <p className="tplx-caption">
                Every template here is a file we use internally before we publish it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §2 The standard */}
      <section className="section tplx-page tplx-standard" id="tpl-standard">
        <div className="container">
          <SectionHead
            icon="fa-lightbulb"
            eyebrow="The standard"
            h2="A template should save you an afternoon, not describe one"
            lead="The test we apply before publishing: could somebody open this file and start working in under a minute, without reading the page it came from?"
          />
          <div className="tplx-standard-row">
            <div className="tplx-standard-img-col">
              <Image
                src="/images/tli-stats.webp"
                width={1920}
                height={1280}
                alt="Printed performance charts beside a laptop keyboard during planning"
              />
              <p className="tplx-caption">
                Templates that need a tutorial before they are usable have failed the only
                test that matters.
              </p>
            </div>
            <div className="tplx-standard-text">
              <p className="tplx-standard-body">
                If the answer is no, it is an article rather than a template, and it
                belongs in <Link href="/guides/">guides</Link> instead. That rule is why
                this library grows slowly and why each file here is one we already use on
                client work.
              </p>
              <Checks items={standardChecks} />
              <p className="tplx-standard-closing">
                Use them commercially, edit them, put them in your own workflow and remove
                our name if you like. We would rather the work was useful than credited.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §3 Library */}
      <section className="section tplx-page tplx-library" id="tpl-library">
        <div className="container">
          <SectionHead
            icon="fa-layer-group"
            eyebrow="The library"
            h2="Published templates"
            lead="All fifteen are live as downloadable files. Every one is a working spreadsheet or document rather than a picture of one, and none of them asks for an email address."
          />
          <div className="tplx-library-grid">
            {templates.map((c) => (
              <article className="tplx-template-card" key={c.title}>
                <Image src={c.img} width={c.width} height={c.height} alt={c.alt} />
                <p className="tplx-badge">{c.badge}</p>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
                <Checks items={c.checks} blue />
                <p className="tplx-card-link">
                  <Link href={c.href}>Open the template →</Link>
                </p>
              </article>
            ))}
          </div>
          <p className="tplx-closing">
            Need one of these before we publish it? <Link href="/contact/">Tell us which</Link>{" "}
            and we will prioritise it.
          </p>
        </div>
      </section>

      {/* §4 Rules */}
      <section className="section tplx-page tplx-rules" id="tpl-why">
        <div className="container">
          <SectionHead
            icon="fa-circle-check"
            eyebrow="Our standard"
            h2="What makes it into this library"
            lead="Four rules, applied before anything is published here."
          />
          <div className="tplx-rules-grid">
            {rules.map((r) => (
              <article className="tplx-rule-card" key={r.title}>
                <div className="tplx-icon-head">
                  <span className="tplx-icon-tile">
                    <i className={`fa-solid ${r.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{r.title}</h3>
                </div>
                <Checks items={r.checks} blue />
              </article>
            ))}
          </div>
          <p className="tplx-closing">
            If a file here breaks any of the four, tell us and we will fix it or take it
            down.
          </p>
        </div>
      </section>

      {/* §5 How they fit together */}
      <section className="section tplx-page tplx-fit" id="tpl-path">
        <div className="container">
          <SectionHead
            icon="fa-compass"
            eyebrow="How they fit together"
            h2="Templates, checklists and guides do different jobs"
            lead="The three resource types are deliberately different, and using the wrong one for a job wastes time."
          />
          <div className="tplx-fit-grid">
            {fit.map((s) => (
              <article className="tplx-step-card" key={s.title}>
                <div className="tplx-step-top">
                  <p className="tplx-step-num">{s.num}</p>
                  <p className="tplx-step-label">{s.label}</p>
                </div>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.body}</p>
                <p className="tplx-card-link">
                  <Link href={s.href}>{s.linkLabel}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §6 Services */}
      <section className="section tplx-page tplx-services" id="tpl-services">
        <div className="container">
          <SectionHead
            icon="fa-screwdriver-wrench"
            eyebrow="Once the file is full"
            h2="Services that work from these same documents"
            lead="Every template here is a simplified version of something we run internally."
          />
          <div className="tplx-service-grid">
            {services.map((s) => (
              <article className="tplx-service-card" key={s.title}>
                <div className="tplx-icon-head">
                  <span className="tplx-icon-tile">
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={s.href}>{s.title}</Link>
                  </h3>
                </div>
                <p>{s.body}</p>
                <p className="tplx-card-link">
                  <Link href={s.href}>Read more →</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="section tplx-page tplx-faq" id="tpl-faqs">
        <div className="container">
          <SectionHead
            icon="fa-circle-question"
            eyebrow="Questions"
            h2="About these templates"
            lead="What people ask before downloading."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §8 Final CTA */}
      <section className="section final-cta-blue tplx-page tplx-cta">
        <div className="container">
          <div className="tplx-head">
            <h2>Would you rather we filled these in with your numbers?</h2>
            <p className="tplx-lead">
              A free eCommerce audit puts your own data through the same structures these
              templates use, and hands you the findings ranked by revenue impact.
            </p>
            <div className="tplx-cta-btns">
              <Link href="/ecommerce-audit/" className="tplx-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get your free
                eCommerce audit
              </Link>
              <Link href="/contact/" className="tplx-cta-btn-ghost">
                Talk to our team <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

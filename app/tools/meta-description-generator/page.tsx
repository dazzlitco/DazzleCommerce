import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import Generator from "./Generator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Meta Description Generator: Free, No Signup",
  description:
    "Free meta description generator. Five drafts from six inputs, with character and pixel counts, a Google snippet preview, and nothing sent anywhere.",
  alternates: {
    canonical: "https://dazzlecommerce.com/tools/meta-description-generator/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/meta-description-generator/",
    siteName: "Dazzle Commerce",
    title: "Meta Description Generator: Free, No Signup",
    description:
      "Free meta description generator. Five drafts from six inputs, with character and pixel counts, a Google snippet preview, and nothing sent anywhere.",
    modifiedTime: "2026-10-10T20:28:37-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Description Generator: Free, No Signup",
    description:
      "Free meta description generator. Five drafts from six inputs, with character and pixel counts, a Google snippet preview, and nothing sent anywhere.",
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
    <div className="tmd-head">
      <p className="tmd-eyebrow">
        {eyebrow.icon ? (
          <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        ) : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tmd-lead">{lead}</p> : null}
    </div>
  );
}

const heroStats = [
  { label: "INPUTS", value: "Six" },
  { label: "RUNS IN", value: "Your browser" },
  { label: "EMAIL REQUIRED", value: "No" },
  { label: "DRAFTS PER RUN", value: "Five" },
];

const wrongCards = [
  {
    icon: "fa-puzzle-piece",
    title: "Describing the page instead of the offer",
    body: "Browse our range of merino wool socks tells the searcher what the title already told them. The description is the only place you get to say why yours rather than anyone else’s, so use it for something that is true of you and not of them.",
  },
  {
    icon: "fa-truck",
    title: "Using the keyword twice",
    body: "Repetition does not help the ranking, because the tag is not a ranking signal, and it reads badly in a result where Google bolds matched terms. One natural use is enough. The second costs characters you could have spent on a specification, a price or a guarantee.",
  },
  {
    icon: "fa-credit-card",
    title: "Writing to 320 characters",
    body: "Google briefly displayed much longer snippets in 2017 and the habit outlived the change. Anything past roughly 160 characters is written for nobody: desktop cuts it, mobile cuts it far earlier, and the part you cared about is usually in the half that disappeared.",
  },
  {
    icon: "fa-chart-pie",
    title: "Leaving one description on a hundred pages",
    body: "Identical text across a category tree gives Google nothing to choose between, so it writes its own for all of them. If a distinct description per page is not realistic, a pattern per page type with real variables in it — which is what this tool is — beats one sentence copied everywhere.",
  },
];

const nextCards = [
  {
    img: "/images/tmd-seo.webp",
    alt: "Shopper browsing an online store category page on a laptop, the layer eCommerce SEO has to win",
    cat: "GUIDE",
    title: "The complete guide to eCommerce SEO",
    href: "/guides/ecommerce-seo/",
    body: "Where titles, descriptions and internal links sit relative to the things that actually move rankings.",
  },
  {
    img: "/images/tpd-template.webp",
    alt: "Notepad and pens laid out for drafting product descriptions",
    cat: "TEMPLATE",
    title: "Product description template",
    href: "/resources/templates/product-description-template/",
    body: "The copy on the page rather than the snippet above it, with a structure that survives being filled in by someone else.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    cat: "FREE AUDIT",
    title: "Have us read the search data",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including which pages are earning clicks from the positions they already hold and which are not.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do meta descriptions affect rankings?",
    a: "No. Google has been consistent for years that the description is not a ranking signal. What it affects is the click-through rate on a ranking you already hold, which matters for a different reason: a page that earns clicks from a position tends to keep that position.",
  },
  {
    q: "How long should a meta description be?",
    a: "Google sets no limit on the tag and truncates the snippet to fit the device. In practice 150 to 160 characters survives on desktop and nearer 120 on mobile, and a visible publication date shortens both. Write the important half for 120 and treat the rest as a bonus.",
  },
  {
    q: "Why does Google show something I did not write?",
    a: "Because its own text answered the query better. Portent measured this across 30,000 keywords: 68% rewritten on desktop, 71% on mobile. It is not a penalty and there is no way to force your version. Where it matters, the fix is a description that answers the query more precisely than the page body does.",
  },
  {
    q: "Does every page need one?",
    a: "Every page you want clicks on. For a large catalogue, a pattern per page type with real variables in it is a reasonable compromise. Identical text across hundreds of URLs is not, because Google will simply replace all of them.",
  },
  {
    q: "Does this tool use AI?",
    a: "No. It is a set of written patterns with your inputs placed into them, running entirely in your browser. There is no API key, no usage limit and nothing sent anywhere. You will still want to edit the result: the point is a draft that already fits the length, not finished copy.",
  },
  {
    q: "What about the title tag?",
    a: "The title does more work than the description and it is a ranking factor. The preview here shows a plausible title so you can judge the pair together, but it is not generated to a pattern. Treat that line as a mock-up rather than a recommendation.",
  },
];

export default function MetaDescriptionGeneratorPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tmd-page tmd-hero" id="tmd-hero">
        <div className="container">
          <p className="tmd-crumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/resources/">Resources</Link>{" "}
            <span aria-hidden="true">›</span>{" "}
            <Link href="/tools/">Tools</Link> <span aria-hidden="true">›</span>{" "}
            <span>Meta description generator</span>
          </p>
          <div className="tmd-hero-pills">
            <span className="tmd-hero-pill">Generator</span>
            <span className="tmd-hero-pill">SEO</span>
          </div>
          <h1>Meta Description Generator</h1>
          <p className="tmd-hero-intro">
            A meta description will not move your ranking. It decides whether
            a ranking you already have turns into a visit, and Google only
            shows the one you wrote about three times in ten. This builds five
            drafts from six inputs, counts characters and estimates pixel width
            on each, and shows the strongest one in a mock Google result.
          </p>
          <div className="tmd-stats">
            {heroStats.map((s) => (
              <div className="tmd-stat" key={s.label}>
                <p className="tmd-stat-label">{s.label}</p>
                <p className="tmd-stat-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="tmd-hero-btns">
            <Link href="#md-gen" className="tmd-btn">
              <i className="fa-solid fa-calculator" aria-hidden="true" /> Go to
              the generator
            </Link>
            <Link href="/tools/" className="tmd-btn-outline">
              All tools <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tmd-hero-img">
            <Image
              src="/images/tli-meta.webp"
              alt="A notebook and pen open on a desk next to a laptop, used for drafting page descriptions"
              width={1920}
              height={1280}
            />
            <p className="tmd-hero-summary">
              Six fields, five drafts, and a character and pixel count on each
              so you can see which ones will survive in a result.
            </p>
          </div>
        </div>
      </section>

      {/* §2 The generator */}
      <section className="section tmd-page tmd-generator" id="md-gen">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The generator" }}
            h2="Five drafts, measured against what Google will actually display"
            lead="Choose the page type first, because a product page and a guide need different openings. Everything after that is your own material: the keyword written as people search it, one true differentiator, an optional number you can stand behind, and a call to action only if you can afford the characters. Nothing leaves your browser."
          />
          <Generator />
        </div>
      </section>

      {/* §3 Reading it */}
      <section className="section tmd-page tmd-reading" id="tmd-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-book-open", text: "Reading it" }}
            h2="The character count is a display limit, not a rule"
            lead="Google puts no limit on the tag itself. It truncates the snippet to fit the device, which is why the same description reads complete on a laptop and cut off on a phone."
          />
          <div className="tmd-split">
            <div className="tmd-split-text">
              <p>
                Around 150 to 160 characters survives on desktop and nearer
                120 on mobile, and a visible publication date eats into both.
                The tool counts characters and estimates pixel width, because
                two descriptions of identical length can truncate differently:
                capitals and wide letters take more room than i, l and t.
              </p>
              <p>
                The number worth knowing is 68%. Portent tested 30,000
                keywords and found Google replaced the meta description with
                its own text 68% of the time on desktop and 71% on mobile.
                Google says it does this when the page body answers the query
                better than your tag does, so the descriptions that survive
                tend to be the ones specific enough that rewriting them would
                lose information.
              </p>
              <ul className="tmd-check">
                <li>
                  <i
                    className="fa-solid fa-circle-check"
                    aria-hidden="true"
                  />
                  Put anything load-bearing in the first 120 characters, where
                  mobile will still show it
                </li>
                <li>
                  <i
                    className="fa-solid fa-circle-check"
                    aria-hidden="true"
                  />
                  Write the keyword as people search it, not as your category
                  tree spells it
                </li>
                <li>
                  <i
                    className="fa-solid fa-circle-check"
                    aria-hidden="true"
                  />
                  Expect the rewrite on long-tail queries and spend the effort
                  on pages that already earn impressions
                </li>
              </ul>
            </div>
            <div className="tmd-split-img">
              <Image
                src="/images/tmd-read.webp"
                alt="Hands typing on a laptop keyboard at a tidy desk"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section tmd-page tmd-wrong" id="tmd-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways a meta description wastes its space"
            lead="Each of these spends characters without giving the searcher a reason to choose you over the nine results around yours."
          />
          <div className="tmd-wrong-grid">
            {wrongCards.map((c) => (
              <article className="tmd-wrong-card" key={c.title}>
                <div className="tmd-wrong-head">
                  <span className="tmd-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="tmd-closing">
            Our{" "}
            <Link href="/guides/ecommerce-seo/">guide to eCommerce SEO</Link>{" "}
            covers where titles and descriptions sit relative to the things
            that do move rankings, and the{" "}
            <Link href="/resources/templates/product-description-template/">
              product description template
            </Link>{" "}
            handles the copy on the page itself rather than the snippet above
            it.
          </p>
        </div>
      </section>

      {/* §5 FAQ */}
      <section className="section tmd-page tmd-faq" id="tmd-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-circle-question", text: "Questions" }}
            h2="Meta description FAQs"
            lead="The questions this tool usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §6 Next */}
      <section className="section tmd-page tmd-next" id="tmd-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tmd-grid-cards">
            {nextCards.map((c) => (
              <article className="tmd-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="tmd-guides">
            <Link href="/guides/" className="tmd-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §7 Final CTA */}
      <section className="section final-cta-blue tmd-page tmd-cta" id="tmd-final-cta">
        <div className="container">
          <div className="tmd-head">
            <h2>Ranking, but nobody is clicking?</h2>
            <p className="tmd-lead">
              That is a snippet problem rather than a ranking problem, and
              Search Console will tell you exactly which pages have it. The
              free audit reads impressions against clicks across the whole site
              and reports which titles and descriptions are leaving traffic on
              the table.
            </p>
          </div>
          <div className="tmd-cta-btns">
            <Link href="/ecommerce-audit/" className="tmd-cta-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Request the Free Audit
            </Link>
            <Link
              href="/book-a-strategy-call/"
              className="tmd-cta-btn-ghost"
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

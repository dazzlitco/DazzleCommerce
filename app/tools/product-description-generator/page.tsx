import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../../components/FaqAccordion";
import Generator from "./Generator";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Product Description Generator: Free, No Signup",
  description:
    "A listing title measured against Amazon, Etsy or eBay limits, plus bullet points and two description lengths, from facts you type yourself.",
  alternates: {
    canonical: "https://dazzlecommerce.com/tools/product-description-generator/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/tools/product-description-generator/",
    siteName: "Dazzle Commerce",
    title: "Product Description Generator: Free, No Signup",
    description:
      "A listing title measured against Amazon, Etsy or eBay limits, plus bullet points and two description lengths, from facts you type yourself.",
    modifiedTime: "2026-10-10T20:48:17-05:00",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Description Generator: Free, No Signup",
    description:
      "A listing title measured against Amazon, Etsy or eBay limits, plus bullet points and two description lengths, from facts you type yourself.",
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
    <div className="tpd-head">
      <p className="tpd-eyebrow">
        {eyebrow.icon ? (
          <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        ) : null}
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      {lead ? <p className="tpd-lead">{lead}</p> : null}
    </div>
  );
}

const heroStats = [
  { label: "INPUTS", value: "Ten" },
  { label: "RUNS IN", value: "Your browser" },
  { label: "EMAIL REQUIRED", value: "No" },
  { label: "INVENTED CLAIMS", value: "None" },
];

const wrongCards = [
  {
    icon: "fa-puzzle-piece",
    title: "Adjectives where a specification belongs",
    body: "Premium, high-quality and durable are claims a buyer cannot check and a returns team cannot defend. 18/8 stainless steel, 750ml, double walled says more and is verifiable. This tool has no adjective list, which is the reason it cannot produce that sentence.",
  },
  {
    icon: "fa-truck",
    title: "The same description on every channel",
    body: "Marketplaces index your copy and so does your own site. Identical text across Amazon, Etsy and your store gives a search engine no reason to prefer your page and gives each marketplace’s own ranking nothing specific to match. Generate once, then rewrite for each place it goes.",
  },
  {
    icon: "fa-credit-card",
    title: "Bullets that repeat the title",
    body: "A buyer reads the title and then the bullets, in that order. Bullets that restate the title waste the only few lines a marketplace shows above the fold. Use them for what the title had no room for: compatibility, what is in the box, the measurement that decides fit.",
  },
  {
    icon: "fa-chart-pie",
    title: "Writing for the algorithm, not the return rate",
    body: "A keyword-stuffed listing that converts can still be a loss, because the copy promised a fit, a size or a material the product does not have. Every line you cannot verify is a future refund, a negative review and, on a marketplace, a performance flag against the account.",
  },
];

const nextCards = [
  {
    img: "/images/tpd-template.webp",
    alt: "Notepad and pens laid out for drafting product descriptions",
    cat: "TEMPLATE",
    title: "Product description template",
    href: "/resources/templates/product-description-template/",
    body: "The brief to fill in before anyone writes: specifications, proof points, shot list and who signs it off.",
  },
  {
    img: "/images/tli-meta.webp",
    alt: "A notebook and pen open on a desk next to a laptop, used for drafting page descriptions",
    cat: "TOOL",
    title: "Meta description generator",
    href: "/tools/meta-description-generator/",
    body: "The snippet that decides whether a ranking you already hold turns into a visit to the product page.",
  },
  {
    img: "/images/tpd-audit.webp",
    alt: "Senior strategists reviewing eCommerce performance charts during an audit session",
    cat: "FREE AUDIT",
    title: "Have us read the product pages",
    href: "/ecommerce-audit/",
    body: "Five working days across six disciplines, including which product pages lose the sale and which questions they leave unanswered.",
  },
];

const faqs: Faq[] = [
  {
    q: "How is this different from the product description template?",
    a: "The template is the brief you fill in before anyone writes: shot list, specifications, proof points, search terms and who signs it off. This tool is the step after that, turning those facts into a title, bullets and two description lengths. Use the template to brief a catalogue; use this for the page in front of you.",
  },
  {
    q: "Does it use AI?",
    a: "No. It is a set of sentence patterns with your inputs placed into them, running entirely in your browser. There is no API key, no usage limit and nothing is sent anywhere. It is also why it cannot write a claim you did not type, which is the usual failure of AI-written product copy.",
  },
  {
    q: "How long should a product description be?",
    a: "Long enough to answer the questions that cause returns, which in most categories means 80 to 200 words plus a specification list. Length is not a ranking factor. An unanswered question about fit, material or compatibility is what costs you the sale.",
  },
  {
    q: "Can I use the output on a marketplace and on my own store?",
    a: "Generate once and then rewrite for each. Identical copy in both places helps neither, and marketplaces have their own rules on formatting, claims and contact details. In practice the bullets usually transfer unchanged and the description rarely does.",
  },
  {
    q: "Why are there no premium or luxury tone options?",
    a: "Because a register is a sentence shape and a tone is usually a set of adjectives. Adding premium or luxury would mean inserting claims about the product that you never made, which is the thing this tool exists to avoid. Write the claim in the features box and it will be used.",
  },
  {
    q: "What about specification tables and structured data?",
    a: "Neither is generated here. A specification table belongs in your product data rather than in prose, and Product structured data should be built from the same fields your store already holds, so the two can never disagree. The copy here is the part a buyer reads, not the part a crawler parses.",
  },
];

export default function ProductDescriptionGeneratorPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="tpd-page tpd-hero" id="tpd-hero">
        <div className="container">
          <p className="tpd-crumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/resources/">Resources</Link>{" "}
            <span aria-hidden="true">›</span>{" "}
            <Link href="/tools/">Tools</Link> <span aria-hidden="true">›</span>{" "}
            <span>Product description generator</span>
          </p>
          <div className="tpd-hero-pills">
            <span className="tpd-hero-pill">Generator</span>
            <span className="tpd-hero-pill">Content</span>
          </div>
          <h1>Product Description Generator</h1>
          <p className="tpd-hero-intro">
            Most product copy tools invent the facts. This one cannot. Give it
            the product name, the type, the specification and your own feature
            lines, and it returns a listing title measured against the
            marketplace you are selling on, up to five bullet points, and two
            description lengths. If a claim is not in what you typed, it will
            not appear in the output.
          </p>
          <div className="tpd-stats">
            {heroStats.map((s) => (
              <div className="tpd-stat" key={s.label}>
                <p className="tpd-stat-label">{s.label}</p>
                <p className="tpd-stat-value">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="tpd-hero-btns">
            <Link href="#pd-gen" className="tpd-btn">
              <i className="fa-solid fa-calculator" aria-hidden="true" /> Go to
              the generator
            </Link>
            <Link href="/tools/" className="tpd-btn-outline">
              All tools <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tpd-hero-img">
            <Image
              src="/images/tli-product.webp"
              alt="Merchant photographing a product for an online store product page"
              width={1920}
              height={1280}
            />
            <p className="tpd-hero-summary">
              Ten fields, four outputs, and a character count on the title
              against Amazon, Etsy, eBay or your own store.
            </p>
          </div>
        </div>
      </section>

      {/* §2 The generator */}
      <section className="section tpd-page tpd-generator" id="pd-gen">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The generator" }}
            h2="A title, bullet points and two description lengths from facts you can defend"
            lead="Fill in what you can verify from the product sheet and leave the rest blank. The features box takes one line per claim, up to five, and those lines become the bullet points word for word and the sentences of the description in the order you wrote them. The register setting changes sentence shape, never substance."
          />
          <Generator />
        </div>
      </section>

      {/* §3 Reading it */}
      <section className="section tpd-page tpd-reading" id="tpd-reading">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-book-open", text: "Reading it" }}
            h2="The title is where the character limit actually bites"
          />
          <div className="tpd-split">
            <div className="tpd-split-text">
              <p>
                Amazon tightened product titles to 75 characters from 27 July
                2026 and now rewrites over-length titles with its own systems
                rather than rejecting the listing, which means a title you did
                not write can end up on your own product page.
              </p>
              <p>
                Etsy allows up to 140 characters and eBay 80, with an optional
                paid subtitle of 55 more. Your own store has no limit at all,
                but Google truncates the title in search results at roughly 70
                characters, so that is the working number for a page you
                control.
              </p>
              <p>
                The tool measures the title against whichever of those you
                choose and trims at a word boundary rather than mid-word. If it
                has to trim, the fix is a shorter product name or type rather
                than a shorter keyword: the words a buyer actually types are
                the ones that need to survive the cut.
              </p>
              <ul className="tpd-lines">
                <li>
                  Front-load the words a buyer would type, because the tail of
                  a long title is the part that disappears
                </li>
                <li>
                  Write every feature line as something you could defend in a
                  returns dispute
                </li>
                <li>
                  Rewrite per channel rather than pasting the same description
                  onto every marketplace
                </li>
              </ul>
            </div>
            <div className="tpd-split-img">
              <Image
                src="/images/tpd-reading.webp"
                alt="Customer reviewing a product page on a laptop next to delivered parcels"
                width={1920}
                height={1280}
              />
            </div>
          </div>
        </div>
      </section>

      {/* §4 Getting it wrong */}
      <section className="section tpd-page tpd-wrong" id="tpd-wrong">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Getting it wrong" }}
            h2="Four ways product copy loses the sale"
            lead="Each of these is common, and none of them is fixed by writing more words."
          />
          <div className="tpd-wrong-grid">
            {wrongCards.map((c) => (
              <article className="tpd-wrong-card" key={c.title}>
                <div className="tpd-wrong-head">
                  <span className="tpd-icon-tile">
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{c.title}</h3>
                </div>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <p className="tpd-closing">
            Our{" "}
            <Link href="/resources/templates/product-description-template/">
              product description template
            </Link>{" "}
            is the brief to fill in before anyone writes, and the{" "}
            <Link href="/tools/meta-description-generator/">
              meta description generator
            </Link>{" "}
            handles the snippet that gets a searcher onto the product page in
            the first place.
          </p>
        </div>
      </section>

      {/* §5 FAQ */}
      <section className="section tpd-page tpd-faq" id="tpd-faq">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: null, text: "Questions" }}
            h2="Product description FAQs"
            lead="The questions this tool usually raises."
          />
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* §6 Next */}
      <section className="section tpd-page tpd-next" id="tpd-next">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-forward", text: "Next" }}
            h2="Related tools and reading"
          />
          <div className="tpd-grid-cards">
            {nextCards.map((c) => (
              <article className="tpd-card" key={c.href}>
                <Image src={c.img} alt={c.alt} width={1920} height={1280} />
                <h4>{c.cat}</h4>
                <h3>
                  <Link href={c.href}>{c.title}</Link>
                </h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
          <div className="tpd-guides">
            <Link href="/guides/" className="tpd-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §7 Final CTA */}
      <section className="section final-cta-blue tpd-page tpd-cta" id="tpd-cta">
        <div className="container">
          <div className="tpd-head">
            <h2>Traffic to the product page, but nothing in the basket?</h2>
            <p className="tpd-lead">
              That is usually a copy and imagery problem rather than a traffic
              problem. The free audit reads the product pages against the
              questions buyers actually ask, and reports which answers are
              sitting somewhere other than the page.
            </p>
          </div>
          <div className="tpd-cta-btns">
            <Link href="/ecommerce-audit/" className="tpd-cta-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />{" "}
              Request the Free Audit
            </Link>
            <Link
              href="/book-a-strategy-call/"
              className="tpd-cta-btn-ghost"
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

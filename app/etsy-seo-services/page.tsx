import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Etsy SEO Services & Experts | Dazzle Commerce",
  description: "Done-for-you Etsy SEO service: keyword research, titles, tags, attributes and photos optimised by Etsy SEO experts, reported monthly.",
  alternates: { canonical: "https://dazzlecommerce.com/etsy-seo-services/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/etsy-seo-services/",
    siteName: "Dazzle Commerce",
    title: "Etsy SEO Services & Experts | Dazzle Commerce",
    description: "Done-for-you Etsy SEO service: keyword research, titles, tags, attributes and photos optimised by Etsy SEO experts, reported monthly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Etsy SEO Services & Experts | Dazzle Commerce",
    description: "Done-for-you Etsy SEO service: keyword research, titles, tags, attributes and photos optimised by Etsy SEO experts, reported monthly.",
  },
};

const heroChecks = [
  "Titles, all 13 tags and attributes worked as one system",
  "Photos and thumbnails tested for the click, not just the keyword",
  "Shop policies, sections and About included — Etsy ranks shops too",
];

const problems = [
  { title: "Tags that repeat the title", body: "All 13 tags spent restating words the title already matches, instead of covering occasions, recipients, materials and the other phrases buyers use for the same object.", icon: "fa-solid fa-tags" },
  { title: "Attributes left half blank", body: "Material, occasion, colour and size attributes are filters and query matching at once. Blank ones quietly remove you from searches you never knew you were missing.", icon: "fa-solid fa-filter" },
  { title: "Titles written for the maker", body: "Studio names, collection titles and poetry first, the words a buyer types somewhere near the end — if at all. Etsy reads the whole title, but buyers scan the first few words.", icon: "fa-solid fa-pen-nib" },
  { title: "Beautiful, unreadable thumbnails", body: "A moody lifestyle shot that says nothing at small size, next to competitors showing the product, its scale and its personalisation in one glance. No click, no listing quality, no rank.", icon: "fa-solid fa-image" },
  { title: "Seasonality started too late", body: "Christmas listings optimised in November, Mother's Day in the same month. Etsy demand builds weeks earlier, and listing quality needs history before the spike arrives.", icon: "fa-solid fa-calendar-days" },
  { title: "An incomplete shop underneath", body: "Thin About section, unclear policies, slow dispatch settings and unanswered messages. Shop-level trust signals are part of the ranking system, not decoration around it.", icon: "fa-solid fa-store" },
];

const services = [
  { title: "Etsy Keyword Research", body: "How buyers search your category on Etsy itself: product phrases, occasions, recipients, materials and styles, read against the shops holding the first page. Every phrase is assigned a home — title, tags, attributes or description — so listings stop competing with each other for the same search.", icon: "fa-solid fa-magnifying-glass-chart", img: "/images/tli-etsy.webp", imgW: 1920, imgH: 1280, alt: "Etsy shop data being researched for keyword opportunities" },
  { title: "Titles, Tags & Attributes", body: "Titles front-loaded with the buyer's words and still readable, all 13 tags used to widen rather than repeat, categories and attributes completed properly. Done listing by listing in revenue order, with templates so new work is listed correctly the first time.", icon: "fa-solid fa-tags", img: "/images/etsy-tile-detail.webp", imgW: 1920, imgH: 1280, alt: "Close detail of a handmade product for an Etsy listing" },
  { title: "Photos, Video & Thumbnails", body: "First images chosen and briefed for the results page, then the set behind them: scale, detail, personalisation options, packaging and the maker at work. Listing video where it answers a real question, because clicks and favourites are ranking evidence.", icon: "fa-solid fa-images", img: "/images/etsy-tile-lifestyle.webp", imgW: 1920, imgH: 1280, alt: "Lifestyle photo of handmade goods for an Etsy listing" },
  { title: "Descriptions That Sell the Making", body: "Materials, dimensions, personalisation steps, dispatch times and care — the practical answers first, then the story that justifies handmade pricing. Written in your voice, structured so a buyer on a phone finds the size before they give up.", icon: "fa-solid fa-feather", img: "/images/etsy-tile-process.webp", imgW: 1920, imgH: 1280, alt: "Maker's hands at work, showing the process behind an Etsy product" },
  { title: "Shop Structure & Trust", body: "Sections organised how buyers browse, About and policies completed, dispatch profiles and shipping settings checked against competitors, and featured listings chosen deliberately. The shop-level signals Etsy and buyers both read.", icon: "fa-solid fa-store", img: "/images/etsy-tile-banner.webp", imgW: 1920, imgH: 1280, alt: "Etsy shop banner and branding being prepared" },
  { title: "Seasonal & Ongoing Optimisation", body: "Ranges prepared ahead of the searches that matter in your category, underperforming listings diagnosed rather than endlessly renewed, and monthly reporting on views, favourites, conversion and sales by listing group.", icon: "fa-solid fa-chart-line", img: "/images/etsy-tile-scale.webp", imgW: 1920, imgH: 1280, alt: "Handmade products ready for a seasonal Etsy range" },
];

const processSteps = [
  { num: "01", title: "Shop Audit & Baseline", body: "Listings, tags, attributes, photos, policies and stats reviewed against the shops winning your searches. This baseline is what later reports are measured against." },
  { num: "02", title: "Keyword & Competitor Mapping", body: "Buyer phrases mapped to listings: what each product should be found for, where listings cannibalise each other, and which searches have no listing at all." },
  { num: "03", title: "Roadmap You Approve", body: "Listings sequenced by revenue potential and season, with sample titles and tags shown before anything changes, so the voice is agreed up front." },
  { num: "04", title: "Optimise in Rounds", body: "Titles, tags, attributes, descriptions and photo order shipped in prioritised rounds, changes logged, nothing changed everywhere at once without reason." },
  { num: "05", title: "Photos & Conversion", body: "Thumbnails and image sets briefed and tested, personalisation and sizing clarity fixed, because Etsy ranks listings that earn clicks and orders." },
  { num: "06", title: "Measure & Iterate", body: "Monthly reporting on search views, favourites, conversion and sales, what moved and what did not, feeding the next round and the seasonal calendar." },
];

const scopeGroups = [
  { title: "Listings", icon: "fa-solid fa-tags", items: ["Titles and all 13 tags", "Categories and attributes", "Materials and variations", "Personalisation clarity"] },
  { title: "Images", icon: "fa-solid fa-images", items: ["Thumbnail choice and crop", "Scale and detail shots", "Packaging and process", "Listing video where useful"] },
  { title: "Shop", icon: "fa-solid fa-store", items: ["Sections and featured items", "About and policies", "Dispatch and shipping profiles", "Announcement and story"] },
  { title: "Evidence", icon: "fa-solid fa-chart-line", items: ["Search terms from your stats", "Views, favourites, conversion", "Seasonal preparation", "Monthly reporting"] },
];

const whyUs = [
  { title: "We implement, not just advise", body: "Titles, tags, attributes and descriptions are shipped in your shop and logged. A spreadsheet of suggestions you must paste in at midnight is not a service.", icon: "fa-solid fa-screwdriver-wrench" },
  { title: "Your voice survives", body: "Handmade buyers pay for the maker. We agree sample copy first and keep the story, the materials and the honesty that justify your prices.", icon: "fa-solid fa-feather" },
  { title: "Photos treated as ranking", body: "Thumbnails earn the clicks that build listing quality. We brief and test images as seriously as keywords, because Etsy does.", icon: "fa-solid fa-camera" },
  { title: "No folklore, no shortcuts", body: "No tag tricks, no renewal superstition, no bought favourites or reviews. We work within Etsy's policies and explain the reasoning behind every change.", icon: "fa-solid fa-shield-halved" },
  { title: "Seasonal discipline", body: "Ranges are ready before demand builds, not during it. Your calendar is planned around your category's searches, not generic retail dates.", icon: "fa-solid fa-calendar-days" },
  { title: "Honest scoping", body: "If your category is saturated beyond your budget, or your own store deserves the money first, we will say so on the first call.", icon: "fa-solid fa-handshake" },
];

const scenarios = [
  { label: "PERSONALISED GIFTS · SEASONAL", title: "Great product, found too late every year", situation: "A personalised gift shop that sells well in December despite itself: listings optimised during the rush, tags missing the occasion and recipient phrases buyers actually use, dispatch settings scaring late shoppers.", approach: "Rebuild titles and tags around occasions and recipients in the quiet months, fix personalisation clarity and dispatch profiles, and have the seasonal range earning listing quality before demand spikes.", img: "/images/etsy-case-aurelia.webp", imgW: 1920, imgH: 1280, alt: "Personalised handmade gifts arranged in a studio" },
  { label: "VINTAGE SELLER · LARGE SHOP", title: "Hundreds of one-offs, inconsistent listings", situation: "A vintage shop where every item is unique and every listing was written differently. Attributes and eras are patchy, so filtered searches miss stock that collectors would gladly buy.", approach: "Templates by category and era, attributes completed systematically, and titles structured around how collectors search — maker, era, material, form — so one-offs are findable before they gather dust.", img: "/images/etsy-case-harvest.webp", imgW: 1920, imgH: 1280, alt: "Vintage and homeware pieces styled for an Etsy shop" },
  { label: "HANDMADE SKINCARE · CROWDED CATEGORY", title: "Beautiful brand, invisible for the problem", situation: "A small-batch skincare maker ranking for her own name while competitors own the ingredient, skin-type and gift-set searches. Photos are lovely and say nothing at thumbnail size.", approach: "Keyword mapping by ingredient and concern, thumbnails rebuilt for clarity, descriptions that answer skin-type and usage questions, and gift sets given listings of their own.", img: "/images/etsy-case-grooming.webp", imgW: 1920, imgH: 1280, alt: "Small-batch grooming products photographed for Etsy" },
];

const engagements = [
  { title: "Shop Audit & Roadmap", body: "A fixed-scope diagnosis with listings prioritised and sample optimisations included, if you want the plan before committing further.", icon: "fa-solid fa-magnifying-glass-chart", items: ["Full shop and listing audit", "Prioritised roadmap", "Walkthrough call"] },
  { title: "Ongoing Etsy SEO", body: "The usual engagement: listings optimised in monthly rounds, seasonal preparation included, reported against your baseline.", icon: "fa-solid fa-arrows-rotate", items: ["Implementation included", "Seasonal calendar", "Monthly reporting"] },
  { title: "Inside Shop Management", body: "SEO with listings, messages, ads and operations run together when you want the shop handled while you make.", icon: "fa-solid fa-layer-group", items: ["One team for the shop", "One roadmap, one report", "Ads and SEO aligned"] },
];

const faqs = [
  { q: "How does Etsy search actually work?", a: "In two broad stages: query matching, where titles, tags, categories and attributes decide whether a listing is relevant, then ranking, where listing quality — clicks, favourites and orders — shop signals, dispatch, shipping and recency all play a part. That is why keywords alone never hold a position, and why we work on photos, policies and conversion alongside the fields." },
  { q: "Do all 13 tags really matter?", a: "Yes, because each tag is a chance to match a phrase your title cannot carry: occasions, recipients, materials, styles and synonyms. The common waste is repeating the title word for word. We use tags to widen a listing's reach with phrases buyers genuinely use, not single words or hopeful stuffing." },
  { q: "Will changing titles hurt listings that already sell?", a: "It can if done carelessly, which is why we work in rounds, log every change and treat proven sellers conservatively — widening tags and attributes before touching a title that earns. Underperforming listings get bolder treatment. Anyone who rewrites a whole shop overnight without a baseline is gambling with your income." },
  { q: "How long does Etsy SEO take to show results?", a: "Search views can move within weeks of fixing tags and attributes; conversion and sales follow as listing quality accumulates, and seasonal categories judge you by the season. We agree a baseline from your shop stats and report monthly, including what did not work, rather than promising a first page by a date." },
  { q: "Do I still need Etsy Ads?", a: "Not necessarily, and never as a substitute for listings that convert. Ads amplify what is already working and their search data is useful evidence; spent on weak thumbnails and unclear personalisation, they mostly buy expensive lessons. We will tell you plainly whether your shop is ready for ad spend." },
  { q: "Can you keep my shop sounding like me?", a: "That is a requirement, not a favour. We agree sample titles and descriptions before rolling anything out, keep your story and materials language, and put the buyer's words where search and scanning need them. Handmade pricing depends on trust, and keyword soup destroys it." },
  { q: "What does an Etsy SEO service cost?", a: "It depends on listing count, category competition and whether photography briefs and seasonal work are in scope, so we quote after the audit. Our pricing page explains how engagements are scoped, and the audit-first option exists if you want the diagnosis before a retainer." },
  { q: "Should I just follow your free guide instead?", a: "If you have the time and a small shop, honestly, yes — the guide covers the method. The service exists for shops where the listing count, seasonality or your making schedule means optimisation keeps not happening. Many clients read the guide first, which makes the work together better." },
];

/**
 * Service + breadcrumb + FAQ structured data, inline because the
 * sitewide StructuredData component only covers platform slugs and
 * FaqAccordion only emits FAQPage on those pages — so nothing here
 * duplicates. No phone, address, prices, ratings or partner claims.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/etsy-seo-services/#service",
      name: "Etsy SEO Services",
      serviceType: "Etsy search engine optimisation",
      url: "https://dazzlecommerce.com/etsy-seo-services/",
      description: "Done-for-you Etsy SEO service: keyword research, titles, tags, attributes and photos optimised by Etsy SEO experts, reported monthly.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Etsy SEO Services", item: "https://dazzlecommerce.com/etsy-seo-services/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function EtsySeoServicesPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero etsseo-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-magnifying-glass">Etsy SEO Services</Pill>
              <h1>Etsy SEO Services, Done For You</h1>
              <p className="lead">An Etsy SEO expert team that researches how buyers actually search for handmade, vintage and personalised work, then rebuilds your titles, tags, attributes and photos around it — implemented in your shop, not handed back as homework.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row etsseo-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Get an Etsy SEO review</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/etsy-hero.webp" alt="Maker's studio products being prepared for Etsy SEO services" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section etsseo-page">
        <div className="container">
          <div className="etsseo-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Done For You, Not DIY</Pill>
              <h2 className="etsseo-intro-h2">An Etsy SEO service for makers who would rather make</h2>
              <p className="etsseo-intro-p">Etsy search rewards a very particular combination: query matching in titles, tags, categories and attributes, then listing quality proven by clicks, favourites and orders, with shop-level signals — policies, dispatch reliability, reviews and completeness — underneath. Most shops we audit have done the visible third of that work. Titles carry a keyword or two, tags repeat the title instead of widening it, attributes sit half blank, and the thumbnail was chosen because it is the prettiest photo rather than the clearest one at postage-stamp size in a crowded results page.</p>
              <p className="etsseo-intro-p">This page is the done-for-you version. If you want to learn the method and do it yourself, our <Link href="/guides/etsy-seo/">Etsy SEO guide</Link> explains it in full, free. Sellers come to the service when the shop has outgrown evenings-and-weekends optimisation: dozens or hundreds of listings, seasonal ranges that must be ready before the search spike, and competitors who clearly treat Etsy as a channel rather than a hobby. An Etsy SEO expert's real value is sequencing — which listings, which searches, in what order — not knowing a secret tag trick, because there isn't one.</p>
              <p className="etsseo-intro-p">Etsy also rarely sits alone. Shops that grow usually add their own store or another marketplace, so the work is planned inside our <Link href="/marketplace-seo/">marketplace SEO</Link> practice and, when you want the whole shop run, our <Link href="/etsy-shop-management/">Etsy shop management</Link> service. Your voice stays yours throughout: handmade buyers are buying the maker as much as the object, and copy that reads like a keyword tool loses exactly the customers Etsy is best at delivering.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/etsy-tile-hero.webp" alt="Handmade products styled for an Etsy shop listing" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Etsy shops stall in search</h2>
          <p className="lead">The patterns we find in audit after audit. Rarely effort — usually the invisible fields and the thumbnail.</p>
          <div className="etsseo-grid">
            {problems.map((it) => (
              <article className="etsseo-card etsseo-iconbox-card" key={it.title}>
                <span className="etsseo-icon-tile etsseo-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>Our Etsy SEO services</h2>
          <p className="lead">Six workstreams, scoped from a shop audit. Most shops need the first three before anything clever is worth doing.</p>
          <div className="etsseo-serv-grid">
            {services.map((it) => (
              <article className="etsseo-card etsseo-serv-card" key={it.title}>
                <Image className="etsseo-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="etsseo-serv-head">
                  <span className="etsseo-icon-tile etsseo-tile-blue etsseo-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="etsseo-serv-close">SEO compounds fastest when the shop behind it is run well — see <Link href="/etsy-shop-management/">Etsy shop management</Link> — and when Etsy sits deliberately alongside <Link href="/ebay-listing-services/">eBay</Link> or your own store's <Link href="/ecommerce-seo/">eCommerce SEO</Link>.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How an Etsy SEO engagement runs</h2>
          <p className="lead">Six stages, with implementation inside the engagement and your voice protected throughout.</p>
          <div className="etsseo-process-grid">
            {processSteps.map((it) => (
              <article className="etsseo-card etsseo-step-card" key={it.num}>
                <span className="etsseo-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What we actually optimise in your shop</h2>
          <p className="lead">Concrete fields in your Etsy dashboard, plus the photos and policies around them.</p>
          <div className="etsseo-scope-grid">
            {scopeGroups.map((g) => (
              <article className="etsseo-card etsseo-scope-card" key={g.title}>
                <div className="etsseo-scope-head">
                  <span className="etsseo-icon-tile etsseo-tile-blue etsseo-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why use an Etsy SEO expert team</h2>
          <p className="lead">Because Etsy is its own engine with its own buyers. Generic SEO habits — and tag-stuffing folklore — actively hurt here.</p>
          <div className="etsseo-why-grid">
            {whyUs.map((it) => (
              <article className="etsseo-card etsseo-iconbox-card" key={it.title}>
                <span className="etsseo-icon-tile etsseo-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="etsseo-proof-grid">
            {scenarios.map((c) => (
              <article className="etsseo-card etsseo-case-card" key={c.title}>
                <Image className="etsseo-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="etsseo-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="etsseo-case-label">THE SITUATION</h6>
                <p className="etsseo-case-problem">{c.situation}</p>
                <h6 className="etsseo-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="etsseo-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="etsseo-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own business, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by listing count, category competitiveness and season. No price is quoted here because a number without seeing the shop would be invented.</p>
          <div className="etsseo-grid">
            {engagements.map((e) => (
              <article className="etsseo-card etsseo-iconbox-card" key={e.title}>
                <span className="etsseo-icon-tile etsseo-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="etsseo-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the business</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section etsseo-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Etsy SEO FAQs</h2>
          <p className="lead">Eight questions sellers ask before handing Etsy SEO to an expert.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="etsseo-faq-guide">Prefer to read first? Our <Link href="/guides/etsy-seo/">Etsy SEO guide</Link> covers the method in depth, and <Link href="/faqs/">the full FAQ page</Link> answers general agency questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue etsseo-page etsseo-cta">
        <div className="container">
          <h2>Find out what is capping your Etsy shop in search</h2>
          <p className="lead">Book a strategy call and we will look at your listings, tags, photos and the shops winning your searches — then tell you plainly what we would fix first, and whether the service or the free guide is your better next step.</p>
          <div className="btn-row etsseo-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

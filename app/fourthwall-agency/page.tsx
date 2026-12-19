import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Fourthwall Agency | Fourthwall Creator Merch & Shop Growth",
  description: "Fourthwall agency for YouTubers and creators: merch design, print-on-demand and digital shops, drops, memberships and email — with honest revenue-share and IP.",
  alternates: { canonical: "https://dazzlecommerce.com/fourthwall-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/fourthwall-agency/", siteName: "Dazzle Commerce",
    title: "Fourthwall Agency | Fourthwall Creator Merch & Shop Growth", description: "Fourthwall agency for YouTubers and creators: merch design, print-on-demand and digital shops, drops, memberships and email — with honest revenue-share and IP.",
  },
  twitter: {
    card: "summary_large_image", title: "Fourthwall Agency | Fourthwall Creator Merch & Shop Growth", description: "Fourthwall agency for YouTubers and creators: merch design, print-on-demand and digital shops, drops, memberships and email — with honest revenue-share and IP.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Fourthwall, and who is it for?", a: "Fourthwall is a creator commerce platform built around merchandise shops, print-on-demand products, digital offers, memberships and audience support tools, aimed especially at YouTubers, streamers and social creators. It handles much of the production and fulfilment machinery so a creator can sell without holding stock. The audience, though, is entirely yours to bring." },
  { q: "How much does Fourthwall cost in general?", a: "Generally little or nothing upfront, with the platform and production partners taking their share through product costs, revenue share or fees that vary by product and feature, plus payment costs where they apply. No upfront cost is not no cost: we model what you actually keep per item, after production, shipping and returns, before a drop is priced." },
  { q: "Do I need a big YouTube channel?", a: "You need an audience that trusts you, not a particular subscriber count. A small, devoted community often outsells a large passive one, and a shop cannot manufacture demand that content has not earned. We size drops to real engagement and will tell you if a list and a smaller test should come first." },
  { q: "Who owns the designs and the brand?", a: "Your channel brand and original designs should remain yours, subject to the platform terms you accept — which we read before launch, not after a dispute. We also check the other direction: game art, film stills, logos, fonts and fan art you do not have rights to sell. Merch built on someone else’s IP is a takedown and a liability, not a product line." },
  { q: "Fourthwall, Spring-style merch, or Shopify with print-on-demand?", a: "Fourthwall bundles shop, products, memberships and creator tools with minimal assembly. Older merch platforms can be narrower. Shopify plus print-on-demand apps gives deeper storefront, data and marketing control, at more cost, setup and operational responsibility. We compare what you keep per order, product quality, data access and how much operation you want." },
  { q: "How is print-on-demand quality handled?", a: "By sampling, every time. Blank, print placement, colour, sizing and wash behaviour are checked before your audience is asked for money, and delivery times are stated from real production rather than hope. Your name is on the parcel, whoever printed it." },
  { q: "What are Fourthwall’s honest limits?", a: "A bounded catalogue and design system, margins set largely by production costs you do not control, lighter SEO, merchandising and reporting than a full store, and dependence on your content cadence for every sale. For most creators that is a sensible trade — until volume makes control worth paying for." },
  { q: "Can you move us off Fourthwall later?", a: "Yes — to Shopify with print-on-demand or held stock, or to another creator platform. Designs, source files, customer data where consent and terms allow, domain and list are kept portable from day one, which is exactly why we insist on owning them." },
];

const heroStats = [
  { icon: "fa-solid fa-shirt", value: "Merch", label: "No stock held" },
  { icon: "fa-solid fa-video", value: "Creator", label: "Audience-led drops" },
  { icon: "fa-solid fa-percent", value: "Rev share", label: "Know what you keep" },
  { icon: "fa-solid fa-copyright", value: "Your IP", label: "Rights checked" },
];

const heroChecks = [
  "Drops sized to real engagement and sampled before your audience is asked for money",
  "What you keep per item modelled after production, revenue share, shipping and returns",
  "Designs, brand, domain and list kept yours — and other people’s IP kept off your products",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-shirt", title: "Logo on everything", body: "A catalogue of blanks with a logo, instead of designs a fan would wear in public." },
  { icon: "fa-solid fa-video", title: "Shop with no mentions", body: "A store launched once, then never woven into videos, streams or posts again." },
  { icon: "fa-solid fa-percent", title: "Margin discovered later", body: "Production and revenue share subtracted only after the price was announced." },
  { icon: "fa-solid fa-eye", title: "Mockups never sampled", body: "Print placement, colour and sizing learned from customer complaints." },
  { icon: "fa-solid fa-copyright", title: "IP borrowed casually", body: "Game art, stills and logos sold without rights, waiting for a takedown." },
  { icon: "fa-solid fa-truck-fast", title: "Delivery times hoped", body: "Print-on-demand timelines promised like warehouse stock." },
  { icon: "fa-solid fa-envelope", title: "No list between drops", body: "Every launch depends on the algorithm showing one post." },
  { icon: "fa-solid fa-mobile-screen", title: "Phone buyers lost", body: "Video traffic on phones meeting slow pages and unclear sizing." },
  { icon: "fa-solid fa-tags", title: "Sales that erase profit", body: "Discounts applied to margins that were thin by design." },
  { icon: "fa-solid fa-rotate-right", title: "Returns hurt twice", body: "Sizing confusion creating refunds, reships and angry comments." },
  { icon: "fa-solid fa-users", title: "Memberships unstaffed", body: "Perks promised in a launch video nobody can sustain monthly." },
  { icon: "fa-solid fa-chart-pie", title: "Creator profit unknown", body: "Gross sales celebrated, kept revenue never reported." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Fourthwall Management", href: "/ecommerce-management/", body: "Shop, products, drops, memberships and support exceptions run around your content calendar, not against it." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Fourthwall Marketing", href: "/ecommerce-marketing/", body: "Video and stream integration, launch sequences, community posts and partnerships that sell without cheapening the channel." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Fourthwall SEO", href: "/ecommerce-seo/", body: "Shop and product pages within real controls, plus search content on your own site for fans looking you up." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Retargeting and lookalike campaigns only where margins allow, judged on kept revenue rather than gross sales." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Fourthwall CRO", href: "/conversion-rate-optimization/", body: "Product pages, sizing, bundles, limited drops and price presentation tested against fan behaviour." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Drop lists, restocks, member communications and win-back, so launches stop depending on one algorithm." },
  { num: "07", icon: "fa-solid fa-code", title: "Fourthwall Configuration", href: "/ecommerce-development/", body: "Shop, domain, products, memberships, tracking and integrations inside the platform’s hosted limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Merch design, sample photography, launch video assets and product copy in your voice." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-shirt", title: "Products & Designs", img: "/images/fsh-merchandising.webp", alt: "Flat lay of apparel and accessories styled for a product shoot", items: ["Designs fans wear, not logos on blanks", "Samples checked for print, colour and fit", "Size guides written from real garments", "Rights and licences documented per design"] },
  { icon: "fa-solid fa-video", title: "Drops & Content", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", items: ["Drops timed to videos, streams and moments", "Limited runs that are actually limited", "Launch assets ready before the mention"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Support", img: "/images/fsh-returns.webp", alt: "Folded clothing packed into a box ready for delivery or return", items: ["Production and shipping exceptions followed up", "Returns and reships reviewed for patterns", "Fan support answered in your voice, fast"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Kept revenue per item, not gross sales", "Sales by video, drop and design", "List and member growth tracked"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["YouTube", "Streams", "Community", "Email"], title: "Traffic", img: "/images/tiktok-hero.webp", alt: "Smartphone mounted on a tripod for filming content", body: "Your content is the shopfront. Mentions, pinned links, community posts and a drop list, planned as one calendar." },
  { labels: ["Design", "Samples", "CRO"], title: "Conversion", img: "/images/fsh-conversion.webp", alt: "Two shoppers comparing a fashion product on a phone with a payment card in hand", body: "Designs worth wearing, sampled quality, honest sizing and delivery times that protect the trust content built." },
  { labels: ["Drops", "Members", "Email"], title: "Repeat Revenue", img: "/images/ret-unbox.webp", alt: "Hands opening a cardboard delivery box lined with tissue paper", body: "Limited drops, memberships you can sustain and a list that hears first, so fans return on purpose." },
];

const buildItemsA = [
  "New Fourthwall shop — brand, domain, products and terms read before launch",
  "Merch range designed and sampled, with sizing and delivery copy from reality",
  "Digital offers and memberships only where perks can be sustained",
  "Pricing modelled on kept revenue per item, returns included",
  "Shop linked through videos, streams, profiles and your own site",
];

const buildItemsB = [
  "Email, analytics and retargeting tracking tested end to end",
  "Design source files, rights records and list backed up outside the platform",
  "Support, returns and reship processes documented",
  "Drop calendar matched to your content cadence and energy",
  "A Shopify path kept ready if volume makes control worth it",
];

const journeyLabels = [
  "Video",
  "Drop list",
  "Shop",
  "Product",
  "Checkout",
  "Next drop",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Mentions woven into content", "Pinned and description links", "Drop list built before launch"] },
  { title: "Product", items: ["Sample photography, not only mockups", "Size guide from real garments", "Print and fabric stated plainly"] },
  { title: "Cart & Checkout", items: ["Shipping and production time honest", "Bundles fans actually want", "Phone checkout tested by buying"] },
  { title: "Delivery & After", items: ["Tracking and delay emails", "Unboxing worth posting", "Members and list hear first next time"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and drop lists", "Community tools", "Retargeting where margins allow"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and video attribution", "Kept-revenue reporting", "Drop post-mortems"] },
  { icon: "fa-solid fa-shirt", title: "Production", items: ["Print-on-demand partners", "Sampling", "Quality checks"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Fan support", "Returns and reships", "Member communications"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting exports", "Rights and design archive", "List backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Channel, audience, shop, designs, rights, margins and list. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Drops ranked by kept revenue and effort, so one good design beats twenty blanks." },
  { num: "03", title: "Build the Strategy", body: "Twelve months around your content calendar, ninety days detailed." },
  { num: "04", title: "Implement", body: "Samples approved, assets ready, mentions scripted before each drop." },
  { num: "05", title: "Measure & Optimize", body: "Kept revenue, sell-through, returns, list and member growth, per drop." },
  { num: "06", title: "Scale or Move", body: "Bigger drops, held stock or Shopify when volume justifies control." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch creator merch properly", fit: "Designs, samples, pricing and a drop list first." },
  { goal: "Sell without holding stock", fit: "Print-on-demand with quality and timelines managed." },
  { goal: "Make drops repeatable", fit: "A calendar tied to content, not panic." },
  { goal: "Add memberships sustainably", fit: "Perks you can deliver every month." },
  { goal: "Protect your IP", fit: "Rights checked both directions before anything sells." },
  { goal: "Know what you keep", fit: "Kept revenue per item, plainly reported." },
  { goal: "Reduce returns and complaints", fit: "Sizing, samples and honest delivery copy." },
  { goal: "Decide Fourthwall or Shopify", fit: "Control, margin and effort compared honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-video", title: "Creator-Native", items: [] },
  { icon: "fa-solid fa-shirt", title: "Samples First", items: [] },
  { icon: "fa-solid fa-copyright", title: "IP Careful", items: [] },
  { icon: "fa-solid fa-percent", title: "Kept-Revenue Honesty", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Over Algorithm", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Ceiling Advice", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Shops planned around videos and streams, not retail seasons alone.",
  "Nothing sells to fans that we have not held.",
  "Your rights protected, other people’s respected.",
  "Revenue share and production in every number.",
  "Drop lists you own between launches.",
  "Shopify when control pays, not before.",
  "One lead for design, shop and launches.",
  "Your brand and data, plainly accounted for.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Gaming Channel", sub: "Fourthwall — merch drops", img: "/images/fsh-insight-seo.webp", alt: "A folded teal top, cap, sunglasses and trainers on a coral background", challenge: "Logo blanks, one launch mention, and designs drifting close to game art the channel did not own.", services: "Merch redesign, rights review and drop calendar.", strategy: "Original designs fans recognise, drops tied to series finales.", execution: "Samples, size guides, drop list and scripted mentions.", result: "Illustrative outcome: fewer products, cleaner rights and drops that sell through.", metrics: [{"value": "Original", "label": "IP checked"}, {"value": "Samples", "label": "Before sales"}, {"value": "Drops", "label": "Content-timed"}] },
  { name: "Illustrative: The Live Streamer", sub: "Fourthwall — shop and memberships", img: "/images/tiktok-tile-live.webp", alt: "A camera recording a live studio session", challenge: "Membership perks promised on stream that nobody could deliver monthly.", services: "Membership redesign and retention.", strategy: "Fewer, sustainable perks; merch as the headline, members hearing first.", execution: "Tier cleanup, member email and limited colourways.", result: "Illustrative outcome: members who stay because promises are kept.", metrics: [{"value": "Perks", "label": "Sustainable"}, {"value": "Members", "label": "First access"}, {"value": "Churn", "label": "Watched monthly"}] },
  { name: "Illustrative: The Comedy Duo", sub: "Fourthwall — limited runs", img: "/images/jwl-gifting.webp", alt: "A gift box lined with white tissue paper", challenge: "Evergreen catalogue nobody felt urgency about, discounts erasing thin margins.", services: "Limited drops, pricing and email.", strategy: "Short runs around running jokes, priced on kept revenue.", execution: "Drop list, bundle offers and honest production timelines.", result: "Illustrative outcome: urgency without fake scarcity, profit known per item.", metrics: [{"value": "Limited", "label": "Really limited"}, {"value": "Kept", "label": "Revenue known"}, {"value": "List", "label": "Hears first"}] },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list check-list-blue">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function CardHead({ icon, title, href }: { icon: string; title: string; href?: string }) {
  return (
    <div className="ftw-card-head">
      <span className="ftw-tile ftw-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function FourthwallAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero ftw-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Fourthwall Agency</Pill>
              <h1>A Fourthwall Agency for Creators Selling Merch</h1>
              <p className="lead">Shop setup, merch design, drops, memberships and marketing for Fourthwall creators — print-on-demand and digital offers sold to an audience your content earned, with revenue share, quality and IP handled honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row ftw-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fourthwall audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ftw-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-acquisition.webp"
                  alt="Creator filming a fashion video on a camera"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="ftw-hero-stats">
                {heroStats.map((s) => (
                  <div className="ftw-hero-stat" key={s.label}>
                    <span className="ftw-hero-stat-icon">
                      <i className={s.icon} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The Problem */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Fourthwall challenges we solve</h2>
            <p className="lead">Fourthwall removes stock and fulfilment headaches. It does not design merch fans want, mention your shop in videos, check your rights or tell you what you keep. Those are the problems we are hired for.</p>
          </div>
          <div className="ftw-prob-grid">
            {problems.map((p) => (
              <article className="ftw-prob-card" key={p.title}>
                <span className="ftw-tile ftw-tile-orange ftw-tile-lg">
                  <i className={p.icon} aria-hidden="true" />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do — Services */}
      <section className="section section-soft ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Fourthwall services</h2>
            <p className="lead">Eight services across the creator shop. Each links to the specialist page; this page is about how they behave when content is the shopfront.</p>
          </div>
          <div className="ftw-services-grid">
            {services.map((s) => (
              <article className="ftw-service-card" key={s.num}>
                <p className="ftw-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ftw-closing">Comparing routes? See <Link href="/youtube-shopping-management/">YouTube Shopping</Link>, <Link href="/spreadshop-seller-management/">Spreadshop</Link>, <Link href="/shopify-agency/">Shopify</Link> or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Fourthwall shop management</h2>
            <p className="lead">Designs, samples, drops, members and fan support — run around your content calendar, documented weekly.</p>
          </div>
          <div className="ftw-ops-grid">
            {opsCards.map((c) => (
              <article className="ftw-ops-card" key={c.title}>
                <Image
                  className="ftw-card-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ftw-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, sized for creators and their managers.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Fourthwall marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. There is no shop footfall without your content, trust is spent or earned at delivery, and drops must bring fans back.</p>
          </div>
          <div className="ftw-lanes-grid">
            {lanes.map((lane) => (
              <article className="ftw-lane-card" key={lane.title}>
                <Image
                  className="ftw-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="ftw-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="ftw-lane-label-item">
                      <h4 className="ftw-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right ftw-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down ftw-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="ftw-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Fourthwall setup &amp; configuration</h2>
            <p className="lead">Hosted and bounded: a set catalogue, limited design control, production partners you do not run. We configure what exists well and keep brand, files and list portable.</p>
          </div>
          <Image
            className="ftw-build-img"
            src="/images/ecommerce-creative-content-hero.webp"
            alt="Photographer setting up studio lighting for product photography"
            width={1920}
            height={960}
          />
          <p className="ftw-build-intro">Ten areas we work in on Fourthwall. Rights, samples and kept revenue come first, because a drop that infringes or disappoints costs more than it makes.</p>
          <div className="ftw-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="ftw-closing">Where custom work belongs — your own site and tracking — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section ftw-page ftw-navy">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Fourthwall CRO &amp; fan experience</h2>
            <p className="lead">Every step leaks in creator ways: a mention with no link, mockups nobody sampled, sizing guessed, production times promised like stock. We measure kept revenue and returns, not hype.</p>
          </div>
          <div className="ftw-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="ftw-journey-item">
                <h4 className="ftw-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right ftw-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="ftw-conv-grid">
            {conversionCards.map((c) => (
              <article className="ftw-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list ftw-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ftw-closing ftw-closing-navy">Checkout control is bounded, which makes design, sizing and honest timelines before it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Fourthwall integrations &amp; tools</h2>
            <p className="lead">The platform bundles the machinery, so email, analytics, sampling and rights discipline are where value is added.</p>
          </div>
          <div className="ftw-stack-grid">
            {stackCards.map((c) => (
              <article className="ftw-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="ftw-closing">Every engagement starts with an audit of shop, designs, rights, email and tracking — including whether you can actually export what you think you own.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Fourthwall growth process</h2>
            <p className="lead">Six steps. Kept revenue and fan trust sit at the front, because gross sales that anger an audience are expensive.</p>
          </div>
          <div className="ftw-steps-grid">
            {steps.map((s) => (
              <article className="ftw-step-card" key={s.num}>
                <p className="ftw-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="ftw-closing">The constraint is as often content cadence and design as the shop. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Fourthwall services by creator goal</h2>
            <p className="lead">Start from the outcome you need this quarter — one drop done properly beats a permanent catalogue nobody mentions.</p>
          </div>
          <div className="ftw-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`ftw-compare-row${i % 2 === 1 ? " ftw-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Fourthwall agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with samples and rights.</p>
          </div>
          <div className="ftw-why-grid">
            {whyUs.map((w, i) => (
              <article className="ftw-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Fourthwall results &amp; case studies</h2>
            <p className="lead">Three illustrative creator engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="ftw-case-grid">
            {cases.map((c) => (
              <article className="ftw-case-card" key={c.name}>
                <Image
                  className="ftw-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="ftw-case-sub">{c.sub}</p>
                <div>
                  <p className="ftw-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="ftw-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="ftw-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="ftw-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="ftw-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="ftw-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="ftw-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row ftw-case-btns">
            <Link className="btn" href="/case-studies/">
              Read the full case studies
            </Link>
            <Link className="btn btn-outline" href="/portfolio/">
              See the portfolio{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="section ftw-page">
        <div className="container">
          <div className="ftw-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Fourthwall FAQs</h2>
            <p className="lead">Eight questions that come up in most Fourthwall conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section ftw-page final-cta-blue ftw-cta">
        <div className="container">
          <h2>Find out what your merch is really keeping</h2>
          <p className="lead">Book a Fourthwall audit. We will review designs, rights, samples, kept revenue, drops, memberships and your list, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row ftw-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Fourthwall audit
            </Link>
            <Link
              className="btn"
              href="/pricing/"
              style={{ background: "transparent", borderColor: "#fff" }}
            >
              See pricing and packages{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

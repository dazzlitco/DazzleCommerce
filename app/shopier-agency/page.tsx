import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Shopier Agency | Turkish Social Selling and Growth",
  description: "Shopier agency in Türkiye: Instagram product links, card and taksit payments, cargo, KDV and e-arsiv flow, WhatsApp retention and growth.",
  alternates: { canonical: "https://dazzlecommerce.com/shopier-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/shopier-agency/", siteName: "Dazzle Commerce",
    title: "Shopier Agency | Turkish Social Selling and Growth", description: "Shopier agency in Türkiye: Instagram product links, card and taksit payments, cargo, KDV and e-arsiv flow, WhatsApp retention and growth.",
  },
  twitter: {
    card: "summary_large_image", title: "Shopier Agency | Turkish Social Selling and Growth", description: "Shopier agency in Türkiye: Instagram product links, card and taksit payments, cargo, KDV and e-arsiv flow, WhatsApp retention and growth.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start selling with Shopier?", a: "Open the account, verify identity and tax status, add products in Turkish, set cargo and return terms, then put the Shopier link where your audience already is — Instagram bio, TikTok, WhatsApp. It is a payment and product link for social sellers, not a marketplace that finds buyers." },
  { q: "What does Shopier cost in general?", a: "Generally transaction-based charges under current terms rather than a heavy store subscription, plus cargo, packaging, returns, invoicing and your taxes. Instalments, campaign discounts and lira price changes belong in the same calculation." },
  { q: "Do I need a company, KDV and invoices?", a: "Regular trading in Türkiye brings tax registration, KDV, e-fatura or e-arşiv and consumer-law duties, whether you began as a şahıs işletmesi or a company. Take a muhasebeci's advice; a Shopier link does not make sales informal." },
  { q: "Does Shopier bring customers?", a: "No. Trendyol and Hepsiburada rent demand at marketplace commission. Shopier converts the audience your content, ads and WhatsApp already created, and lets you keep the customer relationship." },
  { q: "How do cargo and returns work?", a: "You set the promise and live with it: Aras, Yurtiçi, MNG or another carrier, dispatch days, who pays for returns, and distance-selling rights in Turkish. Cargo cost in an inflationary economy needs monthly review." },
  { q: "Can buyers pay by instalment?", a: "Card and taksit options depend on Shopier's current payment arrangements and product rules. We verify what your category may offer before advertising instalments." },
  { q: "Shopier or Trendyol?", a: "Trendyol for discovery and volume at commission and campaign pressure; Shopier for your own audience, margin and customer data. Many Turkish brands use the marketplace as a billboard and the link as the till." },
  { q: "When should we move to İkas, Ticimax or Shopify?", a: "When catalogue, SEO, campaigns, staff roles or integrations outgrow a link. We keep products, customers and content exportable so graduation is planned, not painful." },
];

const heroStats = [
  { icon: "fa-solid fa-link", value: "Link in bio", label: "Card checkout" },
  { icon: "fa-solid fa-credit-card", value: "Taksit", label: "Instalments" },
  { icon: "fa-solid fa-truck-fast", value: "Kargo", label: "Clear charges" },
  { icon: "fa-solid fa-store", value: "Your following", label: "Your traffic" },
];

const heroChecks = [
  "Tax reality first: registration, KDV, e-arşiv and mesafeli satış terms with your muhasebeci",
  "Instagram and TikTok content connected to stock, cargo and a link that converts in Turkish",
  "Lira pricing reviewed against cargo, commission and returns as costs move",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Direct-message selling", body: "Prices by chat, IBAN screenshots, stock in someone's head." },
  { icon: "fa-solid fa-credit-card", title: "Commission unpriced", body: "Platform and payment costs discovered in the payout." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A shop link launched as if Shopier supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Cargo charges as surprise", body: "Shipping revealed late, orders abandoned or refused." },
  { icon: "fa-solid fa-money-bill-wave", title: "KDV and invoices ignored", body: "Income treated as invisible until it very much is not." },
  { icon: "fa-solid fa-file-invoice", title: "Sizes sold twice", body: "Stories selling stock the link already sold." },
  { icon: "fa-solid fa-comments", title: "No customer list", body: "Followers rented from Instagram, buyers recorded nowhere." },
  { icon: "fa-solid fa-store", title: "Returns improvised", body: "Consumer rights negotiated angrily in direct messages." },
  { icon: "fa-solid fa-mobile-screen", title: "Catalogue as camera roll", body: "Products without sizes, materials or delivery promises." },
  { icon: "fa-solid fa-layer-group", title: "Instalments unexplained", body: "Taksit available, never mentioned where it would convert." },
  { icon: "fa-solid fa-chart-pie", title: "Brand trapped in a link", body: "No SEO, no domain, no store to grow into." },
  { icon: "fa-solid fa-percent", title: "Payout timing unplanned", body: "Stock bought before the money actually arrives." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Shopier Setup", href: "/ecommerce-management/", body: "Account, products, cargo, return terms and legal pages in Turkish." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Social Selling System", href: "/ecommerce-marketing/", body: "Instagram, TikTok and WhatsApp content tied to stock and dispatch capacity." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Product Link Conversion", href: "/ecommerce-seo/", body: "Photographs, size detail, taksit clarity and cargo cost on one phone screen." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Cargo and Returns Design", href: "/ecommerce-ppc/", body: "Aras, Yurtiçi or MNG choices, dispatch days and return economics." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "KDV and Invoice Flow", href: "/conversion-rate-optimization/", body: "E-fatura or e-arşiv process connected to your accountant." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Ads to a Link", href: "/email-retention-marketing/", body: "Meta and TikTok campaigns judged on delivered orders, with tracking limits named honestly." },
  { num: "07", icon: "fa-solid fa-code", title: "Trendyol Coordination", href: "/ecommerce-development/", body: "Marketplace discovery beside your own margin, without stock lies." },
  { num: "08", icon: "fa-solid fa-camera", title: "Graduation Planning", href: "/ecommerce-creative-content/", body: "İkas, Ticimax or Shopify when catalogue and SEO needs outgrow Shopier." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Products Behind the Link", img: "/images/ecommerce-web-design-category-template.webp", alt: "Turkish product link open on a phone", items: ["Sizes, fabric and contents clear", "Stock matched to content calendar", "Sold-out items retired fast", "Lira prices reviewed monthly"] },
  { icon: "fa-solid fa-credit-card", title: "Card and Taksit", img: "/images/conversion-rate-optimization-hero.webp", alt: "Mobile card payment screen in Turkish", items: ["Instalments only where rules allow", "Payment failures followed up", "Refunds tracked to the bank"] },
  { icon: "fa-solid fa-truck-fast", title: "Cargo Across Türkiye", img: "/images/ret-unbox.webp", alt: "Parcels labelled for a Turkish cargo branch", items: ["Istanbul and Anatolia promises separated", "Dispatch days staffed", "Returns graded and restocked"] },
  { icon: "fa-solid fa-chart-column", title: "Lira Kept", img: "/images/tlm-dashboard.webp", alt: "Notebook of cargo commission and returns", items: ["Margin after cargo and KDV", "Repeat buyers from WhatsApp", "Content that actually sold"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Instagram", "TikTok", "WhatsApp", "Ads"], title: "Audience Before Algorithm", img: "/images/ecommerce-seo-hero.webp", alt: "Turkish creator content beside packaged products", body: "Shopier converts attention you already earned. Reels, lives, WhatsApp lists and careful ads bring buyers; the link must be ready when a video moves." },
  { labels: ["Photo", "Taksit", "Cargo"], title: "One Screen to Decide", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Product link showing price and cargo terms", body: "Real photographs, size truth, instalments and cargo cost without sending buyers back to DMs." },
  { labels: ["WhatsApp", "Email", "Drops"], title: "Repeat Without Trendyol", img: "/images/ret-email.webp", alt: "Repeat customer message and new collection parcel", body: "Lists you own, collection drops and bayram calendars, so every sale is not bought from a marketplace." },
];

const buildItemsA = [
  "Tax status, KDV and invoice flow agreed with your muhasebeci",
  "Products photographed and described in Turkish",
  "Cargo carrier, dispatch days and return payer decided",
  "Mesafeli satış, KVKK and return texts prepared properly",
  "Bio, highlights and WhatsApp catalogue pointed at the link",
];

const buildItemsB = [
  "Test order, refund and return completed",
  "Ad tracking limits understood before spend",
  "Stock routine for viral products",
  "Trendyol prices and stock coordinated",
  "Export plan for İkas, Ticimax or Shopify later",
];

const journeyLabels = [
  "Reel or live",
  "Bio link",
  "Card or taksit",
  "Cargo",
  "Delivery",
  "WhatsApp repeat",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Content in Turkish, sized to stock", "Lives with products ready to ship", "WhatsApp list captured"] },
  { title: "Product Link", items: ["Price, cargo and taksit visible", "Size and fabric without DM archaeology", "Real dispatch day"] },
  { title: "Payment", items: ["Card flow tested on phones", "Instalment rules respected", "Failure help in Turkish"] },
  { title: "After Cargo", items: ["Tracking sent proactively", "Exchange before refund", "Bayram and drop repeats"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["Cards and taksit where allowed", "Refund tracking", "Commission reconciliation"] },
  { icon: "fa-solid fa-truck-fast", title: "Cargo", items: ["Aras, Yurtiçi or MNG", "Branch drop-off routine", "Return labels and grading"] },
  { icon: "fa-solid fa-file-invoice", title: "Tax", items: ["E-fatura or e-arşiv", "KDV reports for your muhasebeci", "Stock records"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email lists", "Meta and TikTok ads", "Reviews and user content"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Lira margin by product", "Cargo cost movement", "Exports you own"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Tax and Margin Check", body: "Registration, KDV, cargo and commission in one lira number." },
  { num: "02", title: "Link Build", body: "Products, legal texts and cargo promises in Turkish." },
  { num: "03", title: "Content System", body: "Reels and lives tied to stock you can dispatch." },
  { num: "04", title: "Test the Chain", body: "Order, cargo, return and invoice before ads." },
  { num: "05", title: "Trade the Calendar", body: "Bayram, school, 11.11 and payday rhythms." },
  { num: "06", title: "Graduate When Ready", body: "Full store when SEO and catalogue demand it." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Sell from Instagram properly", fit: "Stock, cargo and payments behind the bio link." },
  { goal: "Stop DM order chaos", fit: "One link, one stock truth, invoices attached." },
  { goal: "Price in moving lira", fit: "Monthly cargo, KDV and commission review." },
  { goal: "Use Trendyol without dependence", fit: "Discovery there, customers and margin at home." },
  { goal: "Survive a viral product", fit: "Stock limits and dispatch honesty." },
  { goal: "Prepare for bayram", fit: "Cargo cut-offs and gift stock early." },
  { goal: "Build a WhatsApp list", fit: "Repeat drops without marketplace commission." },
  { goal: "Move to a full store", fit: "İkas, Ticimax or Shopify planned with exports." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Tax Before Traffic", items: [] },
  { icon: "fa-solid fa-store", title: "Cargo Realism", items: [] },
  { icon: "fa-solid fa-percent", title: "Turkish Content", items: [] },
  { icon: "fa-solid fa-envelope", title: "Lira Maths", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Stock Behind Virality", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Marketplace Balance", items: [] },
  { icon: "fa-solid fa-people-group", title: "List Ownership", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Graduation Plan", items: [] },
];

const whyUsBodies = [
  "KDV and e-arşiv with your muhasebeci first.",
  "Istanbul and Anatolia get honest promises.",
  "Copy and support buyers actually read.",
  "Commission, cargo and returns reviewed monthly.",
  "No live selling of products you cannot dispatch.",
  "Trendyol as billboard, link as till.",
  "WhatsApp customers in your name.",
  "İkas or Shopify when the link gets small.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Istanbul Boutique", sub: "Shopier — Instagram to checkout", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "Direct-message orders, IBAN screenshots, sizes sold twice.", services: "Shop setup, stock and content.", strategy: "A real link behind stories that already sold.", execution: "Taksit mentioned, kargo clear, dispatch discipline.", result: "Illustrative outcome: the following finally meeting a checkout.", metrics: [{"value": "Checkout", "label": "Real"}, {"value": "Stock", "label": "One truth"}, {"value": "Kargo", "label": "Clear"}] },
  { name: "Illustrative: The Anatolian Maker", sub: "Shopier — handmade social selling", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Beautiful products, commission unpriced, KDV unconsidered.", services: "Pricing, invoicing setup and ads.", strategy: "Net-payout pricing and an accountant-approved structure.", execution: "Catalogue copy with materials and delivery promises.", result: "Illustrative outcome: craft priced like a business.", metrics: [{"value": "Pricing", "label": "Net first"}, {"value": "KDV", "label": "Handled"}, {"value": "Catalogue", "label": "Clear"}] },
  { name: "Illustrative: The Label Outgrowing Its Link", sub: "Shopier — then the full store", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", challenge: "Brand demand, no SEO, no domain, data trapped.", services: "Audit, list building and migration plan.", strategy: "Keep the link selling while the store is built properly.", execution: "Customers and products prepared to travel.", result: "Illustrative outcome: graduation without losing the following.", metrics: [{"value": "List", "label": "Owned"}, {"value": "Store", "label": "Planned"}, {"value": "Move", "label": "Clean"}] },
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
    <div className="sop-card-head">
      <span className="sop-tile sop-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function ShopierAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero sop-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Shopier Agency</Pill>
              <h1>A Shopier Agency for Turkish Social Sellers Who Want a System</h1>
              <p className="lead">Shopier agency work for Instagram and TikTok sellers in Türkiye: a product link with card and taksit payments, cargo promises from Istanbul to Anatolia, KDV and e-arşiv handled with your muhasebeci, and content tied to stock you can actually dispatch. Shopier is the till for your audience — not Trendyol, and not yet a full store.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row sop-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopier audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="sop-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/fsh-acquisition.webp"
                  alt="Creator filming a fashion video on a camera"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="sop-hero-stats">
                {heroStats.map((s) => (
                  <div className="sop-hero-stat" key={s.label}>
                    <span className="sop-hero-stat-icon">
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
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>DM chaos is not a business model</h2>
            <p className="lead">Sizes sold twice, cargo priced last year, invoices remembered at tax time, a viral reel with eleven units in a drawer. Social selling breaks operationally first.</p>
          </div>
          <div className="sop-prob-grid">
            {problems.map((p) => (
              <article className="sop-prob-card" key={p.title}>
                <span className="sop-tile sop-tile-orange sop-tile-lg">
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
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Shopier services</h2>
            <p className="lead">Setup, social content, cargo, tax flow and graduation planning for Turkish sellers.</p>
          </div>
          <div className="sop-services-grid">
            {services.map((s) => (
              <article className="sop-service-card" key={s.num}>
                <p className="sop-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">Comparing routes? See <Link href="/shopify-agency/">Shopify</Link>, <Link href="/woocommerce-agency/">WooCommerce</Link> or <Link href="/ecwid-agency/">Ecwid</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Running the link each week</h2>
            <p className="lead">Stock, dispatch days, returns and lira kept, visible before the next live.</p>
          </div>
          <div className="sop-ops-grid">
            {opsCards.map((c) => (
              <article className="sop-ops-card" key={c.title}>
                <Image
                  className="sop-card-img"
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
          <p className="sop-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Audience, one screen, repeat orders</h2>
            <p className="lead">Content creates demand, the link converts it in Turkish, WhatsApp brings buyers back without commission.</p>
          </div>
          <div className="sop-lanes-grid">
            {lanes.map((lane) => (
              <article className="sop-lane-card" key={lane.title}>
                <Image
                  className="sop-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="sop-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="sop-lane-label-item">
                      <h4 className="sop-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right sop-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down sop-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Setup with Turkish paperwork</h2>
            <p className="lead">Tax status, mesafeli satış texts, KVKK, cargo and invoicing settled before ads.</p>
          </div>
          <Image
            className="sop-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="sop-build-intro">Ten areas, because a payment link still needs a business behind it.</p>
          <div className="sop-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="sop-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section sop-page sop-navy">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion on one phone screen</h2>
            <p className="lead">Price, taksit, cargo and size truth without sending buyers back into DMs.</p>
          </div>
          <div className="sop-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="sop-journey-item">
                <h4 className="sop-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right sop-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="sop-conv-grid">
            {conversionCards.map((c) => (
              <article className="sop-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list sop-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="sop-closing sop-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Cargo, invoices and lists</h2>
            <p className="lead">Aras or Yurtiçi, e-fatura, WhatsApp and honest tracking limits.</p>
          </div>
          <div className="sop-stack-grid">
            {stackCards.map((c) => (
              <article className="sop-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="sop-closing">We start by tracing an order from reel to cargo branch to invoice.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From tax check to bayram</h2>
            <p className="lead">Six stages, with margin in lira before campaign volume.</p>
          </div>
          <div className="sop-steps-grid">
            {steps.map((s) => (
              <article className="sop-step-card" key={s.num}>
                <p className="sop-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="sop-closing">Often the constraint is dispatch capacity or cargo cost, not content.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Pick the bottleneck</h2>
            <p className="lead">DM chaos, viral stock, or graduation to a store.</p>
          </div>
          <div className="sop-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`sop-compare-row${i % 2 === 1 ? " sop-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why Turkish sellers work with us</h2>
            <p className="lead">KDV discipline, cargo realism and content tied to stock.</p>
          </div>
          <div className="sop-why-grid">
            {whyUs.map((w, i) => (
              <article className="sop-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Shopier patterns</h2>
            <p className="lead">Three illustrative social sellers — examples, not invented statistics.</p>
          </div>
          <div className="sop-case-grid">
            {cases.map((c) => (
              <article className="sop-case-card" key={c.name}>
                <Image
                  className="sop-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="sop-case-sub">{c.sub}</p>
                <div>
                  <p className="sop-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="sop-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="sop-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="sop-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="sop-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="sop-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="sop-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row sop-case-btns">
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
      <section className="section sop-page">
        <div className="container">
          <div className="sop-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Shopier FAQs</h2>
            <p className="lead">Eight questions that come up in most Shopier conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section sop-page final-cta-blue sop-cta">
        <div className="container">
          <h2>What does your link keep after cargo and KDV?</h2>
          <p className="lead">Send a month of orders and cargo invoices. We will review tax flow, stock, content and margin, then name the first two repairs.</p>
          <div className="btn-row sop-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Shopier audit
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

import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Ko-fi Agency | Ko-fi Tips, Memberships & Shop Management",
  description: "Ko-fi agency for artists and creators: tips, memberships, commissions and shop setup, audience and email growth — with honest fees, processor and ceiling advice.",
  alternates: { canonical: "https://dazzlecommerce.com/ko-fi-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/ko-fi-agency/", siteName: "Dazzle Commerce",
    title: "Ko-fi Agency | Ko-fi Tips, Memberships & Shop Management", description: "Ko-fi agency for artists and creators: tips, memberships, commissions and shop setup, audience and email growth — with honest fees, processor and ceiling advice.",
  },
  twitter: {
    card: "summary_large_image", title: "Ko-fi Agency | Ko-fi Tips, Memberships & Shop Management", description: "Ko-fi agency for artists and creators: tips, memberships, commissions and shop setup, audience and email growth — with honest fees, processor and ceiling advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Ko-fi, and who is it for?", a: "Ko-fi is a creator support platform built around tips or donations, memberships, commissions and a small shop for digital and physical items. It suits artists, writers, streamers, podcasters and makers whose audience wants to support them directly. It is support infrastructure with a shop attached, not a full eCommerce store — and that distinction shapes every recommendation we make." },
  { q: "How much does Ko-fi cost in general?", a: "Generally a free arrangement and a paid Gold-style membership, with platform fees on some kinds of sales varying by plan, plus payment-processor charges on everything. Tips, memberships and shop sales are not always treated alike, so we total the current published terms for your mix rather than repeating a headline rate here." },
  { q: "Does Ko-fi bring me supporters?", a: "Essentially no. Discovery exists, but supporters come from your art, videos, streams, posts and list. Ko-fi makes giving easy once someone cares; it does not make them care. Our work therefore starts with the audience and the ask, not the page decoration." },
  { q: "Why do payment processor terms matter so much?", a: "Because money moves through processors such as card and wallet providers whose acceptable-use, content, chargeback and payout rules apply on top of Ko-fi’s own. Adult, adult-adjacent, fan-art, raffle or high-risk offers can be restricted or frozen. We check what you sell against current platform and processor terms before building income on it." },
  { q: "Ko-fi or Patreon?", a: "Ko-fi is lighter and more flexible for tips, one-off support, commissions and a small shop, and many creators like its fee shape. Patreon is the deeper membership machine, with tiers, posts, media and member management built for recurring content. Many creators run both deliberately; we will tell you when that is strategy and when it is just two places to neglect." },
  { q: "Can Ko-fi be my whole shop?", a: "For a handful of downloads, prints or commission slots, often yes. Variants, shipping rules, inventory, discounts, SEO, reporting and merchandising are bounded, so a growing catalogue usually wants Payhip, Sellfy, Etsy or Shopify beside it. Ko-fi stays excellent at support while a store does store work." },
  { q: "What are Ko-fi’s honest limits?", a: "Light discovery, a simple shop, bounded design and reporting, membership tools shallower than Patreon’s, and income exposed to platform and processor policy. For direct support those limits are often fine — provided your list and files live somewhere you control." },
  { q: "Who owns the audience and data?", a: "Supporter relationships should be yours as far as terms and consent allow. We keep your email list, files, domain and analytics in your name, export what can be exported, and never let one platform be the only way to reach people who fund you." },
];

const heroStats = [
  { icon: "fa-solid fa-mug-hot", value: "Tips", label: "Direct support" },
  { icon: "fa-solid fa-users", value: "Members", label: "Recurring, light" },
  { icon: "fa-solid fa-palette", value: "Commissions", label: "Slots managed" },
  { icon: "fa-solid fa-bag-shopping", value: "Shop", label: "Not a full store" },
];

const heroChecks = [
  "Tips, memberships, commissions and shop priced after platform and processor fees, plan by plan",
  "Your content and list treated as the engine, because Ko-fi discovery will not fund you",
  "Platform and payment-processor terms checked against what you actually sell, before income depends on it",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-mug-hot", title: "Tip jar nobody sees", body: "A link in a bio, never mentioned when gratitude is highest." },
  { icon: "fa-solid fa-heart", title: "Ask that feels awkward", body: "Support requested apologetically, with no goal or reason given." },
  { icon: "fa-solid fa-users", title: "Memberships unstaffed", body: "Perks promised in a launch post nobody can sustain." },
  { icon: "fa-solid fa-palette", title: "Commissions chaotic", body: "Slots, deposits, revisions and deadlines managed in direct messages." },
  { icon: "fa-solid fa-bag-shopping", title: "Shop stretched too far", body: "A growing catalogue forced into a deliberately simple shop." },
  { icon: "fa-solid fa-percent", title: "Fees blurred together", body: "Tips, sales, Gold and processor charges never separated." },
  { icon: "fa-solid fa-credit-card", title: "Processor risk ignored", body: "Content and offers never checked against payment terms." },
  { icon: "fa-solid fa-envelope", title: "Supporters not listed", body: "No email list, so every ask starts from the algorithm." },
  { icon: "fa-solid fa-copyright", title: "Fan art sold casually", body: "Rights in characters and art assumed rather than checked." },
  { icon: "fa-solid fa-mobile-screen", title: "Phone giving friction", body: "Impulse support meeting slow pages and unclear amounts." },
  { icon: "fa-solid fa-rotate-right", title: "Chargebacks unmanaged", body: "No records, delivery proof or policy when a payment reverses." },
  { icon: "fa-solid fa-chart-pie", title: "Income mix unknown", body: "Tips, members, commissions and sales never reported as one living." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Ko-fi Management", href: "/ecommerce-management/", body: "Page, goals, memberships, commission slots, shop and supporter messages run on a rhythm you can sustain." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Ko-fi Marketing", href: "/ecommerce-marketing/", body: "The ask woven into content, launches, goals and community moments without begging or cheapening the work." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Ko-fi SEO", href: "/ecommerce-seo/", body: "Page and shop within real controls, plus search content on your own site for people looking you up." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Rarely the first lever for tips; used carefully for shop products and list growth where maths allows." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Ko-fi CRO", href: "/conversion-rate-optimization/", body: "Page, goal, amounts, tiers and product pages tested against how supporters actually give." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Supporter list, thank-yous, member updates and win-back, so income survives algorithm changes." },
  { num: "07", icon: "fa-solid fa-code", title: "Ko-fi Configuration", href: "/ecommerce-development/", body: "Page, payments, memberships, commissions, shop, tracking and links inside hosted limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Banners, reward art, product images and posts that make supporting feel like joining something." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-mug-hot", title: "Tips & Goals", img: "/images/ecommerce-creative-content-ad-banners.webp", alt: "A hand holding a stylus over an open illustrated book beside a drawing tablet", items: ["Goals with a reason and an end", "Suggested amounts tested, not guessed", "Thank-yous prompt and personal", "Mentions timed to moments of gratitude"] },
  { icon: "fa-solid fa-users", title: "Members & Commissions", img: "/images/jwl-merchandising.webp", alt: "A jeweller working on a piece at a workbench", items: ["Tiers you can deliver every month", "Commission slots, deposits and deadlines clear", "Revisions and rights stated before payment"] },
  { icon: "fa-solid fa-bag-shopping", title: "Shop & Delivery", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", items: ["Downloads and prints described honestly", "Shipping and timelines kept realistic", "Refunds and chargebacks documented"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Net income after platform and processor fees", "Tips, members, commissions and sales separated", "List growth and supporter retention tracked"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Content", "Community", "Social", "Email"], title: "Traffic", img: "/images/tiktok-hero.webp", alt: "Smartphone mounted on a tripod for filming content", body: "Your work earns the support. Content, community and a list you own, with Ko-fi as the easy place to give." },
  { labels: ["Goals", "Tiers", "CRO"], title: "Conversion", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", body: "A clear goal, fair tiers, tidy commissions and a page that makes giving take seconds on a phone." },
  { labels: ["Members", "Email", "Thanks"], title: "Repeat Support", img: "/images/email-retention-marketing-hero.webp", alt: "Phone showing unread email notifications", body: "Thank-yous, updates and memberships kept properly, so one coffee becomes a habit." },
];

const buildItemsA = [
  "Ko-fi page setup — plan choice, payments, goals and terms checked first",
  "Membership tiers designed around what you can deliver monthly",
  "Commission slots, deposits, revisions, rights and deadlines written plainly",
  "Small shop for downloads and prints, priced net of fees",
  "Links and mentions woven through profiles, videos and your site",
];

const buildItemsB = [
  "Email list and analytics connected and tested",
  "Supporter, file and order records backed up outside Ko-fi",
  "Refund, chargeback and delivery-proof processes documented",
  "Content calendar with the ask built in, sparingly and well",
  "A Patreon, Payhip or Shopify companion planned if you outgrow the shop",
];

const journeyLabels = [
  "Your work",
  "Moment",
  "Ko-fi page",
  "Give or join",
  "Thank-you",
  "Next month",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Work people already love", "Mentions at grateful moments", "List built alongside socials"] },
  { title: "The Ask", items: ["Goal with a reason and end", "Amounts that feel easy", "What support makes possible"] },
  { title: "Giving & Joining", items: ["Phone flow tested by giving", "Tiers compared at a glance", "Commission terms before payment"] },
  { title: "After", items: ["Prompt, personal thank-you", "Updates members actually read", "Next goal only when earned"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email list", "Community and socials", "Launch and goal posts"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Source tracking", "Net income by stream", "Supporter retention"] },
  { icon: "fa-solid fa-credit-card", title: "Payments", items: ["Processor terms checked", "Payouts and records", "Chargeback evidence"] },
  { icon: "fa-solid fa-headset", title: "Supporter Experience", items: ["Thank-yous", "Commission updates", "Member posts"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting and tax records", "File archive", "List backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Audience, page, goals, tiers, commissions, shop, fees, terms and list. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Income streams ranked by money and energy, because creator time is the scarce resource." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of work, goals and drops, ninety days detailed." },
  { num: "04", title: "Implement", body: "Page, tiers and slots rebuilt; we tip, join and buy before supporters do." },
  { num: "05", title: "Measure & Optimize", body: "Net income by stream, retention, commission load and list growth, monthly." },
  { num: "06", title: "Scale or Add", body: "Grow support — or add Patreon or a real store where Ko-fi is bounded." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Start direct support", fit: "Page, goal, payments and the first well-timed ask." },
  { goal: "Add memberships sustainably", fit: "Tiers matched to energy, not launch enthusiasm." },
  { goal: "Tidy commissions", fit: "Slots, deposits, rights and deadlines in the open." },
  { goal: "Sell a small shop", fit: "Downloads and prints priced net of fees." },
  { goal: "Fund a specific project", fit: "A goal with a reason, updates and an end." },
  { goal: "Reduce platform risk", fit: "Terms checked, list and records owned." },
  { goal: "Grow repeat support", fit: "Thank-yous, email and members kept properly." },
  { goal: "Decide Ko-fi or Patreon", fit: "Support, membership depth and fees compared honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-heart", title: "Support, Not Retail", items: [] },
  { icon: "fa-solid fa-credit-card", title: "Processor-Aware", items: [] },
  { icon: "fa-solid fa-percent", title: "Fee Honesty", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Ownership", items: [] },
  { icon: "fa-solid fa-palette", title: "Creator Time Protected", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Ceiling Advice", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We treat supporters as patrons, not conversion units.",
  "Payment terms checked before income depends on them.",
  "Free versus Gold and processor costs in plain numbers.",
  "Supporters reachable without any platform’s permission.",
  "Commissions and perks sized to a human schedule.",
  "A real store or Patreon when Ko-fi is bounded.",
  "One lead for page, content and income.",
  "Net income by stream, monthly.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Illustrator", sub: "Ko-fi — tips, commissions and prints", img: "/images/jwl-insight-cro.webp", alt: "A jeweller heating metal with a torch at a cluttered workbench", challenge: "Commissions negotiated in messages, tips unmentioned, prints priced before fees.", services: "Page rebuild, commission slots and shop pricing.", strategy: "Fewer slots, clearer rights, goals tied to new work.", execution: "Deposit and revision terms, goal updates and supporter email.", result: "Illustrative outcome: calmer commissions and support that arrives on purpose.", metrics: [{"value": "Slots", "label": "Bounded"}, {"value": "Rights", "label": "Written"}, {"value": "Net", "label": "Fees known"}] },
  { name: "Illustrative: The Podcast", sub: "Ko-fi — listener support", img: "/images/ecommerce-creative-content-short-form-videos.webp", alt: "Short-form product demo video filmed on a phone tripod", challenge: "Loyal listeners, an apologetic ask twice a year, no list.", services: "Goals, memberships and retention.", strategy: "Support woven into episodes, perks the hosts can sustain.", execution: "Goal for equipment, member updates and thank-you rhythm.", result: "Illustrative outcome: recurring support instead of occasional guilt.", metrics: [{"value": "Goals", "label": "With reasons"}, {"value": "Members", "label": "Sustainable"}, {"value": "List", "label": "Owned"}] },
  { name: "Illustrative: The Streamer’s Shop", sub: "Ko-fi — support plus downloads", img: "/images/portfolio-hero.webp", alt: "Desk at night with a laptop and lamp overlooking city lights", challenge: "A growing catalogue crammed into a simple shop, processor terms never read.", services: "Terms review, shop tidy and companion store plan.", strategy: "Ko-fi for support, a proper store for the catalogue.", execution: "Fee and terms audit, product migration plan and list capture.", result: "Illustrative outcome: each platform doing the job it is good at.", metrics: [{"value": "Terms", "label": "Checked"}, {"value": "Shop", "label": "Right-sized"}, {"value": "Risk", "label": "Reduced"}] },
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
    <div className="kof-card-head">
      <span className="kof-tile kof-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function KofiAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero kof-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Ko-fi Agency</Pill>
              <h1>A Ko-fi Agency for Creators Funded Directly by Fans</h1>
              <p className="lead">Page setup, tips, memberships, commissions, small-shop management and audience growth for Ko-fi creators — with fees, payment-processor terms and the simple-shop ceiling stated honestly.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row kof-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ko-fi audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="kof-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/etsy-hero.webp"
                  alt="Hands shaping clay on a pottery wheel in a maker workshop"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="kof-hero-stats">
                {heroStats.map((s) => (
                  <div className="kof-hero-stat" key={s.label}>
                    <span className="kof-hero-stat-icon">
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
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Ko-fi challenges we solve</h2>
            <p className="lead">Ko-fi makes giving easy. It does not bring supporters, staff your memberships, organise commissions or read processor terms for you. Those are the problems we are hired for.</p>
          </div>
          <div className="kof-prob-grid">
            {problems.map((p) => (
              <article className="kof-prob-card" key={p.title}>
                <span className="kof-tile kof-tile-orange kof-tile-lg">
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
      <section className="section section-soft kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Ko-fi services</h2>
            <p className="lead">Eight services across direct support and the small shop. Each links to the specialist page; this page is about how they behave when patrons, not shoppers, fund the work.</p>
          </div>
          <div className="kof-services-grid">
            {services.map((s) => (
              <article className="kof-service-card" key={s.num}>
                <p className="kof-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kof-closing">Comparing routes? See <Link href="/patreon-agency/">Patreon</Link>, <Link href="/payhip-agency/">Payhip</Link>, <Link href="/etsy-shop-management/">Etsy</Link> or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Ko-fi page &amp; supporter management</h2>
            <p className="lead">Goals, members, commission slots, shop and thank-yous — documented weekly work that protects creator time.</p>
          </div>
          <div className="kof-ops-grid">
            {opsCards.map((c) => (
              <article className="kof-ops-card" key={c.title}>
                <Image
                  className="kof-card-img"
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
          <p className="kof-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, sized for artists and very small teams.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Ko-fi marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. Discovery will not fund you, the ask must be timed and clear, and supporters must be kept like the patrons they are.</p>
          </div>
          <div className="kof-lanes-grid">
            {lanes.map((lane) => (
              <article className="kof-lane-card" key={lane.title}>
                <Image
                  className="kof-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="kof-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="kof-lane-label-item">
                      <h4 className="kof-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right kof-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down kof-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="kof-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Ko-fi setup &amp; configuration</h2>
            <p className="lead">Hosted and deliberately light: bounded design, a simple shop, shallow reporting. We configure what exists well and put list, files and records under your control.</p>
          </div>
          <Image
            className="kof-build-img"
            src="/images/wix-hero.webp"
            alt="Wooden desk with a monitor and keyboard in a design workspace"
            width={1920}
            height={960}
          />
          <p className="kof-build-intro">Ten areas we work in on Ko-fi. Terms, fees and sustainable perks come first, because income built on a processor violation is not income.</p>
          <div className="kof-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="kof-closing">Where custom work belongs — your own site and tracking — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section kof-page kof-navy">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Ko-fi CRO &amp; supporter experience</h2>
            <p className="lead">Every step leaks in creator ways: an unmentioned link, a goal with no reason, tiers nobody can compare, commissions with no terms. We measure net support and retention, not page views.</p>
          </div>
          <div className="kof-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="kof-journey-item">
                <h4 className="kof-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right kof-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="kof-conv-grid">
            {conversionCards.map((c) => (
              <article className="kof-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list kof-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="kof-closing kof-closing-navy">The giving flow is bounded, which makes timing, clarity and thank-yous around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Ko-fi integrations &amp; tools</h2>
            <p className="lead">A light platform by design, so email, records and payment-term discipline carry the weight.</p>
          </div>
          <div className="kof-stack-grid">
            {stackCards.map((c) => (
              <article className="kof-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="kof-closing">Every engagement starts with an audit of page, payments, terms, email and records — including what happens if a processor says no.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Ko-fi growth process</h2>
            <p className="lead">Six steps. Net income and creator energy sit at the front, because perks that exhaust you are a cost, not a benefit.</p>
          </div>
          <div className="kof-steps-grid">
            {steps.map((s) => (
              <article className="kof-step-card" key={s.num}>
                <p className="kof-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="kof-closing">The constraint is as often the ask and the schedule as the page. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Ko-fi services by creator goal</h2>
            <p className="lead">Start from the outcome you need this quarter — sustainable support beats a heroic launch month.</p>
          </div>
          <div className="kof-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`kof-compare-row${i % 2 === 1 ? " kof-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Ko-fi agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with fees and processor terms.</p>
          </div>
          <div className="kof-why-grid">
            {whyUs.map((w, i) => (
              <article className="kof-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Ko-fi results &amp; case studies</h2>
            <p className="lead">Three illustrative creator engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="kof-case-grid">
            {cases.map((c) => (
              <article className="kof-case-card" key={c.name}>
                <Image
                  className="kof-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="kof-case-sub">{c.sub}</p>
                <div>
                  <p className="kof-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="kof-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="kof-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="kof-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="kof-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="kof-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="kof-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row kof-case-btns">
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
      <section className="section kof-page">
        <div className="container">
          <div className="kof-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Ko-fi FAQs</h2>
            <p className="lead">Eight questions that come up in most Ko-fi conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section kof-page final-cta-blue kof-cta">
        <div className="container">
          <h2>Find out what direct support could really fund</h2>
          <p className="lead">Book a Ko-fi audit. We will review audience, goals, tiers, commissions, shop, fees, processor terms and your list, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row kof-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Ko-fi audit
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

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Payhip Agency | Payhip Digital Product & Course Management",
  description: "Payhip agency for creators selling ebooks, courses, memberships and downloads: store setup, product pages, affiliates, email and ads — with honest traffic and fee advice.",
  alternates: { canonical: "https://dazzlecommerce.com/payhip-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/payhip-agency/", siteName: "Dazzle Commerce",
    title: "Payhip Agency | Payhip Digital Product & Course Management", description: "Payhip agency for creators selling ebooks, courses, memberships and downloads: store setup, product pages, affiliates, email and ads — with honest traffic and fee advice.",
  },
  twitter: {
    card: "summary_large_image", title: "Payhip Agency | Payhip Digital Product & Course Management", description: "Payhip agency for creators selling ebooks, courses, memberships and downloads: store setup, product pages, affiliates, email and ads — with honest traffic and fee advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Payhip, and who is it for?", a: "Payhip is a creator commerce platform for selling digital downloads, ebooks, courses, memberships, coaching-style offers and some physical goods from a simple storefront and checkout. It suits authors, educators, musicians, designers and small creators who want delivery and payments handled without running a full eCommerce stack. It is not a discovery marketplace of scale: your audience and marketing do the finding." },
  { q: "How much does Payhip cost in general?", a: "Generally a choice between a free starting arrangement and paid plans, with a transaction fee that varies by plan, plus payment-processor charges and any domain, email, advertising or course-production costs. We total the current published plan and processor fees at your expected volume rather than quoting a rate here that may change — the right plan flips as sales grow." },
  { q: "Does Payhip bring me customers?", a: "Not in any way you should budget for. There may be some on-platform discovery, but sales overwhelmingly come from your list, social channels, search content, affiliates, partnerships and ads. If a plan depends on Payhip traffic, it is not a plan; we build the demand sources first and treat anything incidental as a bonus." },
  { q: "How does VAT and sales tax work on digital products?", a: "Payhip has generally offered VAT handling for digital sales in relevant jurisdictions, which is a real reason creators choose it over bolting a checkout onto their own site. Coverage, evidence and your own registration and income-tax position still need checking against current rules and what you sell. We configure around the position your tax adviser confirms; we are not that adviser." },
  { q: "Payhip, Gumroad or Shopify?", a: "Payhip is often the tidy middle: a proper storefront, courses and memberships, affiliates and VAT handling without a large app bill. Gumroad is very simple and discovery-flavoured but more bounded as a store. Shopify gives far deeper storefront, app and physical-goods control, at more cost and assembly. We compare total fees, tax handling and the features you will actually use, not feature lists." },
  { q: "Can Payhip run a serious online course?", a: "A straightforward one, yes — lessons, dripping and member access cover many creators. If you need advanced quizzing, certificates, cohorts, community, assignments or detailed learner analytics, a dedicated course platform may fit better. We map the learning experience before recommending you build it here." },
  { q: "What are Payhip’s honest limits?", a: "Bounded storefront design and checkout customisation, SEO and content controls that are lighter than a full website, a smaller integration ecosystem than Shopify, and reporting that serious advertisers will want to supplement. For a creator those limits are often a fair price for speed — provided your own site and list remain the centre of gravity." },
  { q: "Who owns the products, customers and data?", a: "You do, subject to platform and processor terms. Products, files, customer and subscriber data, domain, ad accounts and analytics stay in your name; we work under granted access, keep source files backed up outside Payhip, and document the setup so a move is possible." },
];

const heroStats = [
  { icon: "fa-solid fa-file-arrow-down", value: "Digital", label: "Downloads delivered" },
  { icon: "fa-solid fa-graduation-cap", value: "Courses", label: "Lessons and members" },
  { icon: "fa-solid fa-file-invoice", value: "VAT", label: "Handling built in*" },
  { icon: "fa-solid fa-users", value: "Your list", label: "Traffic you bring" },
];

const heroChecks = [
  "Products, courses, memberships and bundles priced after plan, transaction and processor fees — not before",
  "Your website, list and channels treated as the engine, because Payhip is not a discovery marketplace of scale",
  "Honest platform advice: where Payhip beats Gumroad and Shopify, and where a course platform is the better home",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-store", title: "Store live, nobody coming", body: "A checkout was opened and mistaken for a source of customers." },
  { icon: "fa-solid fa-file-arrow-down", title: "Downloads that disappoint", body: "Files delivered without instructions, versions or a reason to open them twice." },
  { icon: "fa-solid fa-tags", title: "One price, no ladder", body: "A single ebook price with no bundle, course or membership above it." },
  { icon: "fa-solid fa-percent", title: "Fees discovered later", body: "Plan, transaction and processor costs never totalled against the price." },
  { icon: "fa-solid fa-magnifying-glass", title: "Invisible in search", body: "Thin product pages while the questions buyers ask are answered elsewhere." },
  { icon: "fa-solid fa-envelope", title: "Buyers never emailed", body: "The most likely next customer hears nothing after the receipt." },
  { icon: "fa-solid fa-graduation-cap", title: "Course nobody finishes", body: "Lessons uploaded in a heap, with no path, checkpoints or nudges." },
  { icon: "fa-solid fa-people-group", title: "Affiliates unrecruited", body: "A programme switched on, with no partners, assets or reason to promote." },
  { icon: "fa-solid fa-copy", title: "Files shared freely", body: "No thought given to licensing, watermarking where apt, or what sharing actually costs." },
  { icon: "fa-solid fa-file-invoice", title: "Tax assumed handled", body: "VAT, sales tax and income tax blurred into one hopeful sentence." },
  { icon: "fa-solid fa-mobile-screen", title: "Checkout friction", body: "Social traffic on phones meeting vague pages and surprise totals." },
  { icon: "fa-solid fa-chart-pie", title: "Profit per sale unknown", body: "Ads, fees, refunds and affiliate commission never shown together." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Payhip Management", href: "/ecommerce-management/", body: "Products, files, courses, members, coupons and support questions run on a weekly rhythm, with versions and access kept straight." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Payhip Marketing", href: "/ecommerce-marketing/", body: "Launches, evergreen content, affiliates and partnerships planned around the audience you actually have, not hoped-for platform traffic." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Payhip SEO", href: "/ecommerce-seo/", body: "Product and store pages within Payhip’s real controls, plus search content on your own site where the ranking power belongs." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Meta, Google and creator-channel ads judged on profitable sales and list growth after every fee, with small budgets protected." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Payhip CRO", href: "/conversion-rate-optimization/", body: "Product pages, previews, bundles, order bumps where available and price presentation tested against real buyer objections." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Welcome, delivery, course-progress, cross-sell and win-back flows, because a buyer list is the asset Payhip helps you build." },
  { num: "07", icon: "fa-solid fa-code", title: "Payhip Configuration", href: "/ecommerce-development/", body: "Storefront, domain, payments, tax settings, tracking and integrations inside hosted limits — no pretending it is custom software." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Covers, previews, lesson media, sales pages and launch creative made to sell a file someone cannot hold first." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Files", img: "/images/ecommerce-creative-content-ad-banners.webp", alt: "A hand holding a stylus over an open illustrated book beside a drawing tablet", items: ["Titles, previews and contents stated plainly", "File versions, formats and licences kept current", "Bundles and collections with a reason to exist", "Covers legible at thumbnail size"] },
  { icon: "fa-solid fa-graduation-cap", title: "Courses & Memberships", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Laptop showing an online checkout page beside a coffee cup on a wooden desk", items: ["Lesson order, dripping and access rules checked", "Member benefits you can sustain monthly", "Renewal, cancellation and refund copy kept honest"] },
  { icon: "fa-solid fa-envelope-open-text", title: "Customers & Support", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", items: ["Delivery and access problems answered fast", "Refund and chargeback patterns reviewed", "Buyer questions fed back into the product page"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Net revenue after plan, transaction and processor fees", "Sales by source, affiliate and product", "Refunds, completion and repeat purchase tracked"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Content", "SEO", "Affiliates", "Social"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Demand you own: search content on your site, your channels, partners and affiliates. Payhip converts that attention; it does not supply it at scale." },
  { labels: ["Previews", "Bundles", "CRO"], title: "Conversion", img: "/images/conversion-rate-optimization-hero.webp", alt: "Online checkout screen showing payment details and cart", body: "Samples, contents, outcomes, guarantees and price ladders that make an intangible file feel like a safe, obvious purchase." },
  { labels: ["Email", "Courses", "Membership"], title: "Repeat Revenue", img: "/images/email-retention-marketing-hero.webp", alt: "Phone showing unread email notifications", body: "Delivery sequences, next-product recommendations and memberships that turn one download into a relationship." },
];

const buildItemsA = [
  "New Payhip setup — plan choice, storefront, domain, payments and tax settings reviewed before launch",
  "Product, ebook and download build with previews, licences and file-version discipline",
  "Course and membership structure, access rules and member communications",
  "Bundles, coupons, pay-what-you-want where apt and affiliate terms",
  "Checkout and buy buttons connected to your own website and channels",
];

const buildItemsB = [
  "Email platform, analytics and ad tracking tested end to end",
  "Integrations and automations available on your plan, without tool sprawl",
  "Source files, customer exports and documentation kept outside the platform",
  "Refund, support and file-update processes a small team can run",
  "A documented Gumroad, course-platform or Shopify exit path if you outgrow it",
];

const journeyLabels = [
  "Your content",
  "Product",
  "Preview",
  "Checkout",
  "Delivery",
  "Next offer",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Search and social content you own", "Affiliate and partner recommendations", "Free samples that earn the email"] },
  { title: "Product", items: ["Contents, format and outcome up front", "Preview pages, lessons or tracks", "Licence and update policy stated"] },
  { title: "Price & Cart", items: ["Bundles priced against the single item", "Fees and taxes no surprise at the end", "Guarantee and refund terms in plain words"] },
  { title: "Delivery & After", items: ["Instant access that works on a phone", "First-step email within the hour", "Next product offered when it helps"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email platform", "Affiliates", "Social and launch tools"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and ad tracking", "Source and affiliate reporting", "Net-of-fees revenue"] },
  { icon: "fa-solid fa-file-arrow-down", title: "Delivery", items: ["File storage and versions", "Course media", "Licence records"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Support inbox", "Access help", "Refund process"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting exports", "Tax records", "Customer list backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Store, products, files, courses, fees, traffic sources, list and net revenue per sale. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Findings ranked by money and effort, so the price ladder is fixed before more content is made." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of launches and evergreen demand, with ninety days detailed and owners named." },
  { num: "04", title: "Implement", body: "Weekly delivery on a shared board; every product bought and downloaded by us before it ships." },
  { num: "05", title: "Measure & Optimize", body: "Net revenue, conversion by source, refunds, completion and repeat purchase, monthly." },
  { num: "06", title: "Scale or Move", body: "Grow what proved out — or move to a course platform or Shopify before the ceiling costs more." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Sell your first digital product", fit: "Store, product page, payments, tax settings and delivery without building a stack." },
  { goal: "Turn an audience into income", fit: "Offers, launches and email matched to the trust you have already earned." },
  { goal: "Add a course or membership", fit: "Structure and pricing you can sustain, with honest limits stated first." },
  { goal: "Raise average order value", fit: "Bundles, collections and a ladder above the entry product." },
  { goal: "Recruit affiliates", fit: "Terms, assets and partners chosen for fit, not follower counts." },
  { goal: "Make ads pay", fit: "Campaigns judged on net sales and list value after every fee." },
  { goal: "Reduce refunds and support", fit: "Clearer pages, previews and delivery emails." },
  { goal: "Decide Payhip or Gumroad", fit: "A plain total-fee, tax and feature assessment, migration included." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-users", title: "Audience First", items: [] },
  { icon: "fa-solid fa-percent", title: "Fee Honesty", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Tax-Aware", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Comparisons", items: [] },
  { icon: "fa-solid fa-layer-group", title: "Offer Ladders", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Building", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice-dollar", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "We build demand you own and never sell you platform traffic that is not there.",
  "Plan, transaction, processor and affiliate costs in one net number.",
  "VAT handling checked properly, with your adviser’s position respected.",
  "Gumroad, Podia, Teachable and Shopify weighed before you commit.",
  "Bundles, courses and memberships above the first download.",
  "Every sale and sample designed to grow the asset you keep.",
  "One lead coordinating management, marketing and creative.",
  "Your products and data, with a plain account of what moved.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Template Studio", sub: "Payhip — design templates", img: "/images/ecommerce-creative-content-infographics.webp", alt: "Designer creating product infographic feature callouts", challenge: "Good templates sold one at a time from social posts, with no bundle and no emails after delivery.", services: "Store rebuild, bundles and lifecycle email.", strategy: "Keep social as discovery, put a ladder and a list underneath it.", execution: "Collections, previews, licence clarity, delivery sequence and affiliate assets.", result: "Illustrative outcome: fewer single-item sales, more collections and returning buyers.", metrics: [{"value": "Bundles", "label": "Ladder built"}, {"value": "Email", "label": "After delivery"}, {"value": "Net", "label": "Fees totalled"}] },
  { name: "Illustrative: The Music Teacher", sub: "Payhip — course and downloads", img: "/images/tiktok-hero.webp", alt: "Smartphone mounted on a tripod for filming content", challenge: "Lessons filmed, uploaded in a heap and rarely finished; sheet music sold separately with no connection.", services: "Course structure, CRO and retention.", strategy: "One path through the course, downloads as the entry offer.", execution: "Lesson order, checkpoints, progress emails and a membership only once demand proved real.", result: "Illustrative outcome: completion and second purchases became measurable.", metrics: [{"value": "Course", "label": "Path, not heap"}, {"value": "Progress", "label": "Nudged"}, {"value": "Members", "label": "Earned, not assumed"}] },
  { name: "Illustrative: The Indie Author", sub: "Payhip — ebooks, direct sales", img: "/images/ecommerce-creative-content-ad-banners.webp", alt: "A hand holding a stylus over an open illustrated book beside a drawing tablet", challenge: "Retailer sales with no reader list, and direct sales feared because of VAT.", services: "Direct store, tax-aware setup and launches.", strategy: "Retailers for discovery, direct for series bundles and the reader list.", execution: "Series collections, sample chapters, launch email and affiliate reviewers.", result: "Illustrative outcome: a direct channel that no longer depends on one retailer’s algorithm.", metrics: [{"value": "Direct", "label": "Reader list"}, {"value": "Series", "label": "Bundled"}, {"value": "VAT", "label": "Checked properly"}] },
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
    <div className="pyh-card-head">
      <span className="pyh-tile pyh-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function PayhipAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pyh-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Payhip Agency</Pill>
              <h1>A Payhip Agency for Creators Selling Digital Products</h1>
              <p className="lead">Setup, management, marketing and creative for Payhip stores — ebooks, downloads, courses and memberships sold to an audience you build and own, with fees, VAT handling and platform limits stated plainly before you commit.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pyh-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Payhip audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pyh-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/portfolio-hero.webp"
                  alt="Desk at night with a laptop and lamp overlooking city lights"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pyh-hero-stats">
                {heroStats.map((s) => (
                  <div className="pyh-hero-stat" key={s.label}>
                    <span className="pyh-hero-stat-icon">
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
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Payhip challenges we solve</h2>
            <p className="lead">Payhip makes delivery and checkout easy. It does not bring an audience, finish your course for students, recruit affiliates or make one low-priced file a business. Those are the problems we are hired for.</p>
          </div>
          <div className="pyh-prob-grid">
            {problems.map((p) => (
              <article className="pyh-prob-card" key={p.title}>
                <span className="pyh-tile pyh-tile-orange pyh-tile-lg">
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
      <section className="section section-soft pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Payhip services</h2>
            <p className="lead">Eight services across the whole creator operation. Each links to the specialist page; this page is about how they behave when the product is a file and the traffic is yours to bring.</p>
          </div>
          <div className="pyh-services-grid">
            {services.map((s) => (
              <article className="pyh-service-card" key={s.num}>
                <p className="pyh-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pyh-closing">Comparing platforms? See <Link href="/gumroad-agency/">Gumroad</Link>, <Link href="/sellfy-agency/">Sellfy</Link>, <Link href="/podia-agency/">Podia</Link> or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Payhip store management</h2>
            <p className="lead">Products, files, courses, members, affiliates and support — documented weekly work, not a folder of final-final versions.</p>
          </div>
          <div className="pyh-ops-grid">
            {opsCards.map((c) => (
              <article className="pyh-ops-card" key={c.title}>
                <Image
                  className="pyh-card-img"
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
          <p className="pyh-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, sized for creators and very small teams.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Payhip marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. Payhip has no marketplace footfall worth budgeting for, so traffic must be built, an intangible product must be made tangible, and buyers must be kept.</p>
          </div>
          <div className="pyh-lanes-grid">
            {lanes.map((lane) => (
              <article className="pyh-lane-card" key={lane.title}>
                <Image
                  className="pyh-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="pyh-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="pyh-lane-label-item">
                      <h4 className="pyh-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right pyh-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down pyh-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="pyh-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Payhip setup &amp; configuration</h2>
            <p className="lead">Hosted software with real limits: no theme code, no app marketplace of Shopify’s size, bounded checkout. We configure what exists well and keep your site, list and files portable.</p>
          </div>
          <Image
            className="pyh-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="pyh-build-intro">Ten areas we work in on Payhip. Plan, fees, tax settings and delivery come first, because a store that leaks margin or access emails does not need more ads.</p>
          <div className="pyh-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="pyh-closing">Where custom work genuinely belongs — your own site and tracking — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section pyh-page pyh-navy">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Payhip CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks in creator ways: no preview, vague contents, a price with nothing above it, a download email in spam. We measure net sales and second purchases, not clicks.</p>
          </div>
          <div className="pyh-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pyh-journey-item">
                <h4 className="pyh-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pyh-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pyh-conv-grid">
            {conversionCards.map((c) => (
              <article className="pyh-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pyh-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pyh-closing pyh-closing-navy">Checkout control is bounded, which makes the product page, preview and guarantee before it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Payhip integrations &amp; tools</h2>
            <p className="lead">The integration set is smaller than Shopify’s, so your email platform, analytics and file discipline do the heavy lifting.</p>
          </div>
          <div className="pyh-stack-grid">
            {stackCards.map((c) => (
              <article className="pyh-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pyh-closing">Every engagement starts with a tool audit: email, analytics, accounting and automation checked for overlap, cost and whether the data actually arrives.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Payhip growth process</h2>
            <p className="lead">Six steps. Net revenue per sale sits at the front, because growth bought with unprofitable ads is not growth.</p>
          </div>
          <div className="pyh-steps-grid">
            {steps.map((s) => (
              <article className="pyh-step-card" key={s.num}>
                <p className="pyh-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pyh-closing">The constraint is as often the offer and the list as the store. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Payhip services by creator goal</h2>
            <p className="lead">Start from the outcome you need this quarter — a ladder and a list beat a prettier storefront.</p>
          </div>
          <div className="pyh-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`pyh-compare-row${i % 2 === 1 ? " pyh-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Payhip agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with the fee arithmetic.</p>
          </div>
          <div className="pyh-why-grid">
            {whyUs.map((w, i) => (
              <article className="pyh-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Payhip results &amp; case studies</h2>
            <p className="lead">Three illustrative creator engagements, labelled as such, showing the baseline, the work and the kind of outcome we aim for — not invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="pyh-case-grid">
            {cases.map((c) => (
              <article className="pyh-case-card" key={c.name}>
                <Image
                  className="pyh-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="pyh-case-sub">{c.sub}</p>
                <div>
                  <p className="pyh-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pyh-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pyh-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pyh-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="pyh-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pyh-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pyh-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pyh-case-btns">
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
      <section className="section pyh-page">
        <div className="container">
          <div className="pyh-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Payhip FAQs</h2>
            <p className="lead">Eight questions that come up in most Payhip conversations. *Tax coverage depends on what and where you sell; check current rules. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section pyh-page final-cta-blue pyh-cta">
        <div className="container">
          <h2>Find out what your digital products are really making</h2>
          <p className="lead">Book a Payhip audit. We will review products, courses, fees, tax settings, traffic, affiliates, email and net revenue, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pyh-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Payhip audit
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

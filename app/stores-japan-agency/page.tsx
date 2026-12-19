import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "STORES.jp Agency | STORES Net Shop Management in Japan",
  description: "STORES.jp agency services for Japan: STORES net shop setup and management, Japanese SEO, ads, CRO and retention, with honest plan, payment and customization advice.",
  alternates: { canonical: "https://dazzlecommerce.com/stores-japan-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/stores-japan-agency/", siteName: "Dazzle Commerce",
    title: "STORES.jp Agency | STORES Net Shop Management in Japan", description: "STORES.jp agency services for Japan: STORES net shop setup and management, Japanese SEO, ads, CRO and retention, with honest plan, payment and customization advice.",
  },
  twitter: {
    card: "summary_large_image", title: "STORES.jp Agency | STORES Net Shop Management in Japan", description: "STORES.jp agency services for Japan: STORES net shop setup and management, Japanese SEO, ads, CRO and retention, with honest plan, payment and customization advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is STORES.jp, and who is it built for?", a: "STORES (formerly STORES.jp) is a Japanese hosted platform for opening a net shop without building software, sitting alongside STORES tools for in-store payments, POS, reservations and mobile ordering. It suits independent brands, makers, food and lifestyle shops, and physical stores adding an online channel — especially where speed of launch and Japanese-language operation matter more than deep customization." },
  { q: "How much does STORES cost in general?", a: "Generally a free entry route and paid plans, with payment or transaction fees that vary by plan and payment method, plus options, a custom domain and any design or integration work. The cheapest headline plan is not always the cheapest store: once volume grows, a paid plan can cost less than paying a higher percentage on every order. We model total cost at your order value and volume against the current published terms." },
  { q: "Do we need a Japanese entity, bank account or Japanese language ability?", a: "Plan for Japanese operation. The admin, support, screening and customer experience are Japanese-first, and payment and payout arrangements generally expect a Japan-based seller with the identity, address and bank details the payment provider requires. Overseas brands usually need a Japanese entity, branch or a properly contracted local partner rather than a workaround. We check eligibility before design work starts, and we do not open accounts in someone else’s name." },
  { q: "Which Japanese payment methods should the shop offer?", a: "Cards are the baseline, but Japanese shoppers also expect options such as convenience-store payment, bank transfer and carrier or wallet methods where the plan and screening allow them. Each method has different fees, settlement timing, cancellation behaviour and unpaid-order risk, so the mix is chosen by category and ticket size — not switched on blindly." },
  { q: "STORES, BASE, MakeShop or Shopify?", a: "STORES and BASE are the fast, Japanese-first hosted routes; MakeShop gives an established Japanese shop more operational depth and customization; Shopify brings the largest global app ecosystem and cross-border tooling, with more localization work. If Japan is the market and the catalog is straightforward, STORES is a rational start. If you need complex B2B pricing, heavy content, unusual checkout logic or many countries, we will say so before you build." },
  { q: "What are the honest limits of STORES?", a: "Theme and checkout customization are bounded, the app and integration ecosystem is smaller than Shopify’s, advanced SEO and content structures can feel constrained, and complex inventory, wholesale or multi-warehouse rules may need external systems. For most small and mid-sized Japanese shops those limits cost less than maintaining software. They become expensive only when the business has already outgrown them." },
  { q: "Can you migrate us to or from STORES?", a: "Yes — from BASE, Color Me, WooCommerce, a marketplace-only operation or a manual Instagram-and-DM process, and onward to MakeShop or Shopify if you outgrow STORES. We map products, customers where consent allows, URLs and redirects, payment screening, shipping rules, tax display and tracking before anything moves." },
  { q: "Who owns the shop, domain and customer data?", a: "You do, subject to your STORES plan and Japanese privacy law. The shop, domain, product and customer data, ad accounts and analytics stay in your name; we work under access you grant and document every configuration change." },
];

const heroStats = [
  { icon: "fa-solid fa-language", value: "JP", label: "Japanese-first operation" },
  { icon: "fa-solid fa-store", value: "Online", label: "Plus POS & reservations" },
  { icon: "fa-solid fa-credit-card", value: "Konbini", label: "Local payments where enabled" },
  { icon: "fa-solid fa-cloud", value: "Hosted", label: "No servers to maintain" },
];

const heroChecks = [
  "Eligibility checked first — Japanese entity or partner, payout bank, payment screening and the Specified Commercial Transactions Act display, before a theme is chosen",
  "Native Japanese product, shipping and returns copy, written for how shoppers in Japan compare delivery date, tax-included price and payment options",
  "Plan economics modelled on transaction and payment fees, not on the free-plan headline",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "Japanese in name only", body: "Machine-translated product pages, foreign sizing and delivery promises no domestic shopper would trust." },
  { icon: "fa-solid fa-building", title: "No route to payouts", body: "An overseas brand designs the shop first, then discovers payment screening and bank requirements it cannot meet." },
  { icon: "fa-solid fa-credit-card", title: "Card-only checkout", body: "No convenience-store or bank-transfer option where the audience expects one, so orders stop at payment." },
  { icon: "fa-solid fa-file-invoice", title: "Legal display missing", body: "Seller details, returns, delivery timing and tax-included pricing incomplete or copied from another shop." },
  { icon: "fa-solid fa-truck-fast", title: "Vague delivery promise", body: "No clear dispatch timing, cool-delivery or remote-island rules, in a market that reads them closely." },
  { icon: "fa-solid fa-store", title: "Marketplace dependence", body: "Rakuten or Amazon take the margin and the customer, while the own shop has no list and no repeat buyers." },
  { icon: "fa-solid fa-magnifying-glass", title: "Invisible in Japanese search", body: "Thin category pages with none of the Japanese terms shoppers actually type." },
  { icon: "fa-solid fa-mobile-screen", title: "Heavy mobile pages", body: "Large campaign images and pop-ups slowing a store most customers meet on a phone." },
  { icon: "fa-solid fa-gift", title: "Gift demand ignored", body: "No wrapping, noshi, message card or delivery-date thinking for seasonal gifting." },
  { icon: "fa-solid fa-rotate-right", title: "One order, then silence", body: "Launch and sale spikes, but no LINE, email or repeat-purchase rhythm in Japanese." },
  { icon: "fa-solid fa-boxes-stacked", title: "Stock split from the shop", body: "Physical store, marketplaces and net shop disagreeing about what is actually available." },
  { icon: "fa-solid fa-chart-pie", title: "Fees never totalled", body: "Plan, transaction, payment, shipping and ad costs reported separately, so margin is a guess." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "STORES.jp Management", href: "/ecommerce-management/", body: "Products, orders, shipping rules, campaigns and customer messages run on a documented weekly rhythm in Japanese." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "STORES.jp Marketing", href: "/ecommerce-marketing/", body: "Search, social, LINE and content planned around Japanese seasons, gifting dates and salary-cycle demand." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "STORES.jp SEO", href: "/ecommerce-seo/", body: "Category and product optimization in native Japanese, within the URL and content controls STORES actually gives you." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Google, Meta, LINE and Yahoo! Japan campaigns where they fit, fed by clean product data and honest margin targets." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "STORES.jp CRO", href: "/conversion-rate-optimization/", body: "Tax-included price, delivery date, payment options and trust information surfaced before the hosted checkout." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Email and LINE-aware lifecycle marketing, so the second order does not have to be bought from a marketplace." },
  { num: "07", icon: "fa-solid fa-code", title: "STORES.jp Development", href: "/ecommerce-development/", body: "Theme configuration, custom domain, tracking and integrations inside hosted limits — no code promised where the platform forbids it." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Product photography, Japanese copy and seasonal campaign creative made for the market, not translated afterwards." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-box-open", title: "Products & Catalog", img: "/images/ecommerce-creative-content-product-images.webp", alt: "A product styling set with studio lighting", items: ["Japanese titles, variants, stock and tax-included prices", "Categories matched to how shoppers browse, not the warehouse", "Gift sets, bundles and limited seasonal lines", "Image quality and size checks for mobile"] },
  { icon: "fa-solid fa-sliders", title: "Shop Operations", img: "/images/dub-commerce-payment.webp", alt: "Customer making a contactless card payment on a terminal", items: ["Payment methods and unpaid-order handling", "Coupons, free-shipping thresholds and sale rules", "Legal, shipping and returns pages kept current"] },
  { icon: "fa-solid fa-boxes-stacked", title: "Orders & Delivery", img: "/images/fsh-returns.webp", alt: "Folded clothing packed into a box ready for delivery or return", items: ["Dispatch timing and delivery-date communication", "Yamato, Sagawa or Japan Post rules by region and size", "Returns, exchanges and exception review"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/ecommerce-growth-assessment-analyst.webp", alt: "Analyst reviewing eCommerce performance charts on a tablet", items: ["Sales after plan, transaction and payment fees", "Conversion, average order and repeat rate", "Next actions sized by impact, not novelty"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["SEO", "Google Ads", "LINE", "Content"], title: "Traffic", img: "/images/ecommerce-creative-content-social-graphics.webp", alt: "A laptop, phone and payment card together", body: "Japanese search and social demand captured with native category copy and seasonal campaigns, instead of renting every customer from a marketplace." },
  { labels: ["CRO", "UX", "Trust"], title: "Conversion", img: "/images/ecommerce-development-kitchenary-mobile.webp", alt: "Smartphone showing a fast mobile kitchenware product page", body: "Clear tax-included pricing, dispatch dates, payment choices and returns information — the details Japanese shoppers check before they commit." },
  { labels: ["Email", "LINE", "Retention"], title: "Repeat Revenue", img: "/images/dub-insight-retention.webp", alt: "Customer opening a delivered order at home", body: "Seasonal, replenishment and gift reminders in Japanese, turning a first marketplace-style purchase into an owned customer relationship." },
];

const buildItemsA = [
  "New STORES shop setup — eligibility, plan, domain, payments, tax display and launch checklist",
  "Theme selection and configuration with mobile performance budgets",
  "Specified Commercial Transactions Act, shipping, returns and privacy pages prepared with your facts",
  "Migrations from BASE, Color Me, WooCommerce and marketplace-only selling",
  "Physical-store connection where STORES POS, payments or reservations genuinely help",
];

const buildItemsB = [
  "Payment screening support and carrier, delivery-date and cool-delivery configuration",
  "Inventory, accounting, CRM and marketplace integrations where the platform allows them",
  "Analytics, ad pixels and product feeds set up and tested",
  "Custom domain, email authentication and tracking hygiene",
  "A documented exit path if volume or complexity outgrows the platform",
];

const journeyLabels = [
  "Homepage",
  "Category",
  "Product",
  "Cart",
  "Checkout",
  "Purchase",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Japanese navigation and category names", "Search and filtering that stays fast on mobile", "Seasonal and gift collections surfaced early"] },
  { title: "Product", items: ["Tax-included price and shipping cost up front", "Dispatch timing, stock and delivery options", "Reviews, maker story and returns promise"] },
  { title: "Mobile & Cart", items: ["Tap targets and sticky purchase actions", "Gift wrapping and message options without friction", "Free-shipping thresholds stated plainly"] },
  { title: "Checkout & Testing", items: ["Local payment choices explained before checkout", "Unpaid-order reminders for konbini and transfer", "Changes tested and documented, not guessed"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email and LINE", "Reviews and social proof", "Coupons and referrals"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["GA4 and ad tracking", "Fee-aware dashboards", "Post-purchase surveys"] },
  { icon: "fa-solid fa-truck-fast", title: "Operations", items: ["Inventory sync", "Carrier labels and tracking", "Marketplace connections"] },
  { icon: "fa-solid fa-headset", title: "Customer Experience", items: ["Site search", "Gift and delivery options", "Support and returns"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting and invoicing", "CRM", "POS and reservations"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Shop, eligibility, payments, shipping, legal display, SEO, ads and fees. You keep the document either way." },
  { num: "02", title: "Size the Opportunities", body: "Findings ranked by likely margin impact and effort, so a small team fixes the expensive things first." },
  { num: "03", title: "Build the Strategy", body: "Twelve months around Japanese seasons and gifting, with a detailed first ninety days and named owners." },
  { num: "04", title: "Implement", body: "Weekly delivery on a shared board, with changes checked in Japanese before they reach customers." },
  { num: "05", title: "Measure & Optimize", body: "Revenue after platform and payment fees, conversion, average order and repeat rate, every month." },
  { num: "06", title: "Scale or Move", body: "Grow what proved out — or plan the move to MakeShop or Shopify before the ceiling starts costing sales." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Open a Japanese net shop", fit: "Eligibility, plan, payments, legal pages, catalog and launch, in that order." },
  { goal: "Add online to a physical store", fit: "STORES shop connected sensibly to in-store payments, POS or reservations." },
  { goal: "Grow Japanese organic sales", fit: "Native category and product SEO within honest platform controls." },
  { goal: "Reduce marketplace dependence", fit: "Own-store traffic, list building and repeat revenue beside Rakuten or Amazon." },
  { goal: "Improve conversion", fit: "Delivery, payment and trust information moved to where decisions happen." },
  { goal: "Win gifting seasons", fit: "Sets, wrapping, delivery dates and campaigns ready before the peak." },
  { goal: "Cut total platform cost", fit: "Plan and fee modelling at real volume, including payment mix." },
  { goal: "Decide if you have outgrown it", fit: "A plain STORES versus MakeShop or Shopify assessment, with migration cost." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-store", title: "eCommerce-First", items: [] },
  { icon: "fa-solid fa-language", title: "Japanese Detail", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Platform Advice", items: [] },
  { icon: "fa-solid fa-sack-dollar", title: "Fee-Aware Reporting", items: [] },
  { icon: "fa-solid fa-layer-group", title: "One Team", items: [] },
  { icon: "fa-solid fa-chart-line", title: "Data Before Opinion", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Every client sells products online, so the pattern library is commerce, not generic web design.",
  "Tax-included prices, dispatch dates, konbini payment and legal display are the work, not a footnote.",
  "If BASE, MakeShop or Shopify fits better, we say so instead of selling the platform this page is about.",
  "Contribution after plan, transaction, payment and ad costs — not revenue with the fees left out.",
  "Management, marketing and configuration together, so the payment fix and campaign land in the same week.",
  "One reconciled measurement setup before anyone argues about performance.",
  "Discipline specialists coordinated by one account lead who owns the number.",
  "You own the shop and data; we show what we did, what it cost and what moved.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Aoyama Skincare", sub: "STORES — beauty, Tokyo", img: "/images/case-studies-sabaa-beauty.webp", alt: "Skincare dropper bottles and a cream jar with wooden lids on marble", challenge: "A loyal salon following, but a card-only shop with translated-feeling copy and no repeat-purchase rhythm.", services: "STORES management, CRO and retention.", strategy: "Make the own shop easier than the marketplace: local payments, clear dispatch dates and replenishment reminders.", execution: "Japanese copy rewrite, payment and shipping configuration, product-page trust work and lifecycle messages.", result: "Repeat orders moved onto the owned shop across two seasonal cycles.", metrics: [{"value": "JP", "label": "Native copy"}, {"value": "Konbini", "label": "Payments added"}, {"value": "D2C", "label": "Repeat revenue"}] },
  { name: "Kita Outdoor", sub: "STORES — outdoor goods, Sapporo", img: "/images/aus-ind-sports.webp", alt: "A group training together in a gym", challenge: "Physical store and net shop holding different stock, with overselling every time a limited line dropped.", services: "Operations, inventory and marketing.", strategy: "One stock truth first, then seasonal drops planned around it.", execution: "Inventory process, limited-line rules, category rebuild and launch calendar.", result: "Drops stopped overselling, and the shop could promote with confidence.", metrics: [{"value": "1", "label": "Stock truth"}, {"value": "Drops", "label": "Planned"}, {"value": "Mobile", "label": "Faster pages"}] },
  { name: "Mori Gift Foods", sub: "STORES — gift food, Kyoto", img: "/images/ecommerce-creative-content-harvest-table.webp", alt: "Cardboard gift boxes with folded tissue paper on a table", challenge: "Strong products, weak gifting: no wrapping clarity, delivery-date guidance or seasonal sets.", services: "Creative, CRO and campaigns.", strategy: "Build the shop around the gift giver, not the product list.", execution: "Gift sets, noshi and message options explained, delivery cut-offs surfaced and seasonal campaigns prepared early.", result: "Seasonal peaks became planned revenue rather than a packing-room emergency.", metrics: [{"value": "Gift", "label": "Sets built"}, {"value": "Dates", "label": "Cut-offs clear"}, {"value": "Season", "label": "Ready early"}] },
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
    <div className="stj-card-head">
      <span className="stj-tile stj-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function StoresJapanAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero stj-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">STORES.jp Agency</Pill>
              <h1>A STORES.jp Agency for Shops Selling to Japan</h1>
              <p className="lead">Management, marketing and creative for STORES net shops in Japan — with the Japanese language, payment screening, delivery promises and legal display that decide whether domestic shoppers trust the store at all.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row stj-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a STORES.jp audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="stj-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-journey-discover.webp"
                  alt="Shopper holding a smartphone while browsing online"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="stj-hero-stats">
                {heroStats.map((s) => (
                  <div className="stj-hero-stat" key={s.label}>
                    <span className="stj-hero-stat-icon">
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
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>STORES.jp challenges we solve</h2>
            <p className="lead">Hosted software removes servers, not market entry. A STORES shop still needs an eligible seller, Japanese operation, local payment methods and delivery information precise enough for Japan. Most problems we inherit are those details left at defaults.</p>
          </div>
          <div className="stj-prob-grid">
            {problems.map((p) => (
              <article className="stj-prob-card" key={p.title}>
                <span className="stj-tile stj-tile-orange stj-tile-lg">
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
      <section className="section section-soft stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our STORES.jp services</h2>
            <p className="lead">Eight services across the whole operation. Each links to the specialist page; this page is about how they behave on a Japanese-first hosted platform with real customization limits.</p>
          </div>
          <div className="stj-services-grid">
            {services.map((s) => (
              <article className="stj-service-card" key={s.num}>
                <p className="stj-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="stj-closing">Comparing Japanese platforms? See <Link href="/base-japan-agency/">BASE</Link>, <Link href="/makeshop-agency/">MakeShop</Link> or <Link href="/platforms/">all platforms we support</Link>. Package detail is on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>STORES net shop management</h2>
            <p className="lead">The weekly work of a Japanese net shop — products, orders, unpaid konbini orders, dispatch dates and seasonal lines — documented and visible on a shared board.</p>
          </div>
          <div className="stj-ops-grid">
            {opsCards.map((c) => (
              <article className="stj-ops-card" key={c.title}>
                <Image
                  className="stj-card-img"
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
          <p className="stj-closing">Same operating model as our <Link href="/ecommerce-management/">eCommerce management</Link> service, tuned to Japanese payments, carriers and customer expectations.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>STORES.jp marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. The head start many brands waste is Japanese search and social intent that rewards native category content, not a translated foreign store.</p>
          </div>
          <div className="stj-lanes-grid">
            {lanes.map((lane) => (
              <article className="stj-lane-card" key={lane.title}>
                <Image
                  className="stj-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="stj-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="stj-lane-label-item">
                      <h4 className="stj-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right stj-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down stj-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="stj-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>STORES development &amp; configuration</h2>
            <p className="lead">STORES is hosted, so the work is theme, configuration, tracking and integrations within clear limits. We plan around what the platform allows rather than promising custom checkout code it does not.</p>
          </div>
          <Image
            className="stj-build-img"
            src="/images/ecommerce-web-design-hero.webp"
            alt="Two people reviewing a design on a desktop screen"
            width={1920}
            height={960}
          />
          <p className="stj-build-intro">Ten areas we work in on STORES. Eligibility, payments and shipping come first, because a beautiful theme cannot fix a shop that cannot take payouts or promise a delivery date.</p>
          <div className="stj-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="stj-closing">The full engineering and QA approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section stj-page stj-navy">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>STORES.jp CRO &amp; customer experience</h2>
            <p className="lead">Every step leaks for Japanese reasons: unclear tax-included price, vague dispatch timing, a missing payment method, returns information buried too deep. We measure the leak before changing the shop.</p>
          </div>
          <div className="stj-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="stj-journey-item">
                <h4 className="stj-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right stj-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="stj-conv-grid">
            {conversionCards.map((c) => (
              <article className="stj-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list stj-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="stj-closing stj-closing-navy">The hosted checkout limits customization, which makes price, delivery and payment messaging before checkout matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>STORES apps &amp; integrations</h2>
            <p className="lead">The STORES ecosystem is smaller than Shopify&rsquo;s, so each tool has to earn its place and some gaps are better solved by process than another subscription.</p>
          </div>
          <div className="stj-stack-grid">
            {stackCards.map((c) => (
              <article className="stj-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="stj-closing">Every engagement starts with a tool and integration audit: payments, carriers, inventory, accounting and marketplaces checked for overlap, cost and failure behaviour during a campaign.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our STORES.jp growth process</h2>
            <p className="lead">Six steps. The audit covers eligibility, payments and legal display as well as marketing, because any one of them can cap the whole shop.</p>
          </div>
          <div className="stj-steps-grid">
            {steps.map((s) => (
              <article className="stj-step-card" key={s.num}>
                <p className="stj-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="stj-closing">In Japan the constraint is as often trust, payment and delivery as it is traffic. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>STORES.jp services by business goal</h2>
            <p className="lead">Start from the outcome you need this quarter — a trusted Japanese shop done properly beats a fast launch shoppers do not believe.</p>
          </div>
          <div className="stj-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`stj-compare-row${i % 2 === 1 ? " stj-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your STORES.jp agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust. Ask us for evidence on any of them.</p>
          </div>
          <div className="stj-why-grid">
            {whyUs.map((w, i) => (
              <article className="stj-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>STORES.jp results &amp; case studies</h2>
            <p className="lead">Three Japanese shop engagements with the baseline, the work and the outcome. Full write-ups on the case studies page.</p>
          </div>
          <div className="stj-case-grid">
            {cases.map((c) => (
              <article className="stj-case-card" key={c.name}>
                <Image
                  className="stj-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="stj-case-sub">{c.sub}</p>
                <div>
                  <p className="stj-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="stj-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="stj-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="stj-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="stj-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="stj-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="stj-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row stj-case-btns">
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
      <section className="section stj-page">
        <div className="container">
          <div className="stj-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>STORES.jp FAQs</h2>
            <p className="lead">Eight questions that come up in most STORES.jp conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section stj-page final-cta-blue stj-cta">
        <div className="container">
          <h2>Find out whether STORES is the right shop for Japan</h2>
          <p className="lead">Book a STORES.jp audit. We will review eligibility, plan and fees, payments, shipping, legal display, SEO, ads, conversion and retention, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row stj-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a STORES.jp audit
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

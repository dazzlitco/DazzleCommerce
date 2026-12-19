import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Jumpseller Agency | Latin American Store Management",
  description: "Jumpseller agency for LatAm brands: Spanish stores, Webpay, OXXO and PSE payments, regional couriers, boleta and CFDI, CyberDay trading.",
  alternates: { canonical: "https://dazzlecommerce.com/jumpseller-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/jumpseller-agency/", siteName: "Dazzle Commerce",
    title: "Jumpseller Agency | Latin American Store Management", description: "Jumpseller agency for LatAm brands: Spanish stores, Webpay, OXXO and PSE payments, regional couriers, boleta and CFDI, CyberDay trading.",
  },
  twitter: {
    card: "summary_large_image", title: "Jumpseller Agency | Latin American Store Management", description: "Jumpseller agency for LatAm brands: Spanish stores, Webpay, OXXO and PSE payments, regional couriers, boleta and CFDI, CyberDay trading.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "How to start a Jumpseller store?", a: "Open the account in your country, load products in Spanish, connect domain and tax details, activate local payments and couriers, then test a real order end to end. In Chile that means Webpay or a gateway, Chilexpress or Starken rates and boleta electrónica before CyberDay dreams." },
  { q: "What does Jumpseller cost in general?", a: "A subscription by plan, plus gateway commissions, courier charges, domain, invoicing tools and any apps. Instalments and cash-payment methods change conversion and cost together, so we model pesos kept per delivered order." },
  { q: "Who is Jumpseller for?", a: "Latin American small and mid-sized brands — founded in Chile and used across Mexico, Colombia, Peru and Argentina — that want Spanish support, local payments and couriers without Shopify's assembly. Complex customisation will eventually chafe." },
  { q: "Does Jumpseller bring customers?", a: "No. Mercado Libre rents demand; Jumpseller is your own shop. Instagram, TikTok, Google, WhatsApp and email must create visits, and the list you build is the asset." },
  { q: "Which payments matter by country?", a: "Webpay and cards in Chile, OXXO and SPEI habits in Mexico, PSE and Nequi in Colombia, Mercado Pago across much of the region, Pix in Brazil. Availability follows your gateway and tax registration." },
  { q: "What about boletas, CFDI and taxes?", a: "Chilean boleta electrónica through the SII, Mexican CFDI, Colombian invoicing and local IVA remain yours. We connect the store flow to your accountant's system and never call a template tax compliance." },
  { q: "Jumpseller, Tiendanube or Shopify?", a: "Tiendanube is powerful in Argentina, Mexico and Brazil; Jumpseller is at home in Chile and Andean markets; Shopify offers the deepest ecosystem with more local assembly. Country and catalogue decide." },
  { q: "Can we migrate when we outgrow it?", a: "Yes, if products, customers, orders and URLs are kept exportable from the start. We document redirects and data so a later Shopify or VTEX move is a project, not an excavation." },
];

const heroStats = [
  { icon: "fa-solid fa-earth-americas", value: "LatAm", label: "Local by design" },
  { icon: "fa-solid fa-credit-card", value: "Payments", label: "Country gateways" },
  { icon: "fa-solid fa-truck-fast", value: "Couriers", label: "Local shipping" },
  { icon: "fa-solid fa-store", value: "Your store", label: "Your traffic" },
];

const heroChecks = [
  "Local payments verified country by country: Webpay, OXXO, PSE, Mercado Pago or Pix where available",
  "Boleta electrónica, CFDI or local invoicing connected to your accountant, not improvised",
  "CyberDay, Hot Sale and El Buen Fin stock and courier capacity planned in Spanish",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-language", title: "A US store, translated", body: "Spanish copy pasted over foreign payment, shipping and returns assumptions." },
  { icon: "fa-solid fa-credit-card", title: "Instalments missing", body: "Shoppers who expect cuotas find a checkout that only takes full payment." },
  { icon: "fa-solid fa-bullhorn", title: "No traffic plan", body: "A store launched as if Jumpseller supplied buyers. It does not." },
  { icon: "fa-solid fa-truck-fast", title: "Courier rates guessed", body: "Flat shipping that loses money outside the capital and kills conversion inside it." },
  { icon: "fa-solid fa-money-bill-wave", title: "Cash and transfer ignored", body: "Local payment habits treated as friction instead of revenue." },
  { icon: "fa-solid fa-file-invoice", title: "Invoicing an afterthought", body: "Boleta, factura and tax records sorted only when the accountant asks." },
  { icon: "fa-solid fa-comments", title: "WhatsApp disconnected", body: "The channel buyers actually message on left outside the store." },
  { icon: "fa-solid fa-store", title: "Marketplace cannibalisation", body: "Mercado Libre gets the catalogue, the store gets the leftovers." },
  { icon: "fa-solid fa-mobile-screen", title: "Mobile checkout untested", body: "Most LatAm traffic is on phones the owner never tested on." },
  { icon: "fa-solid fa-layer-group", title: "Themes pushed past limits", body: "Custom wishes forced into a hosted template until it breaks." },
  { icon: "fa-solid fa-chart-pie", title: "Cross-border assumed easy", body: "A second country treated as a currency toggle, not a new operation." },
  { icon: "fa-solid fa-percent", title: "Margins never totalled", body: "Subscription, gateway, courier and returns costs never in one number." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Jumpseller Store Build", href: "/ecommerce-management/", body: "Theme, domain, Spanish catalogue, taxes and tracking for one launch country." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "LatAm Payments Setup", href: "/ecommerce-marketing/", body: "Gateways, instalments, cash vouchers and transfers tested with real transactions." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Courier Configuration", href: "/ecommerce-seo/", body: "Chilexpress, Starken, Blue Express or local carriers zoned beyond the capital." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "Spanish SEO", href: "/ecommerce-ppc/", body: "Category and guide content in the Spanish your country searches, within platform limits." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Social and Search Growth", href: "/conversion-rate-optimization/", body: "Instagram, TikTok, Google and WhatsApp judged on delivered orders." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Mercado Libre Coordination", href: "/email-retention-marketing/", body: "Marketplace reach beside your store, with stock and prices governed." },
  { num: "07", icon: "fa-solid fa-code", title: "Conversion on Phones", href: "/ecommerce-development/", body: "Instalment display, courier cost and trust signals tested on mid-range Androids." },
  { num: "08", icon: "fa-solid fa-camera", title: "Retention and Lists", href: "/ecommerce-creative-content/", body: "Email and WhatsApp audiences you own, timed to payday and national sale events." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-store", title: "Catalogue in Local Spanish", img: "/images/ecommerce-web-design-category-template.webp", alt: "Spanish product page for a Jumpseller store", items: ["Sizes and units your country uses", "Stock shared with Mercado Libre carefully", "Collections for CyberDay and seasons", "Prices with gateway and courier inside"] },
  { icon: "fa-solid fa-credit-card", title: "Payments People Trust", img: "/images/conversion-rate-optimization-hero.webp", alt: "Checkout with local payment methods", items: ["Cards, transfers and cash options", "Instalments shown honestly", "Failed payments followed up"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers Beyond Santiago", img: "/images/ret-unbox.webp", alt: "Parcels prepared for regional courier pickup", items: ["Regions and provinces priced separately", "Pickup points where buyers prefer them", "Returns with a local address"] },
  { icon: "fa-solid fa-chart-column", title: "Pesos Kept", img: "/images/tlm-dashboard.webp", alt: "Report of delivered orders by region", items: ["Margin after gateway and courier", "Repeat buyers and list growth", "Event stock and sell-through"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Instagram", "TikTok", "Google", "WhatsApp"], title: "Demand Without a Marketplace", img: "/images/ecommerce-seo-hero.webp", alt: "Spanish social content for an online store", body: "Jumpseller supplies the shop, not the crowd. Content, search and WhatsApp build visits in local Spanish, measured to parcels delivered in Temuco as well as Santiago." },
  { labels: ["Instalments", "Courier clarity", "Trust"], title: "Converting LatAm Phones", img: "/images/ecommerce-web-design-basket-checkout.webp", alt: "Mobile checkout showing instalment options", body: "Cuotas, cash options, courier dates and a real business identity — the details that calm a first purchase." },
  { labels: ["Email", "WhatsApp", "Payday"], title: "Second Orders", img: "/images/ret-email.webp", alt: "Customer messages beside packed orders", body: "Lists you own and offers timed to payday, Fiestas Patrias, Hot Sale or El Buen Fin, depending on the flag on the store." },
];

const buildItemsA = [
  "Plan, theme and domain chosen for phone speed in Spanish",
  "Gateway tested: card, transfer, cash voucher and refund",
  "Courier zones priced beyond the capital",
  "Boleta, CFDI or local invoicing flow connected",
  "Catalogue, variants and search in local vocabulary",
];

const buildItemsB = [
  "Analytics and pixels checked against delivered orders",
  "WhatsApp support hours and scripts connected",
  "Returns and exchange costs inside margin",
  "Mercado Libre stock synchronised or deliberately separated",
  "Export and redirect plan if Shopify comes later",
];

const journeyLabels = [
  "Spanish ad",
  "Product page",
  "Cuotas or cash",
  "Courier",
  "Delivery",
  "Payday repeat",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Local creators and search terms", "Mercado Libre for reach, store for margin", "WhatsApp list from day one"] },
  { title: "Product Page", items: ["Price in pesos, cuotas clear", "Courier cost before checkout", "Sizes in local conventions"] },
  { title: "Checkout", items: ["Webpay, OXXO, PSE or transfer as expected", "Document fields by country", "No surprise shipping"] },
  { title: "After Purchase", items: ["Tracking messages in Spanish", "Exchange before refund", "Payday repeat offers"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-credit-card", title: "Gateways", items: ["Local cards and transfers", "Cash vouchers and instalments", "Payout reconciliation"] },
  { icon: "fa-solid fa-truck-fast", title: "Couriers", items: ["National and regional carriers", "Pickup points", "Returns labels"] },
  { icon: "fa-solid fa-file-invoice", title: "Invoicing", items: ["SII boleta or CFDI flow", "Accountant exports", "Stock across channels"] },
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["WhatsApp and email", "Spanish ad tracking", "Reviews and loyalty"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Margin by region", "Event sell-through", "Exports you own"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Country Audit", body: "Tax, gateways, couriers, catalogue and margin in one market." },
  { num: "02", title: "Pesos per Parcel", body: "Subscription, gateway, courier, returns and ads together." },
  { num: "03", title: "Spanish Build", body: "Store and content written for local buyers." },
  { num: "04", title: "Test Orders", body: "Capital, region, cash payment and a return." },
  { num: "05", title: "Trade the Events", body: "CyberDay, Hot Sale or El Buen Fin with secured stock." },
  { num: "06", title: "Grow or Graduate", body: "New country, or Shopify when ceilings cost money." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch in Chile", fit: "Webpay, Chilexpress and boleta electrónica from day one." },
  { goal: "Sell in Mexico", fit: "OXXO habits, CFDI and courier zones beyond CDMX." },
  { goal: "Escape Mercado Libre fees", fit: "Discovery there, customers and margin in your store." },
  { goal: "Fix phone conversion", fit: "Cuotas, courier clarity and trust signals." },
  { goal: "Survive CyberDay", fit: "Stock, prices and pickup capacity committed early." },
  { goal: "Build a WhatsApp list", fit: "Repeat orders without renting every visit." },
  { goal: "Know regional margin", fit: "Courier cost by region inside the number." },
  { goal: "Decide Jumpseller or Tiendanube", fit: "Country strength and ceilings compared plainly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-earth-americas", title: "Country First", items: [] },
  { icon: "fa-solid fa-store", title: "Local Payments", items: [] },
  { icon: "fa-solid fa-percent", title: "Invoicing Connected", items: [] },
  { icon: "fa-solid fa-envelope", title: "Regions Priced", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Spanish That Sells", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Event Discipline", items: [] },
  { icon: "fa-solid fa-people-group", title: "List Ownership", items: [] },
  { icon: "fa-solid fa-chart-column", title: "Graduation Honesty", items: [] },
];

const whyUsBodies = [
  "Chile, Mexico and Colombia are different operations.",
  "Webpay, OXXO, PSE or Mercado Pago verified.",
  "Boleta and CFDI flows with your accountant.",
  "Santiago promises never copied to Aysén.",
  "Vocabulary and sizes from your country.",
  "CyberDay stock before CyberDay ads.",
  "WhatsApp and email audiences in your name.",
  "Tiendanube or Shopify recommended when they fit.",

];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The Santiago Skincare Brand", sub: "Jumpseller — Chile direct-to-consumer", img: "/images/bty-merchandising.webp", alt: "Skincare tubes, jars and a perfume bottle arranged on striped linen", challenge: "A translated template, no instalment messaging, courier rates losing money outside the capital.", services: "Store rebuild, payments, shipping and SEO.", strategy: "Chile-first checkout and Spanish search content.", execution: "Zoned courier rates, local gateways and mobile testing on real phones.", result: "Illustrative outcome: a store that feels local because it is.", metrics: [{"value": "Payments", "label": "Local first"}, {"value": "Shipping", "label": "By zone"}, {"value": "Mobile", "label": "Tested"}] },
  { name: "Illustrative: The Mexican Homeware Seller", sub: "Jumpseller — marketplace plus store", img: "/images/case-studies-lumen-atelier.webp", alt: "Rail of neutral-toned garments in a bright clothing studio", challenge: "Marketplaces owned every customer; the store was a neglected catalogue.", services: "Channel strategy, WhatsApp and retention.", strategy: "Marketplace for discovery, store for margin and repeat orders.", execution: "Email and WhatsApp capture, store-only bundles, honest price architecture.", result: "Illustrative outcome: repeat buyers finally belonging to the brand.", metrics: [{"value": "Channels", "label": "Split cleanly"}, {"value": "Repeat", "label": "Owned"}, {"value": "Margin", "label": "Known"}] },
  { name: "Illustrative: The Colombian Fashion Label", sub: "Jumpseller — social to store", img: "/images/fsh-merchandising.webp", alt: "Folded shirt, wallet, glasses and accessories arranged as a flat lay", challenge: "Instagram sales by direct message, stock chaos, cash and transfer handled by screenshot.", services: "Build, inventory and paid social.", strategy: "A real catalogue behind the content that already worked.", execution: "Sizes and stock discipline, local payments and a returns process.", result: "Illustrative outcome: social demand landing on a store that can fulfil it.", metrics: [{"value": "Stock", "label": "One truth"}, {"value": "Checkout", "label": "Real"}, {"value": "Returns", "label": "Documented"}] },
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
    <div className="jmp-card-head">
      <span className="jmp-tile jmp-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function JumpsellerAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero jmp-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Jumpseller Agency</Pill>
              <h1>A Jumpseller Agency for Latin American Brands Selling Locally</h1>
              <p className="lead">Jumpseller agency work for Chilean, Mexican, Colombian and Peruvian brands: Spanish stores, Webpay, OXXO or PSE payments, couriers that reach beyond the capital, and boleta or CFDI invoicing connected properly. Founded in Chile, Jumpseller knows the region's plumbing; we bring traffic, event trading and honest ceilings versus Tiendanube and Shopify.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row jmp-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jumpseller audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="jmp-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/dub-commerce-mobile.webp"
                  alt="Smartphone used for mobile shopping"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="jmp-hero-stats">
                {heroStats.map((s) => (
                  <div className="jmp-hero-stat" key={s.label}>
                    <span className="jmp-hero-stat-icon">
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
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Where LatAm stores lose the sale</h2>
            <p className="lead">Cards only in a cash-voucher country, Santiago courier prices for Aysén, CyberDay stock that existed in a spreadsheet. Local detail is the conversion rate.</p>
          </div>
          <div className="jmp-prob-grid">
            {problems.map((p) => (
              <article className="jmp-prob-card" key={p.title}>
                <span className="jmp-tile jmp-tile-orange jmp-tile-lg">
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
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Jumpseller services</h2>
            <p className="lead">Build, payments, couriers, Spanish SEO and retention around delivered orders.</p>
          </div>
          <div className="jmp-services-grid">
            {services.map((s) => (
              <article className="jmp-service-card" key={s.num}>
                <p className="jmp-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">Comparing routes? See <Link href="/tiendanube-agency/">Tiendanube</Link>, <Link href="/shopify-agency/">Shopify</Link> or <Link href="/woocommerce-agency/">WooCommerce</Link>, or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Running the tienda each week</h2>
            <p className="lead">Catalogue, gateway exceptions, regional parcels and pesos kept, in one report.</p>
          </div>
          <div className="jmp-ops-grid">
            {opsCards.map((c) => (
              <article className="jmp-ops-card" key={c.title}>
                <Image
                  className="jmp-card-img"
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
          <p className="jmp-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to local payments and delivery reality.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Demand, cuotas and payday repeats</h2>
            <p className="lead">Jumpseller is not Mercado Libre. Visits must be earned in Spanish and kept through WhatsApp.</p>
          </div>
          <div className="jmp-lanes-grid">
            {lanes.map((lane) => (
              <article className="jmp-lane-card" key={lane.title}>
                <Image
                  className="jmp-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="jmp-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="jmp-lane-label-item">
                      <h4 className="jmp-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right jmp-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down jmp-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Setup country by country</h2>
            <p className="lead">Hosted software with regional payments and Spanish support, and bounded customisation we name early.</p>
          </div>
          <Image
            className="jmp-build-img"
            src="/images/ecommerce-development-hero.webp"
            alt="Laptop showing code on screen in a dim workspace"
            width={1920}
            height={960}
          />
          <p className="jmp-build-intro">Ten build areas, with gateways, couriers and invoicing ahead of decoration.</p>
          <div className="jmp-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="jmp-closing">Where custom work belongs — tracking, integrations and the eventual step-up store — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section jmp-page jmp-navy">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Conversion on mid-range phones</h2>
            <p className="lead">Instalments, cash options and courier dates tested as buyers in Temuco or Medellín see them.</p>
          </div>
          <div className="jmp-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="jmp-journey-item">
                <h4 className="jmp-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right jmp-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="jmp-conv-grid">
            {conversionCards.map((c) => (
              <article className="jmp-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list jmp-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="jmp-closing jmp-closing-navy">Checkout control is bounded on a hosted platform, which makes payment presentation, shipping clarity and trust around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Gateways, couriers and boletas</h2>
            <p className="lead">The useful stack is local: payments, carriers, invoicing and lists.</p>
          </div>
          <div className="jmp-stack-grid">
            {stackCards.map((c) => (
              <article className="jmp-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="jmp-closing">We start by tracing an order from Instagram to a regional doorstep, invoice included.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>From country audit to CyberDay</h2>
            <p className="lead">Six stages, because event traffic on broken courier zones just scales refunds.</p>
          </div>
          <div className="jmp-steps-grid">
            {steps.map((s) => (
              <article className="jmp-step-card" key={s.num}>
                <p className="jmp-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="jmp-closing">The constraint is often payments or regions, not creative. We audit the chain.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Pick the country and bottleneck</h2>
            <p className="lead">Launch, regions, or an event — one operation at a time.</p>
          </div>
          <div className="jmp-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`jmp-compare-row${i % 2 === 1 ? " jmp-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why LatAm brands work with us</h2>
            <p className="lead">Local payments, invoicing and regional margin, plainly reported.</p>
          </div>
          <div className="jmp-why-grid">
            {whyUs.map((w, i) => (
              <article className="jmp-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Illustrative Jumpseller patterns</h2>
            <p className="lead">Three illustrative stores across Chile, Mexico and social selling — examples, not invented statistics.</p>
          </div>
          <div className="jmp-case-grid">
            {cases.map((c) => (
              <article className="jmp-case-card" key={c.name}>
                <Image
                  className="jmp-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="jmp-case-sub">{c.sub}</p>
                <div>
                  <p className="jmp-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="jmp-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="jmp-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="jmp-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="jmp-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="jmp-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="jmp-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row jmp-case-btns">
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
      <section className="section jmp-page">
        <div className="container">
          <div className="jmp-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Jumpseller FAQs</h2>
            <p className="lead">Eight questions that come up in most Jumpseller conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section jmp-page final-cta-blue jmp-cta">
        <div className="container">
          <h2>What does your store keep after couriers and gateways?</h2>
          <p className="lead">Send a month of orders by region. We will review payments, invoicing, stock and traffic, then name the first two repairs.</p>
          <div className="btn-row jmp-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Jumpseller audit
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

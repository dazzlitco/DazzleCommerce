import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "eCommerce Virtual Assistant Services | Dazzle Commerce",
  description: "Hire a managed eCommerce virtual assistant for listings, orders, customer messages and catalog upkeep — trained, supervised and accountable.",
  alternates: { canonical: "https://dazzlecommerce.com/ecommerce-virtual-assistant/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/ecommerce-virtual-assistant/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Virtual Assistant Services | Dazzle Commerce",
    description: "Hire a managed eCommerce virtual assistant for listings, orders, customer messages and catalog upkeep — trained, supervised and accountable.",
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Virtual Assistant Services | Dazzle Commerce",
    description: "Hire a managed eCommerce virtual assistant for listings, orders, customer messages and catalog upkeep — trained, supervised and accountable.",
  },
};

const heroChecks = [
  "Recruited, trained and supervised by us — no hiring process for you",
  "Documented SOPs for every recurring task, so quality does not depend on memory",
  "Cover arranged for leave and peak season, instead of one person going quiet",
];

const problems = [
  { title: "You become the recruiter", body: "Writing the advert, filtering applications, running test tasks and interviews across time zones. Weeks pass before a single order is processed, and the best candidates are hired by agencies anyway.", icon: "fa-solid fa-magnifying-glass" },
  { title: "Training lives in your head", body: "Returns policy exceptions, which supplier file to trust, how variants are named. If none of it is written down, every new assistant restarts from zero and you teach the same lesson three times.", icon: "fa-solid fa-brain" },
  { title: "No cover, no continuity", body: "One person holds the inbox, the listing queue and the passwords. A holiday, an illness or a resignation becomes an operational emergency rather than a diary note.", icon: "fa-solid fa-user-slash" },
  { title: "Quality checked by customers", body: "Wrong sizes in listings, copy-pasted replies, refunds issued twice. Without supervision, errors surface as complaints and bad reviews — the most expensive QA process there is.", icon: "fa-solid fa-triangle-exclamation" },
  { title: "Access given too loosely", body: "Shared logins and full admin rights because it was quicker. That is a security and accountability problem the day the relationship ends, however well it started.", icon: "fa-solid fa-key" },
  { title: "Tasks done, nobody improving them", body: "An unsupervised assistant repeats the process exactly as taught, including the parts that waste an hour a day. Nobody is tasked with noticing that a template or automation would fix it.", icon: "fa-solid fa-arrows-rotate" },
];

const services = [
  { title: "Product Listing & Catalog Upkeep", body: "New products uploaded with correct titles, variants, images, attributes and categories, plus the unglamorous maintenance that keeps a catalog honest: discontinued lines removed, prices and images updated, broken variants fixed, and feed errors cleared before a marketplace suppresses the listing.", icon: "fa-solid fa-box-open", img: "/images/ecommerce-creative-content-product-descriptions.webp", imgW: 1920, imgH: 1280, alt: "Assistant preparing product listings and descriptions for an online store" },
  { title: "Order Processing & Fulfilment Admin", body: "Orders checked against stock, labels and pick lists prepared where your setup needs it, tracking uploaded on time, and exceptions — address problems, failed payments, split shipments — flagged the same day rather than discovered when the customer asks.", icon: "fa-solid fa-truck-fast", img: "/images/usa-region-fulfilment.webp", imgW: 1920, imgH: 1280, alt: "Warehouse fulfilment operation supported by an eCommerce virtual assistant" },
  { title: "Customer Messages & Returns", body: "Inbox and marketplace messages answered in your tone from approved templates, with judgement about what to escalate. Returns and refunds processed to policy, reasons logged, and repeat complaints reported back so the listing or packaging causing them can be fixed.", icon: "fa-solid fa-envelope-open-text", img: "/images/book-a-strategy-call-consultant.webp", imgW: 1920, imgH: 1080, alt: "Support specialist answering customer messages for an eCommerce business" },
  { title: "Stock, Suppliers & Purchase Admin", body: "Stock levels reconciled across channels, low-stock alerts raised before a bestseller runs out, supplier invoices and delivery notes matched, and purchase order paperwork kept in one place. The assistant prepares; you approve anything that spends money.", icon: "fa-solid fa-boxes-stacked", img: "/images/ecommerce-growth-assessment-stock-check.webp", imgW: 1920, imgH: 1280, alt: "Stock check in a storeroom coordinated by a virtual assistant" },
  { title: "Reporting & Data Entry", body: "Daily and weekly numbers pulled into one agreed sheet — sales by channel, refunds, bestsellers, stock cover — so your Monday starts with facts instead of five logins. Clean data entry underneath it, because a dashboard built on typos is decoration.", icon: "fa-solid fa-table-list", img: "/images/ecommerce-growth-assessment-analyst.webp", imgW: 1920, imgH: 1280, alt: "Analyst compiling eCommerce sales reporting on a laptop" },
  { title: "Store Admin & Marketing Support", body: "Discount codes set up and retired, banners and collection orders updated for campaigns, reviews monitored, blog and email content uploaded and formatted. The execution layer that means a campaign planned on Tuesday is actually live on Thursday.", icon: "fa-solid fa-bullhorn", img: "/images/ecommerce-creative-content-promotional-banners.webp", imgW: 1920, imgH: 1280, alt: "Promotional banners being prepared for an online store campaign" },
];

const processSteps = [
  { num: "01", title: "Workload Audit", body: "We list what actually consumes your week, how often, in which systems, and what good looks like. Tasks needing specialist judgement are separated from tasks needing reliable hands." },
  { num: "02", title: "SOPs Written With You", body: "Each recurring task becomes a written procedure: steps, templates, escalation rules and what never to do without asking. You approve them before anyone touches an account." },
  { num: "03", title: "Assistant Assigned", body: "We match a trained assistant to your channels and hours, introduce them properly, and set up staff accounts with least-privilege permissions in every system." },
  { num: "04", title: "Supervised Ramp-Up", body: "Early work is checked closely by a supervisor, errors are corrected in the SOP rather than blamed on the person, and volume increases only as accuracy is proven." },
  { num: "05", title: "Steady Operations", body: "Daily task lists, agreed response windows and a weekly summary of what was done, what is stuck and what needs your decision. No silent weeks." },
  { num: "06", title: "Review & Expand", body: "Monthly review of hours, error patterns and automation opportunities. Scope grows, shrinks or shifts with your season, without a new hiring process each time." },
];

const scopeGroups = [
  { title: "Catalog", icon: "fa-solid fa-box-open", items: ["Product uploads and variants", "Price and image updates", "Feed error clearing", "Discontinued line removal"] },
  { title: "Orders", icon: "fa-solid fa-cart-shopping", items: ["Order and address checks", "Tracking uploads", "Returns and refunds to policy", "Exception flagging same day"] },
  { title: "Customers", icon: "fa-solid fa-envelope", items: ["Inbox and marketplace replies", "Review monitoring", "Complaint pattern logging", "Escalation, not improvisation"] },
  { title: "Back Office", icon: "fa-solid fa-table-list", items: ["Stock reconciliation", "Supplier paperwork", "Weekly reporting sheets", "Campaign and code setup"] },
];

const whyUs = [
  { title: "Accountability with a name", body: "If work slips, you talk to us and we fix it — retrain, reassign or rewrite the SOP. You are not managing a stranger's performance across a time zone at midnight.", icon: "fa-solid fa-handshake" },
  { title: "Cover is our problem", body: "Leave, illness and turnover are planned for inside the team. Your inbox does not stop because one person is away, and peak season can flex up.", icon: "fa-solid fa-people-group" },
  { title: "Supervised quality", body: "Work is sampled and checked by a supervisor who knows eCommerce, so errors are caught in the account rather than in your reviews.", icon: "fa-solid fa-clipboard-check" },
  { title: "Specialists one desk away", body: "When a task needs an SEO, a designer or a marketplace specialist, the assistant escalates internally instead of guessing. You approve the scope before it happens.", icon: "fa-solid fa-layer-group" },
  { title: "Security done properly", body: "Staff accounts, least-privilege permissions, no shared master passwords, and access removed cleanly if you ever leave. Documented from day one.", icon: "fa-solid fa-shield-halved" },
  { title: "SOPs you own", body: "The procedures we write together are yours. If you later hire in-house, your new starter inherits a manual instead of folklore.", icon: "fa-solid fa-book" },
];

const scenarios = [
  { label: "MULTI-CHANNEL SELLER · STORE + MARKETPLACES", title: "The owner is the order desk", situation: "A growing seller spends the first three hours of every day on messages, tracking uploads and returns across their store and two marketplaces. Product development and supplier negotiation — the work only they can do — happens in the leftovers.", approach: "Audit the week, write SOPs for the recurring admin, and hand the morning routine to an assistant with clear escalation rules. The owner keeps approvals and exceptions, and gets their mornings back for growth work.", img: "/images/marketplace-management-marketing-hero.webp", imgW: 1920, imgH: 1280, alt: "Multi-channel marketplace operations on screens in an office" },
  { label: "SEASONAL RETAILER · PEAK-HEAVY", title: "Quiet in February, drowning in November", situation: "A gift-led store needs little help most of the year and far more than one hire can give in peak. A permanent employee is unaffordable in the trough; temporary staff arrive untrained at the worst moment.", approach: "A small steady scope through the year keeps the SOPs and knowledge alive, then hours and cover flex up for peak with people who already know the catalog and the returns policy.", img: "/images/case-kitchenary.webp", imgW: 1920, imgH: 1280, alt: "Kitchen products on shelves in a seasonal retail business" },
  { label: "LARGE CATALOG · FEED-DRIVEN", title: "Thousands of SKUs, constant small breakages", situation: "A broad catalog fed by suppliers generates daily feed errors, suppressed listings and stale prices. Nobody owns the queue, so products quietly stop selling and are noticed weeks later.", approach: "The assistant owns a daily catalog health routine — errors cleared, suppressions chased, prices checked — with a weekly report of what broke and why, so supplier feed problems get fixed at source.", img: "/images/ecommerce-growth-assessment-report.webp", imgW: 2048, imgH: 1152, alt: "Catalog health report being reviewed on a laptop" },
];

const engagements = [
  { title: "Part-Time Assistant", body: "A set block of hours each week for the recurring admin — usually inbox, orders and catalog upkeep — with supervision and SOPs included.", icon: "fa-solid fa-clock", items: ["Agreed weekly hours", "SOPs and supervision included", "Weekly summary"] },
  { title: "Dedicated Assistant", body: "A full-time assistant embedded in your operations when volume justifies it, still supervised and covered by our team rather than employed by you.", icon: "fa-solid fa-user-check", items: ["Your channels, your hours", "Cover for leave included", "Monthly operations review"] },
  { title: "Inside Full Management", body: "Assistant hours bundled with channel management or SEO, so execution and strategy sit in one team with one report and one point of accountability.", icon: "fa-solid fa-layer-group", items: ["Specialists plus execution", "One roadmap, one report", "Scope flexes with season"] },
];

const faqs = [
  { q: "Is this a jobs board or a recruitment service?", a: "Neither. We are an agency supplying a managed service: the assistant is part of our team, trained and supervised by us, and we remain accountable for the work. You do not advertise a role, interview candidates or become anyone's employer. If you are looking for a job as a virtual assistant, this page is not a vacancy listing." },
  { q: "What tasks can an eCommerce virtual assistant actually do?", a: "The recurring operational layer: product uploads and catalog upkeep, order checks and tracking, customer messages and returns to policy, stock reconciliation, supplier paperwork, reporting sheets and campaign setup. What they should not do unsupervised is strategy — pricing decisions, advertising or SEO — which is why specialists sit behind them in our team." },
  { q: "How do you handle access and security?", a: "Through proper staff or user accounts with the minimum permissions the tasks require, never your master login. Access is listed in one document, two-factor authentication stays on, and anything involving payments or refunds follows rules you approve in the SOP. If the engagement ends, access is removed cleanly and confirmed." },
  { q: "What happens when my assistant is on leave or ill?", a: "Cover is arranged inside the team using your written SOPs, which is the main reason we insist on writing them. Planned leave is scheduled around your peaks where possible, and you are told in advance who is covering. The function continues; that is what you are paying an agency for." },
  { q: "Do I need to train the assistant myself?", a: "You contribute the knowledge; we do the training. In the setup stage we interview you, watch how tasks are currently done and turn that into procedures you approve. Our supervisor then trains and checks the assistant against those procedures, so your time goes into decisions rather than repeated explanations." },
  { q: "Which platforms and marketplaces can they work in?", a: "Your own store plus the marketplaces our team manages daily, including Amazon, eBay, Etsy and Walmart Marketplace, along with the usual helpdesk, shipping and inventory tools. If you use something unusual, tell us on the call and we will say plainly whether we know it or would be learning it on your time." },
  { q: "How much does an eCommerce virtual assistant cost?", a: "It depends on hours, task complexity and the hours of cover you need, so we quote after the workload audit rather than publishing a rate that fits nobody. Managed help costs more per hour than a raw freelancer and usually less per finished task, once recruitment, training, supervision and gaps are counted honestly." },
  { q: "Can we start small?", a: "Yes, and most clients should. Start with the two or three task blocks that hurt most, prove accuracy over a few weeks, then expand. A small, well-documented start builds the SOPs and trust that make a larger scope safe, instead of handing over everything on day one and hoping." },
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
      "@id": "https://dazzlecommerce.com/ecommerce-virtual-assistant/#service",
      name: "eCommerce Virtual Assistant Services",
      serviceType: "Managed eCommerce virtual assistant",
      url: "https://dazzlecommerce.com/ecommerce-virtual-assistant/",
      description: "Hire a managed eCommerce virtual assistant for listings, orders, customer messages and catalog upkeep — trained, supervised and accountable.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "eCommerce Virtual Assistant Services", item: "https://dazzlecommerce.com/ecommerce-virtual-assistant/" },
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

export default function EcommerceVirtualAssistantPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero ecvas-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-headset">eCommerce Virtual Assistant</Pill>
              <h1>An eCommerce Virtual Assistant, Managed Properly</h1>
              <p className="lead">A trained virtual assistant for eCommerce operations — listings, orders, messages, stock checks and the daily admin that eats your week — supplied, supervised and quality-checked by our agency. This is a managed service, not a jobs board and not a freelancer you have to recruit yourself.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row ecvas-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Discuss your assistant</Link>
                <Link className="btn btn-outline" href="/pricing/">See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/about-team-4.webp" alt="eCommerce virtual assistant working on store operations at a desk" width={1600} height={1600} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section ecvas-page">
        <div className="container">
          <div className="ecvas-intro-grid">
            <div>
              <Pill icon="fa-solid fa-compass">Managed, Not Marketplaced</Pill>
              <h2 className="ecvas-intro-h2">Hire the outcome, not the job advert</h2>
              <p className="ecvas-intro-p">Most owners who search for a virtual assistant for eCommerce do not actually want to run a recruitment process. They want the inbox cleared before noon, new products listed the day stock lands, returns processed without a backlog, and a spreadsheet that is true. Posting on a freelance marketplace gets you hundreds of applications, a week of interviews, and then the training, supervision and replacement risk all land on you. We sell the opposite arrangement: you describe the workload, we assign a trained assistant from our team, write the standard operating procedures with you, and remain accountable for the work being done to that standard.</p>
              <p className="ecvas-intro-p">That distinction matters most when something goes wrong. If your assistant is ill during Black Friday week, a freelancer arrangement leaves you doing order admin at midnight; a managed service rearranges cover because the contract is for the function, not the individual. If a task turns out to need a specialist — a listing rewrite rather than a listing upload, say — the assistant escalates inside our team instead of quietly doing their best. Amazon-only sellers often prefer our dedicated <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link> service, where Seller Central is the whole job.</p>
              <p className="ecvas-intro-p">Assistants work across the channels you actually sell on: your own store, plus the marketplaces covered by our <Link href="/marketplace-management-marketing/">marketplace management</Link> team, from <Link href="/etsy-shop-management/">Etsy</Link> and <Link href="/ebay-store-management/">eBay</Link> to <Link href="/walmart-marketplace-management/">Walmart Marketplace</Link>. Access is granted through proper staff accounts and permissions, never by sharing your main password, and every recurring task is documented so you can audit exactly what happens in your accounts.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-growth-assessment-checklist.webp" alt="Checklist and laptop used to plan virtual assistant tasks for an online store" width={1920} height={1280} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why the freelance VA route so often disappoints</h2>
          <p className="lead">The failure is rarely effort. It is that recruitment, training and supervision were quietly included in your job description.</p>
          <div className="ecvas-grid">
            {problems.map((it) => (
              <article className="ecvas-card ecvas-iconbox-card" key={it.title}>
                <span className="ecvas-icon-tile ecvas-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>What your eCommerce virtual assistant handles</h2>
          <p className="lead">Six blocks of daily operations. Your SOP decides the exact mix; most clients start with two or three and expand once trust is earned.</p>
          <div className="ecvas-serv-grid">
            {services.map((it) => (
              <article className="ecvas-card ecvas-serv-card" key={it.title}>
                <Image className="ecvas-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="ecvas-serv-head">
                  <span className="ecvas-icon-tile ecvas-tile-blue ecvas-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="ecvas-serv-close">Assistants execute; specialists decide. When the workload needs strategy rather than hands, it steps up to our <Link href="/services/">full eCommerce services</Link> — <Link href="/ecommerce-seo/">SEO</Link>, <Link href="/marketplace-seo/">marketplace SEO</Link> or channel management — instead of being improvised.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>How a managed assistant engagement starts</h2>
          <p className="lead">Six stages, deliberately boring. Boring is what you want from operations.</p>
          <div className="ecvas-process-grid">
            {processSteps.map((it) => (
              <article className="ecvas-card ecvas-step-card" key={it.num}>
                <span className="ecvas-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>The task list, in plain terms</h2>
          <p className="lead">Concrete jobs inside your store and marketplace accounts, governed by your SOPs.</p>
          <div className="ecvas-scope-grid">
            {scopeGroups.map((g) => (
              <article className="ecvas-card ecvas-scope-card" key={g.title}>
                <div className="ecvas-scope-head">
                  <span className="ecvas-icon-tile ecvas-tile-blue ecvas-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why hire through an agency instead of a marketplace</h2>
          <p className="lead">Because the expensive part was never the hourly rate. It was recruitment, training, supervision and the gaps in between.</p>
          <div className="ecvas-why-grid">
            {whyUs.map((it) => (
              <article className="ecvas-card ecvas-iconbox-card" key={it.title}>
                <span className="ecvas-icon-tile ecvas-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>What this work looks like in practice</h2>
          <p className="lead">Three common situations and how we would approach each. Illustrative, deliberately without invented numbers.</p>
          <div className="ecvas-proof-grid">
            {scenarios.map((c) => (
              <article className="ecvas-card ecvas-case-card" key={c.title}>
                <Image className="ecvas-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="ecvas-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="ecvas-case-label">THE SITUATION</h6>
                <p className="ecvas-case-problem">{c.situation}</p>
                <h6 className="ecvas-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="ecvas-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="ecvas-proof-disclaimer">These are illustrative scenarios based on the patterns we see most often, not named client results, and no outcome is promised. For published work, see <Link href="/case-studies/">our case studies</Link>; for your own business, we will talk through a realistic range on the call.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">Scoped by hours and task mix after the workload audit. No rate is quoted here because a number without knowing the work would be invented.</p>
          <div className="ecvas-grid">
            {engagements.map((e) => (
              <article className="ecvas-card ecvas-iconbox-card" key={e.title}>
                <span className="ecvas-icon-tile ecvas-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="ecvas-serv-close">How scoping and fees work is explained on our <Link href="/pricing/">pricing page</Link>. If you are unsure which shape fits, <Link href="/contact/">tell us about the business</Link> and we will recommend the smallest sensible start.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section ecvas-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>eCommerce virtual assistant FAQs</h2>
          <p className="lead">Eight questions owners ask before handing over the daily operations.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="ecvas-faq-guide">Amazon-only? See our dedicated <Link href="/amazon-virtual-assistant/">Amazon virtual assistant</Link> service, and <Link href="/faqs/">the full FAQ page</Link> for general agency questions.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue ecvas-page ecvas-cta">
        <div className="container">
          <h2>Get the daily operations off your desk</h2>
          <p className="lead">Book a strategy call and bring your actual week with you. We will separate what needs you from what merely has you, and tell you plainly what an assistant could take, what it would involve, and what we would not delegate.</p>
          <div className="btn-row ecvas-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

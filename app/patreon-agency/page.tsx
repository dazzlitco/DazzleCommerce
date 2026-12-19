import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion, { type Faq } from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Patreon Agency | Patreon Membership Management & Growth",
  description: "Patreon agency for podcasters, YouTubers and creators: tiers, member content, churn, launches and email — with honest fees, policy, tax and scope advice.",
  alternates: { canonical: "https://dazzlecommerce.com/patreon-agency/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article", locale: "en_US", url: "https://dazzlecommerce.com/patreon-agency/", siteName: "Dazzle Commerce",
    title: "Patreon Agency | Patreon Membership Management & Growth", description: "Patreon agency for podcasters, YouTubers and creators: tiers, member content, churn, launches and email — with honest fees, policy, tax and scope advice.",
  },
  twitter: {
    card: "summary_large_image", title: "Patreon Agency | Patreon Membership Management & Growth", description: "Patreon agency for podcasters, YouTubers and creators: tiers, member content, churn, launches and email — with honest fees, policy, tax and scope advice.",
  },
  other: { "twitter:label1": "Time to read", "twitter:data1": "Less than a minute" },
};

const faqs: Faq[] = [
  { q: "What is Patreon, and who is it for?", a: "Patreon is a membership platform where fans pay recurring amounts for tiers of content, community and access — strongest for podcasters, YouTubers, writers, musicians and educators with a devoted audience. Digital products and one-off sales exist, but Patreon is primarily a membership machine, not an eCommerce checkout; a catalogue usually belongs in a real store beside it." },
  { q: "How much does Patreon cost in general?", a: "Generally a platform fee that varies by plan, plus payment-processing charges, app-store effects where members join through mobile apps, currency conversion and your own production and tax costs. Plans and fee structures have changed before, so we model net income per member at your tier mix rather than quoting a headline percentage here." },
  { q: "Does Patreon bring me members?", a: "Discovery and recommendations exist, but members overwhelmingly come from your free content, list and community. Patreon converts devotion your work already earned; it does not manufacture it. If free reach is thin, we build that first and say so plainly." },
  { q: "How should tiers be priced and structured?", a: "Fewer tiers than enthusiasm suggests, each with a clear reason to exist and perks you can deliver in a bad month, not only a good one. Annual options, founding pricing and limited tiers are used deliberately. Most churn is designed in at launch by promising a second full-time job." },
  { q: "What actually reduces churn?", a: "Keeping promises on schedule, member content that is genuinely extra rather than leftovers, onboarding that shows new members the archive, community that feels inhabited, and exit and pause handling that respects people. Discounts paper over churn; cadence and value fix it." },
  { q: "What about content policy and taxes?", a: "Platform content policy, payment-processor rules and app-store restrictions all apply, and adult or sensitive categories face tighter limits — we check current rules before income depends on them. Patreon generally handles some sales taxes on memberships in relevant places, but your income tax, registration and records remain yours, with your adviser’s position governing." },
  { q: "Patreon, Ko-fi or your own membership?", a: "Patreon is the deepest ready-made membership system, with media, posts, community and member management. Ko-fi is lighter, better for tips and small shops. Your own site with membership software gives control and margin at the price of assembly, support and payment risk. We compare net income, effort and portability." },
  { q: "Who owns the members and content?", a: "Your content remains yours subject to platform terms, and member relationships should be as portable as terms and consent allow. We keep source files, archive, domain, analytics and an email list in your name, so no single platform is your only route to the people who fund you." },
];

const heroStats = [
  { icon: "fa-solid fa-users", value: "Members", label: "Recurring income" },
  { icon: "fa-solid fa-layer-group", value: "Tiers", label: "Few and clear" },
  { icon: "fa-solid fa-rotate-right", value: "Churn", label: "Managed monthly" },
  { icon: "fa-solid fa-podcast", value: "Content", label: "Cadence kept" },
];

const heroChecks = [
  "Tiers designed for a bad month, priced on net income after platform, processing and app-store effects",
  "Free content and your list treated as the funnel, because Patreon discovery will not fill tiers",
  "Honest scope: a membership machine first, with shops and catalogues placed where they belong",
];

type ProblemCard = { icon: string; title: string; body: string };

const problems: ProblemCard[] = [
  { icon: "fa-solid fa-layer-group", title: "Seven tiers, no difference", body: "Tiers multiplied at launch until nobody can choose or deliver them." },
  { icon: "fa-solid fa-calendar-xmark", title: "Perks promised, cadence missed", body: "A second full-time job sold in a launch video, then quietly dropped." },
  { icon: "fa-solid fa-rotate-right", title: "Churn never examined", body: "Members leave monthly and nobody asks which cohort or why." },
  { icon: "fa-solid fa-video", title: "Free funnel starved", body: "Everything good moved behind the paywall, so nobody new arrives." },
  { icon: "fa-solid fa-box-archive", title: "Archive invisible", body: "New members never shown the back catalogue they just bought." },
  { icon: "fa-solid fa-percent", title: "Net income guessed", body: "Platform, processing, app-store and currency costs never totalled." },
  { icon: "fa-solid fa-mobile-screen", title: "App joins cost more", body: "Mobile sign-ups and pricing effects discovered in the payout." },
  { icon: "fa-solid fa-envelope", title: "No list outside Patreon", body: "One platform holds the only route to your funders." },
  { icon: "fa-solid fa-comments", title: "Community uninhabited", body: "A Discord or chat opened, then left to echo." },
  { icon: "fa-solid fa-file-invoice", title: "Tax assumed handled", body: "Sales tax, income tax and records blurred together." },
  { icon: "fa-solid fa-shield-halved", title: "Policy risk unread", body: "Content and processor rules checked only after a warning." },
  { icon: "fa-solid fa-chart-pie", title: "Member value unknown", body: "Income per member, cohort and tier never reported." },
];

type ServiceCard = { num: string; icon: string; title: string; href?: string; body: string };

const services: ServiceCard[] = [
  { num: "01", icon: "fa-solid fa-gears", title: "Patreon Management", href: "/ecommerce-management/", body: "Tiers, posts, member messages, community and calendar run on a cadence members can set their watch by." },
  { num: "02", icon: "fa-solid fa-bullhorn", title: "Patreon Marketing", href: "/ecommerce-marketing/", body: "Launches, free-content funnels, collaborations and moments that convert devotion without begging." },
  { num: "03", icon: "fa-solid fa-magnifying-glass-chart", title: "Patreon SEO", href: "/ecommerce-seo/", body: "Page and public posts within real controls, plus search content on your own site where discovery belongs." },
  { num: "04", icon: "fa-solid fa-rectangle-ad", title: "PPC & Paid Advertising", href: "/ecommerce-ppc/", body: "Careful retargeting and list growth where member value allows, never cold ads to a paywall on hope." },
  { num: "05", icon: "fa-solid fa-arrow-up-right-dots", title: "Patreon CRO", href: "/conversion-rate-optimization/", body: "Page, tier comparison, annual options and onboarding tested against how fans actually join." },
  { num: "06", icon: "fa-solid fa-envelope-open-text", title: "Email & Retention", href: "/email-retention-marketing/", body: "Onboarding, archive tours, win-back and a list you own, because churn is the tax on neglect." },
  { num: "07", icon: "fa-solid fa-code", title: "Patreon Configuration", href: "/ecommerce-development/", body: "Page, tiers, media, community, tracking and integrations inside hosted limits." },
  { num: "08", icon: "fa-solid fa-camera", title: "Creative & Content", href: "/ecommerce-creative-content/", body: "Member formats, artwork, trailers and posts that feel extra, not leftover." },
];

type OpsCard = { icon: string; title: string; img: string; alt: string; items: string[] };

const opsCards: OpsCard[] = [
  { icon: "fa-solid fa-layer-group", title: "Tiers & Offers", img: "/images/ecommerce-creative-content-short-form-videos.webp", alt: "Short-form product demo video filmed on a phone tripod", items: ["Few tiers, each with a clear reason", "Perks deliverable in a bad month", "Annual and limited tiers used deliberately", "Digital products only where they fit"] },
  { icon: "fa-solid fa-podcast", title: "Member Content", img: "/images/ret-report.webp", alt: "Laptop showing a cohort retention dashboard with repeat purchase data", items: ["Cadence kept and communicated", "Archive organised and searchable", "Free funnel fed, not starved"] },
  { icon: "fa-solid fa-comments", title: "Community & Support", img: "/images/email-retention-marketing-hero.webp", alt: "Phone showing unread email notifications", items: ["Member questions answered fast", "Community moderated and inhabited", "Pauses, refunds and exits handled kindly"] },
  { icon: "fa-solid fa-chart-column", title: "Reporting", img: "/images/tlm-dashboard.webp", alt: "Laptop showing a dark analytics dashboard with world map and charts", items: ["Net income per member and tier", "Churn by cohort and join source", "List growth beside member growth"] },
];

type Lane = { labels: string[]; title: string; body: string; img: string; alt: string };

const lanes: Lane[] = [
  { labels: ["Free content", "SEO", "Collabs", "Email"], title: "Traffic", img: "/images/ecommerce-seo-hero.webp", alt: "Search analytics charts on a laptop screen", body: "Your public work is the funnel. Free episodes, videos, search and a list you own, with Patreon as the place devotion pays." },
  { labels: ["Tiers", "Page", "CRO"], title: "Conversion", img: "/images/fsh-acquisition.webp", alt: "Creator filming a fashion video on a camera", body: "A clear page, few tiers and an archive worth joining for, presented at the moments fans care most." },
  { labels: ["Cadence", "Community", "Email"], title: "Retention", img: "/images/ret-email.webp", alt: "Close-up of a smartphone showing an email inbox", body: "Promises kept, onboarding that shows the value, and churn examined cohort by cohort every month." },
];

const buildItemsA = [
  "Patreon setup or rebuild — page, plan, payouts, policy and tax position reviewed",
  "Tier design priced on net income, app-store effects included",
  "Member content formats and a cadence you can sustain",
  "Archive organisation, collections and new-member onboarding",
  "Community space with moderation and rituals, not just a link",
];

const buildItemsB = [
  "Email list, analytics and source tracking connected and tested",
  "Source files, archive and member records backed up outside Patreon",
  "Refund, pause, chargeback and policy-incident processes documented",
  "Launch and relaunch sequences tied to your content calendar",
  "A Ko-fi, store or own-site companion planned where scope demands",
];

const journeyLabels = [
  "Free content",
  "Moment",
  "Patreon page",
  "Tier",
  "Onboarding",
  "Renewal",
];

const conversionCards: { title: string; items: string[] }[] = [
  { title: "Discovery", items: ["Public work worth funding", "Mentions at grateful moments", "List built alongside platforms"] },
  { title: "Page & Tiers", items: ["Few tiers, compared at a glance", "Archive and cadence shown", "Annual option stated plainly"] },
  { title: "Joining", items: ["Phone and app pricing understood", "No surprise between page and payout", "Welcome that delivers value fast"] },
  { title: "Staying", items: ["Promises kept on schedule", "Community that feels inhabited", "Exits and pauses handled with respect"] },
];

type StackCard = { icon: string; title: string; items: string[] };

const stackCards: StackCard[] = [
  { icon: "fa-solid fa-bullhorn", title: "Marketing", items: ["Email list", "Community and socials", "Collaboration launches"] },
  { icon: "fa-solid fa-chart-simple", title: "Analytics", items: ["Cohort and churn reporting", "Net income per member", "Join-source tracking"] },
  { icon: "fa-solid fa-podcast", title: "Content", items: ["Audio and video delivery", "Archive and collections", "Source-file backup"] },
  { icon: "fa-solid fa-headset", title: "Member Experience", items: ["Onboarding", "Moderation", "Support and refunds"] },
  { icon: "fa-solid fa-database", title: "Business Systems", items: ["Accounting and tax records", "Policy documentation", "List backups"] },
];

type Step = { num: string; title: string; body: string };

const steps: Step[] = [
  { num: "01", title: "Audit", body: "Audience, funnel, tiers, cadence, churn, fees, policy and list. You keep the document." },
  { num: "02", title: "Size the Opportunities", body: "Tiers and leaks ranked by net income and creator energy." },
  { num: "03", title: "Build the Strategy", body: "Twelve months of content and launches, ninety days detailed." },
  { num: "04", title: "Implement", body: "Page, tiers and onboarding rebuilt; we join as members before fans do." },
  { num: "05", title: "Measure & Optimize", body: "Net income, churn by cohort, tier mix and list growth, monthly." },
  { num: "06", title: "Scale or Add", body: "Grow membership — or add a store, Ko-fi or own site where scope demands." },
];

const fitRows: { goal: string; fit: string }[] = [
  { goal: "Launch a membership properly", fit: "Tiers, cadence and launch sequence ready first." },
  { goal: "Fix churn", fit: "Cohorts examined, promises and onboarding repaired." },
  { goal: "Relaunch a neglected page", fit: "Honest reset with members, not silent decay." },
  { goal: "Price tiers on net income", fit: "Fees, app stores and currency in the maths." },
  { goal: "Feed the free funnel", fit: "Public work that earns future members." },
  { goal: "Build community that stays", fit: "Moderation, rituals and presence." },
  { goal: "Reduce platform risk", fit: "Policy checked, archive and list owned." },
  { goal: "Decide Patreon or your own site", fit: "Control, margin and effort compared honestly." },
];

const whyUs: StackCard[] = [
  { icon: "fa-solid fa-users", title: "Members, Not Traffic", items: [] },
  { icon: "fa-solid fa-calendar-check", title: "Cadence Realism", items: [] },
  { icon: "fa-solid fa-percent", title: "Net-Income Honesty", items: [] },
  { icon: "fa-solid fa-envelope", title: "List Ownership", items: [] },
  { icon: "fa-solid fa-shield-halved", title: "Policy-Aware", items: [] },
  { icon: "fa-solid fa-scale-balanced", title: "Honest Scope", items: [] },
  { icon: "fa-solid fa-people-group", title: "Specialists, One Owner", items: [] },
  { icon: "fa-solid fa-file-invoice", title: "Transparent Reporting", items: [] },
];

const whyUsBodies = [
  "Devotion respected; churn treated as a promise problem.",
  "Perks sized to a bad month, kept in good ones.",
  "Platform, processing and app-store effects plainly shown.",
  "Funders reachable without any platform’s permission.",
  "Content and processor rules checked before reliance.",
  "Memberships here, catalogues in a real store.",
  "One lead for tiers, content and retention.",
  "Cohorts, churn and net income monthly.",
];

type CaseStudy = {
  name: string; sub: string; img: string; alt: string; challenge: string;
  services: string; strategy: string; execution: string; result: string;
  metrics: { value: string; label: string }[];
};

const cases: CaseStudy[] = [
  { name: "Illustrative: The History Podcast", sub: "Patreon — listener membership", img: "/images/portfolio-hero.webp", alt: "Desk at night with a laptop and lamp overlooking city lights", challenge: "Six tiers, bonus episodes slipping, new members never finding the archive.", services: "Tier redesign, onboarding and churn work.", strategy: "Three tiers, a cadence the hosts can keep, archive as the headline.", execution: "Collections, welcome sequence and monthly cohort review.", result: "Illustrative outcome: members who stay because promises arrive on time.", metrics: [{"value": "Tiers", "label": "Six to three"}, {"value": "Archive", "label": "Shown first"}, {"value": "Churn", "label": "By cohort"}] },
  { name: "Illustrative: The Video Essayist", sub: "Patreon — early access and extras", img: "/images/tiktok-hero.webp", alt: "Smartphone mounted on a tripod for filming content", challenge: "Everything good paywalled, free channel starving, joins drying up.", services: "Funnel rebalance and relaunch.", strategy: "Free work earns members; Patreon gets depth, not the whole harvest.", execution: "Public calendar, member formats and list capture.", result: "Illustrative outcome: a funnel that refills the membership it feeds.", metrics: [{"value": "Free", "label": "Fed again"}, {"value": "Extras", "label": "Genuinely extra"}, {"value": "List", "label": "Owned"}] },
  { name: "Illustrative: The Indie Musician", sub: "Patreon — members plus a store", img: "/images/ecommerce-creative-content-ad-banners.webp", alt: "A hand holding a stylus over an open illustrated book beside a drawing tablet", challenge: "Merch, downloads and memberships crammed into one page, net income guessed.", services: "Scope split, pricing and retention.", strategy: "Patreon for members, a proper store for the catalogue.", execution: "Net-per-member maths, store plan and member-first drops.", result: "Illustrative outcome: each platform doing its real job, income known.", metrics: [{"value": "Scope", "label": "Split cleanly"}, {"value": "Net", "label": "Per member"}, {"value": "Drops", "label": "Members first"}] },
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
    <div className="pat-card-head">
      <span className="pat-tile pat-tile-blue">
        <i className={icon} aria-hidden="true" />
      </span>
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
    </div>
  );
}

export default function PatreonAgencyPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero pat-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-store">Patreon Agency</Pill>
              <h1>A Patreon Agency for Creators Building Memberships</h1>
              <p className="lead">Tier design, member content, launches, churn management and audience growth for Patreon creators — recurring income built on devotion your free work earns, with fees, policy, taxes and honest scope.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btn-row pat-hero-btns">
                <Link className="btn" href="/ecommerce-audit/">
                  <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Patreon audit
                </Link>
                <Link className="btn btn-outline" href="/pricing/">
                  See pricing <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="pat-hero-imgcol">
              <div className="hero-img">
                <Image
                  src="/images/tiktok-tile-live.webp"
                  alt="A camera recording a live studio session"
                  width={1920}
                  height={1280}
                  priority
                />
              </div>
              <div className="pat-hero-stats">
                {heroStats.map((s) => (
                  <div className="pat-hero-stat" key={s.label}>
                    <span className="pat-hero-stat-icon">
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
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-triangle-exclamation" center>
              The Problem
            </Pill>
            <h2>Patreon challenges we solve</h2>
            <p className="lead">Patreon makes recurring payments easy. It does not bring devoted fans, deliver your perks, organise your archive or explain your churn. Those are the problems we are hired for.</p>
          </div>
          <div className="pat-prob-grid">
            {problems.map((p) => (
              <article className="pat-prob-card" key={p.title}>
                <span className="pat-tile pat-tile-orange pat-tile-lg">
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
      <section className="section section-soft pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-layer-group" center>
              What We Do
            </Pill>
            <h2>Our Patreon services</h2>
            <p className="lead">Eight services across the membership. Each links to the specialist page; this page is about how they behave when retention, not checkout, is the business.</p>
          </div>
          <div className="pat-services-grid">
            {services.map((s) => (
              <article className="pat-service-card" key={s.num}>
                <p className="pat-service-num">{s.num}</p>
                <CardHead icon={s.icon} title={s.title} href={s.href} />
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pat-closing">Comparing routes? See <Link href="/ko-fi-agency/">Ko-fi</Link>, <Link href="/fourthwall-agency/">Fourthwall</Link>, <Link href="/podia-agency/">Podia</Link> or <Link href="/platforms/">all four hundred and eighty-four platforms we support</Link> — 484 in total: 76 storefronts, 371 consumer marketplaces and 37 B2B. Packages are on the <Link href="/pricing/">pricing page</Link>.</p>
        </div>
      </section>

      {/* 4. Operations — Store Management */}
      <section className="section section-soft pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-compass" center>
              Operations
            </Pill>
            <h2>Patreon membership management</h2>
            <p className="lead">Tiers, posts, community, onboarding and churn — documented weekly work on a cadence members can trust.</p>
          </div>
          <div className="pat-ops-grid">
            {opsCards.map((c) => (
              <article className="pat-ops-card" key={c.title}>
                <Image
                  className="pat-card-img"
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
          <p className="pat-closing">Same operating discipline as our <Link href="/ecommerce-management/">eCommerce management</Link> service, applied to members rather than orders.</p>
        </div>
      </section>

      {/* 5. Growth Model */}
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-arrow-trend-up" center>
              Growth Model
            </Pill>
            <h2>Patreon marketing &amp; growth</h2>
            <p className="lead">Three lanes, three outcomes. Free content must earn the fans, the page must convert devotion clearly, and retention decides whether income compounds.</p>
          </div>
          <div className="pat-lanes-grid">
            {lanes.map((lane) => (
              <article className="pat-lane-card" key={lane.title}>
                <Image
                  className="pat-lane-img"
                  src={lane.img}
                  alt={lane.alt}
                  width={960}
                  height={640}
                />
                <div className="pat-lane-labels">
                  {lane.labels.map((label, i) => (
                    <span key={label} className="pat-lane-label-item">
                      <h4 className="pat-lane-chip">{label}</h4>
                      {i < lane.labels.length - 1 ? (
                        <i
                          className="fa-solid fa-arrow-right pat-lane-arrow"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  ))}
                </div>
                <i className="fa-solid fa-arrow-down pat-lane-down" aria-hidden="true" />
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>
          <p className="pat-closing">Detail on each lane lives on <Link href="/ecommerce-marketing/">eCommerce marketing</Link>, <Link href="/conversion-rate-optimization/">CRO</Link> and <Link href="/email-retention-marketing/">email &amp; retention</Link>.</p>
        </div>
      </section>

      {/* 6. Build — Development */}
      <section className="section section-soft pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-code" center>
              Build
            </Pill>
            <h2>Patreon setup &amp; configuration</h2>
            <p className="lead">Hosted membership software with real limits: bounded design, no full store, policy and app-store rules you do not set. We configure it well and keep archive, list and records yours.</p>
          </div>
          <Image
            className="pat-build-img"
            src="/images/squarespace-hero.webp"
            alt="Two monitors on a wooden desk in a design studio"
            width={1920}
            height={960}
          />
          <p className="pat-build-intro">Ten areas we work in on Patreon. Tiers, cadence, net income and policy come first, because a membership that exhausts its creator churns twice.</p>
          <div className="pat-build-grid">
            <CheckList items={buildItemsA} />
            <CheckList items={buildItemsB} />
          </div>
          <p className="pat-closing">Where custom work belongs — your own site, store and tracking — the approach sits on our <Link href="/ecommerce-development/">eCommerce development</Link> page.</p>
        </div>
      </section>

      {/* 7. Conversion — CRO & Customer Experience */}
      <section className="section pat-page pat-navy">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-user-group" center tone="dark">
              Conversion
            </Pill>
            <h2>Patreon CRO &amp; member experience</h2>
            <p className="lead">Every step leaks in creator ways: a starved free funnel, seven confusing tiers, an invisible archive, perks slipping by week three. We measure net income and cohorts, not launch spikes.</p>
          </div>
          <div className="pat-journey" aria-label="Customer journey">
            {journeyLabels.map((label, i) => (
              <span key={label} className="pat-journey-item">
                <h4 className="pat-journey-chip">{label}</h4>
                {i < journeyLabels.length - 1 ? (
                  <i
                    className="fa-solid fa-arrow-right pat-journey-arrow"
                    aria-hidden="true"
                  />
                ) : null}
              </span>
            ))}
          </div>
          <div className="pat-conv-grid">
            {conversionCards.map((c) => (
              <article className="pat-conv-card" key={c.title}>
                <h3>{c.title}</h3>
                <ul className="check-list pat-check-navy">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="pat-closing pat-closing-navy">Joining flow control is bounded, which makes tiers, timing and onboarding around it matter more. Method on the <Link href="/conversion-rate-optimization/">CRO page</Link>.</p>
        </div>
      </section>

      {/* 8. Stack — Apps & Integrations */}
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-screwdriver-wrench" center>
              Stack
            </Pill>
            <h2>Patreon integrations &amp; tools</h2>
            <p className="lead">The platform bundles membership machinery, so email, archive discipline, community and cohort reporting add the value.</p>
          </div>
          <div className="pat-stack-grid">
            {stackCards.map((c) => (
              <article className="pat-ops-card" key={c.title}>
                <CardHead icon={c.icon} title={c.title} />
                <CheckList items={c.items} />
              </article>
            ))}
          </div>
          <p className="pat-closing">Every engagement starts with an audit of tiers, cadence, policy, email and records — including what you could take with you if you left.</p>
        </div>
      </section>

      {/* 9. How It Works — Process */}
      <section className="section section-soft pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-diagram-project" center>
              How It Works
            </Pill>
            <h2>Our Patreon growth process</h2>
            <p className="lead">Six steps. Net income per member and churn sit at the front, because launch spikes that leak are not growth.</p>
          </div>
          <div className="pat-steps-grid">
            {steps.map((s) => (
              <article className="pat-step-card" key={s.num}>
                <p className="pat-step-num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
          <p className="pat-closing">The constraint is as often cadence and energy as marketing. The audit treats them as one system.</p>
        </div>
      </section>

      {/* 10. Fit — Services by Business Goal */}
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-bullseye" center>
              Fit
            </Pill>
            <h2>Patreon services by creator goal</h2>
            <p className="lead">Start from the outcome you need this quarter — members who stay beat members who spike.</p>
          </div>
          <div className="pat-compare-head">
            <h4>Your goal</h4>
            <h4>How we help</h4>
          </div>
          {fitRows.map((r, i) => (
            <div
              className={`pat-compare-row${i % 2 === 1 ? " pat-compare-row-alt" : ""}`}
              key={r.goal}
            >
              <h4>{r.goal}</h4>
              <p>{r.fit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Why Us */}
      <section className="section section-soft pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-award" center>
              Why Us
            </Pill>
            <h2>Why choose us as your Patreon agency</h2>
            <p className="lead">Eight reasons you can check rather than take on trust, starting with churn and net income.</p>
          </div>
          <div className="pat-why-grid">
            {whyUs.map((w, i) => (
              <article className="pat-why-card" key={w.title}>
                <CardHead icon={w.icon} title={w.title} />
                <p>{whyUsBodies[i]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Proof — Results / Case Studies */}
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-chart-line" center>
              Proof
            </Pill>
            <h2>Patreon results &amp; case studies</h2>
            <p className="lead">Three illustrative creator engagements, labelled as such, with the baseline, the work and the kind of outcome we aim for — no invented precise statistics. Full write-ups on the case studies page.</p>
          </div>
          <div className="pat-case-grid">
            {cases.map((c) => (
              <article className="pat-case-card" key={c.name}>
                <Image
                  className="pat-case-img"
                  src={c.img}
                  alt={c.alt}
                  width={960}
                  height={640}
                />
                <h3>{c.name}</h3>
                <p className="pat-case-sub">{c.sub}</p>
                <div>
                  <p className="pat-case-label">CHALLENGE</p>
                  <p>{c.challenge}</p>
                </div>
                <div>
                  <p className="pat-case-label">SERVICES USED</p>
                  <p>{c.services}</p>
                </div>
                <div>
                  <p className="pat-case-label">STRATEGY</p>
                  <p>{c.strategy}</p>
                </div>
                <div>
                  <p className="pat-case-label">EXECUTION</p>
                  <p>{c.execution}</p>
                </div>
                <div>
                  <p className="pat-case-label">RESULT</p>
                  <p>{c.result}</p>
                </div>
                <div className="pat-case-metrics">
                  {c.metrics.map((m) => (
                    <div className="pat-metric" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row pat-case-btns">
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
      <section className="section pat-page">
        <div className="container">
          <div className="pat-head">
            <Pill icon="fa-solid fa-circle-question" center>
              FAQs
            </Pill>
            <h2>Patreon FAQs</h2>
            <p className="lead">Eight questions that come up in most Patreon conversations. More on <Link href="/faqs/">our full FAQ page</Link>.</p>
          </div>
          <FaqAccordion faqs={faqs} rotateIcon />
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="section pat-page final-cta-blue pat-cta">
        <div className="container">
          <h2>Find out what your membership is really keeping</h2>
          <p className="lead">Book a Patreon audit. We will review funnel, tiers, cadence, churn, fees, policy and your list, and tell you which two things to fix first — whether or not you hire us.</p>
          <div className="btn-row pat-cta-btns">
            <Link className="btn btn-light" href="/ecommerce-audit/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a Patreon audit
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

import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Remote SEO Specialist role at an eCommerce management and marketing agency. Own technical, content and authority workstreams for Shopify and marketplace brands.";

export const metadata: Metadata = {
  title: "SEO Specialist - Remote eCommerce Job | Dazzle",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/careers/seo-specialist/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/careers/seo-specialist/",
    siteName: "Dazzle Commerce",
    title: "SEO Specialist - Remote eCommerce Job | Dazzle",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Specialist - Remote eCommerce Job | Dazzle",
    description: DESC,
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const OWN = [
  "Own the technical, content and authority workstreams for three to five accounts",
  "Run crawl, log-file and Core Web Vitals audits, then prioritise findings by revenue impact rather than by severity score",
  "Design collection and category architecture around commercial intent, not around how the catalog happens to be organised",
  "Brief and edit content with the creative pod, and defend the ones worth keeping",
  "Own hreflang, canonical and currency handling for clients selling across markets",
  "Report on non-brand organic revenue and contribution margin, in the same dashboard the client sees",
];

const LOOKING = [
  "Three or more years in eCommerce SEO, agency or in-house",
  "Genuine technical fluency — Screaming Frog, Search Console, log files, rendering, Core Web Vitals",
  "Hands-on Shopify or WooCommerce experience, including where each platform fights you",
  "The ability to explain a recommendation to a sceptical merchant and change your mind when they are right",
  "Comfort saying that a channel is not worth the investment, including when it is yours",
];

const NICE = [
  "Marketplace SEO on Amazon or Walmart",
  "JavaScript rendering and headless storefronts",
  "Looker Studio or BigQuery for reporting",
  "A second language for international work",
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="crseo-checks">
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SeoSpecialistPage() {
  return (
    <main className="crseo-page">
      {/* §1 Hero */}
      <section className="crseo-hero">
        <div className="container crseo-hero-inner">
          <div className="crseo-pills">
            <h6 className="crseo-pill crseo-pill-green">Remote</h6>
            <h6 className="crseo-pill">Full-Time</h6>
            <h6 className="crseo-pill">SEO</h6>
          </div>
          <h1>SEO Specialist</h1>
          <p className="crseo-sub">SEO · eCommerce</p>
          <div className="crseo-hero-btns">
            <Link href="/careers/#talent-pool" className="crseo-btn-primary">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Apply for
              this role
            </Link>
            <Link href="/careers/#open-positions" className="crseo-btn-white">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to all
              roles
            </Link>
          </div>
        </div>
      </section>

      {/* §2 Body */}
      <section className="crseo-body">
        <div className="container crseo-body-inner">
          <div className="crseo-block">
            <h2>About the role</h2>
            <p className="crseo-text">
              You will own eCommerce SEO programmes end to end for three to five
              client accounts — Shopify, WooCommerce and marketplace brands where
              organic is a material revenue line rather than a nice-to-have. This is
              a hands-on role: you run the audits, you write the briefs, you argue the
              case to the merchant, and you carry the number.
            </p>
          </div>
          <div className="crseo-block">
            <h2>What you will own</h2>
            <CheckList items={OWN} />
          </div>
          <div className="crseo-block">
            <h2>What we are looking for</h2>
            <CheckList items={LOOKING} />
          </div>
          <div className="crseo-block">
            <h2>Nice to have</h2>
            <CheckList items={NICE} />
          </div>
          <div className="crseo-block">
            <h2>What we offer</h2>
            <p className="crseo-text">
              Remote-first working with core overlap hours in your pod’s time zone, a
              training budget that is actually spent, paid platform certifications, a
              written progression framework reviewed every six months, and two company
              get-togethers a year.{" "}
              <strong>
                The salary band for this role is shared at the first conversation
              </strong>{" "}
              — before you invest time in a process.
            </p>
          </div>
        </div>
      </section>

      {/* §3 Final CTA */}
      <section className="section final-cta-blue crseo-cta">
        <div className="container">
          <div className="crseo-cta-head">
            <h2>Interested in the SEO Specialist role?</h2>
            <p className="crseo-cta-lead">
              Send us the application. A human on the hiring team reads every one and
              replies within five working days, whichever way it goes.
            </p>
            <div className="crseo-cta-btns">
              <Link href="/careers/#talent-pool" className="crseo-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Apply
                Now
              </Link>
              <Link href="/careers/#open-positions" className="crseo-cta-btn-ghost">
                See All Open Roles{" "}
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

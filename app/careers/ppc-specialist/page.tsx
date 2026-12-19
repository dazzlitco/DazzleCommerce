import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Remote PPC Specialist role at an eCommerce marketing agency. Run Google, Shopping, PMax and Meta on margin-tiered structures for Shopify and marketplace brands.";

export const metadata: Metadata = {
  title: "PPC Specialist - Remote eCommerce Job | Dazzle",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/careers/ppc-specialist/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/careers/ppc-specialist/",
    siteName: "Dazzle Commerce",
    title: "PPC Specialist - Remote eCommerce Job | Dazzle",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "PPC Specialist - Remote eCommerce Job | Dazzle",
    description: DESC,
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const OWN = [
  "Own Google Ads, Shopping and Performance Max across three to five accounts",
  "Build margin-tiered campaign structures so trial, core and bundle SKUs are never bid the same",
  "Run Meta as a demand-creation channel alongside search, with a real creative testing cadence",
  "Own the product feed — titles, attributes, exclusions and the feed rules that quietly decide performance",
  "Pace budget against contribution margin and flag when spend should come down",
  "Design and read incrementality tests rather than trusting platform-attributed numbers",
];

const LOOKING = [
  "Three or more years running eCommerce paid media with real budget responsibility",
  "Deep Google Ads and Shopping experience; Meta to a competent working level",
  "Feed management experience — Merchant Center, a feed tool, or both",
  "Comfort with margin arithmetic and a habit of asking what a sale actually earned",
  "Willingness to tell a client to stop spending when the numbers say so",
];

const NICE = [
  "Amazon Ads or Walmart Connect",
  "Server-side tracking and consent-mode setups",
  "Scripting or the Google Ads API",
  "Creative direction for performance assets",
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="crppc-checks">
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PpcSpecialistPage() {
  return (
    <main className="crppc-page">
      {/* §1 Hero */}
      <section className="crppc-hero">
        <div className="container crppc-hero-inner">
          <div className="crppc-pills">
            <h6 className="crppc-pill crppc-pill-green">Remote</h6>
            <h6 className="crppc-pill">Full-Time</h6>
            <h6 className="crppc-pill">PPC</h6>
          </div>
          <h1>PPC Specialist</h1>
          <p className="crppc-sub">Paid Media · eCommerce</p>
          <div className="crppc-hero-btns">
            <Link href="/careers/#talent-pool" className="crppc-btn-primary">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Apply for
              this role
            </Link>
            <Link href="/careers/#open-positions" className="crppc-btn-white">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to all
              roles
            </Link>
          </div>
        </div>
      </section>

      {/* §2 Body */}
      <section className="crppc-body">
        <div className="container crppc-body-inner">
          <div className="crppc-block">
            <h2>About the role</h2>
            <p className="crppc-text">
              You will run paid media for eCommerce brands where the margin maths
              actually matters. We do not manage to blended ROAS and we do not
              celebrate revenue that loses money. If you have ever been asked to hit a
              ROAS target you knew was meaningless, this is the opposite of that.
            </p>
          </div>
          <div className="crppc-block">
            <h2>What you will own</h2>
            <CheckList items={OWN} />
          </div>
          <div className="crppc-block">
            <h2>What we are looking for</h2>
            <CheckList items={LOOKING} />
          </div>
          <div className="crppc-block">
            <h2>Nice to have</h2>
            <CheckList items={NICE} />
          </div>
          <div className="crppc-block">
            <h2>What we offer</h2>
            <p className="crppc-text">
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
      <section className="section final-cta-blue crppc-cta">
        <div className="container">
          <div className="crppc-cta-head">
            <h2>Interested in the PPC Specialist role?</h2>
            <p className="crppc-cta-lead">
              Send us the application. A human on the hiring team reads every one and
              replies within five working days, whichever way it goes.
            </p>
            <div className="crppc-cta-btns">
              <Link href="/careers/#talent-pool" className="crppc-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Apply
                Now
              </Link>
              <Link href="/careers/#open-positions" className="crppc-cta-btn-ghost">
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

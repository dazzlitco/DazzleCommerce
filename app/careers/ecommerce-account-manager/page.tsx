import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

const DESC =
  "Remote eCommerce Account Manager role. Own client relationships and roadmaps across SEO, PPC, CRO and development pods at an eCommerce management agency.";

export const metadata: Metadata = {
  title: "eCommerce Account Manager - Remote Job | Dazzle",
  description: DESC,
  alternates: {
    canonical: "https://dazzlecommerce.com/careers/ecommerce-account-manager/",
  },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/careers/ecommerce-account-manager/",
    siteName: "Dazzle Commerce",
    title: "eCommerce Account Manager - Remote Job | Dazzle",
    description: DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: "eCommerce Account Manager - Remote Job | Dazzle",
    description: DESC,
  },
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "Less than a minute",
  },
};

const OWN = [
  "Own the relationship and the outcome for six to eight accounts",
  "Set and replan the rolling 90-day roadmap with the pod, and hold it to forecast",
  "Run weekly or fortnightly client calls and circulate notes the same day",
  "Coordinate SEO, paid, CRO, development and creative so nobody optimises their own metric at another’s expense",
  "Raise problems before the client notices them — that is the job, not a failure state",
  "Own renewal, scope and the honest conversation when a channel should be cut",
];

const LOOKING = [
  "Three or more years managing eCommerce accounts, agency side",
  "Enough depth across SEO, paid and CRO to challenge a specialist’s plan credibly",
  "Comfort in a P&L conversation — margin, CAC, payback, not just spend and revenue",
  "A record of retaining clients through a bad quarter as well as a good one",
  "Clear writing; most of this job happens in a document",
];

const NICE = [
  "Marketplace account experience",
  "Shopify Plus or replatforming projects",
  "Experience managing a junior or a pod",
  "Retention or lifecycle background",
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="cram-checks">
      {items.map((item) => (
        <li key={item}>
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function EcommerceAccountManagerPage() {
  return (
    <main className="cram-page">
      {/* §1 Hero */}
      <section className="cram-hero">
        <div className="container cram-hero-inner">
          <div className="cram-pills">
            <h6 className="cram-pill cram-pill-green">Remote</h6>
            <h6 className="cram-pill">Full-Time</h6>
            <h6 className="cram-pill">Operations</h6>
          </div>
          <h1>eCommerce Account Manager</h1>
          <p className="cram-sub">Management · Client Success</p>
          <div className="cram-hero-btns">
            <Link href="/careers/#talent-pool" className="cram-btn-primary">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> Apply for
              this role
            </Link>
            <Link href="/careers/#open-positions" className="cram-btn-white">
              <i className="fa-solid fa-arrow-left" aria-hidden="true" /> Back to all
              roles
            </Link>
          </div>
        </div>
      </section>

      {/* §2 Body */}
      <section className="cram-body">
        <div className="container cram-body-inner">
          <div className="cram-block">
            <h2>About the role: eCommerce account management at Dazzle</h2>
            <p className="cram-text">
              You are the named senior owner on your accounts — the person the client
              calls and the person who answers for the number. This is not a
              diary-management role. eCommerce account management here means you set
              the roadmap, you coordinate the specialists, and you have the commercial
              conversations, including the uncomfortable ones.
            </p>
          </div>
          <div className="cram-block">
            <h2>What you will own</h2>
            <CheckList items={OWN} />
          </div>
          <div className="cram-block">
            <h2>What we are looking for</h2>
            <CheckList items={LOOKING} />
          </div>
          <div className="cram-block">
            <h2>Nice to have</h2>
            <CheckList items={NICE} />
          </div>
          <div className="cram-block">
            <h2>What we offer</h2>
            <p className="cram-text">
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
      <section className="section final-cta-blue cram-cta">
        <div className="container">
          <div className="cram-cta-head">
            <h2>Interested in the eCommerce Account Manager role?</h2>
            <p className="cram-cta-lead">
              Send us the application. A human on the hiring team reads every one and
              replies within five working days, whichever way it goes.
            </p>
            <div className="cram-cta-btns">
              <Link href="/careers/#talent-pool" className="cram-cta-btn-white">
                <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Apply
                Now
              </Link>
              <Link href="/careers/#open-positions" className="cram-cta-btn-ghost">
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

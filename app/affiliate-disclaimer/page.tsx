import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Affiliate Disclaimer | Dazzle Commerce",
  description:
    "Dazzle Commerce may earn commission from some links on this site. Where affiliate links appear, and the editorial rules that keep recommendations honest.",
  alternates: { canonical: "https://dazzlecommerce.com/affiliate-disclaimer/" },
  openGraph: {
    images: ogDefaultImages,
    type: "article",
    locale: "en_US",
    url: "https://dazzlecommerce.com/affiliate-disclaimer/",
    siteName: "Dazzle Commerce",
    title: "Affiliate Disclaimer | Dazzle Commerce",
    description:
      "Dazzle Commerce may earn commission from some links on this site. Where affiliate links appear, and the editorial rules that keep recommendations honest.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate Disclaimer | Dazzle Commerce",
    description:
      "Dazzle Commerce may earn commission from some links on this site. Where affiliate links appear, and the editorial rules that keep recommendations honest.",
  },
  // Live head also carries twitter:label1/data1 ("Time to read" / "4
  // minutes"); Next 15's Twitter type has no fields for them, so they go
  // through `other`, which renders the same <meta name> tags.
  other: {
    "twitter:label1": "Time to read",
    "twitter:data1": "4 minutes",
  },
};

const relationships: { label: string; rest: string }[] = [
  {
    label: "Affiliate links",
    rest: " — we earn a commission if you sign up through our link. Marked inline and listed on this page.",
  },
  {
    label: "Platform partnerships",
    rest: " — certified partner status with Shopify, Google, Meta, Amazon Ads and Klaviyo. Stated on our About page.",
  },
  {
    label: "Referral agreements",
    rest: " — a fee when we refer a client to a specialist outside our scope. Disclosed to the client before any introduction.",
  },
  {
    label: "Review access",
    rest: " — free or discounted product access for evaluation. Stated in the article concerned.",
  },
  { label: "Sponsored content", rest: " — we do not accept this. See below." },
];

const independence: { lead: string; rest: string }[] = [
  {
    lead: "Commission never enters the selection process.",
    rest: " Tools are chosen on fit, cost, support quality and data portability. The commercial arrangement is checked afterwards, purely for disclosure purposes.",
  },
  {
    lead: "Client work overrides everything.",
    rest: " If the best tool for a client pays us nothing, that is the one we recommend. This happens routinely.",
  },
  {
    lead: "We publish negative assessments of partner products.",
    rest: " Several tools we hold affiliate arrangements with have been criticised in our own articles where the criticism was warranted.",
  },
  {
    lead: "No paid placement, ever.",
    rest: " We do not accept payment for inclusion in a comparison, for a guest post, for a link, or for a favourable review.",
  },
];

export default function AffiliateDisclaimerPage() {
  return (
    <>
      {/* 1. Hero — its own section on flat #F7F9FC (live). The last-updated
          line lives at the top of the body column, not in the hero, and has
          no calendar icon on live. */}
      <section className="section ad-page ad-hero">
        <div className="container">
          <div className="ad-hero-inner">
            <h1>Affiliate Disclaimer</h1>
            <p className="ad-hero-intro">
              Where we earn commission, what commercial relationships we hold, and the
              rules that keep our recommendations independent of who pays us.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Body — ONE continuous white section on the 1200px container
          (live): 11 H2s, plain disc <ul> + plain numbered <ol>. No section
          ids, no wrapper divs, no inline list styles. */}
      <section className="section ad-page ad-body">
        <div className="container">
          <p className="ad-updated">
            <strong>Last updated:</strong> 1 August 2026&nbsp;·&nbsp;Effective
            immediately upon posting
          </p>

          <h2>The Short Version</h2>
          <p>
            <strong>Some links on this site earn us a commission.</strong> None of them
            cost you anything extra, none of them change what we recommend to clients,
            and we tell you when a link is one of them. If a tool is wrong for your
            business we will say so whether or not we are paid by its maker.
          </p>
          <p>
            The rest of this page explains the detail, because “we only recommend
            products we believe in” is what every affiliate site says and none of them
            define.
          </p>

          <h2>Federal Trade Commission Disclosure</h2>
          <p>
            In accordance with the United States Federal Trade Commission’s 16 CFR Part
            255,{" "}
            <em>
              Guides Concerning the Use of Endorsements and Testimonials in Advertising
            </em>
            , we disclose that Dazzle Commerce has material connections with some of the
            products and services mentioned on this website.
          </p>
          <p>
            A material connection means a relationship that might affect the weight or
            credibility you give our recommendation — typically a commission, a referral
            fee, a partner tier benefit or free access to a product. Where such a
            connection exists, it is disclosed at or near the point of the recommendation
            as well as on this page.
          </p>
          <p>
            We also comply with the UK Competition and Markets Authority guidance on
            hidden advertising and the Advertising Standards Authority CAP Code, and with
            the Australian Competition and Consumer Commission’s guidance on influencer
            and affiliate disclosure.
          </p>

          <h2>Types of Commercial Relationship We Have</h2>
          <ul>
            {relationships.map((r) => (
              <li key={r.label}>
                <strong>{r.label}</strong>
                {r.rest}
              </li>
            ))}
          </ul>

          <h2>Tools We May Earn Commission From</h2>
          <p>
            We frequently recommend software in articles, audits and client work. We
            hold affiliate or partner arrangements with providers in these categories:
            eCommerce platforms and hosting; email and SMS marketing platforms;
            analytics, attribution and conversion testing tools; marketplace and feed
            management software; reviews, loyalty and subscription applications; and
            site search, personalisation and page builder applications.
          </p>
          <p>
            A current named list is available on request from{" "}
            <Link href="mailto:hello@dazzlecommerce.com">hello@dazzlecommerce.com</Link>
            , and is provided to every client during onboarding before any tooling
            recommendation is made.
          </p>

          <h2>How We Keep Recommendations Independent</h2>
          <ol>
            {independence.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong>
                {item.rest}
              </li>
            ))}
          </ol>

          <h2>What This Costs You</h2>
          <p>
            Nothing. Affiliate commissions are paid by the vendor out of their marketing
            budget. You pay the same price you would pay going direct, and in some cases
            our partner status secures a better rate or an extended trial than the public
            offer. Where an affiliate arrangement gives us a discount we can pass on, we
            pass it on.
          </p>

          <h2>Client Engagements</h2>
          <p>
            For clients under contract, our position is stricter. Before recommending
            any paid tool we disclose whether we hold a commercial relationship with the
            vendor and what it is worth. Where a client prefers, we will waive the
            commission or credit it against their invoice — you only have to ask.
          </p>
          <p>
            We do not receive commission on media spend. Our fees are stated in the
            engagement agreement and we take no rebate, kickback or volume incentive from
            any advertising platform.
          </p>

          <h2>Amazon Associates</h2>
          <p>
            Dazzle Commerce may participate in the Amazon Services LLC Associates
            Program, an affiliate advertising programme designed to provide a means for
            sites to earn advertising fees by advertising and linking to Amazon.com. As
            an Amazon Associate we may earn from qualifying purchases. Amazon and the
            Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.
          </p>

          <h2>Testimonials and Results</h2>
          <p>
            Testimonials on this site reflect the experience of individual clients and
            are not a guarantee that you will achieve comparable results. Performance
            figures in our case studies are measured against a pre-engagement baseline
            using client analytics and are specific to that client’s category, margin
            structure and starting position.
          </p>
          <p>
            Nothing on this site should be taken as a promise, guarantee or forecast of
            financial results. eCommerce outcomes depend on many factors outside any
            agency’s control, including product-market fit, pricing, competition, supply
            chain and macroeconomic conditions.
          </p>

          <h2>No Professional Advice</h2>
          <p>
            Content on this website is provided for general information only and does
            not constitute legal, accounting, tax or financial advice. Consult a
            qualified professional in your jurisdiction before acting on anything you
            read here.
          </p>

          <h2>Questions</h2>
          <p>
            If anything on this page is unclear, or you would like the current named
            list of our affiliate and partner relationships, contact{" "}
            <Link href="mailto:hello@dazzlecommerce.com">hello@dazzlecommerce.com</Link>
            . See also our <Link href="/privacy-policy/">Privacy Policy</Link> and{" "}
            <Link href="/cookies-policy/">Cookies Policy</Link>.
          </p>
        </div>
      </section>

      {/* 3. Final CTA — blue gradient panel (live), white calendar button +
          ghost button. The email in the lead is plain text on live. */}
      <section className="section final-cta final-cta-blue ad-page ad-cta">
        <div className="container">
          <h2>Questions about how we handle your data?</h2>
          <p className="lead">
            Our privacy team answers within one business day. Email{" "}
            privacy@dazzlecommerce.com or use the contact form — no ticket queue, no
            chatbot.
          </p>
          <div className="btn-row">
            <Link className="tm-btn tm-btn-white" href="/contact/">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              Contact Us
            </Link>
            <Link className="tm-btn tm-btn-ghost ad-ghost" href="/">
              Back to Home
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

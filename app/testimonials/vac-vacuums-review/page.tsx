import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Vac and Vacuums on Working With Dazzle Commerce",
  description:
    "Devin Okafor, founder of Vac and Vacuums, on discovering that a European price war and a climbing return rate were the same listing problem.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/vac-vacuums-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Vac and Vacuums on Working With Dazzle Commerce",
    description:
      "Devin Okafor, founder of Vac and Vacuums, on discovering that a European price war and a climbing return rate were the same listing problem.",
    url: "https://dazzlecommerce.com/testimonials/vac-vacuums-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T00:24:32-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vac and Vacuums on Working With Dazzle Commerce",
    description: "Devin Okafor, founder of Vac and Vacuums, on discovering that a European price war and a climbing return rate were the same listing problem.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tvv-head">
      <p className="tvv-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tvv-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string; title: string; href: string; body: string }[] = [
  {
    icon: "fa-solid fa-file-lines",
    title: "Vac & Vacuums case study",
    href: "/vac-vacuums-amazon-marketplace-europe/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "Catalogue structure, pricing policy and buy-box health — the service that owned the change that mattered here.",
  },
  {
    icon: "fa-solid fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Listing copy, image stacks and A+ content built to answer the questions that were driving returns.",
  },
  {
    icon: "fa-solid fa-magnifying-glass",
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Rebuilding titles, attributes and back-end terms after separating the listings reset their ranking history.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "eCommerce Management",
    href: "/ecommerce-management/",
    body: "One owner for listing content, pricing and reseller relations, on a weekly rhythm.",
  },
  {
    icon: "fa-brands fa-amazon",
    title: "Amazon & eBay",
    href: "/amazon-agency/",
    body: "The channels this ran on, across several European marketplaces.",
  },
];

const storyCards: {
  img: string;
  alt: string;
  label: string;
  title: string;
  href: string;
  body: string;
}[] = [
  {
    img: "/images/cs-nutriblend-hero.webp",
    alt: "Supplement capsules and powder arranged for product photography",
    label: "CLIENT REVIEW",
    title: "NutriBlend on working with Dazzle Commerce",
    href: "/testimonials/nutriblend-review/",
    body: "A UK supplements brand that came to us planning to cut acquisition spend, and finished the quarter raising it.",
  },
  {
    img: "/images/tnr-kitchenary.webp",
    alt: "Modern stainless steel kitchenware set styled for an online store",
    label: "CASE STUDY",
    title: "Kitchenary: recovering margin a free-shipping promise was eating",
    href: "/kitchenary-home-kitchen-shopify-usa/",
    body: "A US cookware brand whose revenue grew while profit stayed flat, and the shipping rule behind it.",
  },
  {
    img: "/images/trk-team.webp",
    alt: "Team reviewing performance charts while presenting client results",
    label: "ALL REVIEWS",
    title: "What it is actually like to work with us",
    href: "/testimonials/",
    body: "Every quote we publish, each sitting next to the work that produced it.",
  },
];

export default function VacVacuumsReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section tvv-page tvv-hero" id="tvv-hero">
        <div className="container">
          <p className="tvv-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            Vac &amp; Vacuums
          </p>
          <div className="tvv-tags">
            <Link href="/testimonials/" className="tvv-tag">
              Client review
            </Link>
            <Link href="/marketplace-management-marketing/" className="tvv-tag">
              Marketplace management
            </Link>
          </div>
          <h1>Vac &amp; Vacuums on Working with Dazzle Commerce</h1>
          <p className="tvv-hero-intro">
            An appliance brand losing the buy box to its own resellers while returns climbed
            on a core model. Devin Okafor on the audit that found one cause behind both
            &mdash; and the conversation we could not have for him.
          </p>
          <div className="tvv-reviewer">
            <span className="tvv-avatar" aria-hidden="true">
              DO
            </span>
            <div>
              <p className="tvv-reviewer-name">Reviewed by Devin Okafor</p>
              <p className="tvv-reviewer-role">Founder, Vac &amp; Vacuums</p>
            </div>
          </div>
          <div className="tvv-facts">
            <div className="tvv-fact">
              <p className="tvv-fact-label">SECTOR</p>
              <p className="tvv-fact-value">Electronics</p>
            </div>
            <div className="tvv-fact">
              <p className="tvv-fact-label">PLATFORM</p>
              <p className="tvv-fact-value">Amazon &amp; eBay</p>
            </div>
            <div className="tvv-fact">
              <p className="tvv-fact-label">MARKET</p>
              <p className="tvv-fact-value">Europe</p>
            </div>
            <div className="tvv-fact">
              <p className="tvv-fact-label">ENGAGEMENT</p>
              <p className="tvv-fact-value">12 weeks, ongoing</p>
            </div>
          </div>
          <div className="tvv-hero-btns">
            <Link href="/vac-vacuums-amazon-marketplace-europe/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="tvv-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tvv-hero-imgcol">
            <Image
              src="/images/tvv-hero.webp"
              alt="Team discussing marketplace strategy in an office"
              width={1920}
              height={1280}
              className="tvv-hero-img"
              priority
            />
            <p className="tvv-caption">
              Marketplace strategy, reseller pricing and catalogue ownership treated as one
              problem rather than three.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section tvv-page tvv-expert" id="tvv-expert">
        <div className="container">
          <div className="tvv-expert-card">
            <p className="tvv-expert-label">EXPERT VIEW</p>
            <p className="tvv-expert-quote">
              &ldquo;Our Amazon catalog was a mess after three years of quick fixes. They
              rebuilt it properly, and we recovered the Buy Box on our top sellers within a
              quarter. No drama, no rebuild of the rebuild.&rdquo;
            </p>
            <p className="tvv-expert-attr">Devin Okafor &middot; Founder, Vac &amp; Vacuums</p>
          </div>
          <p className="tvv-expert-note">
            Published with the client&rsquo;s approval following the engagement review. The{" "}
            <Link href="/vac-vacuums-amazon-marketplace-europe/">case study</Link> sets out
            how each figure below was measured.
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft tvv-page" id="tvv-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="Two symptoms, both getting worse, both apparently unrelated."
          />
          <div className="tvv-split">
            <div className="tvv-split-text">
              <p className="tvv-quote">
                &ldquo;Buy-box share was falling on the range that matters most to us, and
                returns on one model were climbing at the same time.&rdquo;
              </p>
              <p className="tvv-body">
                We had grown through distribution. Resellers carried us into several European
                marketplaces years before we sold there directly, which built volume quickly
                and worked well for everyone involved &mdash; right up until we started
                selling on the same listings ourselves.
              </p>
              <p className="tvv-body">
                By then nobody actually owned the listings. Several parties were editing them,
                our own repricer was reacting to people we had signed contracts with, and
                every week was an argument with somebody.
              </p>
            </div>
            <div className="tvv-split-img">
              <Image
                src="/images/tvv-pricing.webp"
                alt="Analyst pointing at pricing and margin graphs on a monitor"
                width={1920}
                height={1280}
                className="tvv-split-img-el"
              />
              <p className="tvv-caption">
                Six months of buy-box history reconstructed from the ground up. The floor had
                been walked down one step at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section tvv-page" id="tvv-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="Three attempts, none of which touched the actual cause."
          />
          <div className="tvv-narrow">
            <p className="tvv-quote">
              &ldquo;We wrote to the resellers twice. We raised the repricer floor, then
              raised it again, and watched the buy box go somewhere else both times.&rdquo;
            </p>
            <p className="tvv-body">
              We also added a returns survey, and got answers we could not act on &mdash;
              because we did not know which product the customer had actually received. That
              should have told us something. It did not, for about eight months.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft tvv-page" id="tvv-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="An audit first, and nothing proposed until it was finished."
          />
          <div className="tvv-split">
            <div className="tvv-split-img">
              <Image
                src="/images/tvv-warehouse.webp"
                alt="Operations worker checking catalogue details against a clipboard beside packed cartons"
                width={1920}
                height={1280}
                className="tvv-split-img-el"
              />
              <p className="tvv-caption">
                Every listing checked against the real product specification, model by model,
                before a single recommendation was written.
              </p>
            </div>
            <div className="tvv-split-text">
              <p className="tvv-quote">
                &ldquo;They audited every listing against the real specification and
                reconstructed six months of buy-box history before proposing
                anything.&rdquo;
              </p>
              <p className="tvv-body">
                The output was uncomfortable reading. It showed the repricer had been walking
                our own floor down, an hour at a time, for half a year &mdash; reacting to
                undercuts from resellers, matching them, and establishing a new floor that
                the next undercut then started from.
              </p>
              <p className="tvv-body">
                Nobody had been watching it, because it was doing exactly what we had
                configured it to do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section tvv-page" id="tvv-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="The returns were not a quality problem. They were a description problem."
          />
          <div className="tvv-split">
            <div className="tvv-split-text">
              <p className="tvv-quote">
                &ldquo;Three genuinely different models were sharing one parent
                listing.&rdquo;
              </p>
              <p className="tvv-body">
                Customers buying the mid-tier machine were receiving something with different
                runtime and different attachments, and the reviews were attached to whichever
                product had been merged in last. Variations had been split and re-merged so
                many times over the years that the catalogue no longer described what was in
                the box.
              </p>
              <p className="tvv-body">
                We had been treating the returns as a manufacturing question and the buy box
                as a commercial one. They were the same listing, telling the same story twice.
              </p>
            </div>
            <div className="tvv-split-img">
              <Image
                src="/images/tvv-flatlay.webp"
                alt="Flat lay of consumer products and packaging representing an eCommerce product catalogue"
                width={1920}
                height={1280}
                className="tvv-split-img-el"
              />
              <p className="tvv-caption">
                Three models, one parent listing, and reviews attached to whichever product
                had been merged in most recently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft tvv-page" id="tvv-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured across two quarters against a pre-engagement baseline. Returns are counted as a share of units shipped, so a price change cannot flatter the number."
          />
          <div className="tvv-stat-grid">
            <div className="tvv-stat-card">
              <h3>+44%</h3>
              <h4>Buy-box share</h4>
              <p>On the core cordless range</p>
            </div>
            <div className="tvv-stat-card">
              <h3>-17%</h3>
              <h4>Return rate</h4>
              <p>On the model driving most returns</p>
            </div>
            <div className="tvv-stat-card">
              <h3>+26%</h3>
              <h4>Marketplace revenue</h4>
              <p>Across Amazon and eBay in Europe</p>
            </div>
            <div className="tvv-stat-card">
              <h3>7 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <div className="tvv-center-btn tvv-outcome-btn">
            <Link href="/vac-vacuums-amazon-marketplace-europe/" className="tvv-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section tvv-page" id="tvv-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="tvv-narrow">
            <p className="tvv-quote">
              &ldquo;Get your distribution agreements out before the first call.&rdquo;
            </p>
            <p className="tvv-body">
              Half of what made this engagement work was a written pricing policy, and we
              could only write one because somebody finally read the contracts we already
              had. If you sell through resellers on marketplaces you also sell on directly,
              that paperwork is the engagement, whatever the proposal says on the cover.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft tvv-page" id="tvv-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="tvv-narrow">
            <p className="tvv-quote">
              &ldquo;The reseller conversation was ours to have, and they could not have it
              for us.&rdquo;
            </p>
            <p className="tvv-body">
              That landed on my desk in week five, once the catalogue work was ready and the
              pricing policy needed signing. I would have preferred it flagged as our
              workstream on day one, with a date against it, rather than arriving as a
              dependency at the point where everything else was waiting on it.
            </p>
            <p className="tvv-body">
              They were not wrong to hand it to me. They were late telling me it was coming.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section tvv-page" id="tvv-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="tvv-rated-grid">
            <div className="tvv-rated tvv-rated-high">
              <p className="tvv-rated-label">RATED HIGHEST</p>
              <p className="tvv-rated-text">
                Diagnosis. Two symptoms we had been treating separately for the best part of
                a year turned out to have one cause, and they found it by reading the
                catalogue rather than by running anything clever.
              </p>
            </div>
            <div className="tvv-rated tvv-rated-low">
              <p className="tvv-rated-label">RATED LOWEST</p>
              <p className="tvv-rated-text">
                Sequencing the client-side work. The commercial conversations we had to own
                ourselves were surfaced in week five rather than week one, and that cost us
                a fortnight we did not need to lose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft tvv-page tvv-work" id="tvv-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="tvv-work-grid">
            {workCards.map((card) => (
              <div className="tvv-work-card" key={card.title}>
                <div className="tvv-work-head">
                  <span className="tvv-icon-tile">
                    <i className={card.icon} aria-hidden="true" />
                  </span>
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="tvv-work-body">{card.body}</p>
                <p className="tvv-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section tvv-page" id="tvv-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, in their own words"
            lead="Reviews are being published one at a time. Where a review is not live yet, the case study is the fuller account."
          />
          <div className="tvv-story-grid">
            {storyCards.map((card) => (
              <div className="tvv-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="tvv-story-img"
                />
                <p className="tvv-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="tvv-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tvv-center-btn tvv-guides-btn">
            <Link href="/guides/" className="tvv-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue tvv-page tvv-cta" id="tvv-cta">
        <div className="container">
          <div className="tvv-head">
            <h2>Selling on a marketplace you do not control?</h2>
            <p className="tvv-lead">
              Start with the free audit. We will show you what your catalogue is actually
              telling customers, what it is costing you, and whether we are the right team to
              fix it.
            </p>
          </div>
          <div className="tvv-cta-btns">
            <Link href="/book-a-strategy-call/" className="tm-btn tm-btn-white">
              <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book Your Free
              Strategy Call
            </Link>
            <Link href="/pricing/" className="tm-btn tm-btn-ghost">
              See Pricing &amp; Packages <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

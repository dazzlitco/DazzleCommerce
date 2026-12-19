import "./page.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ogDefaultImages } from "@/components/ogImage";

export const metadata: Metadata = {
  title: "Sabaa Beauty on Working With Dazzle Commerce",
  description:
    "Shams Al-Gharbi, Managing Director at Sabaa Beauty, on the link between a half-translated Arabic site and a cash-on-delivery refusal rate.",
  alternates: {
    canonical: "https://dazzlecommerce.com/testimonials/sabaa-beauty-review/",
  },
  openGraph: {
    images: ogDefaultImages,
    locale: "en_US",
    siteName: "Dazzle Commerce",
    title: "Sabaa Beauty on Working With Dazzle Commerce",
    description:
      "Shams Al-Gharbi, Managing Director at Sabaa Beauty, on the link between a half-translated Arabic site and a cash-on-delivery refusal rate.",
    url: "https://dazzlecommerce.com/testimonials/sabaa-beauty-review/",
    type: "website",
  },
  other: {
    "article:modified_time": "2026-09-12T21:47:05-05:00",
    "twitter:label1": "Time to read",
    "twitter:data1": "10 minutes",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabaa Beauty on Working With Dazzle Commerce",
    description: "Shams Al-Gharbi, Managing Director at Sabaa Beauty, on the link between a half-translated Arabic site and a cash-on-delivery refusal rate.",
  },
};

type Eyebrow = { icon: string; text: string };

function SectionHead({ eyebrow, h2, lead }: { eyebrow: Eyebrow; h2: string; lead: string }) {
  return (
    <div className="tsb-head">
      <p className="tsb-eyebrow">
        <i className={`fa-solid ${eyebrow.icon}`} aria-hidden="true" />
        <span>{eyebrow.text}</span>
      </p>
      <h2>{h2}</h2>
      <p className="tsb-lead">{lead}</p>
    </div>
  );
}

const workCards: { icon: string | null; title: string; href: string; body: string }[] = [
  {
    icon: null,
    title: "Sabaa Beauty case study",
    href: "/sabaa-beauty-noon-seo-gcc/",
    body: "The full methodology, the baseline, the sequencing and what we would do differently.",
  },
  {
    icon: null,
    title: "eCommerce SEO",
    href: "/ecommerce-seo/",
    body: "Native Arabic keyword research and the content plan it produced — the change that mattered most here.",
  },
  {
    icon: "fa-solid fa-code",
    title: "eCommerce Development",
    href: "/ecommerce-development/",
    body: "Right-to-left rebuilt at template level, including the filters, cart and checkout that had been breaking.",
  },
  {
    icon: "fa-solid fa-store",
    title: "Marketplace Management",
    href: "/marketplace-management-marketing/",
    body: "Noon and Amazon listings brought into the same language and trust standard as the store.",
  },
  {
    icon: "fa-solid fa-pen-nib",
    title: "Creative & Content",
    href: "/ecommerce-creative-content/",
    body: "Product copy written in Arabic rather than converted into it.",
  },
  {
    icon: "fa-solid fa-globe",
    title: "Gulf & MENA",
    href: "/ecommerce-agency-dubai/",
    body: "How we work in markets where cash on delivery and language trust decide the economics.",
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
    img: "/images/tsb-packing.webp",
    alt: "Seller packing marketplace orders beside a laptop showing account performance",
    label: "CLIENT REVIEW",
    title: "Vac & Vacuums on working with Dazzle Commerce",
    href: "/testimonials/vac-vacuums-review/",
    body: "An appliance brand competing against its own resellers, where the returns and the price war shared a cause.",
  },
  {
    img: "/images/trk-hero.webp",
    alt: "A cookware set arranged on floating shelves",
    label: "CLIENT REVIEW",
    title: "Kitchenary on working with Dazzle Commerce",
    href: "/testimonials/kitchenary-review/",
    body: "A US cookware brand whose revenue grew while profit stayed flat, and where the money was actually going.",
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

export default function SabaaBeautyReviewPage() {
  return (
    <main>
      {/* §1 Hero */}
      <section className="section tsb-page tsb-hero" id="tsb-hero">
        <div className="container">
          <p className="tsb-breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">›</span>{" "}
            <Link href="/testimonials/">Testimonials</Link> <span aria-hidden="true">›</span>{" "}
            Sabaa Beauty
          </p>
          <div className="tsb-tags">
            <Link href="/testimonials/" className="tsb-tag">
              Client review
            </Link>
            <Link href="/ecommerce-seo/" className="tsb-tag">
              Search &amp; marketplace
            </Link>
          </div>
          <h1>Sabaa Beauty on Working with Dazzle Commerce</h1>
          <p className="tsb-hero-intro">
            A Gulf skincare brand invisible in the language most of its customers search in,
            losing money at the door on cash-on-delivery refusals. Shams Al-Gharbi on
            discovering those were the same problem.
          </p>
          <div className="tsb-reviewer">
            <span className="tsb-avatar" aria-hidden="true">
              SA
            </span>
            <div>
              <p className="tsb-reviewer-name">Reviewed by Shams Al-Gharbi</p>
              <p className="tsb-reviewer-role">Managing Director, Sabaa Beauty</p>
            </div>
          </div>
          <div className="tsb-facts">
            <div className="tsb-fact">
              <p className="tsb-fact-label">SECTOR</p>
              <p className="tsb-fact-value">Beauty &amp; Cosmetics</p>
            </div>
            <div className="tsb-fact">
              <p className="tsb-fact-label">PLATFORM</p>
              <p className="tsb-fact-value">Noon &amp; Amazon</p>
            </div>
            <div className="tsb-fact">
              <p className="tsb-fact-label">MARKET</p>
              <p className="tsb-fact-value">Gulf, UAE &amp; MENA</p>
            </div>
            <div className="tsb-fact">
              <p className="tsb-fact-label">ENGAGEMENT</p>
              <p className="tsb-fact-value">Three quarters, ongoing</p>
            </div>
          </div>
          <div className="tsb-hero-btns">
            <Link href="/sabaa-beauty-noon-seo-gcc/" className="tm-btn tm-btn-blue">
              <i className="fa-solid fa-file-lines" aria-hidden="true" /> Read the case study
            </Link>
            <Link href="/testimonials/" className="tsb-btn-outline">
              All client reviews <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
          <div className="tsb-hero-imgcol">
            <Image
              src="/images/tsb-hero.webp"
              alt="Shelves stocked with skincare and cosmetics products"
              width={1920}
              height={1280}
              className="tsb-hero-img"
              priority
            />
            <p className="tsb-caption">
              Strong products, and product pages that read as though they had been written
              somewhere else.
            </p>
          </div>
        </div>
      </section>

      {/* §2 Expert view */}
      <section className="section tsb-page tsb-expert" id="tsb-expert">
        <div className="container">
          <div className="tsb-expert-card">
            <p className="tsb-expert-label">EXPERT VIEW</p>
            <p className="tsb-expert-quote">
              &ldquo;We thought we had an Arabic site. We had an Arabic menu. Once the
              product pages were actually written in Arabic, people started paying up front
              without being asked to.&rdquo;
            </p>
            <p className="tsb-expert-attr">Shams Al-Gharbi &middot; Managing Director, Sabaa Beauty</p>
          </div>
          <p className="tsb-expert-note">
            Published with the client&rsquo;s approval following the engagement review. This
            line also appears on the{" "}
            <Link href="/sabaa-beauty-noon-seo-gcc/">Sabaa Beauty case study</Link>
            .
          </p>
        </div>
      </section>

      {/* §3 Before the call */}
      <section className="section section-soft tsb-page" id="tsb-before">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-headset", text: "Before the call" }}
            h2="Why they went looking for an agency"
            lead="Two problems that each looked like somebody else’s department."
          />
          <div className="tsb-split">
            <div className="tsb-split-text">
              <p className="tsb-quote">
                &ldquo;We ranked for almost nothing in Arabic, which is the language most of
                our customers search in.&rdquo;
              </p>
              <p className="tsb-body">
                And far too much of our revenue arrived as cash on delivery, where a
                meaningful share was refused at the door and came back to us as a cost rather
                than a sale. Marketing owned the first problem and operations owned the
                second, so between us we owned neither.
              </p>
              <p className="tsb-body">
                The site had an Arabic toggle that had been added late. It translated the
                navigation and left the product content, the checkout and the support pages
                in English. We had told ourselves that was a phase one.
              </p>
            </div>
            <div className="tsb-split-img">
              <Image
                src="/images/tsb-arabic.webp"
                alt="Content specialist preparing Arabic language product copy at a desk"
                width={1920}
                height={1280}
                className="tsb-split-img-el"
              />
              <p className="tsb-caption">
                An Arabic toggle over an English catalogue. Search engines had almost nothing
                to index, and shoppers had little reason to trust it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §4 First */}
      <section className="section tsb-page" id="tsb-first">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "First" }}
            h2="What they had already tried"
            lead="One shortcut and one surcharge, neither of which touched the cause."
          />
          <div className="tsb-narrow">
            <p className="tsb-quote">
              &ldquo;We machine-translated the product catalogue, which produced Arabic that
              any native speaker can tell was not written by one.&rdquo;
            </p>
            <p className="tsb-body">
              Then we added a surcharge on cash on delivery to push people towards card. It
              reduced orders. It did not reduce refusals, because the customers refusing at
              the door were not price-sensitive &mdash; they were uncertain, and we had just
              given them another reason to be.
            </p>
          </div>
        </div>
      </section>

      {/* §5 Onboarding */}
      <section className="section section-soft tsb-page" id="tsb-onboarding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-flag-checkered", text: "Onboarding" }}
            h2="The first ninety days, from their side"
            lead="Research done in the language rather than translated into it."
          />
          <div className="tsb-split">
            <div className="tsb-split-img">
              <Image
                src="/images/tsb-laptop.webp"
                alt="Professional working on a laptop preparing Arabic language content"
                width={1920}
                height={1280}
                className="tsb-split-img-el"
              />
              <p className="tsb-caption">
                Arabic keyword research built from scratch, not converted from the English
                list it had always been derived from.
              </p>
            </div>
            <div className="tsb-split-text">
              <p className="tsb-quote">
                &ldquo;The keyword work was done in Arabic rather than translated from the
                English list, which sounds like a small distinction and is not.&rdquo;
              </p>
              <p className="tsb-body">
                They came back with a body of demand we had never seen, for products we
                already sell, described in words we had never used. Shoppers search skincare
                in Arabic using terms that do not appear anywhere in a translated English
                keyword set, and we had been building a content plan against a list that
                could not contain them.
              </p>
              <p className="tsb-body">
                In parallel they segmented the refusal data, which is where the second half
                of the story came from.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §6 The finding */}
      <section className="section tsb-page" id="tsb-finding">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-route", text: "The finding" }}
            h2="What surprised them"
            lead="The language problem and the payment problem were one problem."
          />
          <div className="tsb-split">
            <div className="tsb-split-text">
              <p className="tsb-quote">
                &ldquo;Refusal rates were highest exactly where the experience was weakest
                &mdash; Arabic-language sessions, first-time customers.&rdquo;
              </p>
              <p className="tsb-body">
                People were choosing cash on delivery because they were not sure about us,
                and they were not sure about us because the site stopped speaking their
                language at the point where it started asking for money. Put like that it is
                obvious. It was not obvious when the two numbers lived in two different
                reports owned by two different teams.
              </p>
              <p className="tsb-body">
                We never removed cash on delivery. We just stopped being the kind of store
                where you would want it.
              </p>
            </div>
            <div className="tsb-split-img">
              <Image
                src="/images/tsb-cod.webp"
                alt="Delivery courier receiving a cash payment from a customer"
                width={1920}
                height={1280}
                className="tsb-split-img-el"
              />
              <p className="tsb-caption">
                Refusals concentrated among first-time, Arabic-language customers &mdash; the
                same group the half-translated site served worst.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §7 Outcome */}
      <section className="section section-soft tsb-page" id="tsb-outcome">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-chart-line", text: "Outcome" }}
            h2="What changed"
            lead="Measured across three quarters. Revenue counts kept orders only — on a Gulf account, counting placed orders overstates almost everything."
          />
          <div className="tsb-stat-grid">
            <div className="tsb-stat-card">
              <h3>2.4x</h3>
              <h4>Organic revenue</h4>
              <p>Arabic and English combined</p>
            </div>
            <div className="tsb-stat-card">
              <h3>+38pt</h3>
              <h4>Prepaid share</h4>
              <p>Moved away from cash on delivery</p>
            </div>
            <div className="tsb-stat-card">
              <h3>-26%</h3>
              <h4>COD refusal rate</h4>
              <p>On orders still placed as cash on delivery</p>
            </div>
            <div className="tsb-stat-card">
              <h3>12 wks</h3>
              <h4>To payback</h4>
              <p>On the engagement fee</p>
            </div>
          </div>
          <div className="tsb-center-btn tsb-outcome-btn">
            <Link href="/sabaa-beauty-noon-seo-gcc/" className="tsb-btn-outline">
              See how these were measured{" "}
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §8 Their advice */}
      <section className="section tsb-page" id="tsb-advice">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "Their advice" }}
            h2="What they would tell another brand considering us"
            lead="Offered as advice to a peer rather than praise for us."
          />
          <div className="tsb-narrow">
            <p className="tsb-quote">
              &ldquo;Ask whether the keyword research will be done in the language or
              translated into it.&rdquo;
            </p>
            <p className="tsb-body">
              Ours had always been translated, which is precisely why we had never found
              the demand that was sitting there. If you sell in a market where your
              customers search in a language your team does not write in, that one question
              separates the agencies who can help you from the ones who will produce a very
              tidy plan for the wrong market.
            </p>
          </div>
        </div>
      </section>

      {/* §9 The criticism */}
      <section className="section section-soft tsb-page" id="tsb-criticism">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "The criticism" }}
            h2="What they would change"
            lead="Every review on this site carries one of these. We publish them unedited."
          />
          <div className="tsb-narrow">
            <p className="tsb-quote">
              &ldquo;Rebuilding right-to-left properly was a larger development job than
              either of us budgeted for.&rdquo;
            </p>
            <p className="tsb-body">
              Not just text direction &mdash; the filters, the cart and the checkout all
              had to be rebuilt at template level, and for about six weeks that work was
              the thing everything else was waiting on. I would want it scoped and priced
              as its own project rather than folded into a search engagement, because as a
              line item inside an SEO retainer it was permanently competing with the work we
              had actually hired them for.
            </p>
          </div>
        </div>
      </section>

      {/* §10 In summary */}
      <section className="section tsb-page" id="tsb-summary">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-layer-group", text: "In summary" }}
            h2="Rated highest, rated lowest"
            lead="No stars. Reviews of our own business, hosted on our own site, are not independent and we are not going to dress them up as though they were."
          />
          <div className="tsb-rated-grid">
            <div className="tsb-rated tsb-rated-high">
              <p className="tsb-rated-label">RATED HIGHEST</p>
              <p className="tsb-rated-text">
                Native-language research rather than translated research, and the honesty to
                explain that the two are not the same thing. They also connected two numbers
                that our own org chart had kept apart.
              </p>
            </div>
            <div className="tsb-rated tsb-rated-low">
              <p className="tsb-rated-label">RATED LOWEST</p>
              <p className="tsb-rated-text">
                Scoping of the right-to-left development work. It should have been its own
                project with its own budget, not a line inside a search engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* §11 The work behind this review */}
      <section className="section section-soft tsb-page tsb-work" id="tsb-work">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-quote-left", text: "The work behind this review" }}
            h2="What actually ran on this account"
            lead="Four service lines, one team, one plan. Each links to how we run that service generally."
          />
          <div className="tsb-work-grid">
            {workCards.map((card) => (
              <div className="tsb-work-card" key={card.title}>
                <div className="tsb-work-head">
                  {card.icon ? (
                    <span className="tsb-icon-tile">
                      <i className={card.icon} aria-hidden="true" />
                    </span>
                  ) : null}
                  <h3>
                    <Link href={card.href}>{card.title}</Link>
                  </h3>
                </div>
                <p className="tsb-work-body">{card.body}</p>
                <p className="tsb-read-more">
                  <Link href={card.href}>Read more &rarr;</Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §12 More client stories */}
      <section className="section tsb-page" id="tsb-stories">
        <div className="container">
          <SectionHead
            eyebrow={{ icon: "fa-users", text: "More client stories" }}
            h2="Other engagements, in their own words"
            lead="Reviews are being published one at a time. Where a review is not live yet, the case study is the fuller account."
          />
          <div className="tsb-story-grid">
            {storyCards.map((card) => (
              <div className="tsb-story-card" key={card.title}>
                <Image
                  src={card.img}
                  alt={card.alt}
                  width={1920}
                  height={1280}
                  className="tsb-story-img"
                />
                <p className="tsb-story-label">{card.label}</p>
                <h3>
                  <Link href={card.href}>{card.title}</Link>
                </h3>
                <p className="tsb-story-body">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="tsb-center-btn tsb-guides-btn">
            <Link href="/guides/" className="tsb-btn-outline">
              All guides <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* §13 Final CTA */}
      <section className="section final-cta-blue tsb-page tsb-cta" id="tsb-cta">
        <div className="container">
          <div className="tsb-head">
            <h2>Selling into a market you do not search in?</h2>
            <p className="tsb-lead">
              Start with the free audit. We will show you the demand your current keyword
              set cannot contain, what it is worth, and whether we are the right team to go
              after it.
            </p>
          </div>
          <div className="tsb-cta-btns">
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

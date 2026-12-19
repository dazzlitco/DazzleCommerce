import "./page.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqAccordion from "../../components/FaqAccordion";
import { Pill } from "@/components/Pill";
import { ogDefaultImages } from "@/components/ogImage";
import { ORGANIZATION_ID, serializeJsonLd } from "@/components/structuredData";

export const metadata: Metadata = {
  title: "Amazon Brand Registry Help & Application | Dazzle Commerce",
  description: "Amazon Brand Registry application help and an honest guide: trademark prerequisites, enrolment steps, rejections and protecting your listings.",
  alternates: { canonical: "https://dazzlecommerce.com/amazon-brand-registry/" },
  openGraph: {
    images: ogDefaultImages,
    type: "website",
    locale: "en_US",
    url: "https://dazzlecommerce.com/amazon-brand-registry/",
    siteName: "Dazzle Commerce",
    title: "Amazon Brand Registry Help & Application | Dazzle Commerce",
    description: "Amazon Brand Registry application help and an honest guide: trademark prerequisites, enrolment steps, rejections and protecting your listings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amazon Brand Registry Help & Application | Dazzle Commerce",
    description: "Amazon Brand Registry application help and an honest guide: trademark prerequisites, enrolment steps, rejections and protecting your listings.",
  },
};

const heroChecks = [
  "Trademark and eligibility checked before you pay us anything",
  "Application prepared with the evidence Amazon actually asks for",
  "Independent agency — not Amazon, and not a law firm"
];

const problems = [
  {
    "title": "No qualifying trademark yet",
    "body": "A company registration, domain or logo design is not a trademark. Sellers often discover this after paying for help that should have started with the question.",
    "icon": "fa-solid fa-certificate"
  },
  {
    "title": "Brand name mismatches",
    "body": "The trademark says one thing, the packaging another, the listing a third. Small differences in spacing, punctuation or wording can be enough to fail verification.",
    "icon": "fa-solid fa-font"
  },
  {
    "title": "Images that prove nothing",
    "body": "Product and packaging photos where the brand is tiny, digital-only or clearly added afterwards. Amazon wants to see the brand permanently on real products and packaging.",
    "icon": "fa-solid fa-image"
  },
  {
    "title": "Wrong account, wrong roles",
    "body": "Applications started from personal logins, agency accounts or a marketplace account that does not match the seller account, creating ownership tangles that outlast enrolment.",
    "icon": "fa-solid fa-user-lock"
  },
  {
    "title": "Trademark owner confusion",
    "body": "The mark is owned by a founder, a parent company or a distributor rather than the selling entity, and nobody assembled the authorisation evidence before applying.",
    "icon": "fa-solid fa-building"
  },
  {
    "title": "Enrolled, then unprotected",
    "body": "The badge is won and the tools ignored: no violation reporting rhythm, no Store, no A+ Content, hijackers handled exactly as slowly as before.",
    "icon": "fa-solid fa-shield-halved"
  }
];

const services = [
  {
    "title": "Eligibility & Trademark Check",
    "body": "We review your trademark status, register details, brand name and selling entity against what Amazon generally requires in your marketplaces, and tell you plainly if you are ready, nearly ready or not yet.",
    "icon": "fa-solid fa-list-check",
    "img": "/images/book-a-strategy-call-audit.webp",
    "alt": "Eligibility documents checked for Amazon Brand Registry",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Application Preparation",
    "body": "Brand details, trademark information, categories and the product and packaging images Amazon asks for, assembled and checked for the mismatches that cause rejections before anything is submitted.",
    "icon": "fa-solid fa-file-signature",
    "img": "/images/ecommerce-creative-content-product-images.webp",
    "alt": "Branded product photography prepared for a Brand Registry application",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Rejection Diagnosis",
    "body": "If Amazon has already said no, we read the rejection against your evidence, identify the likely mismatch and prepare a corrected application — rather than resubmitting the same thing with more hope.",
    "icon": "fa-solid fa-magnifying-glass",
    "img": "/images/ecommerce-audit-problem.webp",
    "alt": "Reviewing a rejected Amazon Brand Registry application",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Roles, Accounts & Marketplaces",
    "body": "Rights owner, registered agent and administrator roles set up so your team — not a departed employee or supplier — controls the brand, with enrolment extended marketplace by marketplace where your trademarks allow.",
    "icon": "fa-solid fa-users-gear",
    "img": "/images/marketplace-management-marketing-expansion.webp",
    "alt": "Brand enrolment planned across Amazon marketplaces",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "title": "Protection Tools Setup",
    "body": "Report a Violation workflows, search and monitoring habits, and evidence templates for counterfeit, trademark and listing complaints, so protection is a rhythm rather than a panic.",
    "icon": "fa-solid fa-shield-halved",
    "img": "/images/mpg-ops.webp",
    "alt": "Brand protection monitoring in a marketplace dashboard",
    "imgW": 1536,
    "imgH": 1024
  },
  {
    "title": "Using What Enrolment Unlocks",
    "body": "A+ Content, Brand Store, Sponsored Brands and brand analytics where eligible, planned with our listing and advertising teams so enrolment pays for itself in conversion, not just comfort.",
    "icon": "fa-solid fa-store",
    "img": "/images/ecommerce-creative-content-landing-page-creative.webp",
    "alt": "Amazon Brand Store page created after Brand Registry enrolment",
    "imgW": 1920,
    "imgH": 1280
  }
];

const processSteps = [
  {
    "num": "01",
    "title": "Check the Trademark",
    "body": "Confirm the mark, owner, status, classes and marketplaces. If there is no qualifying trademark, the next step is a trademark attorney, not us."
  },
  {
    "num": "02",
    "title": "Align the Brand",
    "body": "Make the registered name, packaging, listings and seller account tell the same story, and fix the cheap mismatches before Amazon finds them."
  },
  {
    "num": "03",
    "title": "Prepare the Evidence",
    "body": "Real product and packaging photography showing the brand permanently applied, plus trademark and category details exactly as registered."
  },
  {
    "num": "04",
    "title": "Apply Through Amazon",
    "body": "The application is submitted in Amazon’s Brand Registry portal under your ownership. We prepare and guide; the brand stays yours throughout."
  },
  {
    "num": "05",
    "title": "Verify and Respond",
    "body": "Amazon may send a verification code to the trademark contact or ask for more evidence. We help you respond precisely and promptly."
  },
  {
    "num": "06",
    "title": "Switch On Protection",
    "body": "Roles, violation reporting, Store, A+ Content and brand analytics set up in priority order, with a monitoring rhythm your team can keep."
  }
];

const scopeGroups = [
  {
    "title": "Protection",
    "icon": "fa-solid fa-shield-halved",
    "items": [
      "Report a Violation",
      "Counterfeit complaints",
      "Listing control support",
      "Monitoring rhythm"
    ]
  },
  {
    "title": "Content",
    "icon": "fa-solid fa-file-lines",
    "items": [
      "A+ Content eligibility",
      "Brand Store",
      "Enhanced detail pages",
      "Brand story modules"
    ]
  },
  {
    "title": "Advertising",
    "icon": "fa-solid fa-bullhorn",
    "items": [
      "Sponsored Brands",
      "Video formats",
      "Store spotlight ads",
      "Brand defence"
    ]
  },
  {
    "title": "Insight",
    "icon": "fa-solid fa-chart-column",
    "items": [
      "Brand analytics where eligible",
      "Search term insight",
      "Repeat purchase views",
      "Catalog control"
    ]
  }
];

const whyUs = [
  {
    "title": "Eligibility before invoice",
    "body": "If your trademark position means Amazon will say no, we tell you on the first call and point you to a trademark attorney instead of billing for an application.",
    "icon": "fa-solid fa-handshake"
  },
  {
    "title": "No invented shortcuts",
    "body": "No borrowed trademarks, no doctored packaging photos, no rented brands. Shortcuts in Brand Registry tend to end with the brand removed.",
    "icon": "fa-solid fa-ban"
  },
  {
    "title": "Your account, your brand",
    "body": "Applications are made under your ownership with roles you control. We never hold your brand hostage to an agency login.",
    "icon": "fa-solid fa-key"
  },
  {
    "title": "Sellers, not form-fillers",
    "body": "We manage Amazon accounts daily, so enrolment is planned around listings, hijackers and advertising rather than treated as paperwork.",
    "icon": "fa-solid fa-store"
  },
  {
    "title": "Boundaries stated",
    "body": "We are not Amazon and not lawyers, and we say so. Legal questions go to qualified attorneys; Amazon decisions remain Amazon’s to make.",
    "icon": "fa-solid fa-scale-balanced"
  },
  {
    "title": "Follow-through included",
    "body": "Enrolment without protection habits and A+ Content is a certificate in a drawer. We set up what you actually enrolled for.",
    "icon": "fa-solid fa-arrows-rotate"
  }
];

const scenarios = [
  {
    "label": "KITCHEN · REJECTED TWICE",
    "title": "Same application, same rejection",
    "situation": "A kitchen brand rejected twice with template emails, resubmitting identical evidence because nobody could tell which detail Amazon objected to.",
    "approach": "Compare trademark register, packaging and application line by line, fix the brand-name mismatch and weak packaging images, then reapply once with evidence that answers the actual objection.",
    "img": "/images/case-kitchenary.webp",
    "alt": "Kitchen products illustrating a Brand Registry rejection fix",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "BEAUTY · HIJACKED LISTINGS",
    "title": "Counterfeits on the hero ASIN",
    "situation": "A beauty brand with a registered trademark, no enrolment, and unauthorised sellers appearing on its best listing faster than cases can remove them.",
    "approach": "Enrol properly, set up violation reporting with evidence templates, tighten listing control, and build the Store and A+ Content that make the genuine offer obvious.",
    "img": "/images/case-studies-sabaa-beauty.webp",
    "alt": "Beauty products illustrating Amazon brand protection",
    "imgW": 1920,
    "imgH": 1280
  },
  {
    "label": "SUPPLEMENTS · EXPANSION",
    "title": "One trademark, four marketplaces",
    "situation": "A supplement brand enrolled at home, expanding abroad and assuming protection travels with the ASINs. It generally does not.",
    "approach": "Map trademark coverage against target marketplaces, sequence enrolments where marks allow, and flag where new filings — through an attorney — should precede launch.",
    "img": "/images/case-nutriblend.webp",
    "alt": "Supplement brand planning Brand Registry across marketplaces",
    "imgW": 1920,
    "imgH": 1280
  }
];

const engagements = [
  {
    "title": "Eligibility Review",
    "body": "A short, fixed-scope check of trademark, brand and account readiness, ending in a plain answer: apply now, fix these things, or see an attorney first.",
    "icon": "fa-solid fa-list-check",
    "items": [
      "Trademark and brand review",
      "Mismatch list",
      "Clear next step"
    ]
  },
  {
    "title": "Application Support",
    "body": "Evidence preparation, submission guidance and rejection handling if Amazon asks for more, under your ownership throughout.",
    "icon": "fa-solid fa-file-signature",
    "items": [
      "Evidence assembled and checked",
      "Guided submission",
      "Follow-up responses"
    ]
  },
  {
    "title": "Protection Managed",
    "body": "Brand Registry inside ongoing account management: monitoring, violation cases, Store and A+ Content kept current.",
    "icon": "fa-solid fa-shield-halved",
    "items": [
      "Monitoring rhythm",
      "Violation case work",
      "Content and Store upkeep"
    ]
  }
];

const faqs = [
  {
    "q": "What is Amazon Brand Registry?",
    "a": "Amazon programme for brand owners, giving enrolled brands stronger listing control, violation-reporting tools and access to features such as A+ Content, Brand Stores and Sponsored Brands, subject to eligibility. It is run by Amazon; agencies like us only help you prepare and use it."
  },
  {
    "q": "Do I need a trademark to apply for Amazon Brand Registry?",
    "a": "Generally yes: a registered trademark in the relevant marketplace, or in some cases a pending application through recognised routes such as Amazon IP Accelerator. Requirements vary by country and change over time, so we check your exact position before anything else."
  },
  {
    "q": "How much does Brand Registry cost?",
    "a": "Amazon does not charge to enrol in Brand Registry itself. Trademark filing and attorney fees are separate and vary by country and complexity. Our fee, if you hire us, is for preparation and follow-through, quoted after the eligibility check."
  },
  {
    "q": "Why was my Brand Registry application rejected?",
    "a": "Common reasons include brand-name mismatches between trademark, packaging and application, images that do not show the brand permanently on products, trademark details that differ from the register, or owner and account confusion. Template rejections rarely say which; diagnosis is most of the work."
  },
  {
    "q": "How long does Amazon brand registration take?",
    "a": "If the trademark and evidence are ready, Amazon review is often a matter of days to a few weeks, but verification questions can extend it and Amazon sets the timetable, not us. Trademark registration itself, if you still need it, takes considerably longer."
  },
  {
    "q": "Can you register my trademark for me?",
    "a": "No. We are not a law firm and do not provide legal advice or filings. We will explain what Amazon generally needs so your conversation with a trademark attorney is efficient, then handle the Amazon side once the mark is in place."
  },
  {
    "q": "Will Brand Registry stop hijackers completely?",
    "a": "No tool promises that. Enrolment gives you faster, better-evidenced routes to report counterfeit and trademark violations and stronger listing control. Combined with monitoring and clean distribution, it makes hijacking much harder to sustain."
  },
  {
    "q": "Can I apply if a distributor or supplier owns the trademark?",
    "a": "Possibly, with proper authorisation from the rights owner, but the structure matters and Amazon may ask for evidence. This is worth untangling before applying — and, where ownership itself is disputed, with an attorney rather than an agency."
  }
];

/** Service + breadcrumb + FAQ structured data. No prices, ratings, partner status or review counts are claimed. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://dazzlecommerce.com/amazon-brand-registry/#service",
      name: "Amazon Brand Registry Application Help",
      serviceType: "Amazon Brand Registry enrolment and brand protection support",
      url: "https://dazzlecommerce.com/amazon-brand-registry/",
      description: "Amazon Brand Registry application help and an honest guide: trademark prerequisites, enrolment steps, rejections and protecting your listings.",
      provider: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dazzlecommerce.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://dazzlecommerce.com/services/" },
        { "@type": "ListItem", position: 3, name: "Amazon Brand Registry Application Help", item: "https://dazzlecommerce.com/amazon-brand-registry/" },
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

export default function AmazonBrandRegistryPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      {/* 1. Hero */}
      <section className="hero ambrg-page">
        <div className="container">
          <div className="hero-grid">
            <div>
              <Pill icon="fa-solid fa-shield-halved">Amazon Brand Registry</Pill>
              <h1>Amazon Brand Registry: Application Help and an Honest Guide</h1>
              <p className="lead">What Brand Registry actually requires, why applications get rejected, and hands-on help preparing yours — with the trademark prerequisite stated plainly, not discovered halfway through.</p>
              <ul className="check-list">
                {heroChecks.map((c) => (<li key={c}>{c}</li>))}
              </ul>
              <div className="btn-row ambrg-hero-btns">
                <Link className="btn" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Check your eligibility</Link>
                <Link className="btn btn-outline" href="/amazon-agency/">Our Amazon agency <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
              </div>
            </div>
            <div className="hero-img">
              <Image src="/images/ecommerce-audit-marketplace.webp" alt="Seller reviewing an Amazon Brand Registry application on a laptop" width={1920} height={1280} priority />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro */}
      <section className="section ambrg-page">
        <div className="container">
          <div className="ambrg-intro-grid">
            <div>
              <Pill icon="fa-solid fa-certificate">Service and Guide</Pill>
              <h2 className="ambrg-intro-h2">First, the part many sellers are not told</h2>
              <p className="ambrg-intro-p">Amazon Brand Registry is Amazon’s own programme, applied for through Amazon, and it generally requires a registered trademark — or, in some marketplaces and circumstances, a pending application through recognised routes. No agency can enrol a brand that does not meet Amazon’s requirements, and anyone selling a way around the trademark is selling you a future problem.</p>
              <p className="ambrg-intro-p">What we can do is remove the avoidable failures: mismatched brand names, trademark details that do not line up with the register, product and packaging images that do not show the brand as registered, accounts and roles set up in the wrong order. This page explains the route so you can apply yourself; our <Link href="/amazon-account-management/">account management team</Link> will prepare it with you if you would rather not.</p>
              <p className="ambrg-intro-p">To be clear about boundaries: Dazzle Commerce is an independent agency, not affiliated with or endorsed by Amazon, and we do not provide legal advice. Trademark strategy, conflicts and filings belong with a qualified trademark attorney. We work on the Amazon side — eligibility, application, enrolment and using the protection tools well afterwards.</p>
            </div>
            <div className="hero-img">
              <Image src="/images/book-a-strategy-call-assessment.webp" alt="Documents reviewed before an Amazon Brand Registry application" width={2048} height={1152} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="section section-soft ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-triangle-exclamation" center>The Problem</Pill>
          <h2>Why Brand Registry applications stall</h2>
          <p className="lead">Most rejections are administrative, not personal. These are the mismatches we see again and again.</p>
          <div className="ambrg-grid">
            {problems.map((it) => (
              <article className="ambrg-card ambrg-iconbox-card" key={it.title}>
                <span className="ambrg-icon-tile ambrg-tile-orange"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services */}
      <section className="section ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-layer-group" center>What We Do</Pill>
          <h2>How we help you apply and enrol</h2>
          <p className="lead">From eligibility to the protection tools most brands enrol for and then never open.</p>
          <div className="ambrg-serv-grid">
            {services.map((it) => (
              <article className="ambrg-card ambrg-serv-card" key={it.title}>
                <Image className="ambrg-serv-img" src={it.img} alt={it.alt} width={it.imgW} height={it.imgH} />
                <div className="ambrg-serv-head">
                  <span className="ambrg-icon-tile ambrg-tile-blue ambrg-icon-tile-sm"><i className={it.icon} aria-hidden="true" /></span>
                  <h3>{it.title}</h3>
                </div>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
          <p className="ambrg-serv-close">Once enrolled, the commercial payoff usually comes through <Link href="/amazon-listing-optimization/">listing optimisation</Link>, A+ Content and <Link href="/amazon-advertising-agency/">Sponsored Brands advertising</Link>. We will sequence those honestly rather than selling them all on day one.</p>
        </div>
      </section>

      {/* 5. Process */}
      <section className="section section-soft ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-diagram-project" center>The Process</Pill>
          <h2>The application, step by step</h2>
          <p className="lead">The same sequence whether you do it yourself or with us, in the order that avoids rework.</p>
          <div className="ambrg-process-grid">
            {processSteps.map((it) => (
              <article className="ambrg-card ambrg-step-card" key={it.num}>
                <span className="ambrg-step-num">{it.num}</span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Scope */}
      <section className="section ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-list-check" center>Scope</Pill>
          <h2>What enrolment unlocks</h2>
          <p className="lead">Protection and marketing tools generally available to enrolled brands, subject to Amazon eligibility rules.</p>
          <div className="ambrg-scope-grid">
            {scopeGroups.map((g) => (
              <article className="ambrg-card ambrg-scope-card" key={g.title}>
                <div className="ambrg-scope-head">
                  <span className="ambrg-icon-tile ambrg-tile-blue ambrg-icon-tile-sm"><i className={g.icon} aria-hidden="true" /></span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="check-list check-list-blue">{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why us */}
      <section className="section section-soft ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-award" center>Why Us</Pill>
          <h2>Why get help with a free programme</h2>
          <p className="lead">Brand Registry itself costs nothing to join. You would be paying for preparation, judgement and follow-through — decide with eyes open.</p>
          <div className="ambrg-why-grid">
            {whyUs.map((it) => (
              <article className="ambrg-card ambrg-iconbox-card" key={it.title}>
                <span className="ambrg-icon-tile ambrg-tile-blue"><i className={it.icon} aria-hidden="true" /></span>
                <h3>{it.title}</h3><p>{it.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Illustrative scenarios */}
      <section className="section ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-chart-line" center>Illustrative Scenarios</Pill>
          <h2>Three familiar Brand Registry situations</h2>
          <p className="lead">Illustrative examples of where sellers get stuck and what unsticks them.</p>
          <div className="ambrg-proof-grid">
            {scenarios.map((c) => (
              <article className="ambrg-card ambrg-case-card" key={c.title}>
                <Image className="ambrg-case-img" src={c.img} alt={c.alt} width={c.imgW} height={c.imgH} />
                <h6 className="ambrg-case-label">{c.label}</h6>
                <h3>{c.title}</h3>
                <h6 className="ambrg-case-label">THE SITUATION</h6>
                <p className="ambrg-case-problem">{c.situation}</p>
                <h6 className="ambrg-case-label">HOW WE WOULD APPROACH IT</h6>
                <p className="ambrg-case-strategy">{c.approach}</p>
              </article>
            ))}
          </div>
          <p className="ambrg-proof-disclaimer">These are illustrative scenarios based on patterns we see often, not named client results, and no outcome is promised. Amazon decides every application, and programme requirements change; always check current Amazon guidance for your marketplace.</p>
        </div>
      </section>

      {/* 9. Engagement */}
      <section className="section section-soft ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-handshake" center>Engagement</Pill>
          <h2>Ways to work with us</h2>
          <p className="lead">A one-off application, or protection managed as part of your account.</p>
          <div className="ambrg-grid">
            {engagements.map((e) => (
              <article className="ambrg-card ambrg-iconbox-card" key={e.title}>
                <span className="ambrg-icon-tile ambrg-tile-blue"><i className={e.icon} aria-hidden="true" /></span>
                <h3>{e.title}</h3><p>{e.body}</p>
                <ul className="check-list check-list-blue">{e.items.map((i) => (<li key={i}>{i}</li>))}</ul>
              </article>
            ))}
          </div>
          <p className="ambrg-serv-close">That ongoing shape sits inside <Link href="/amazon-account-management/">Amazon account management</Link>. If you only need the application, <Link href="/contact/">tell us your trademark position</Link> and we will scope it in one reply.</p>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="section ambrg-page">
        <div className="container">
          <Pill icon="fa-solid fa-circle-question" center>FAQs</Pill>
          <h2>Amazon Brand Registry FAQs</h2>
          <p className="lead">Eight questions sellers ask before applying, answered without sales gloss.</p>
          <FaqAccordion faqs={faqs} rotateIcon />
          <p className="ambrg-faq-guide">Planning what enrolment unlocks? See <Link href="/amazon-listing-optimization/">listing optimisation</Link> and <Link href="/amazon-advertising-agency/">Amazon advertising</Link>, or <Link href="/faqs/">the full FAQ page</Link>.</p>
        </div>
      </section>

      {/* 11. Final CTA — inner .container carries the gradient (globals .final-cta-blue .container) */}
      <section className="section final-cta final-cta-blue ambrg-page ambrg-cta">
        <div className="container">
          <h2>Find out if your brand is ready to enrol</h2>
          <p className="lead">Book a strategy call with your trademark details to hand. We will tell you plainly whether you can apply now, what to fix first, or whether an attorney is your real next step.</p>
          <div className="btn-row ambrg-cta-btns">
            <Link className="btn btn-light" href="/book-a-strategy-call/"><i className="fa-solid fa-calendar-days" aria-hidden="true" /> Book a strategy call</Link>
            <Link className="btn" href="/contact/" style={{ background: "transparent", borderColor: "#fff" }}>Contact us <i className="fa-solid fa-arrow-right" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

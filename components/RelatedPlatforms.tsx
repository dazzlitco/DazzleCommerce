"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pill } from "./Pill";
import { PLATFORM_COUNT } from "./nav";
import { platformBySlug, relatedPlatforms, relatedServices } from "./relatedPlatforms";

/**
 * Contextual internal linking for a platform page: related platforms
 * (same region, category or model) plus the services that go with them.
 *
 * Rendered once from the root layout, after the page content and before
 * OfficialLinks, so internal next steps come before external exit links
 * and no platform page has to be edited. Routes that are not one of the
 * 484 platforms in components/nav.ts render nothing. Selection logic and
 * the inbound-link guarantee live in components/relatedPlatforms.ts.
 */
export default function RelatedPlatforms() {
  const pathname = usePathname();
  if (!pathname) return null;

  let slug = pathname.replace(/^\/+|\/+$/g, "");
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* keep the raw slug */
  }

  const self = platformBySlug(slug);
  if (!self) return null;
  const related = relatedPlatforms(slug);
  const services = relatedServices(slug);
  if (!related.length) return null;

  const [first, second] = related;

  return (
    <section className="rel-section" aria-labelledby="rel-heading">
      <div className="container">
        <div className="rel-head">
          <Pill icon="fa-solid fa-diagram-project" center>
            Related Platforms
          </Pill>
          <h2 id="rel-heading" className="rel-title">
            Selling beyond {self.label}? Start with these channels
          </h2>
          <p className="rel-intro">
            Brands rarely grow on {self.label} alone. The channels below are
            the ones {self.label} sellers most often add next — the same
            region, the same category or the same model — starting with{" "}
            <Link href={first.href}>{first.anchor}</Link>
            {second ? (
              <>
                {" "}and <Link href={second.href}>{second.anchor}</Link>
              </>
            ) : null}
            . Each guide covers eligibility, fees, fulfilment and what it
            actually takes to win there.
          </p>
        </div>

        <ul className="rel-grid">
          {related.map((p) => (
            <li className="rel-item" key={p.href}>
              <Link className="rel-card" href={p.href}>
                <span className="rel-card-text">
                  <span className="rel-card-label">{p.anchor}</span>
                  <span className="rel-card-group">{p.group}</span>
                </span>
                <span className="rel-card-arrow" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {services.length ? (
          <div className="rel-services">
            <h3 className="rel-services-title">
              <span className="rel-services-icon" aria-hidden="true">
                <i className="fa-solid fa-briefcase" />
              </span>
              Services that go with {self.label}
            </h3>
            <ul className="rel-services-grid">
              {services.map((s) => (
                <li className="rel-item" key={s.href}>
                  <Link className="rel-service" href={s.href}>
                    <span className="rel-service-label">{s.label}</span>
                    {s.desc ? <span className="rel-service-desc">{s.desc}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="rel-note">
              Not sure which channel fits? Browse{" "}
              <Link href="/platforms/">all {PLATFORM_COUNT} platforms we manage</Link> or{" "}
              <Link href="/contact/">talk to our team</Link> about sequencing
              them around your margins and operations.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

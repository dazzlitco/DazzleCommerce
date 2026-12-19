"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { Pill } from "./Pill";
import { officialLinksData, type OfficialLink } from "./officialLinksData";

/**
 * Official external links for a platform page.
 *
 * Rendered once from the root layout (after the page content, before the
 * footer) so no platform page has to be edited to gain the section. The
 * current route's bare slug is looked up in `officialLinksData`; pages
 * without an entry render nothing at all.
 *
 * Links are deliberately plain dofollow external links
 * (target="_blank" rel="noopener noreferrer", no nofollow) — they point at
 * the platform's own official sites, and the small print under the grid
 * makes the independence / non-affiliation clear.
 */

/** Icon for a link group, matched on the group's own wording. */
function groupIcon(group: string): string {
  const g = group.toLowerCase();
  if (/(country|countries|domain|regional|region|market|global|international|local)/.test(g))
    return "fa-solid fa-earth-americas";
  if (/(seller|merchant|vendor|partner|store|shop|business|sell|centre|center|hub|portal|dashboard)/.test(g))
    return "fa-solid fa-store";
  if (/(help|support|resource|learn|academy|guide|doc|developer|api|community|forum|blog|news|policy)/.test(g))
    return "fa-solid fa-circle-question";
  if (/(advertis|ads|marketing|promot)/.test(g)) return "fa-solid fa-bullhorn";
  if (/(app|mobile|download)/.test(g)) return "fa-solid fa-mobile-screen-button";
  if (/(social|youtube|linkedin|twitter|facebook|instagram)/.test(g))
    return "fa-solid fa-share-nodes";
  return "fa-solid fa-globe";
}

/**
 * Human-readable destination for a link: the hostname without "www.", plus
 * the path when there is one (so two links on the same domain still read
 * differently). Falls back to the raw URL if it cannot be parsed.
 */
function displayDomain(url: string): string {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./i, "");
    const path = parsed.pathname.replace(/\/+$/, "");
    return path ? `${host}${path}` : host;
  } catch {
    return url.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  }
}

/** Groups in order of first appearance in the data, links kept in data order. */
function groupLinks(links: OfficialLink[]): { group: string; links: OfficialLink[] }[] {
  const groups: { group: string; links: OfficialLink[] }[] = [];
  for (const link of links) {
    const name = link.group?.trim() || "Official sites";
    const existing = groups.find((g) => g.group === name);
    if (existing) existing.links.push(link);
    else groups.push({ group: name, links: [link] });
  }
  return groups;
}

export default function OfficialLinks() {
  const pathname = usePathname();
  if (!pathname) return null;

  let slug = pathname.replace(/^\/+|\/+$/g, "");
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* keep the raw slug */
  }

  const entry = officialLinksData[slug];
  if (!entry || !entry.links?.length) return null;

  const groups = groupLinks(entry.links);

  return (
    <section className="ofl-section" aria-labelledby="ofl-heading">
      <div className="container">
        <div className="ofl-head">
          <Pill icon="fa-solid fa-link" center>
            Official Links
          </Pill>
          <h2 id="ofl-heading" className="ofl-title">
            {entry.name} official websites &amp; seller resources
          </h2>
          <p className="ofl-intro">
            The official {entry.name} sites sellers actually need, gathered
            in one place — the main website and seller resources, plus
            country domains where {entry.name} runs them — so you always
            land on the real {entry.name} and never on a lookalike. Every
            link below goes to an official external site and opens in a new
            tab.
          </p>
        </div>

        {groups.map(({ group, links }) => {
          // Country-domain style groups run long; they get a denser grid so
          // twenty-plus domains stay scannable instead of becoming a wall
          // of full-size cards.
          const dense =
            links.length >= 8 ||
            /(country|countries|domain)/i.test(group);
          return (
            <div className="ofl-group" key={group}>
              <h3 className="ofl-group-title">
                <span className="ofl-group-icon" aria-hidden="true">
                  <i className={groupIcon(group)} />
                </span>
                {group}
                <span className="ofl-group-count">{links.length}</span>
              </h3>
              <ul className={`ofl-grid${dense ? " ofl-grid-dense" : ""}`}>
                {links.map((link) => (
                  <li className="ofl-item" key={`${link.url}-${link.label}`}>
                    <a
                      className="ofl-card"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={link.url}
                    >
                      <span className="ofl-card-text">
                        <span className="ofl-card-label">{link.label}</span>
                        <span className="ofl-card-domain">
                          {/* <wbr> after each dot/slash so a long domain
                              wraps as sellercentral. / amazon.com on a
                              phone, never mid-word. */}
                          {(displayDomain(link.url).match(/[^./]+[./]?/g) ?? [
                            displayDomain(link.url),
                          ]).map((part, i) => (
                            <Fragment key={i}>
                              {part}
                              <wbr />
                            </Fragment>
                          ))}
                        </span>
                      </span>
                      <span className="ofl-card-arrow" aria-hidden="true">
                        <i className="fa-solid fa-arrow-up-right-from-square" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <p className="ofl-note">
          Dazzle Commerce is an independent eCommerce agency and is not
          affiliated with, sponsored by or endorsed by {entry.name}.{" "}
          {entry.name} and all related names and logos are trademarks of
          their respective owners; these links are provided for convenience
          and lead to websites operated by {entry.name}.
        </p>
      </div>
    </section>
  );
}

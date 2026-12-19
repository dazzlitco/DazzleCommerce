"use client";

import {
  isValidElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { platformForPathname, serializeJsonLd } from "./structuredData";

export type Faq = { q: string; a: ReactNode };

/**
 * Plain text of an answer, for FAQPage JSON-LD. Almost every answer is
 * a string; the few JSX ones are fragments of text around <Link>s, so
 * walking children recovers exactly the words a visitor reads (link
 * text kept, markup dropped). Anything with no text yields "" and is
 * left out of the structured data rather than guessed at.
 */
function answerText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(answerText).join("");
  if (isValidElement(node)) {
    return answerText((node as ReactElement<{ children?: ReactNode }>).props.children);
  }
  return "";
}

// rotateIcon: when true, the toggle is always "+" inside a circle that rotates
// 45deg (into an x) and turns solid blue when open — the live nested-accordion
// behaviour (see FAQs page). Default keeps the historic "+" / "x" text toggle.
export default function FaqAccordion({
  faqs,
  rotateIcon = false,
}: {
  faqs: Faq[];
  rotateIcon?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const pathname = usePathname();

  // FAQPage JSON-LD on platform pages only, built from the very faqs
  // rendered below — no build-time parsing of 484 page files and no
  // copied FAQ corpus to drift (or ship in the client bundle) when
  // page copy is edited. Each platform page renders exactly one
  // accordion (verified 2026-12-18), so this emits one FAQPage per
  // page; other pages, several of which use multiple accordions, are
  // deliberately left out for now.
  const platform = platformForPathname(pathname);
  const faqEntities = platform
    ? faqs.flatMap((f) => {
        const text = answerText(f.a).replace(/\s+/g, " ").trim();
        const name = f.q.trim();
        return name && text
          ? [
              {
                "@type": "Question",
                name,
                acceptedAnswer: { "@type": "Answer", text },
              },
            ]
          : [];
      })
    : [];

  return (
    <div className="faq-list">
      {platform && faqEntities.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "@id": `${platform.url}#faq`,
              url: platform.url,
              mainEntity: faqEntities,
            }),
          }}
        />
      ) : null}
      {faqs.map((f, i) => (
        <div
          className={
            "faq-item" + (rotateIcon && openIndex === i ? " open" : "")
          }
          key={`${i}-${f.q}`}
        >
          <button
            className="faq-q"
            type="button"
            aria-expanded={openIndex === i}
            aria-controls={`${uid}-faq-${i}`}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{f.q}</span>
            {rotateIcon ? (
              <span className="faq-toggle" aria-hidden="true">
                +
              </span>
            ) : (
              <span aria-hidden="true">{openIndex === i ? "×" : "+"}</span>
            )}
          </button>
          <div className="faq-a" id={`${uid}-faq-${i}`} hidden={openIndex !== i}>
            {f.a}
          </div>
        </div>
      ))}
    </div>
  );
}

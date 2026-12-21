"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";

import { Slogan } from "../motion";

type Paragraph = { lead: string; text: string };
type Props = { label: string; title: string; intro: string; paragraphs: readonly Paragraph[] };

/**
 * The slogan stays pinned while the situations scroll past;
 * the pinned line crossfades to match the situation in view.
 */
export function StickySituations({ label, title, intro, paragraphs }: Props): ReactElement {
  const [active, setActive] = useState(0);
  const itemRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(entry.target as HTMLParagraphElement);
            if (index >= 0) setActive((current) => (current === index ? current : index));
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    for (const item of itemRefs.current) if (item) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="use-cases" className="band">
      <div className="container">
        <div className="sticky-situations">
          <div className="sticky-situations__pin">
            <p className="section-label mono-label">{label}</p>
            <Slogan text={title} className="section-heading" />
            <p className="section-head__intro">{intro}</p>
            <div className="sticky-situations__lines" aria-hidden="true">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.lead}
                  className={index === active ? "sticky-situations__line is-active" : "sticky-situations__line"}
                >
                  {paragraph.lead}
                </p>
              ))}
            </div>
          </div>
          <div className="sticky-situations__body">
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.lead}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                className={index === active ? "prose__paragraph is-active" : "prose__paragraph"}
              >
                <strong className="prose__lead">{paragraph.lead}</strong> {paragraph.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

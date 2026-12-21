import type { ReactElement } from "react";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { founderLinks } from "../../i18n/site";
import { SectionLabel } from "../section-label";

type Props = { copy: Dictionary["testimonials"] };

export function Testimonials({ copy }: Props): ReactElement {
  return (
    <section id="testimonials" className="band">
      <div className="container">
        <SectionLabel index="04">{copy.label}</SectionLabel>
        <div className="section-head">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="section-head__intro">{copy.intro}</p>
        </div>
        <ul className="testimonial-list">
          {copy.items.map((item) => (
            <li key={item.attribution} className="testimonial">
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <p className="testimonial__attribution mono-label">{item.attribution}</p>
            </li>
          ))}
        </ul>
        <a href={founderLinks.linkedin} rel="noopener" className="underlined-link">
          {copy.linkLabel}
        </a>
      </div>
    </section>
  );
}

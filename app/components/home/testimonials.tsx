import type { ReactElement } from "react";
import { Slogan } from "../motion";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { founderLinks } from "../../i18n/site";
import { SectionLabel } from "../section-label";

type Props = { copy: Dictionary["testimonials"] };

export function Testimonials({ copy }: Props): ReactElement {
  return (
    <section id="testimonials" className="band">
      <div className="container">
        <SectionLabel index="07">{copy.label}</SectionLabel>
        <div className="section-head">
          <Slogan text={copy.title} className="section-heading" />
          <p className="section-head__intro">{copy.intro}</p>
        </div>
        <div className="testimonial-list">
          {copy.items.map((item) => (
            <figure key={item.attribution} className="testimonial">
              <blockquote className="testimonial__quote">{item.quote}</blockquote>
              <figcaption className="testimonial__attribution mono-label">{item.attribution}</figcaption>
            </figure>
          ))}
        </div>
        <a href={founderLinks.linkedin} rel="noopener" className="underlined-link">
          {copy.linkLabel}
        </a>
      </div>
    </section>
  );
}

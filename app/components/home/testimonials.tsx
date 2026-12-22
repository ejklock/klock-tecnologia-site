import type { ReactElement } from "react";
import { Slogan } from "../motion";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { founderLinks } from "../../i18n/site";
import { SectionLabel } from "../section-label";
import { CardSlider } from "./card-slider";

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
        <CardSlider label={copy.label} autoScroll>
          {copy.items.map((item) => (
            <figure key={item.attribution} className="testimonial-card">
              <blockquote className="testimonial-card__quote">{item.quote}</blockquote>
              <figcaption className="testimonial-card__attribution mono-label">{item.attribution}</figcaption>
            </figure>
          ))}
        </CardSlider>
        <a
          href={founderLinks.linkedinRecommendations}
          rel="noopener"
          className="underlined-link testimonial-link"
        >
          {copy.linkLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

import type { ReactElement } from "react";

import { Slogan } from "../motion";
import { SectionLabel } from "../section-label";
import { CardSlider } from "./card-slider";
import { CoverageLines } from "./section-visuals";
import type { Dictionary } from "../../i18n/dictionaries/pt";

type Paragraph = { lead: string; text: string };
type Props = {
  label: string;
  title: string;
  intro: string;
  paragraphs: readonly Paragraph[];
  visual: Dictionary["useCases"]["visual"];
};

/**
 * Real situations as a compact, slowly drifting card queue,
 * same pattern as testimonials and cases.
 */
export function Situations({ label, title, intro, paragraphs, visual }: Props): ReactElement {
  return (
    <section id="use-cases" className="band">
      <div className="container">
        <SectionLabel index="03">{label}</SectionLabel>
        <div className="section-head section-head--visual">
          <div>
            <Slogan text={title} className="section-heading" />
            <p className="section-head__intro">{intro}</p>
          </div>
          <CoverageLines visual={visual} />
        </div>
        <CardSlider label={label} autoScroll>
          {paragraphs.map((paragraph) => (
            <article key={paragraph.lead} className="situation-card">
              <h3 className="situation-card__phrase">{paragraph.lead}</h3>
              <p className="situation-card__text">{paragraph.text}</p>
            </article>
          ))}
        </CardSlider>
      </div>
    </section>
  );
}

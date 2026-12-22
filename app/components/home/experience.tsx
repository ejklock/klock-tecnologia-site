import type { ReactElement } from "react";
import { Slogan } from "../motion";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { CaseSlider } from "./case-slider";
import { SectionLabel } from "../section-label";
import { SectorType } from "./section-visuals";

type Props = { copy: Dictionary["experience"] };

export function Experience({ copy }: Props): ReactElement {
  return (
    <section id="experience" className="band band--alt">
      <div className="container">
        <SectionLabel index="06">{copy.label}</SectionLabel>
        <div className="section-head section-head--visual">
          <div>
            <Slogan text={copy.title} className="section-heading" />
            <p className="section-head__intro">{copy.intro}</p>
            <p className="section-head__note">{copy.visual.note}</p>
          </div>
          <SectorType visual={copy.visual} />
        </div>
        <CaseSlider label={copy.label} paragraphs={copy.paragraphs} />
      </div>
    </section>
  );
}

import type { ReactElement } from "react";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { NumberedList } from "../numbered-list";
import { SectionLabel } from "../section-label";

type Props = { copy: Dictionary["experience"] };

export function Experience({ copy }: Props): ReactElement {
  return (
    <section id="experience" className="band band--alt">
      <div className="container">
        <SectionLabel index="03">{copy.label}</SectionLabel>
        <div className="section-head">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="section-head__intro">{copy.intro}</p>
        </div>
        <NumberedList items={copy.items} />
      </div>
    </section>
  );
}

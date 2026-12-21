import type { ReactElement } from "react";

import { CardSlider } from "./card-slider";

type Paragraph = { lead: string; text: string };
type Props = { label: string; paragraphs: readonly Paragraph[] };

export function CaseSlider({ label, paragraphs }: Props): ReactElement {
  return (
    <CardSlider label={label}>
      {paragraphs.map((paragraph) => (
        <article key={paragraph.lead} className="case-card">
          <h3 className="case-card__phrase">{paragraph.lead}</h3>
          <p className="case-card__text">{paragraph.text}</p>
        </article>
      ))}
    </CardSlider>
  );
}

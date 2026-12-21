import type { ReactElement } from "react";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { mailto } from "../../i18n/site";

type Props = { copy: Dictionary["audit"] };

export function Audit({ copy }: Props): ReactElement {
  return (
    <div className="audit">
      <p className="mono-label">{copy.label}</p>
      <h3 className="audit__title">{copy.title}</h3>
      <p className="audit__text">{copy.text}</p>
      <a href={mailto(copy.ctaSubject)} className="btn btn--primary">
        {copy.cta}
        <span aria-hidden="true" className="btn__arrow">
          →
        </span>
      </a>
    </div>
  );
}

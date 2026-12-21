import type { ReactElement } from "react";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { founderLinks } from "../../i18n/site";
import { Prose } from "../prose";
import { SectionLabel } from "../section-label";

type Props = { copy: Dictionary["agents"] };

export function Agents({ copy }: Props): ReactElement {
  return (
    <section id="agents" className="band band--alt">
      <div className="container">
        <SectionLabel index="04">{copy.label}</SectionLabel>
        <div className="section-head">
          <h2 className="section-heading">{copy.title}</h2>
          <p className="section-head__intro">{copy.intro}</p>
        </div>
        <Prose paragraphs={copy.paragraphs} />
        <div className="proof">
          <p className="proof__label mono-label">{copy.proofLabel}</p>
          <p className="proof__text">
            {copy.proofText}{" "}
            {copy.repos.map((repo, index) => (
              <span key={repo.name}>
                {index > 0 && " "}
                <a href={`${founderLinks.github}/${repo.name}`} rel="noopener" className="proof__link mono">
                  {repo.name}
                </a>{" "}
                — {repo.text}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

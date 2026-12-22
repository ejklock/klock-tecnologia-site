import type { ReactElement } from "react";
import { Slogan } from "../motion";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { founderLinks } from "../../i18n/site";
import { Prose } from "../prose";
import { SectionLabel } from "../section-label";
import { SecurityPulse } from "./section-visuals";

type Props = { copy: Dictionary["security"] };

export function Security({ copy }: Props): ReactElement {
  return (
    <section id="security" className="band">
      <div className="container">
        <SectionLabel index="05">{copy.label}</SectionLabel>
        <div className="section-head section-head--visual">
          <div>
            <Slogan text={copy.title} className="section-heading" />
            <p className="section-head__intro">{copy.intro}</p>
          </div>
          <SecurityPulse visual={copy.visual} />
        </div>
        <Prose paragraphs={copy.paragraphs} />
        <div className="proof">
          <p className="proof__label mono-label">{copy.tools.label}</p>
          <p className="proof__text">
            {copy.tools.text}{" "}
            {copy.tools.repos.map((repo, index) => (
              <span key={repo.name}>
                {index > 0 && " "}
                <a href={`${founderLinks.github}/${repo.name}`} rel="noopener" className="proof__link mono">
                  {repo.name}
                </a>{" "}
                : {repo.text}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

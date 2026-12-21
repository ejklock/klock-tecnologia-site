import type { Dictionary } from "../../i18n/dictionaries/pt";
import { Slogan } from "../motion";
import { openSourceRepos, repoUrl } from "../../i18n/open-source-repos";
import { founderLinks } from "../../i18n/site";
import { SectionLabel } from "../section-label";

const GITHUB_PROFILE = founderLinks.github;

type Props = { copy: Dictionary["openSource"] };

export function OpenSource({ copy }: Props) {
  return (
    <section id="opensource" className="band">
      <div className="container">
        <SectionLabel index="09">{copy.label}</SectionLabel>
        <div className="section-head">
          <Slogan text={copy.title} className="section-heading" />
          <div className="section-head__aside">
            <p className="section-head__intro">{copy.intro}</p>
            <a href={GITHUB_PROFILE} rel="noopener" className="underlined-link mono">
              {copy.profile} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="prose prose--columns">
          {openSourceRepos.map((name) => (
            <p key={name} className="prose__paragraph">
              <a href={repoUrl(name)} rel="noopener" className="proof__link mono">
                {name}
              </a>{" "}
              — {copy.repos[name].description}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

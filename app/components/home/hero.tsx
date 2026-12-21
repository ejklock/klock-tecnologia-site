import type { Dictionary } from "../../i18n/dictionaries/pt";
import { mailto } from "../../i18n/site";
import { Reveal, Slogan } from "../motion";
import { sloganSettledMs } from "../slogan-lines";
import { LiveClocks } from "./live-clocks";

type Props = { copy: Dictionary["hero"]; lang: string };

export function Hero({ copy, lang }: Props) {
  return (
    <section id="hero" className="page-hero">
      <div className="container page-hero__inner">
        <p className="page-hero__strip mono-label">
          {copy.strip.map((item, index) => (
            <span key={item} className="page-hero__strip-item">
              {index > 0 && (
                <span aria-hidden="true" className="page-hero__separator">
                  /
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </p>
        <Slogan as="h1" text={copy.title} className="display-title page-hero__title" />
        <Reveal delay={sloganSettledMs(copy.title)}>
          <p className="page-hero__subtitle">{copy.subtitle}</p>
        </Reveal>
        <Reveal delay={sloganSettledMs(copy.title) + 150}>
          <div className="page-hero__actions">
            <a href={mailto(copy.primarySubject)} className="btn btn--primary">
              {copy.primary}
            </a>
            <a href="#services" className="btn btn--secondary">
              {copy.secondary}
            </a>
          </div>
        </Reveal>
        <p className="page-hero__now mono">
          <span>{copy.now}</span>
          <LiveClocks lang={lang} labels={copy.clocks} variant="hero" />
        </p>
      </div>
    </section>
  );
}

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { mailto } from "../../i18n/site";
import { Reveal, Slogan } from "../motion";
import { sloganSettledMs } from "../slogan-lines";
import { LiveClocks } from "./live-clocks";

type Props = { copy: Dictionary["hero"]; lang: string };

/**
 * Minimal presence map: five points and thin arcs from the Cuiabá
 * base to each destination, names set large in the slogan type.
 * No grid, no boxes. The arcs draw in once, quietly.
 */
function PresenceMap({ map }: { map: Dictionary["hero"]["map"] }) {
  const arcs = [
    "M230 556 C 180 450, 110 350, 72 252",
    "M230 556 C 300 440, 380 360, 424 302",
    "M230 556 C 330 400, 450 200, 522 84",
    "M230 556 C 380 420, 540 280, 652 238",
  ];
  const destinations = [
    { x: 72, y: 250, label: map.unitedStates, labelX: 94, labelY: 262, anchor: "start" as const },
    { x: 424, y: 300, label: map.portugal, labelX: 356, labelY: 358, anchor: "start" as const },
    { x: 522, y: 82, label: map.unitedKingdom, labelX: 498, labelY: 94, anchor: "end" as const },
    { x: 652, y: 236, label: map.netherlands, labelX: 588, labelY: 292, anchor: "start" as const },
  ];
  return (
    <svg
      className="presence-map"
      viewBox="0 0 780 640"
      role="img"
      aria-label={map.label}
      focusable="false"
    >
      {arcs.map((d, index) => (
        <path
          key={d}
          className="presence-map__arc"
          d={d}
          pathLength={1}
          style={{ animationDelay: `${index * 180}ms` }}
        />
      ))}
      {destinations.map((point) => (
        <g key={point.label}>
          <circle className="presence-map__point" cx={point.x} cy={point.y} r={7} />
          <text className="presence-map__name" x={point.labelX} y={point.labelY} textAnchor={point.anchor}>
            {point.label}
          </text>
        </g>
      ))}
      <circle className="presence-map__base-point" cx={230} cy={556} r={10} />
      <text className="presence-map__base" x={256} y={566}>
        {map.base}
      </text>
      <text className="presence-map__base-note" x={256} y={596}>
        {map.baseNote}
      </text>
    </svg>
  );
}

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
        <div className="page-hero__layout">
          <div className="page-hero__copy">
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
          <div className="page-hero__map">
            <PresenceMap map={copy.map} />
          </div>
        </div>
      </div>
    </section>
  );
}

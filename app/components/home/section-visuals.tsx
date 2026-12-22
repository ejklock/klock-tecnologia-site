import type { ReactElement } from "react";

import type { Dictionary } from "../../i18n/dictionaries/pt";
import { Reveal } from "../motion";

/**
 * Thin-line section drawings in the site language: no boxes, no
 * chips, just line, green and type. Each draws in once when it
 * enters the screen, through the shared Reveal observer.
 */

export function ContractCurve({ visual }: { visual: Dictionary["moat"]["visual"] }): ReactElement {
  const months = visual.months;
  return (
    <Reveal className="section-head__visual">
      <svg className="section-visual" viewBox="0 0 640 420" role="img" aria-label={visual.label} focusable="false">
        <text className="section-visual__title" x={0} y={30}>
          {visual.title}
        </text>
        <text className="section-visual__support" x={0} y={62}>
          {visual.support}
        </text>
        <path
          className="section-visual__draw section-visual__line--green"
          d="M24 306 C 90 300, 130 150, 196 142 C 262 134, 292 268, 356 272 C 420 276, 452 150, 518 146 C 564 143, 596 226, 628 252"
          pathLength={1}
        />
        <circle className="section-visual__point" cx={24} cy={306} r={6} />
        <circle className="section-visual__point" cx={196} cy={142} r={6} />
        <circle className="section-visual__point" cx={356} cy={272} r={6} />
        <text className="section-visual__note" x={24} y={342}>
          {visual.start}
        </text>
        <text className="section-visual__note" x={150} y={112}>
          {visual.busy}
        </text>
        <text className="section-visual__note" x={310} y={308}>
          {visual.calm}
        </text>
        <line className="section-visual__axis" x1={0} y1={372} x2={640} y2={372} />
        {months.map((month, index) => (
          <text key={month} className="section-visual__month" x={index * 122} y={402}>
            {month}
          </text>
        ))}
      </svg>
    </Reveal>
  );
}

export function CoverageLines({ visual }: { visual: Dictionary["useCases"]["visual"] }): ReactElement {
  return (
    <Reveal className="section-head__visual">
      <svg className="section-visual" viewBox="0 0 640 420" role="img" aria-label={visual.label} focusable="false">
        <text className="section-visual__name" x={0} y={96}>
          {visual.dev}
        </text>
        <text className="section-visual__support" x={150} y={96}>
          {visual.resting}
        </text>
        <line className="section-visual__line" x1={0} y1={130} x2={250} y2={130} />
        <line className="section-visual__line section-visual__line--dashed" x1={250} y1={130} x2={470} y2={130} />
        <line className="section-visual__line" x1={470} y1={130} x2={640} y2={130} />
        <text className="section-visual__name" x={0} y={226}>
          {visual.klock}
        </text>
        <text className="section-visual__support" x={92} y={226}>
          {visual.covering}
        </text>
        <line className="section-visual__line section-visual__line--dashed" x1={0} y1={260} x2={250} y2={260} />
        <line
          className="section-visual__draw section-visual__line--green section-visual__line--strong"
          x1={250}
          y1={260}
          x2={470}
          y2={260}
          pathLength={1}
        />
        <line className="section-visual__line section-visual__line--dashed" x1={470} y1={260} x2={640} y2={260} />
        <line className="section-visual__guide" x1={250} y1={104} x2={250} y2={300} />
        <line className="section-visual__guide" x1={470} y1={104} x2={470} y2={300} />
        <text className="section-visual__month" x={226} y={332}>
          {visual.holiday}
        </text>
        <text className="section-visual__month" x={448} y={332}>
          {visual.back}
        </text>
        <text className="section-visual__closing" x={0} y={398}>
          {visual.closing}
        </text>
      </svg>
    </Reveal>
  );
}

export function SecurityPulse({ visual }: { visual: Dictionary["security"]["visual"] }): ReactElement {
  return (
    <Reveal className="section-head__visual">
      <svg className="section-visual" viewBox="0 0 640 420" role="img" aria-label={visual.label} focusable="false">
        <text className="section-visual__title" x={0} y={30}>
          {visual.title}
        </text>
        <path
          className="section-visual__draw section-visual__line--green"
          d="M0 250 L120 250 L142 120 L164 300 L182 250 L300 250 L322 96 L344 312 L362 250 L480 250 L502 72 L524 324 L542 250 L640 250"
          pathLength={1}
        />
        <rect className="section-visual__rule" x={0} y={348} width={72} height={5} />
        <text className="section-visual__closing" x={0} y={398}>
          {visual.closing}
        </text>
      </svg>
    </Reveal>
  );
}

const verbGlyphs = [
  <path key="care" className="section-visual__draw verb-glyph__line" d="M6 14 A42 42 0 0 0 86 14" pathLength={1} />,
  <line key="connect" className="section-visual__draw verb-glyph__line" x1={8} y1={28} x2={84} y2={28} pathLength={1} />,
  <path
    key="protect"
    className="section-visual__draw verb-glyph__line verb-glyph__line--green"
    d="M46 3 L80 13 V30 C80 42 64 50 46 54 C28 50 12 42 12 30 V13 Z"
    pathLength={1}
  />,
  <path key="evolve" className="section-visual__draw verb-glyph__line" d="M4 50 H32 V36 H58 V22 H86" pathLength={1} />,
];

const verbPoints = [
  <circle key="care" className="verb-glyph__point" cx={46} cy={26} r={5} />,
  <g key="connect">
    <circle className="verb-glyph__point verb-glyph__point--ink" cx={8} cy={28} r={6} />
    <circle className="verb-glyph__point" cx={46} cy={28} r={6} />
    <circle className="verb-glyph__point verb-glyph__point--ink" cx={84} cy={28} r={6} />
  </g>,
  <circle key="protect" className="verb-glyph__point" cx={46} cy={27} r={5} />,
  <circle key="evolve" className="verb-glyph__point" cx={86} cy={10} r={5} />,
];

export function VerbGlyphs({ visual }: { visual: Dictionary["services"]["visual"] }): ReactElement {
  return (
    <Reveal className="section-head__visual">
      <ul className="verb-list" aria-label={visual.label}>
        {visual.verbs.map((verb, index) => (
          <li key={verb.word} className="verb-list__item">
            <strong className={index === 2 ? "verb-list__word verb-list__word--green" : "verb-list__word"}>
              {verb.word}
            </strong>
            <span className="verb-list__support">{verb.support}</span>
            <svg className="verb-glyph" viewBox="0 0 92 56" aria-hidden="true" focusable="false">
              {verbGlyphs[index]}
              {verbPoints[index]}
            </svg>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function SectorType({ visual }: { visual: Dictionary["experience"]["visual"] }): ReactElement {
  return (
    <Reveal className="section-head__visual">
      <ul className="sector-list" aria-label={visual.label}>
        {visual.sectors.map((sector) => (
          <li key={sector.name} className="sector-list__item">
            <strong className="sector-list__name">{sector.name}</strong>
            <span className="sector-list__support">{sector.support}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function AgentDoors({ visual }: { visual: Dictionary["agents"]["visual"] }): ReactElement {
  return (
    <Reveal className="section-head__visual">
      <div className="agent-doors" role="img" aria-label={visual.label}>
        <div className="agent-doors__row" aria-hidden="true">
          {visual.doors.map((door) => (
            <div key={door} className="agent-doors__door">
              <strong className="agent-doors__name">{door}</strong>
              <svg className="agent-doors__arch" viewBox="0 0 124 300" focusable="false">
                <path
                  className="section-visual__draw agent-doors__line"
                  d="M6 300 V64 A56 56 0 0 1 118 64 V300"
                  pathLength={1}
                />
                <circle className="verb-glyph__point" cx={62} cy={292} r={7} />
              </svg>
            </div>
          ))}
        </div>
        <p className="agent-doors__base" aria-hidden="true">
          {visual.base}
        </p>
        <p className="agent-doors__closing" aria-hidden="true">
          {visual.closing}
        </p>
        <p className="agent-doors__note" aria-hidden="true">
          {visual.note}
        </p>
      </div>
    </Reveal>
  );
}

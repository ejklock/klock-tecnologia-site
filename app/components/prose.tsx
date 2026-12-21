import { Reveal } from "./motion";

type Paragraph = { lead: string; text: string };

type Props = { paragraphs: readonly Paragraph[]; columns?: boolean };

export function Prose({ paragraphs, columns = false }: Props) {
  return (
    <div className={columns ? "prose prose--columns" : "prose"}>
      {paragraphs.map((paragraph) => (
        <Reveal key={paragraph.lead}>
          <p className="prose__paragraph">
            <strong className="prose__lead">{paragraph.lead}</strong> {paragraph.text}
          </p>
        </Reveal>
      ))}
    </div>
  );
}

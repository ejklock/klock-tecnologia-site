"use client";

import { useRef, useState, type PointerEvent, type ReactElement } from "react";

type Paragraph = { lead: string; text: string };
type Props = { label: string; paragraphs: readonly Paragraph[] };

/** Big phrase cards in a horizontal, draggable, scroll-snapping slider. */
export function CaseSlider({ label, paragraphs }: Props): ReactElement {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ startX: number; startScroll: number; dragging: boolean }>({
    startX: 0,
    startScroll: 0,
    dragging: false,
  });
  const [progress, setProgress] = useState(0);

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || event.pointerType === "touch") return;
    dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft, dragging: true };
    track.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || !dragRef.current.dragging) return;
    track.scrollLeft = dragRef.current.startScroll - (event.clientX - dragRef.current.startX);
  }

  function endDrag() {
    dragRef.current.dragging = false;
  }

  return (
    <div className="case-slider">
      <div
        ref={trackRef}
        className="case-slider__track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {paragraphs.map((paragraph) => (
          <article key={paragraph.lead} className="case-card">
            <h3 className="case-card__phrase">{paragraph.lead}</h3>
            <p className="case-card__text">{paragraph.text}</p>
          </article>
        ))}
      </div>
      <div className="case-slider__progress" aria-hidden="true">
        <span className="case-slider__bar" style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
      </div>
    </div>
  );
}

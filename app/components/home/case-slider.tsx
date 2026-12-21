"use client";

import { useEffect, useRef, type PointerEvent, type ReactElement } from "react";

type Paragraph = { lead: string; text: string };
type Props = { label: string; paragraphs: readonly Paragraph[] };

/**
 * Big phrase cards in a horizontal, draggable, scroll-snapping slider.
 * Progress is written straight to the bar inside requestAnimationFrame —
 * no React state per scroll event, no layout reads per frame.
 */
export function CaseSlider({ label, paragraphs }: Props): ReactElement {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const dragRef = useRef<{ startX: number; startScroll: number; dragging: boolean; frame: number; next: number }>({
    startX: 0,
    startScroll: 0,
    dragging: false,
    frame: 0,
    next: 0,
  });

  useEffect(() => {
    const track = trackRef.current;
    const bar = barRef.current;
    if (!track || !bar) return;
    let max = 0;
    let frame = 0;
    const measure = () => {
      max = track.scrollWidth - track.clientWidth;
    };
    const paint = () => {
      frame = 0;
      const progress = max > 0 ? track.scrollLeft / max : 0;
      bar.style.transform = `scaleX(${0.15 + progress * 0.85})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    measure();
    paint();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    if (!track || event.pointerType === "touch") return;
    dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft, dragging: true, frame: 0, next: track.scrollLeft };
    // Snap fights the drag; suspend it until release.
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current;
    const drag = dragRef.current;
    if (!track || !drag.dragging) return;
    drag.next = drag.startScroll - (event.clientX - drag.startX);
    if (!drag.frame) {
      drag.frame = requestAnimationFrame(() => {
        drag.frame = 0;
        track.scrollLeft = drag.next;
      });
    }
  }

  function endDrag() {
    dragRef.current.dragging = false;
    trackRef.current?.classList.remove("is-dragging");
  }

  return (
    <div className="case-slider">
      <div
        ref={trackRef}
        className="case-slider__track"
        role="region"
        aria-label={label}
        tabIndex={0}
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
        <span ref={barRef} className="case-slider__bar" />
      </div>
    </div>
  );
}

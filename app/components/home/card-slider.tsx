"use client";

import { useEffect, useRef, type PointerEvent, type ReactElement, type ReactNode } from "react";

type Props = { label: string; children: ReactNode };

/**
 * Horizontal, draggable, scroll-snapping card slider.
 * Progress is written straight to the bar inside requestAnimationFrame,
 * no React state per scroll event, no layout reads per frame.
 * The track is focusable, so arrow keys scroll it natively.
 */
export function CardSlider({ label, children }: Props): ReactElement {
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
    <div className="card-slider">
      <div
        ref={trackRef}
        className="card-slider__track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {children}
      </div>
      <div className="card-slider__progress" aria-hidden="true">
        <span ref={barRef} className="card-slider__bar" />
      </div>
    </div>
  );
}

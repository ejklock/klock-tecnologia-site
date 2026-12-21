"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";

type Props = { label: string; autoScroll?: boolean; children: ReactNode };

/** Slow queue speed, px per second. */
const AUTO_SPEED = 28;
/** Idle time after a manual interaction before the queue resumes. */
const RESUME_AFTER_MS = 3000;

/**
 * Horizontal, draggable, scroll-snapping card slider.
 * Progress is written straight to the bar inside requestAnimationFrame,
 * no React state per scroll event, no layout reads per frame.
 * The track is focusable, so arrow keys scroll it natively.
 *
 * With autoScroll the queue drifts slowly on its own, looping without a
 * visible cut: the list is rendered twice (the copy is aria-hidden) and
 * the scroll position wraps by exactly one list width. It pauses on
 * hover, touch, drag and keyboard focus, then resumes after a few idle
 * seconds. Speed ramps in and out so starts and stops feel soft.
 * prefers-reduced-motion keeps it still; manual dragging still works.
 */
export function CardSlider({ label, autoScroll = false, children }: Props): ReactElement {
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

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const auto = autoScroll && !reduced;

    let max = 0;
    let loopWidth = 0;
    let frame = 0;
    const measure = () => {
      max = track.scrollWidth - track.clientWidth;
      if (auto) {
        const items = track.children;
        const half = items.length / 2;
        const first = items[0] as HTMLElement | undefined;
        const copy = items[half] as HTMLElement | undefined;
        loopWidth = first && copy ? copy.offsetLeft - first.offsetLeft : 0;
      }
    };
    const paint = () => {
      frame = 0;
      const progress =
        auto && loopWidth > 0
          ? (track.scrollLeft % loopWidth) / loopWidth
          : max > 0
            ? track.scrollLeft / max
            : 0;
      bar.style.transform = `scaleX(${0.15 + progress * 0.85})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    measure();
    paint();
    const resize = new ResizeObserver(() => {
      measure();
      paint();
    });
    resize.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });

    let cleanupAuto: (() => void) | undefined;
    if (auto) {
      track.classList.add("is-auto-scrolling");
      let raf = 0;
      let last = 0;
      let speed = 0;
      let visible = false;
      let hovered = false;
      let focused = false;
      let touching = false;
      let idleUntil = 0;

      const hold = () => {
        idleUntil = performance.now() + RESUME_AFTER_MS;
      };
      const step = (now: number) => {
        raf = requestAnimationFrame(step);
        const delta = Math.min(now - last, 50);
        last = now;
        const running =
          visible &&
          !hovered &&
          !focused &&
          !touching &&
          !dragRef.current.dragging &&
          now >= idleUntil &&
          loopWidth > 0;
        // Ease the speed toward its target so starts and stops are soft.
        const target = running ? AUTO_SPEED : 0;
        speed += (target - speed) * Math.min(1, delta / 450);
        if (speed < 0.05) {
          speed = 0;
          return;
        }
        let next = track.scrollLeft + (speed * delta) / 1000;
        if (next >= loopWidth) next -= loopWidth;
        track.scrollLeft = next;
      };
      const visibility = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) visible = entry.isIntersecting;
        },
        { threshold: 0.15 },
      );
      visibility.observe(track);

      const onPointerEnter = (event: globalThis.PointerEvent) => {
        if (event.pointerType === "mouse") hovered = true;
      };
      const onPointerLeave = (event: globalThis.PointerEvent) => {
        if (event.pointerType === "mouse") {
          hovered = false;
          hold();
        }
      };
      const onPointerDown = () => {
        touching = true;
      };
      const onPointerUp = () => {
        touching = false;
        hold();
      };
      const onFocusIn = () => {
        focused = true;
      };
      const onFocusOut = () => {
        focused = false;
        hold();
      };
      const onWheel = () => hold();
      const onKeyDown = () => hold();

      track.addEventListener("pointerenter", onPointerEnter);
      track.addEventListener("pointerleave", onPointerLeave);
      track.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      track.addEventListener("focusin", onFocusIn);
      track.addEventListener("focusout", onFocusOut);
      track.addEventListener("wheel", onWheel, { passive: true });
      track.addEventListener("keydown", onKeyDown);
      raf = requestAnimationFrame((now) => {
        last = now;
        raf = requestAnimationFrame(step);
      });

      cleanupAuto = () => {
        cancelAnimationFrame(raf);
        visibility.disconnect();
        track.classList.remove("is-auto-scrolling");
        track.removeEventListener("pointerenter", onPointerEnter);
        track.removeEventListener("pointerleave", onPointerLeave);
        track.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        track.removeEventListener("focusin", onFocusIn);
        track.removeEventListener("focusout", onFocusOut);
        track.removeEventListener("wheel", onWheel);
        track.removeEventListener("keydown", onKeyDown);
      };
    }

    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      cleanupAuto?.();
    };
  }, [autoScroll]);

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

  const items = Children.toArray(children);
  const loopCopy = autoScroll
    ? items.map((item, index) =>
        isValidElement(item)
          ? cloneElement(item as ReactElement<Record<string, unknown>>, {
              key: `loop-${index}`,
              "aria-hidden": true,
              inert: true,
            })
          : item,
      )
    : null;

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
        {items}
        {loopCopy}
      </div>
      <div className="card-slider__progress" aria-hidden="true">
        <span ref={barRef} className="card-slider__bar" />
      </div>
    </div>
  );
}

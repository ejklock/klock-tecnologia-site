"use client";

import { useEffect, useRef, type CSSProperties, type ReactElement, type ReactNode } from "react";

import { lineDelays, sloganLines } from "./slogan-lines";

/**
 * One shared observer for every reveal on the page, instead of one per
 * component. Elements are unobserved as soon as they reveal, so nothing
 * keeps animating (or being watched) off-screen.
 */
let sharedObserver: IntersectionObserver | null = null;

function reveal(element: HTMLElement) {
  // Promote to its own layer only for the duration of the transition;
  // a permanent will-change on every block would waste GPU memory.
  element.style.willChange = "opacity, transform";
  requestAnimationFrame(() => element.classList.add("is-visible"));
  window.setTimeout(() => {
    element.style.willChange = "";
  }, 1100);
}

function observe(element: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.classList.add("is-visible");
    return () => {};
  }
  sharedObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          sharedObserver?.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      }
    },
    // Fire as soon as the block starts entering, not after a quarter of
    // it is already on screen, since late triggers read as stutter.
    { threshold: 0.01, rootMargin: "0px 0px -6% 0px" },
  );
  sharedObserver.observe(element);
  return () => sharedObserver?.unobserve(element);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return observe(element);
  }, []);

  return ref;
}


/** Fades/rises its content in once, when it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}): ReactElement {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

type SloganProps = {
  text: string;
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Giant slogan whose sentences enter line by line, accelerating:
 * each gap between lines is shorter than the last, then the short
 * green rule draws in. Plays once when it enters the viewport and
 * never repeats on scroll-back. The full text stays in the DOM for
 * SEO and screen readers.
 */
export function Slogan({ text, as = "h2", className }: SloganProps): ReactElement {
  const ref = useReveal<HTMLHeadingElement>();
  const lines = sloganLines(text);
  const delays = lineDelays(lines.length);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={className ? `slogan ${className}` : "slogan"}
      aria-label={text}
      style={{ "--slogan-rule-delay": `${(delays[delays.length - 1] ?? 0) + 250}ms` } as CSSProperties}
    >
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="slogan__line" aria-hidden="true">
          <span className="slogan__inner" style={{ transitionDelay: `${delays[index] ?? 0}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

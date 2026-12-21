"use client";

import { useEffect, useRef, type ReactElement, type ReactNode } from "react";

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
    // it is already on screen — late triggers read as stutter.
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
export function Reveal({ children, className }: { children: ReactNode; className?: string }): ReactElement {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className ? `reveal ${className}` : "reveal"}>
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
 * Giant slogan whose sentences enter one after another, line by line.
 * The full text stays in the DOM for SEO and screen readers.
 */
export function Slogan({ text, as = "h2", className }: SloganProps): ReactElement {
  const ref = useReveal<HTMLHeadingElement>();
  const lines = text.match(/[^.!?]+[.!?]+["”']?|\S[^.!?]*$/g)?.map((line) => line.trim()) ?? [text];
  const Tag = as;
  return (
    <Tag ref={ref} className={className ? `slogan ${className}` : "slogan"} aria-label={text}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="slogan__line" aria-hidden="true">
          <span className="slogan__inner" style={{ transitionDelay: `${index * 90}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

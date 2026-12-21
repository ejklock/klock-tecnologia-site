"use client";

import { useEffect, useRef, type ReactElement, type ReactNode } from "react";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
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
          <span className="slogan__inner" style={{ transitionDelay: `${index * 110}ms` }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

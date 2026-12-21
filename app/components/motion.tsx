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


/**
 * Variable-font morph for giant slogans: each word's width (wdth) and
 * weight (wght) drift in a slow wave, driven by scroll position plus a
 * gentle time sine so the type stays alive without jumping.
 *
 * Cost control: one shared rAF loop that only runs while at least one
 * slogan is on screen (and the tab is visible); per frame it touches
 * only the visible slogans' words (a handful), lerps toward the target
 * and writes a CSS variable only when the value actually moved.
 * Line boxes have fixed line-height and hidden overflow, so the width
 * change never pushes surrounding layout around.
 */
type MorphWord = { element: HTMLElement; wdth: number; wght: number };
type MorphTarget = { element: HTMLElement; words: MorphWord[] };

const morphTargets = new Set<MorphTarget>();
const visibleTargets = new Set<MorphTarget>();
let morphFrame = 0;
let morphObserver: IntersectionObserver | null = null;

function morphTick(now: number) {
  morphFrame = 0;
  if (visibleTargets.size === 0 || document.hidden) return;
  const viewport = window.innerHeight || 1;
  for (const target of visibleTargets) {
    const rect = target.element.getBoundingClientRect();
    // 0 when the slogan enters at the bottom, 1 when it leaves at the top.
    const progress = Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height)));
    target.words.forEach((word, index) => {
      const wave = Math.sin(progress * Math.PI * 2 + index * 0.9 + now / 2400);
      const targetWdth = 100 + wave * 20; // 80–120 of the 62–125 axis
      const targetWght = 660 + wave * 110; // 550–770 of the 100–900 axis
      word.wdth += (targetWdth - word.wdth) * 0.06;
      word.wght += (targetWght - word.wght) * 0.06;
      word.element.style.setProperty("--wdth", word.wdth.toFixed(1));
      word.element.style.setProperty("--wght", word.wght.toFixed(0));
    });
  }
  morphFrame = requestAnimationFrame(morphTick);
}

function startMorphLoop() {
  if (!morphFrame && visibleTargets.size > 0) morphFrame = requestAnimationFrame(morphTick);
}

function registerMorph(element: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const words = Array.from(element.querySelectorAll<HTMLElement>(".slogan__word")).map((word) => ({
    element: word,
    wdth: 100,
    wght: 650,
  }));
  if (words.length === 0) return () => {};
  const target: MorphTarget = { element, words };
  morphTargets.add(target);
  morphObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const candidate of morphTargets) {
          if (candidate.element === entry.target) {
            if (entry.isIntersecting) visibleTargets.add(candidate);
            else visibleTargets.delete(candidate);
          }
        }
      }
      startMorphLoop();
    },
    { rootMargin: "10% 0px 10% 0px" },
  );
  morphObserver.observe(element);
  const onVisibility = () => startMorphLoop();
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    morphObserver?.unobserve(element);
    morphTargets.delete(target);
    visibleTargets.delete(target);
    document.removeEventListener("visibilitychange", onVisibility);
  };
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

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    return registerMorph(element);
  }, [ref]);
  const lines = text.match(/[^.!?]+[.!?]+["”']?|\S[^.!?]*$/g)?.map((line) => line.trim()) ?? [text];
  const Tag = as;
  return (
    <Tag ref={ref} className={className ? `slogan ${className}` : "slogan"} aria-label={text}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="slogan__line" aria-hidden="true">
          <span className="slogan__inner" style={{ transitionDelay: `${index * 90}ms` }}>
            {line.split(" ").map((word, wordIndex, all) => (
              <span key={`${word}-${wordIndex}`}>
                <span className="slogan__word">{word}</span>
                {wordIndex < all.length - 1 ? " " : null}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  );
}

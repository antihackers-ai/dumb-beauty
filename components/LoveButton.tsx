"use client";

import { useEffect, useState, type MouseEvent } from "react";

const storageKey = "dumbbeauty-loves";

export function readLoves(): string[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(window.localStorage.getItem(storageKey) ?? "[]");
}

export default function LoveButton({ slug, className = "heart" }: { slug: string; className?: string }) {
  const [loved, setLoved] = useState(false);

  useEffect(() => {
    setLoved(readLoves().includes(slug));
  }, [slug]);

  const toggle = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const loves = readLoves();
    const next = loves.includes(slug) ? loves.filter((item) => item !== slug) : [...loves, slug];
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event("loves-changed"));
    setLoved(next.includes(slug));
  };

  return (
    <button type="button" className={`${className} ${loved ? "loved" : ""}`} onClick={toggle} aria-label={loved ? "Remove from Loves" : "Add to Loves"} aria-pressed={loved}>
      {loved ? "♥" : "♡"}
    </button>
  );
}

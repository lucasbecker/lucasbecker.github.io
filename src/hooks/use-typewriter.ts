"use client";

import { useEffect, useState } from "react";

const WORDS_PER_SECOND = 12;
const INTERVAL_MS = 1000 / WORDS_PER_SECOND;

export function useTypewriter(text: string, active: boolean) {
  // Progress is keyed by text, so a new text restarts from zero without
  // resetting state synchronously inside the effect.
  const [progress, setProgress] = useState({ text, count: 0 });

  useEffect(() => {
    if (!active) return;

    const total = text.split(" ").length;
    let count = 0;

    const id = setInterval(() => {
      count++;
      setProgress({ text, count });
      if (count >= total) clearInterval(id);
    }, INTERVAL_MS);

    return () => clearInterval(id);
  }, [text, active]);

  const words = text.split(" ");
  const count = active && progress.text === text ? progress.count : 0;

  return {
    displayed: words.slice(0, count).join(" "),
    done: active && count >= words.length,
  };
}

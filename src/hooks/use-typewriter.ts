"use client";

import { useEffect, useState } from "react";

const WORDS_PER_SECOND = 12;
const INTERVAL_MS = 1000 / WORDS_PER_SECOND;
// Textos longos aceleram para não passar deste tempo total.
const MAX_DURATION_MS = 25_000;

// Splits keeping whitespace (including newlines) so markdown structure is
// preserved; `ends[n - 1]` is the token index where the n-th word ends.
function tokenize(text: string) {
  const tokens = text.split(/(\s+)/);
  const ends: number[] = [];
  tokens.forEach((t, i) => {
    if (t && !/^\s+$/.test(t)) ends.push(i);
  });
  return { tokens, ends };
}

// Closes an unterminated bold so partial text does not show literal `**`.
function closeOpenBold(text: string) {
  return (text.match(/\*\*/g)?.length ?? 0) % 2 === 1 ? `${text}**` : text;
}

export function useTypewriter(text: string, active: boolean) {
  // Progress is keyed by text, so a new text restarts from zero without
  // resetting state synchronously inside the effect.
  const [progress, setProgress] = useState({ text, count: 0 });

  useEffect(() => {
    if (!active) return;

    const total = tokenize(text).ends.length;
    let count = 0;

    const interval = Math.min(INTERVAL_MS, MAX_DURATION_MS / Math.max(total, 1));
    const id = setInterval(() => {
      count++;
      setProgress({ text, count });
      if (count >= total) clearInterval(id);
    }, interval);

    return () => clearInterval(id);
  }, [text, active]);

  const { tokens, ends } = tokenize(text);
  const count = active && progress.text === text ? progress.count : 0;
  const shown =
    count === 0 ? "" : tokens.slice(0, ends[count - 1] + 1).join("");
  const done = active && count >= ends.length;

  return { displayed: done ? shown : closeOpenBold(shown), done };
}

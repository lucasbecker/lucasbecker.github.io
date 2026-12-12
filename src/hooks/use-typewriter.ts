"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WORDS_PER_SECOND = 12;
const INTERVAL_MS = 1000 / WORDS_PER_SECOND;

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

/** `speed` multiplica a velocidade base (ex.: 4 = quatro vezes mais rápido). */
export function useTypewriter(text: string, active: boolean, speed = 1) {
  // Progress is keyed by text, so a new text restarts from zero without
  // resetting state synchronously inside the effect.
  const [progress, setProgress] = useState({ text, count: 0 });
  // Mantém a contagem entre execuções do efeito, para que mudar a velocidade
  // não reinicie a digitação.
  const countRef = useRef({ text, count: 0 });

  useEffect(() => {
    if (!active) return;

    const total = tokenize(text).ends.length;
    if (countRef.current.text !== text) countRef.current = { text, count: 0 };
    const state = countRef.current;

    // Com movimento reduzido, mostra o texto inteiro de uma vez.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.count = total;
      const timeout = setTimeout(() => setProgress({ text, count: total }), 0);
      return () => clearTimeout(timeout);
    }

    const id = setInterval(() => {
      state.count = Math.min(state.count + 1, total);
      setProgress({ text, count: state.count });
      if (state.count >= total) clearInterval(id);
    }, INTERVAL_MS / speed);

    return () => clearInterval(id);
  }, [text, active, speed]);

  // Mostra o texto inteiro de imediato.
  const skip = useCallback(() => {
    const total = tokenize(text).ends.length;
    countRef.current = { text, count: total };
    setProgress({ text, count: total });
  }, [text]);

  const { tokens, ends } = tokenize(text);
  const count = active && progress.text === text ? progress.count : 0;
  const shown =
    count === 0 ? "" : tokens.slice(0, ends[count - 1] + 1).join("");
  const done = active && count >= ends.length;

  return { displayed: done ? shown : closeOpenBold(shown), done, skip };
}

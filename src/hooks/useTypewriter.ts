"use client";

import { useEffect, useState } from "react";

const WORDS_PER_SECOND = 12;
const INTERVAL_MS = 1000 / WORDS_PER_SECOND;

export function useTypewriter(text: string, active: boolean) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed("");
      setDone(false);
      return;
    }

    setDisplayed("");
    setDone(false);

    const words = text.split(" ");
    let i = 0;

    const id = setInterval(() => {
      i++;
      setDisplayed(words.slice(0, i).join(" "));
      if (i >= words.length) {
        clearInterval(id);
        setDone(true);
      }
    }, INTERVAL_MS);

    return () => clearInterval(id);
  }, [text, active]);

  return { displayed, done };
}

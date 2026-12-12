"use client";

import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useTypewriter } from "@/hooks/use-typewriter";
import CircularText from "./circular-text";

interface StreamingMessageProps {
  text: string;
  onDone: () => void;
}

export default function StreamingMessage({
  text,
  onDone,
}: StreamingMessageProps) {
  const { displayed, done } = useTypewriter(text, true);
  const calledDone = useRef(false);

  useEffect(() => {
    if (done && !calledDone.current) {
      calledDone.current = true;
      onDone();
    }
  }, [done, onDone]);

  return (
    <div className="flex flex-col gap-7">
      {displayed && (
        <div className={`md-content${!done ? " streaming" : ""}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{displayed}</ReactMarkdown>
        </div>
      )}

      {!done && (
        <div className="pt-2">
          <CircularText text="LCS*BCKR*" onHover="goBonkers" spinDuration={2} />
        </div>
      )}
    </div>
  );
}

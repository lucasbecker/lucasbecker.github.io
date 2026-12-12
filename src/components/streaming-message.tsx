"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useTypewriter } from "@/hooks/use-typewriter";
import CircularText from "./circular-text";

// Spinner acelerado (hover, pressão ou clique travado) multiplica a velocidade
// da digitação; clicar duas vezes mostra tudo.
const BOOST_SPEED = 3;

interface StreamingMessageProps {
  text: string;
  onDone: () => void;
}

export default function StreamingMessage({
  text,
  onDone,
}: StreamingMessageProps) {
  const [fast, setFast] = useState(false);
  const { displayed, done, skip } = useTypewriter(
    text,
    true,
    fast ? BOOST_SPEED : 1,
  );
  const calledDone = useRef(false);

  useEffect(() => {
    if (done && !calledDone.current) {
      calledDone.current = true;
      onDone();
    }
  }, [done, onDone]);

  return (
    <div className="flex flex-col gap-7">
      {/* Altura mínima de uma linha: evita o spinner pular quando o
          "Pensando..." dá lugar ao texto. */}
      <div
        aria-hidden={!done}
        className={`md-content min-h-[1.45em] ${!done ? "streaming" : ""}`}
      >
        {displayed && (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{displayed}</ReactMarkdown>
        )}
      </div>

      {!done && (
        <div className="flex pt-2 max-sm:justify-center">
          <CircularText
            text="LCS*BCKR*"
            onHover="goBonkers"
            spinDuration={10}
            onBoostChange={setFast}
            onDoubleClick={skip}
          />
        </div>
      )}
    </div>
  );
}

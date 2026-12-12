"use client";

import { useEffect, useRef, useState } from "react";
import type { Message as MessageType } from "@/hooks/use-chat";
import Message from "@/components/message";
import { ArrowDownIcon } from "@/components/icons";

interface ChatViewProps {
  messages: MessageType[];
  onDone: () => void;
}

// Distância (px) do fim a partir da qual o usuário é considerado "longe do fim".
const BOTTOM_THRESHOLD = 80;

const noop = () => {};

export default function ChatView({ messages, onDone }: ChatViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const atBottomRef = useRef(true);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const last = messages[messages.length - 1];
  const streaming = last?.role === "assistant" && !last.done;

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD;
    atBottomRef.current = atBottom;
    setShowScrollButton(!atBottom);
  }

  function scrollToBottom(behavior: ScrollBehavior) {
    bottomRef.current?.scrollIntoView({ behavior });
  }

  // Nova mensagem: sempre desce até o fim.
  useEffect(() => {
    scrollToBottom("auto");
  }, [messages]);

  // Acompanha o stream enquanto o usuário estiver no fim.
  useEffect(() => {
    const el = contentRef.current;
    if (!el || !streaming) return;
    const observer = new ResizeObserver(() => {
      if (atBottomRef.current) scrollToBottom("auto");
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [streaming]);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="chat-scroll flex-1 px-4 pt-6 sm:px-6"
      >
        <div
          ref={contentRef}
          role="log"
          aria-label="Conversa"
          aria-live="polite"
          aria-busy={streaming}
          className="mx-auto flex max-w-184 flex-col gap-7 py-0"
        >
          {messages.map((msg, i) => (
            <Message
              key={i}
              message={msg}
              onDone={
                i === messages.length - 1 && msg.role === "assistant"
                  ? onDone
                  : noop
              }
            />
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {showScrollButton && (
        <button
          type="button"
          aria-label="Ir para o fim da conversa"
          onClick={() => scrollToBottom("smooth")}
          className="absolute bottom-3 left-1/2 flex size-8 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-bg text-text transition-colors hover:bg-surface"
        >
          <ArrowDownIcon size={16} />
        </button>
      )}
    </div>
  );
}

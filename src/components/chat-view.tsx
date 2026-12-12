"use client";

import { useEffect, useRef } from "react";
import type { Message as MessageType } from "@/hooks/use-chat";
import Message from "@/components/message";

interface ChatViewProps {
  messages: MessageType[];
  onDone: () => void;
}

export default function ChatView({ messages, onDone }: ChatViewProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const last = messages[messages.length - 1];
  const streaming = last?.role === "assistant" && !last.done;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Follow the typewriter: scroll whenever the content grows while streaming.
  useEffect(() => {
    const el = contentRef.current;
    if (!el || !streaming) return;
    const observer = new ResizeObserver(() => {
      bottomRef.current?.scrollIntoView({ behavior: "auto" });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [streaming]);

  return (
    <div className="chat-scroll flex-1 px-4 pt-1 sm:px-6">
      <div ref={contentRef} className="mx-auto flex max-w-179.5 flex-col gap-7 pb-48 pt-0">
        {messages.map((msg, i) => (
          <Message
            key={i}
            message={msg}
            onDone={
              i === messages.length - 1 && msg.role === "assistant"
                ? onDone
                : () => {}
            }
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

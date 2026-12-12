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

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-scroll flex-1 px-4 pt-1 sm:px-6">
      <div className="mx-auto flex max-w-179.5 flex-col gap-7 pb-48 pt-0">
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

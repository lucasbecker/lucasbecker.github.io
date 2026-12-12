"use client";

import { useState, useCallback, useRef } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";

export type View = "landing" | "chat";

export type Message =
  | { role: "user"; text: string }
  | { role: "assistant"; text: string; done: boolean };

interface ChatState {
  view: View;
  messages: Message[];
  isTyping: boolean;
}

export function useChat() {
  const [state, setState] = useState<ChatState>({
    view: "landing",
    messages: [],
    isTyping: false,
  });

  const isTypingRef = useRef(false);

  const dispatch = useCallback((key: CommandKey) => {
    if (isTypingRef.current) return;
    isTypingRef.current = true;

    const cmd = COMMANDS[key];

    setState((s) => ({
      ...s,
      view: "chat",
      isTyping: true,
      messages: [
        ...s.messages,
        { role: "user", text: cmd.prompt },
        { role: "assistant", text: cmd.response, done: false },
      ],
    }));
  }, []);

  const markAssistantDone = useCallback(() => {
    isTypingRef.current = false;
    setState((s) => {
      const messages = s.messages.map((m, i) =>
        i === s.messages.length - 1 && m.role === "assistant"
          ? { ...m, done: true }
          : m
      ) as Message[];
      return { ...s, messages, isTyping: false };
    });
  }, []);

  const goBack = useCallback(() => {
    isTypingRef.current = false;
    setState({ view: "landing", messages: [], isTyping: false });
  }, []);

  return { state, dispatch, markAssistantDone, goBack };
}

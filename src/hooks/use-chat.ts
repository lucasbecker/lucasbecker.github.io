"use client";

import { useState, useCallback, useRef } from "react";
import { COMMANDS, ERROR_RESPONSE, type CommandKey } from "@/lib/content";

// Tempo mínimo de "Pensando..." para a resposta não aparecer de forma brusca.
const MIN_THINKING_MS = 1800;

export type View = "landing" | "chat";

export type Message =
  | { role: "user"; text: string }
  | { role: "assistant"; text: string; done: boolean; loading?: boolean };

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
  const requestIdRef = useRef(0);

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
        { role: "assistant", text: "", done: false, loading: true },
      ],
    }));

    const requestId = ++requestIdRef.current;
    const delay = new Promise((resolve) =>
      setTimeout(resolve, MIN_THINKING_MS),
    );
    Promise.all([cmd.respond().catch(() => ERROR_RESPONSE), delay]).then(
      ([text]) => {
        // Ignora respostas de uma conversa que já foi encerrada.
        if (requestId !== requestIdRef.current) return;
        setState((s) => ({
          ...s,
          messages: s.messages.map((m, i) =>
            i === s.messages.length - 1 && m.role === "assistant"
              ? { ...m, text, loading: false }
              : m,
          ) as Message[],
        }));
      },
    );
  }, []);

  const markAssistantDone = useCallback(() => {
    isTypingRef.current = false;
    setState((s) => {
      const messages = s.messages.map((m, i) =>
        i === s.messages.length - 1 && m.role === "assistant"
          ? { ...m, done: true }
          : m,
      ) as Message[];
      return { ...s, messages, isTyping: false };
    });
  }, []);

  const goBack = useCallback(() => {
    isTypingRef.current = false;
    requestIdRef.current++;
    setState({ view: "landing", messages: [], isTyping: false });
  }, []);

  return { state, dispatch, markAssistantDone, goBack };
}

"use client";

import Greeting from "@/components/greeting";
import CircularText from "@/components/circular-text";
import InputBox from "@/components/input-box";
import ActionButtons from "@/components/action-buttons";
import ChatView from "@/components/chat-view";
import TopMenu from "@/components/top-menu";
import ModelSelector from "@/components/model-selector";
import { GhostIcon, SidebarIcon } from "@/components/icons";
import { useChat } from "@/hooks/use-chat";

export default function Home() {
  const { state, dispatch, markAssistantDone, goBack } = useChat();
  const chatTitle =
    state.messages.find((message) => message.role === "user")?.text ??
    "Nova conversa";

  return (
    <div className="flex h-full flex-col overflow-hidden bg-bg">
      {/* ── Landing view ─────────────────────────────────────────── */}
      {state.view === "landing" && (
        <header className="flex h-11 shrink-0 items-center justify-between px-4">
          <span className="flex size-8 cursor-not-allowed items-center justify-center text-text">
            <SidebarIcon size={18} />
          </span>
          <span className="flex size-8 cursor-not-allowed items-center justify-center text-text">
            <GhostIcon size={18} />
          </span>
        </header>
      )}
      {state.view === "landing" && (
        <main className="animate-view-in mx-auto max-w-7xl w-full flex flex-1 flex-col items-center gap-8 px-4 pt-[18vh] md:pt-[26vh]">
          <div className="flex w-full max-w-164 flex-col gap-8">
            {/* CircularText + greeting */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <CircularText
                text="LCS*BCKR*"
                onHover="goBonkers"
                spinDuration={20}
              />

              <Greeting />
            </div>

            {/* Input + actions */}
            <div className="flex flex-col gap-4">
              <InputBox onCommand={dispatch} disabled={state.isTyping} />
              <div className="flex justify-center">
                <ActionButtons onCommand={dispatch} disabled={state.isTyping} />
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ── Chat view ────────────────────────────────────────────── */}
      {state.view === "chat" && (
        <div className="animate-fade-in relative flex flex-1 flex-col overflow-hidden">
          {/* top bar */}
          <div className="shrink-0">
            <TopMenu title={chatTitle} onBack={goBack} />
          </div>

          {/* messages */}
          <ChatView messages={state.messages} onDone={markAssistantDone} />

          {/* bottom input */}
          <div className="relative z-10 shrink-0 bg-bg px-4 pb-2 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <InputBox
                onCommand={dispatch}
                disabled={state.isTyping}
                placeholder="Escreva uma mensagem..."
                compact
              />
              <div className="flex items-center justify-between gap-4 px-2 pt-2 text-xs text-text-muted">
                <p className="pl-2">
                  Esse site não utiliza IA, todas as informações são
                  verdadeiras.
                </p>
                <ModelSelector />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

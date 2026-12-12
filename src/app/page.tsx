"use client";

import Greeting from "@/components/greeting";
import CircularText from "@/components/circular-text";
import InputBox from "@/components/input-box";
import ActionButtons from "@/components/action-buttons";
import ChatView from "@/components/chat-view";
import TopMenu from "@/components/top-menu";
import { useChat } from "@/hooks/use-chat";

// mx-auto mt-4 w-full flex-1 px-4 md:px-8 lg:mt-6 max-w-7xl h-full !mt-0 flex flex-col items-center gap-8 md:px-14 3xl:px-20 pt-[10vh] md:pt-[20vh] max-sm:!px-1 relative

export default function Home() {
  const { state, dispatch, markAssistantDone, goBack } = useChat();
  const chatTitle =
    state.messages.find((message) => message.role === "user")?.text ??
    "Nova conversa";

  return (
    <div className="flex h-full flex-col overflow-hidden bg-bg">
      {/* ── Landing view ─────────────────────────────────────────── */}
      {state.view === "landing" && (
        <main className="animate-view-in mx-auto max-w-7xl w-full flex flex-1 flex-col items-center gap-8 px-4 pt-[22vh] md:pt-[30vh]">
          <div className="flex w-full max-w-169 flex-col gap-8">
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
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-2 sm:px-6 bg-bg">
            <div className="pointer-events-auto mx-auto max-w-189">
              <InputBox
                onCommand={dispatch}
                disabled={state.isTyping}
                placeholder="Escreva uma mensagem..."
                compact
              />
              <p className="pt-2 text-center text-xs text-text-muted">
                Esse site não utiliza IA, todas as informações são verdadeiras.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

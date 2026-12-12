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
          <span
            aria-hidden="true"
            className="flex size-8 cursor-not-allowed items-center justify-center text-text"
          >
            <SidebarIcon size={18} />
          </span>
          <span
            aria-hidden="true"
            className="flex size-8 cursor-not-allowed items-center justify-center text-text"
          >
            <GhostIcon size={18} />
          </span>
        </header>
      )}
      {state.view === "landing" && (
        <main
          id="conteudo"
          className="animate-view-in mx-auto max-w-7xl w-full flex flex-1 flex-col items-center gap-8 px-4 pt-[18vh] md:pt-[26vh]"
        >
          <h1 className="sr-only">Lucas Becker Felisberto - Desenvolvedor Full Stack</h1>
          <p className="sr-only">
            Portfólio de Lucas Becker Felisberto, desenvolvedor de software
            Full Stack especialista em Front-End. Use as ações rápidas ou digite
            / para ver currículo, projetos e contatos.
          </p>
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
          <header className="shrink-0">
            <TopMenu title={chatTitle} onBack={goBack} />
          </header>

          {/* messages */}
          <main id="conteudo" className="flex min-h-0 flex-1 flex-col">
            <ChatView messages={state.messages} onDone={markAssistantDone} />
          </main>

          {/* bottom input */}
          <footer className="relative z-10 shrink-0 bg-bg px-4 pb-2 sm:px-6">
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
          </footer>
        </div>
      )}
    </div>
  );
}

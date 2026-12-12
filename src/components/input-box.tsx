"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";
import CommandMenu from "@/components/command-menu";
import {
  AudioLinesIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  MicIcon,
  PlusIcon,
} from "@/components/icons";

interface InputBoxProps {
  onCommand: (key: CommandKey) => void;
  disabled?: boolean;
  placeholder?: string;
  compact?: boolean;
}

const COMMAND_KEYS = Object.keys(COMMANDS) as CommandKey[];
const CURRICULO_PROMPT = COMMANDS.curriculo.prompt;

export default function InputBox({
  onCommand,
  disabled = false,
  placeholder = "Como posso ajudar você hoje?",
  compact = false,
}: InputBoxProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [promptProgress, setPromptProgress] = useState(0);
  const [phIndex, setPhIndex] = useState(0);
  const [phVisible, setPhVisible] = useState(true);

  const isEmpty = !menuOpen && promptProgress === 0;

  useEffect(() => {
    if (disabled) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMenuOpen(false);
      setFilter("");
      setPromptProgress(0);
    }
  }, [disabled]);

  useEffect(() => {
    if (!isEmpty) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhIndex(0);
      setPhVisible(true);
      return;
    }
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      setPhVisible(false);
      timeout = setTimeout(() => {
        setPhIndex((i) => (i + 1) % 2);
        setPhVisible(true);
      }, 600);
    }, 5000);
    return () => {
      clearInterval(id);
      clearTimeout(timeout);
    };
  }, [isEmpty]);

  const textareaValue = menuOpen
    ? `/${filter}`
    : CURRICULO_PROMPT.slice(0, promptProgress);

  const filteredKeys = COMMAND_KEYS.filter((k) =>
    COMMANDS[k].label.toLowerCase().startsWith(filter.toLowerCase()),
  );

  function closeMenu() {
    setMenuOpen(false);
    setFilter("");
    setActiveIndex(0);
  }

  function handleSelect(key: CommandKey) {
    closeMenu();
    setPromptProgress(0);
    onCommand(key);
  }

  // Envia o que estiver no campo (mesma ação do Enter).
  function submit() {
    if (disabled) return;
    if (menuOpen) {
      if (filteredKeys[activeIndex]) handleSelect(filteredKeys[activeIndex]);
      return;
    }
    if (promptProgress > 0) {
      onCommand("curriculo");
      setPromptProgress(0);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;

    if (menuOpen) {
      if (value.startsWith("/")) {
        setFilter(value.slice(1));
        setActiveIndex(0);
      } else {
        closeMenu();
      }
      return;
    }

    if (promptProgress === 0 && value.startsWith("/")) {
      setMenuOpen(true);
      setFilter(value.slice(1));
      setActiveIndex(0);
      return;
    }

    // Free text mode: progress follows the length delta, so soft keyboards
    // (IME), paste and backspace work without relying on `event.key`.
    const delta = value.length - textareaValue.length;
    setPromptProgress((p) =>
      Math.min(Math.max(p + delta, 0), CURRICULO_PROMPT.length),
    );
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (disabled) return;

    if (menuOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filteredKeys.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (filteredKeys[activeIndex]) handleSelect(filteredKeys[activeIndex]);
        return;
      }
      return;
    }

    // Free text mode
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setPromptProgress(0);
      return;
    }
  }
  const PLACEHOLDERS = [placeholder, "Digite / para opções"];

  const iconButton =
    "size-7 cursor-not-allowed flex items-center justify-center rounded-lg text-white transition-colors duration-150 hover:bg-surface-hover";

  // O textarea não tem outline próprio: o anel de foco vai no contêiner.
  const focusRing =
    "has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-accent";

  const fieldPad = compact ? "px-1.5 py-0.5" : "p-1.5";
  const fieldText = "text-[15px]";

  const field = (
    <div className="relative flex-1">
      <textarea
        aria-label="Campo de entrada: pressione / para ver opções ou escreva uma mensagem"
        role="combobox"
        aria-haspopup="listbox"
        aria-autocomplete="list"
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "command-menu" : undefined}
        aria-activedescendant={
          menuOpen && filteredKeys[activeIndex]
            ? `command-option-${filteredKeys[activeIndex]}`
            : undefined
        }
        aria-disabled={disabled}
        readOnly={disabled}
        value={textareaValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={menuOpen ? "Digite para filtrar" : ""}
        rows={1}
        className={`block w-full resize-none bg-transparent leading-6 placeholder:text-text-muted ${fieldPad} ${fieldText}`}
        style={{ outline: "none", color: "var(--color-text)" }}
      />
      {isEmpty && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 leading-6 select-none transition-opacity duration-500 ease-in-out ${fieldPad} ${fieldText}`}
          style={{
            color: "var(--color-text-muted)",
            opacity: phVisible ? 1 : 0,
          }}
        >
          {PLACEHOLDERS[phIndex]}
        </div>
      )}
    </div>
  );

  const plusButton = (
    <button
      type="button"
      aria-label="Anexar"
      className={iconButton}
      tabIndex={-1}
      disabled
    >
      <PlusIcon size={20} />
    </button>
  );

  const micButton = (
    <button
      type="button"
      aria-label="Usar microfone"
      className={`${iconButton} w-auto`}
      tabIndex={-1}
      disabled
    >
      <MicIcon size={20} />
      <ChevronDownIcon size={10} className="text-text-muted" />
    </button>
  );

  const voiceButton = (
    <button
      type="button"
      aria-label="Modo de voz"
      className={iconButton}
      tabIndex={-1}
      disabled
    >
      <AudioLinesIcon size={20} />
    </button>
  );

  const hasText = menuOpen || promptProgress > 0;

  const sendButton = (
    <button
      type="button"
      aria-label="Enviar mensagem"
      onClick={submit}
      disabled={disabled}
      className="flex size-7 cursor-pointer items-center justify-center rounded-lg bg-accent-dark text-white transition-colors duration-150 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
    >
      <ArrowUpIcon size={20} />
    </button>
  );

  // Com texto, a ordem segue a referência: ondas, microfone e enviar.
  const actions = hasText ? (
    <>
      {voiceButton}
      {micButton}
      {sendButton}
    </>
  ) : (
    <>
      {micButton}
      {voiceButton}
    </>
  );

  return (
    <div
      className={`relative w-full ${disabled ? "**:cursor-not-allowed!" : ""}`}
    >
      {menuOpen && (
        <CommandMenu
          filter={filter}
          activeIndex={activeIndex}
          onSelect={handleSelect}
          onClose={closeMenu}
        />
      )}

      {compact ? (
        <div className={`relative z-10 flex items-center gap-1 rounded-[14px] min-h-11 border border-border bg-surface p-1.5 ${focusRing}`}>
          {plusButton}
          {field}
          <div className="flex items-center gap-1">{actions}</div>
        </div>
      ) : (
        <div className={`relative z-10 flex min-h-25.5 flex-col justify-between rounded-2xl border border-border bg-surface px-2 py-1.5 ${focusRing}`}>
          {field}

          <div className="flex items-center justify-between gap-4">
            {plusButton}

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Selecionar modelo"
                className="flex h-7 cursor-not-allowed items-center gap-1.5 rounded-md px-2.5 text-[13px] text-white transition-colors hover:bg-surface-hover hover:text-text"
                tabIndex={-1}
                disabled
              >
                <span className="text-nowrap">Opus 5.5</span>
                <span className="text-text-muted">Alto</span>
              </button>

              {actions}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

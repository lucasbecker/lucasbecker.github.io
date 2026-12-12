"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";
import CommandMenu from "@/components/command-menu";
import { AudioLinesIcon, MicIcon, PlusIcon } from "@/components/icons";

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
      if (promptProgress > 0) {
        onCommand("curriculo");
        setPromptProgress(0);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setPromptProgress(0);
      return;
    }

  }
  const PLACEHOLDERS = [placeholder, "Digite / para opções"];

  return (
    <div className="relative w-full">
      {menuOpen && (
        <CommandMenu
          filter={filter}
          activeIndex={activeIndex}
          onSelect={handleSelect}
          onClose={closeMenu}
        />
      )}

      <div
        className={[
          "relative z-10  flex flex-col justify-between rounded-[20px] bg-surface border-[#333332] border-2 p-3",
          compact ? "min-h-26" : "min-h-31",
        ].join(" ")}
      >
        <div className="relative min-h-7">
          <textarea
            aria-label="Campo de entrada — pressione / para ver opções ou escreva uma mensagem"
            tabIndex={disabled ? -1 : 0}
            disabled={disabled}
            value={textareaValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={menuOpen ? "Digite para filtrar" : ""}
            rows={1}
            className="min-h-7 w-full resize-none bg-transparent p-1.5 text-base leading-6 placeholder:text-text-muted"
            style={{ outline: "none", color: "var(--color-text)" }}
          />
          {isEmpty && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 p-1.5 text-base leading-6 select-none transition-opacity duration-500 ease-in-out"
              style={{
                color: "var(--color-text-muted)",
                opacity: phVisible ? 1 : 0,
              }}
            >
              {PLACEHOLDERS[phIndex]}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            aria-label="Anexar"
            className="size-8 cursor-not-allowed flex items-center justify-center rounded-lg text-white transition-colors duration-150 hover:bg-[#313130]"
            tabIndex={-1}
          >
            <PlusIcon size={20} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Selecionar modelo"
              className=" flex items-center cursor-not-allowed gap-1.5 rounded-md px-3 h-8 text-sm text-white transition-colors hover:bg-[#313130] hover:text-text"
              tabIndex={-1}
            >
              <span className="text-nowrap">Opus 5.5</span>

              <span style={{ color: "var(--color-text-muted)" }}>Alto</span>
            </button>

            <button
              type="button"
              aria-label="Usar microfone"
              className="size-8 cursor-not-allowed flex items-center justify-center rounded-lg text-white transition-colors duration-150 hover:bg-[#313130]"
              tabIndex={-1}
            >
              <MicIcon size={20} />
            </button>

            <button
              type="button"
              aria-label="Modo de voz"
              className="size-8 cursor-not-allowed flex items-center justify-center rounded-lg text-white transition-colors duration-150 hover:bg-[#313130]"
              tabIndex={-1}
            >
              <AudioLinesIcon size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

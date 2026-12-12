"use client";

import { type ReactNode } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";
import { FileTextIcon, FolderIcon, MailIcon } from "@/components/icons";

const ICONS: Record<CommandKey, ReactNode> = {
  curriculo: <FileTextIcon size={14} />,
  projetos: <FolderIcon size={14} />,
  contatos: <MailIcon size={14} />,
};

// Entrada escalonada, da esquerda para a direita, depois do input.
const BASE_DELAY_MS = 250;
const STEP_MS = 120;

interface ActionButtonsProps {
  onCommand: (key: CommandKey) => void;
  disabled?: boolean;
}

export default function ActionButtons({
  onCommand,
  disabled = false,
}: ActionButtonsProps) {
  return (
    <div
      role="group"
      className="flex flex-wrap justify-center gap-2"
      aria-label="Ações rápidas"
    >
      {(Object.keys(COMMANDS) as CommandKey[]).map((key, i) => (
        <button
          key={key}
          type="button"
          disabled={disabled}
          onClick={() => onCommand(key)}
          className="rounded-lg px-2.5 text-[13px] h-6.5 transition-colors duration-150 text-white bg-surface hover:bg-surface-hover flex items-center justify-center gap-1 cursor-pointer animate-view-in"
          style={{ animationDelay: `${BASE_DELAY_MS + i * STEP_MS}ms` }}
        >
          <span className="text-text-muted -ml-0.5 size-4 flex items-center justify-center">
            {ICONS[key]}
          </span>

          {COMMANDS[key].label}
        </button>
      ))}
    </div>
  );
}

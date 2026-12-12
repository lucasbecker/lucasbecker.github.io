"use client";

import { type ReactNode } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";
import { FileTextIcon, FolderIcon, MailIcon } from "@/components/icons";

const ICONS: Record<CommandKey, ReactNode> = {
  curriculo: <FileTextIcon size={16} />,
  projetos: <FolderIcon size={16} />,
  contatos: <MailIcon size={16} />,
};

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
      {(Object.keys(COMMANDS) as CommandKey[]).map((key) => (
        <button
          key={key}
          type="button"
          disabled={disabled}
          onClick={() => onCommand(key)}
          className="rounded-lg px-3 text-sm h-8 transition-colors duration-fast text-white bg-[#2d2d2d] hover:bg-[#363636] flex items-center justify-center gap-1 cursor-pointer"
        >
          <span className="text-[#97958c] -ml-1 size-5 flex items-center justify-center">
            {ICONS[key]}
          </span>

          {COMMANDS[key].label}
        </button>
      ))}
    </div>
  );
}

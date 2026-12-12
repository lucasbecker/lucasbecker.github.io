"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { COMMANDS, type CommandKey } from "@/lib/content";
import { FileTextIcon, FolderIcon, MailIcon } from "@/components/icons";

const ICONS: Record<CommandKey, ReactNode> = {
  curriculo: <FileTextIcon size={16} />,
  projetos: <FolderIcon size={16} />,
  contatos: <MailIcon size={16} />,
};

interface CommandMenuProps {
  filter: string;
  activeIndex: number;
  onSelect: (key: CommandKey) => void;
  onClose: () => void;
}

export default function CommandMenu({
  filter,
  activeIndex,
  onSelect,
}: CommandMenuProps) {
  const keys = (Object.keys(COMMANDS) as CommandKey[]).filter((k) =>
    COMMANDS[k].label.toLowerCase().startsWith(filter.toLowerCase()),
  );

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = menuRef.current?.querySelector<HTMLLIElement>(
      `[data-index="${activeIndex}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (keys.length === 0) return null;

  return (
    <div
      ref={menuRef}
      role="listbox"
      aria-label="Opções disponíveis"
      className="absolute bottom-full z-20 left-1 mb-2 overflow-hidden rounded-xl"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        boxShadow:
          "0 8px 24px rgba(0,0,0,0.32), 0 2px 6px rgba(0,0,0,0.19)" /* --cds-shadow-popover */,
        animation: "menuIn 0.15s ease-out",
      }}
    >
      <style>{`
        @keyframes menuIn {
          from { opacity: 0; transform: scale(0.97) translateY(4px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
      <ul className="p-1">
        {keys.map((key, i) => {
          const cmd = COMMANDS[key];
          const isActive = i === activeIndex;
          return (
            <li
              key={key}
              data-index={i}
              role="option"
              aria-selected={isActive}
              onClick={() => onSelect(key)}
              className={`flex cursor-pointer items-center gap-2 py-1.5 px-2.5 rounded-lg transition-colors duration-100 hover:bg-surface-hover ${isActive ? "bg-surface-hover" : ""}`}
            >
              <span
                className="size-5 flex items-center justify-center "
                style={{ color: "var(--color-text-muted)" }}
              >
                {ICONS[key]}
              </span>

              <div className="flex gap-2 items-center">
                <span className="text-sm font-medium">{cmd.label}</span>

                <span
                  className="text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {cmd.description}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

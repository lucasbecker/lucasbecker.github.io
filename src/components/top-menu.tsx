"use client";

import { ArrowLeftIcon } from "@/components/icons";

interface TopMenuProps {
  onBack: () => void;
  title: string;
}

export default function TopMenu({ onBack, title }: TopMenuProps) {
  return (
    <div className="flex h-11 items-center gap-2 border-b border-divider px-4">
      <button
        type="button"
        onClick={onBack}
        aria-label="Voltar"
        className="flex size-8 cursor-pointer items-center justify-center rounded-md text-text transition-colors hover:bg-surface"
        title="Voltar"
      >
        <ArrowLeftIcon size={16} />
      </button>

      <button
        type="button"
        className="flex min-w-0 cursor-not-allowed items-center rounded-md px-1 py-1 text-sm font-medium text-text transition-colors hover:text-text-soft"
        title={title}
      >
        <span className="truncate">{title}</span>
      </button>

      <button
        type="button"
        className="ml-auto cursor-not-allowed rounded-md px-2.5 py-1.5 text-sm font-medium text-text transition-colors hover:bg-surface"
      >
        Compartilhar
      </button>
    </div>
  );
}

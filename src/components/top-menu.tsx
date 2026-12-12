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

      <h1
        className="min-w-0 truncate px-1 py-1 text-sm font-medium text-text"
        title={title}
      >
        {title}
      </h1>

      <button
        type="button"
        disabled
        tabIndex={-1}
        className="ml-auto cursor-not-allowed rounded-md px-2.5 py-1.5 text-sm font-medium text-text transition-colors hover:bg-surface"
      >
        Compartilhar
      </button>
    </div>
  );
}

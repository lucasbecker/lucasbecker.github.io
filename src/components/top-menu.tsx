"use client";

import { ArrowLeftIcon } from "@/components/icons";

interface TopMenuProps {
  onBack: () => void;
  title: string;
}

export default function TopMenu({ onBack, title }: TopMenuProps) {
  return (
    <div className="flex h-12 items-center gap-3 px-5">
      <button
        type="button"
        onClick={onBack}
        className="flex min-w-0 cursor-pointer items-center gap-2 rounded-md py-1 pr-2 text-sm font-semibold text-text transition-colors hover:text-text-soft"
        title="Voltar"
      >
        <ArrowLeftIcon size={14} />
      </button>

      <button
        type="button"
        className="flex cursor-not-allowed min-w-0 items-center gap-2 rounded-md py-1 pr-2 text-sm font-semibold text-text transition-colors hover:text-text-soft"
        title={title}
      >
        <span className="truncate">{title}</span>
      </button>

      <button
        type="button"
        className="ml-auto cursor-not-allowed rounded-[7px] bg-[#2e2e2e] px-3.5 py-1.5 text-sm font-semibold text-text transition-colors hover:bg-[#363636]"
      >
        Compartilhar
      </button>
    </div>
  );
}

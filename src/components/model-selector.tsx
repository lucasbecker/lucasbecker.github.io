"use client";

export default function ModelSelector() {
  return (
    <button
      type="button"
      aria-label="Selecionar modelo"
      className="flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-md px-1.5 py-1 text-xs transition-colors hover:bg-surface"
      tabIndex={-1}
      disabled
    >
      <span className="font-medium text-text">Opus 5.5</span>
      <span className="text-text-muted">Alto</span>
    </button>
  );
}

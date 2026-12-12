"use client";

import { ChevronDownIcon } from "@/components/icons";

export default function ModelSelector() {
  return (
    <button
      type="button"
      className="btn-ghost-pill btn-ghost-pill-sm shrink-0"
      aria-label="Selecionar modelo"
    >
      <span>Sonnet 4.6</span>
      <span style={{ opacity: 0.55 }}>Médio</span>
      <ChevronDownIcon size={13} />
    </button>
  );
}

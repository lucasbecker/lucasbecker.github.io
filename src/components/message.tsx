"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message as MessageType } from "@/hooks/use-chat";
import StreamingMessage from "@/components/streaming-message";
import CircularText from "@/components/circular-text";
import {
  CopyIcon,
  PlayIcon,
  RefreshCwIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "@/components/icons";
import type { ComponentProps, PropsWithChildren } from "react";

interface MessageProps {
  message: MessageType;
  onDone: () => void;
}

export default function Message({ message, onDone }: MessageProps) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div
          className="max-w-[76%] rounded-[14px] px-4 py-3"
          style={{
            background: "var(--color-user-bubble)",
            color: "var(--color-text)",
            fontSize: "15px",
            lineHeight: "20px",
          }}
        >
          {message.text}
        </div>
      </div>
    );
  }

  if (message.loading) {
    return (
      <div className="flex flex-col gap-7">
        <p role="status" className="animate-pulse font-serif text-[17px] leading-[1.45] text-text-muted">
          Pensando...
        </p>
        <div className="flex pt-2 max-sm:justify-center">
          <CircularText
            text="LCS*BCKR*"
            onHover="goBonkers"
            spinDuration={10}
          />
        </div>
      </div>
    );
  }

  if (!message.done) {
    return <StreamingMessage text={message.text} onDone={onDone} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="md-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{ a: ExternalLink }}
        >
          {message.text}
        </ReactMarkdown>
      </div>

      <div className="flex items-center gap-3 text-text-muted">
        <MessageButton label="Copiar">
          <CopyIcon size={16} />
        </MessageButton>
        <MessageButton label="Ouvir">
          <PlayIcon size={16} />
        </MessageButton>
        <MessageButton label="Gostei">
          <ThumbsUpIcon size={16} />
        </MessageButton>
        <MessageButton label="Não gostei">
          <ThumbsDownIcon size={16} />
        </MessageButton>
        <MessageButton label="Gerar novamente">
          <RefreshCwIcon size={16} />
        </MessageButton>
      </div>
    </div>
  );
}

function MessageButton({
  children,
  label,
}: PropsWithChildren<{ label: string }>) {
  return (
    <button
      type="button"
      disabled
      tabIndex={-1}
      aria-label={label}
      className="size-6 flex items-center justify-center rounded-md hover:bg-user-bubble hover:text-text cursor-not-allowed transition-colors"
    >
      {children}
    </button>
  );
}

function ExternalLink({ href, children }: ComponentProps<"a">) {
  const external = href?.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  );
}

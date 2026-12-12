"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";

type HoverBehavior = "slowDown" | "speedUp" | "pause" | "goBonkers";

interface CircularTextProps {
  text: string;
  spinDuration?: number;
  onHover?: HoverBehavior;
  className?: string;
  /** Chamado quando a aceleração (hover, pressão ou clique travado) muda. */
  onBoostChange?: (boosted: boolean) => void;
  /** Quando definido, o spinner vira interativo: clique trava a aceleração,
   * pressão acelera enquanto segura e duplo clique chama esta função. */
  onDoubleClick?: () => void;
}

// Tempo de pressão para contar como "segurar" (toque/caneta).
const HOLD_MS = 250;
// Intervalo máximo entre dois cliques para contar como duplo clique.
const DOUBLE_MS = 300;

function getRotationTransition(duration: number, from: number, loop = true) {
  return {
    from,
    to: from + 360,
    ease: "linear" as const,
    duration,
    type: "tween" as const,
    repeat: loop ? Infinity : 0,
  };
}

function getTransition(duration: number, from: number) {
  return {
    rotate: getRotationTransition(duration, from),
    scale: { type: "spring" as const, damping: 20, stiffness: 300 },
  };
}

// Animação enquanto acelerado, conforme o comportamento escolhido.
function getBoost(behavior: HoverBehavior, spinDuration: number, from: number) {
  switch (behavior) {
    case "slowDown":
      return { scale: 1, transition: getTransition(spinDuration * 2, from) };
    case "speedUp":
      return { scale: 1, transition: getTransition(spinDuration / 4, from) };
    case "pause":
      return {
        scale: 1,
        transition: {
          rotate: { type: "spring" as const, damping: 20, stiffness: 300 },
          scale: { type: "spring" as const, damping: 20, stiffness: 300 },
        },
      };
    case "goBonkers":
      return { scale: 0.8, transition: getTransition(spinDuration / 20, from) };
    default:
      return { scale: 1, transition: getTransition(spinDuration, from) };
  }
}

export default function CircularText({
  text,
  spinDuration = 20,
  onHover = "speedUp",
  className = "",
  onBoostChange,
  onDoubleClick,
}: CircularTextProps) {
  const interactive = Boolean(onDoubleClick);
  const letters = Array.from(text);
  const controls = useAnimation();
  const rotation = useMotionValue(0);
  // Escala atual de repouso (muda quando acelerado), base do pulse do clique.
  const baseScale = useRef(1);

  const [hovering, setHovering] = useState(false);
  const [holding, setHolding] = useState(false);
  const [locked, setLocked] = useState(false);
  // Depois de destravar com o mouse em cima, o hover não reacelera até sair.
  const [hoverSuppressed, setHoverSuppressed] = useState(false);

  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const heldRef = useRef(false);
  const lastClick = useRef(0);

  const boosted = (hovering && !hoverSuppressed) || holding || locked;

  useEffect(() => {
    const start = rotation.get();
    const { scale, transition } = boosted
      ? getBoost(onHover, spinDuration, start)
      : { scale: 1, transition: getTransition(spinDuration, start) };
    baseScale.current = scale;
    controls.start({ rotate: start + 360, scale, transition });
  }, [boosted, spinDuration, text, onHover, controls, rotation]);

  useEffect(() => {
    onBoostChange?.(boosted);
  }, [boosted, onBoostChange]);

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  function handlePointerEnter(e: React.PointerEvent) {
    if (e.pointerType === "mouse") setHovering(true);
  }

  function handlePointerLeave(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    setHovering(false);
    setHoverSuppressed(false);
  }

  // Toque/caneta: segurar acelera enquanto durar a pressão.
  function handlePointerDown(e: React.PointerEvent) {
    heldRef.current = false;
    if (!interactive || e.pointerType === "mouse") return;
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => {
      heldRef.current = true;
      setHolding(true);
    }, HOLD_MS);
  }

  function handlePointerEnd(e: React.PointerEvent) {
    if (e.pointerType === "mouse") return;
    clearTimeout(holdTimer.current);
    setHolding(false);
  }

  function handleClick() {
    // O clique que vem logo após soltar uma pressão longa é ignorado.
    if (heldRef.current) {
      heldRef.current = false;
      return;
    }

    // Anima só a escala; a rotação contínua não é interrompida.
    const base = baseScale.current;
    controls.start({
      scale: [base, base * 1.3, base],
      transition: { scale: { duration: 0.4, ease: "easeOut" } },
    });

    const now = Date.now();
    const isDouble = now - lastClick.current < DOUBLE_MS;
    lastClick.current = isDouble ? 0 : now;

    if (!interactive) return;
    if (isDouble) {
      onDoubleClick?.();
      return;
    }

    const next = !locked;
    setLocked(next);
    if (!next && hovering) setHoverSuppressed(true);
  }

  return (
    <motion.div
      {...(interactive
        ? {
            role: "button",
            tabIndex: 0,
            "aria-pressed": locked,
            "aria-label":
              "Acelerar resposta (clique duas vezes para mostrar tudo)",
            onKeyDown: (e: React.KeyboardEvent) => {
              if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                e.preventDefault();
                handleClick();
              }
            },
            onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
          }
        : { "aria-hidden": true })}
      className={`relative size-12 cursor-pointer touch-manipulation rounded-full text-center font-black text-accent select-none ${className}`}
      style={{ rotate: rotation }}
      initial={{ rotate: 0 }}
      animate={controls}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={handleClick}
    >
      {letters.map((letter, i) => {
        const rotationDeg = (360 / letters.length) * i;
        const factor = Math.PI / letters.length;
        const x = factor * i;
        const y = factor * i;
        const transform = `rotateZ(${rotationDeg}deg) translate3d(${x}px, ${y}px, 0)`;
        return (
          <span
            key={i}
            className="absolute inset-0 inline-block text-[10px] tracking-wider transition-all duration-500 ease-[cubic-bezier(0,0,0,1)]"
            style={{ transform, WebkitTransform: transform }}
          >
            {letter}
          </span>
        );
      })}
    </motion.div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";

type HoverBehavior = "slowDown" | "speedUp" | "pause" | "goBonkers";

interface CircularTextProps {
  text: string;
  spinDuration?: number;
  onHover?: HoverBehavior;
  className?: string;
  onHoverChange?: (hovering: boolean) => void;
  onClick?: () => void;
}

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

export default function CircularText({
  text,
  spinDuration = 20,
  onHover = "speedUp",
  className = "",
  onHoverChange,
  onClick,
}: CircularTextProps) {
  const letters = Array.from(text);
  const controls = useAnimation();
  const rotation = useMotionValue(0);
  // Escala atual de repouso (muda durante o hover), base do pulse do clique.
  const baseScale = useRef(1);

  useEffect(() => {
    const start = rotation.get();
    controls.start({
      rotate: start + 360,
      scale: 1,
      transition: getTransition(spinDuration, start),
    });
  }, [spinDuration, text, onHover, controls, rotation]);

  function handleHoverStart() {
    onHoverChange?.(true);
    const start = rotation.get();
    if (!onHover) return;

    let transitionConfig;
    let scaleVal = 1;

    switch (onHover) {
      case "slowDown":
        transitionConfig = getTransition(spinDuration * 2, start);
        break;
      case "speedUp":
        transitionConfig = getTransition(spinDuration / 4, start);
        break;
      case "pause":
        transitionConfig = {
          rotate: { type: "spring" as const, damping: 20, stiffness: 300 },
          scale: { type: "spring" as const, damping: 20, stiffness: 300 },
        };
        break;
      case "goBonkers":
        transitionConfig = getTransition(spinDuration / 20, start);
        scaleVal = 0.8;
        break;
      default:
        transitionConfig = getTransition(spinDuration, start);
    }

    baseScale.current = scaleVal;
    controls.start({
      rotate: start + 360,
      scale: scaleVal,
      transition: transitionConfig,
    });
  }

  function handleHoverEnd() {
    onHoverChange?.(false);
    baseScale.current = 1;
    const start = rotation.get();
    controls.start({
      rotate: start + 360,
      scale: 1,
      transition: getTransition(spinDuration, start),
    });
  }

  function handleClick() {
    const base = baseScale.current;
    // Anima só a escala; a rotação contínua não é interrompida.
    controls.start({
      scale: [base, base * 1.3, base],
      transition: { scale: { duration: 0.4, ease: "easeOut" } },
    });
    onClick?.();
  }

  return (
    <motion.div
      {...(onClick
        ? {
            role: "button",
            tabIndex: 0,
            "aria-label": "Mostrar resposta completa",
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleClick();
              }
            },
          }
        : { "aria-hidden": true })}
      className={`relative size-12 cursor-pointer rounded-full text-center font-black text-accent ${className}`}
      style={{ rotate: rotation }}
      initial={{ rotate: 0 }}
      animate={controls}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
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

"use client";

import { useEffect, useState } from "react";
import { getGreeting } from "@/lib/greeting";

export default function Greeting() {
  const [visible, setVisible] = useState(false);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGreeting(getGreeting());
    // slight delay so the transition fires after paint
    const id = setTimeout(() => setVisible(true), 40);
    return () => clearTimeout(id);
  }, []);

  return (
    <h1
      style={{
        fontFamily: "var(--font-serif)",
        color: "var(--color-text)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 0.45s ease-out, transform 0.45s ease-out",
      }}
      className="text-4xl mt-4 font-light leading-tight tracking-tight sm:text-5xl text-nowrap"
    >
      {greeting ? (
        <>
          <span className="italic">{greeting}</span>
          {", visitante!"}
        </>
      ) : (
        /* reserve space before hydration */
        <span className="invisible">Olá, visitante!</span>
      )}
    </h1>
  );
}

"use client";

import { useEffect, useState } from "react";
import type { IpaSymbol } from "@/lib/ipa";

// Milliseconds between typed characters.
const TYPE_DELAY = 40;

/**
 * A table cell showing an IPA symbol. While the pointer is over it (or it has
 * keyboard focus), it types out the symbol's LaTeX command instead.
 */
export function SymbolCell({ symbol, onInsert }: { symbol: IpaSymbol; onInsert: (s: string) => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [typed, setTyped] = useState(0);
  const latex = symbol.latex;
  const showLatex = Boolean(latex) && (hovered || focused);

  // Starts typing from the beginning. Users who ask for less motion see the
  // whole command at once.
  function startTyping() {
    if (!latex) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTyped(reduce ? latex.length : 0);
  }

  const done = !latex || typed >= latex.length;
  useEffect(() => {
    if (!showLatex || done) return;
    const id = setInterval(() => setTyped((n) => n + 1), TYPE_DELAY);
    return () => clearInterval(id);
  }, [showLatex, done]);

  return (
    <button
      onClick={() => onInsert(symbol.symbol)}
      onMouseEnter={() => {
        if (!showLatex) startTyping();
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => {
        if (!showLatex) startTyping();
        setFocused(true);
      }}
      onBlur={() => setFocused(false)}
      title={symbol.name}
      aria-label={`Insert ${symbol.symbol}, ${symbol.name}${latex ? `, LaTeX ${latex}` : ""}`}
      className="ipa flex h-16 cursor-pointer items-center justify-center border-r-2 border-b-2 border-background px-1 text-3xl transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none sm:text-4xl"
    >
      {showLatex ? (
        <span aria-hidden className="font-mono text-xs break-all sm:text-sm">
          {latex!.slice(0, typed)}
          <span className="typing-caret">|</span>
        </span>
      ) : (
        (symbol.display ?? symbol.symbol)
      )}
    </button>
  );
}

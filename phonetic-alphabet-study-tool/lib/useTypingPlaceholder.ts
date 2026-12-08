"use client";

import { useCallback, useEffect, useState } from "react";

// ---- Settings to experiment with -------------------------------------------

/** How long the input must sit empty before the typing animation starts. */
export const IDLE_DELAY_MS = 10_000;

/** What the animation types, one entry after another, looping. */
export const PLACEHOLDER_WORDS = ["ˌɪntərˈnæʃənəl // International", "fəˈnɛtɪks // Phonetics", "ˈælfəbɛt // Alphabet", "ˈtaɪpɪŋ // Typing", "ˈlɪsənɪŋ // Listening", "Type IPA using LaTeX or by the table below text"];

/** Time between typed characters, between deleted characters, and the pauses. */
export const TYPE_MS = 90;
export const DELETE_MS = 45;
export const HOLD_MS = 1600; // a finished word stays this long before it is deleted
export const GAP_MS = 400; // pause after deleting, before the next word

// -----------------------------------------------------------------------------

/**
 * The input's placeholder. Shows `fallback` until the input has been empty for
 * IDLE_DELAY_MS, then deletes `fallback` character by character and types and
 * deletes PLACEHOLDER_WORDS in turn. Call `restart` whenever the text changes;
 * the wait starts again.
 */
export function useTypingPlaceholder(empty: boolean, fallback: string) {
  const [shown, setShown] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  const restart = useCallback(() => {
    setShown(null);
    setNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!empty || PLACEHOLDER_WORDS.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout>;
    // word -1 is the fallback text: the animation opens by deleting it, so
    // the switch from the fallback to the typed words is seamless.
    let word = reduce ? 0 : -1;
    let text = reduce ? [...PLACEHOLDER_WORDS[0]] : [...fallback]; // split by code point
    let chars = text.length;
    let deleting = !reduce;

    function step() {
      if (reduce) {
        // No typing: show each whole word in turn.
        setShown(PLACEHOLDER_WORDS[word]);
        word = (word + 1) % PLACEHOLDER_WORDS.length;
        timer = setTimeout(step, HOLD_MS + GAP_MS);
        return;
      }
      chars += deleting ? -1 : 1;
      setShown(text.slice(0, chars).join("") + "|");
      if (!deleting && chars === text.length) {
        deleting = true;
        timer = setTimeout(step, HOLD_MS);
      } else if (deleting && chars === 0) {
        deleting = false;
        word = (word + 1) % PLACEHOLDER_WORDS.length;
        text = [...PLACEHOLDER_WORDS[word]];
        timer = setTimeout(step, GAP_MS);
      } else {
        timer = setTimeout(step, deleting ? DELETE_MS : TYPE_MS);
      }
    }

    timer = setTimeout(step, IDLE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [empty, nonce, fallback]);

  return { placeholder: empty && shown !== null ? shown : fallback, restart };
}

import { useEffect, useState } from 'react';
import { useReducedMotionPreference } from './useReducedMotionPreference';

interface UseTypewriterOptions {
  words: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
}

export function useTypewriter({
  words,
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseMs = 1750,
}: UseTypewriterOptions): string {
  const reducedMotion = useReducedMotionPreference();
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || words.length === 0) {
      return;
    }

    const currentWord = words[wordIndex % words.length];

    let timeoutDelay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      timeoutDelay = pauseMs;
    } else if (isDeleting && charIndex === 0) {
      timeoutDelay = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentWord.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, timeoutDelay);

    return () => window.clearTimeout(timer);
  }, [charIndex, deletingSpeed, isDeleting, pauseMs, reducedMotion, typingSpeed, wordIndex, words]);

  if (words.length === 0) return '';
  if (reducedMotion) return words[0];

  const activeWord = words[wordIndex % words.length];
  return activeWord.slice(0, charIndex);
}

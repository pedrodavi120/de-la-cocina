import { useEffect, useRef, useState } from "react";

/**
 * Hook para ativar animações quando o elemento entra no viewport do usuário.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(options?: IntersectionObserverInit) {
  const elementRef = useRef<T | null>(null);
  const [isRevealed, setIsRevealed] = useState(true);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setIsRevealed(true);
      return;
    }

    // Verifica a posição do elemento
    const rect = node.getBoundingClientRect();
    const isAboveFold = rect.top < (window.innerHeight || document.documentElement.clientHeight);
    if (isAboveFold) {
      setIsRevealed(true);
      return;
    } else {
      setIsRevealed(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: options?.threshold ?? 0.05,
        rootMargin: options?.rootMargin ?? "50px 0px 0px 0px",
        ...options,
      }
    );

    observer.observe(node);

    // Fallback de segurança: revela após 400ms para nunca ficar em branco
    const safetyTimeout = setTimeout(() => {
      setIsRevealed(true);
    }, 400);

    return () => {
      clearTimeout(safetyTimeout);
      observer.disconnect();
    };
  }, [options]);

  return { ref: elementRef, isRevealed };
}

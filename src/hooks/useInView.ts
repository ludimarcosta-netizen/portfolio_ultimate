'use client';

import { useEffect, useRef, useState } from 'react';

/** Observa se o elemento está visível. `once` desliga o observador após a primeira entrada. */
export function useInView<T extends Element>(once = false, threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);

  return { ref, inView };
}

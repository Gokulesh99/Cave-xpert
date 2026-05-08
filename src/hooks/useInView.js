import { useEffect, useRef, useState } from 'react';

/**
 * useInView — fires once when element enters the viewport.
 * @param {number} threshold  – 0‒1, fraction of element visible before trigger
 * @param {string} rootMargin – CSS margin string to expand/contract the root
 */
export function useInView(threshold = 0.15, rootMargin = '0px') {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el); // fire once
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

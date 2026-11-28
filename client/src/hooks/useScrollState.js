import { useEffect, useState } from 'react';

/**
 * Tracks whether the page has scrolled past `offset` and whether the user is
 * scrolling down (used to tuck the header away while reading).
 */
export function useScrollState(offset = 24) {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      setState((prev) => {
        const next = {
          scrolled: y > offset,
          hidden: y > 320 ? (goingDown ? true : goingUp ? false : prev.hidden) : false,
        };
        return next.scrolled === prev.scrolled && next.hidden === prev.hidden ? prev : next;
      });
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return state;
}

import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function NavigationScroll() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!hash) {
      if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const scrollToSection = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;
      target.scrollIntoView({ block: 'start' });
      return true;
    };

    if (scrollToSection()) return;
    const main = document.querySelector('main');
    if (!main) return;
    const observer = new MutationObserver(() => {
      if (scrollToSection()) observer.disconnect();
    });
    observer.observe(main, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash, key, navigationType]);

  return null;
}

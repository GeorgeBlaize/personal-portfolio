import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// react-router doesn't scroll to in-page anchors on route change by itself,
// so this keeps Navbar's "#section" links working from any page.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

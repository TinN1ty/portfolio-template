import { useEffect } from 'react';

export function ScrollToTop() {
  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // Scroll to top on page refresh/load with a slight delay to ensure it overrides browser behavior
    const handleLoad = () => {
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'instant' as ScrollBehavior,
        });
      }, 0);
    };

    // Scroll to top immediately and also on load event
    handleLoad();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return null;
}
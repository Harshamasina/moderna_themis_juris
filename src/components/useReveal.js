import { useEffect } from 'react';

const SELECTOR = '[data-reveal]';

/**
 * Fades [data-reveal] elements in once as they scroll into view (styles in
 * App.css). Nothing is hidden until this runs, or under reduced motion.
 */
const useReveal = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const show = (element) => element.setAttribute('data-revealed', '');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const track = (element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) show(element);
      else observer.observe(element);
    };

    document.querySelectorAll(SELECTOR).forEach(track);
    document.documentElement.setAttribute('data-reveal-on', '');

    // Pages mounted by later navigation join in as they appear.
    const mutations = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => {
        addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(SELECTOR)) track(node);
          node.querySelectorAll(SELECTOR).forEach(track);
        });
      });
    });
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.documentElement.removeAttribute('data-reveal-on');
    };
  }, []);
};

export default useReveal;

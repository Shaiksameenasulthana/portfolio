import { useEffect, useState } from 'react';

/**
 * Minimal hash router that coexists with the site's existing in-page anchors.
 *  - "#/work/<slug>"  → case-study page
 *  - anything else    → home page (e.g. "#projects" still scrolls to that section)
 * Hash routing keeps deep links working on GitHub Pages without server rewrites.
 */
const parse = () => {
  const m = window.location.hash.match(/^#\/work\/([\w-]+)/);
  return m ? { page: 'case', slug: m[1] } : { page: 'home', anchor: window.location.hash.slice(1) };
};

export default function useHashRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function initAgendaNavigation(nav: HTMLElement, view: Window): void {
  const items = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].flatMap((link) => {
    const section = view.document.getElementById(link.hash.slice(1));
    return section ? [{ link, section }] : [];
  });
  const header = view.document.querySelector<HTMLElement>('.site-header');
  const update = () => {
    const viewportTop = Math.max(0, header?.getBoundingClientRect().bottom ?? 0, nav.getBoundingClientRect().bottom);
    let current = items[0];
    let mostVisible = 0;
    for (const item of items) {
      const rect = item.section.getBoundingClientRect();
      const visible = Math.max(0, Math.min(rect.bottom, view.innerHeight) - Math.max(rect.top, viewportTop));
      if (visible > mostVisible || (mostVisible === 0 && rect.top <= viewportTop)) {
        current = item;
        mostVisible = visible;
      }
    }
    for (const item of items) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  };

  view.addEventListener('scroll', update, { passive: true });
  view.addEventListener('resize', update);
  view.addEventListener('hashchange', update);
  view.addEventListener('pageshow', update);
  update();
}

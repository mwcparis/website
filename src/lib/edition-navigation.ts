export function initEditionNavigation(nav: HTMLElement, view: Window): void {
  const reveal = (link: HTMLAnchorElement) => {
    const bounds = nav.getBoundingClientRect();
    const rect = link.getBoundingClientRect();
    const padding = Number.parseFloat(view.getComputedStyle(nav).paddingInlineStart);
    if (rect.left < bounds.left + padding || rect.right > bounds.right - padding) {
      nav.scrollLeft += (rect.left + rect.right - bounds.left - bounds.right) / 2;
    }
  };
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const update = () => {
    for (const link of links) {
      if (link.hash === view.location.hash) {
        link.setAttribute('aria-current', 'location');
        reveal(link);
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  view.addEventListener('hashchange', update);
  view.addEventListener('resize', update);
  nav.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    link.addEventListener('focus', () => reveal(link));
  });
  update();
}

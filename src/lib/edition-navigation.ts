export function initEditionNavigation(nav: HTMLElement, view: Window): void {
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const update = () => {
    for (const link of links) {
      if (link.hash === view.location.hash) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  view.addEventListener('hashchange', update);
  update();
}

export function initBackToTop(link: HTMLAnchorElement, view: Window): void {
  const update = () => {
    link.hidden = view.scrollY < view.innerHeight && view.document.activeElement !== link;
  };

  view.addEventListener('scroll', update, { passive: true });
  view.addEventListener('resize', update);
  link.addEventListener('blur', update);
  update();
}

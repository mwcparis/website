export type MenuKeyAction =
  | { type: 'open' }
  | { type: 'close' }
  | { type: 'focus'; index: number };

/**
 * Resolves keyboard input for a disclosure-based menu (a `<details>` whose
 * `<summary>` toggles a list of links) following the WAI-ARIA menu-button
 * keyboard pattern. `currentIndex` is -1 while focus is on the summary.
 * Returns `null` when the key should keep its default behavior.
 */
export function resolveMenuKey(key: string, itemCount: number, currentIndex: number, open: boolean): MenuKeyAction | null {
  if (key === 'Escape') return open ? { type: 'close' } : null;
  if (itemCount === 0) return null;
  const last = itemCount - 1;
  if (!open) return key === 'ArrowDown' || key === 'ArrowUp' ? { type: 'open' } : null;
  switch (key) {
    case 'ArrowDown':
      return { type: 'focus', index: currentIndex >= last || currentIndex < 0 ? 0 : currentIndex + 1 };
    case 'ArrowUp':
      return { type: 'focus', index: currentIndex <= 0 ? last : currentIndex - 1 };
    case 'Home':
      return { type: 'focus', index: 0 };
    case 'End':
      return { type: 'focus', index: last };
    default:
      return null;
  }
}

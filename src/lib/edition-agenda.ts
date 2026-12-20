import type { Locale } from '../i18n/config';

/**
 * Make a localized agenda route for every real localized edition entry.
 * Session availability is intentionally not an input: an edition route must
 * still exist when there are no sessions in that locale.
 */
export function getEditionAgendaPaths<T extends { data: { locale: string } }>(
  editions: readonly T[],
  locale: Locale,
) {
  return editions.flatMap(({ data }) => {
    if (data.locale !== locale || !('entityId' in data) || typeof data.entityId !== 'string') {
      return [];
    }

    return [{
      params: { entityId: data.entityId },
      props: { locale },
    }];
  });
}

export function groupSessionsByStart<T extends { data: { startTime: string } }>(sessions: readonly T[]) {
  const groups = new Map<number, T[]>();
  for (const session of sessions) {
    const start = Date.parse(session.data.startTime);
    const group = groups.get(start) ?? [];
    group.push(session);
    groups.set(start, group);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([start, entries]) => ({ start, sessions: entries }));
}

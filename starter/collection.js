// Shared by the Pavlodar timeline and the independent starter.
export function decadeOf(entry) {
  return entry.year === null ? 'undated' : String(Math.floor(entry.year / 10) * 10);
}

function normalize(value) {
  return value.normalize('NFC').toLowerCase().replaceAll('ё', 'е').trim().replace(/\s+/g, ' ');
}

export function filterCollection(entries, { category = 'all', decade = 'all', query = '' } = {}) {
  const term = normalize(query);
  return entries.filter(
    (e) =>
      (category === 'all' || e.category === category) &&
      (decade === 'all' || decadeOf(e) === decade) &&
      (!term || normalize([e.title, e.summary, e.date, e.year].join(' ')).includes(term)),
  );
}

export function groupEntries(entries) {
  const groups = new Map();
  for (const entry of entries) {
    const key = decadeOf(entry);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  }
  return Array.from(groups, ([decade, entries]) => ({ decade, entries }));
}

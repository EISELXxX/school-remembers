const text = (s) => typeof s === 'string' && s.trim().length > 0;
const categories = ['event', 'person', 'exhibit'];
export function validateCatalog(c) {
  if (
    !c ||
    !['en', 'ru'].includes(c.defaultLanguage) ||
    !text(c.accent) ||
    !/^#[a-f0-9]{6}$/i.test(c.accent) ||
    !Array.isArray(c.entries) ||
    !c.entries.length
  )
    throw Error('Check defaultLanguage, accent and entries');
  const ids = new Set();
  for (const e of c.entries) {
    if (
      !text(e.id) ||
      !/^[a-z0-9-]+$/.test(e.id) ||
      ids.has(e.id) ||
      !categories.includes(e.category) ||
      !(e.year === null || (Number.isInteger(e.year) && e.year > 0 && e.year < 10000))
    )
      throw Error('Check id, category and year for ' + e.id);
    ids.add(e.id);
    for (const lang of ['en', 'ru']) {
      if (
        ![
          c.label?.[lang],
          c.name?.[lang],
          e.title?.[lang],
          e.summary?.[lang],
          e.source?.[lang],
        ].every(text)
      )
        throw Error('Missing ' + lang + ' text for ' + e.id);
    }
    if (
      e.media !== undefined &&
      (!text(e.media) || !/^media\/[a-z0-9_-]+\.(?:jpe?g|webp|png|pdf)$/i.test(e.media))
    )
      throw Error('Invalid media path for ' + e.id);
  }
  return c;
}

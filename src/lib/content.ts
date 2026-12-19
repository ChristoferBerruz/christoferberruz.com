import { getCollection, type CollectionEntry } from 'astro:content';

export async function listEntries<Section extends 'projects' | 'writing'>(section: Section) {
  const entries = await getCollection(section);
  return entries.sort((a, b) => entryTimestamp(b) - entryTimestamp(a));
}

function entryTimestamp(entry: CollectionEntry<'projects' | 'writing'>) {
  return entry.collection === 'projects' ? Date.UTC(entry.data.year, 0) : entry.data.date.getTime();
}

export function sitePath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
}

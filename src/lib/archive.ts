import { getCollection, type CollectionEntry } from 'astro:content';

export type ArchiveEntry = CollectionEntry<'archive'>;

/** The date an entry is ordered by: its exact date, or the stand-in for an approximate one. */
export function entryDate(entry: ArchiveEntry): Date | undefined {
  return entry.data.date ?? entry.data.sortDate;
}

/** Every archive entry, oldest first. Entries with no date at all go last. */
export async function getArchive(): Promise<ArchiveEntry[]> {
  const entries = await getCollection('archive');
  return entries.sort((a, b) => {
    const da = entryDate(a)?.getTime() ?? Infinity;
    const db = entryDate(b)?.getTime() ?? Infinity;
    return da - db || a.id.localeCompare(b.id);
  });
}

export function entryYear(entry: ArchiveEntry): string {
  const date = entryDate(entry);
  return date ? String(date.getUTCFullYear()) : 'Undated';
}

/** Every image in the archive, each paired with the event it came from. */
export async function getArchiveImages() {
  const entries = await getArchive();
  return entries.flatMap((entry) => entry.data.images.map((image) => ({ ...image, entry })));
}

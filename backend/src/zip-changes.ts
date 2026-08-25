import { Zip } from './zips/zip.entity';

export function getZipChanges(existing: Zip[], incoming: Zip[]) {
  const existingByZip = new Map(
    existing.map((zip) => [zip.zipCode, zip]),
  );

  const changes: Zip[] = [];
  let added = 0;
  let updated = 0;

  for (const zip of incoming) {
    const current = existingByZip.get(zip.zipCode);

    if (!current) {
      changes.push(zip);
      added++;
      continue;
    }

    const changed =
      current.city !== zip.city ||
      current.state !== zip.state ||
      current.latitude !== zip.latitude ||
      current.longitude !== zip.longitude;

    if (changed) {
      changes.push(zip);
      updated++;
    }
  }

  return {
    changes,
    added,
    updated,
    unchanged: incoming.length - added - updated,
  };
}
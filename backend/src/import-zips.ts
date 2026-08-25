import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { parse } from 'csv-parse/sync';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { getZipChanges } from './zip-changes';
import { Zip } from './zips/zip.entity';

type ZipCsvRow = {
  zip_code: string;
  city: string;
  state: string;
  latitude: string;
  longitude: string;
};

async function importZips() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const repository = app.get(DataSource).getRepository(Zip);

  try {
    const path = resolve(process.cwd(), '../data/take-home-zip-data.csv');
    const csv = await readFile(path, 'utf8');
    const rows = parse(csv, {
      columns: true,
      skip_empty_lines: true,
    }) as ZipCsvRow[];

    const seen = new Set<string>();
    const zips: Zip[] = [];

    for (const row of rows) {
      if (seen.has(row.zip_code)) {
        continue;
      }
      seen.add(row.zip_code);

      zips.push(
        repository.create({
          zipCode: row.zip_code,
          city: row.city,
          state: row.state,
          latitude: Number(row.latitude),
          longitude: Number(row.longitude),
        }),
      );
    }

    const existingZips = await repository.find();
    const result = getZipChanges(existingZips, zips);

    if (result.changes.length > 0) {
      await repository.save(result.changes);
    }

    console.log(`Added: ${result.added}`);
    console.log(`Updated: ${result.updated}`);
    console.log(`Unchanged: ${result.unchanged}`);
  } finally {
    await app.close();
  }
}

importZips().catch(console.error);
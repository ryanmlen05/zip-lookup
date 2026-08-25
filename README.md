# ZIP Lookup

A small signup application that looks up city and state from a US ZIP code.

The backend uses NestJS, TypeScript, PostgreSQL, and TypeORM. The frontend uses React and TypeScript.

## Setup

Requires Node.js 22, npm, and Docker.

### PostgreSQL

Start PostgreSQL with Docker:

```bash
docker compose up -d
```

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run import:zips
npm run start:dev
```

The API runs at `http://localhost:3000`.

The ZIP import reads `data/take-home-zip-data.csv` and loads the records into PostgreSQL.

### Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API

### `GET /zips/:zipCode`

Returns the city and state for a known ZIP code.

Example:

```bash
curl http://localhost:3000/zips/44867
```

```json
{
  "city": "Republic",
  "state": "OH"
}
```

ZIP+4 values are normalized to their first five digits, so `/zips/44867-1234` performs the same lookup.

Unknown ZIP codes return `404`. Invalid ZIP formats return `400`.

## Tests

From the `backend` directory:

```bash
npm test
npm run test:e2e
```

The unit tests cover the safe re-import comparison logic.

The end-to-end tests exercise the ZIP API through the real Nest application and PostgreSQL database, covering known ZIPs, ZIP+4 normalization, unknown ZIPs, and invalid input. PostgreSQL must be running and the ZIP data must be imported before running the end-to-end tests.

## Design Decisions

I chose TypeORM for database access because it integrates cleanly with NestJS's module and dependency injection model and provides straightforward entity and repository abstractions for this small relational service.

The ZIP dataset is loaded through an explicit `npm run import:zips` command rather than automatically at application startup. This keeps data ingestion separate from starting the API and makes imports intentional and repeatable.

For this take-home, TypeORM's `synchronize` option creates the database schema to keep local setup simple. In a production application, I would use database migrations instead.

The frontend validates ZIP input before making a request, while the backend also validates independently so the API does not depend on frontend validation. The API returns `400` for malformed ZIP input and reserves `404` for well-formed ZIP codes that are not present in the dataset.

ZIP codes are stored as strings and used as the primary key because they are identifiers rather than numeric values, which also preserves leading zeros. The supplied dataset contains duplicate ZIP codes, so the importer keeps the first occurrence to maintain one record per ZIP. In a production system, I would confirm with the data provider or product owner which city should be used when a ZIP code maps to multiple cities.

### Stretch Goal: Safe Re-import

I chose safe re-import because the prompt describes the ZIP dataset as being refreshed periodically, making repeatable data loading useful in the expected workflow.

Before writing, the importer compares the incoming ZIP data with the existing database records. New records are inserted, changed records are updated, and unchanged records are left alone. The import reports counts for added, updated, and unchanged records.

Rows missing from a later CSV are not automatically deleted because the requirements do not define absence from the file as a deletion.

## With More Time

I would use a dedicated test database so the end-to-end tests are isolated from local development data, and replace TypeORM schema synchronization with migrations. I would also make the frontend API URL configurable for environments outside local development.
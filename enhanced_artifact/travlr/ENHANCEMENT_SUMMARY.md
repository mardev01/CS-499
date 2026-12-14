# Travlr Getaways Final Enhancement

This folder combines the three CS 499 enhancement categories into one working version of Travlr. Generated folders such as `node_modules`, `.angular`, and `dist` are intentionally excluded and can be recreated from the package files.

## Software Design and Engineering

- Moved Angular trip retrieval into `TripDataService` and typed the results as `Trip[]`.
- Connected the service to the Express `/api/trips` endpoint instead of a duplicate static JSON file.
- Added a development proxy and kept filtering, loading, empty-result, and error states inside the listing workflow.
- Expanded service and component tests to cover HTTP parameters and user actions.

## Algorithms and Data Structures

- Added a recursive merge sort for price ordering with trip code as a deterministic tie-breaker.
- Preserved the original API order so the default view can be restored.
- Added an insertion-sort comparison implementation and tests showing both algorithms return the same order.
- Kept sorting non-mutating so the original trip array is protected.

## Databases

- Strengthened the Mongoose schema with data types, validation, normalization, timestamps, and a unique trip-code index.
- Added validated resort and price-range filters to `GET /api/trips`.
- Added a compound `{ resort, perPerson }` index matching the filtered database query.
- Used `findOne` for a single trip and returned consistent 400, 404, and 500 responses.
- Added model and controller tests, including error cases and validation of the existing seed data.

## Run and Test

The backend requires Node.js and a local MongoDB instance.

```text
npm install
npm test
npm run seed
npm start
```

In a second terminal, start the Angular administration interface:

```text
cd app_admin
npm install
npm test -- --watch=false --browsers=ChromeHeadless
npm start
```

The Express application runs at `http://localhost:3000`, and Angular runs at `http://localhost:4200` with `/api` requests proxied to Express.

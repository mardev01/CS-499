# Database Enhancement

This version strengthens the MongoDB and Mongoose portion of Travlr Getaways.

## Changes

- Added clearer required-field messages, trimming, length limits, and format validation to the trip schema.
- Stored `perPerson` as a number and rejected negative prices.
- Normalized trip codes to uppercase and added a unique database index.
- Added timestamps while removing the unused Mongoose version field.
- Updated the trip-code endpoint to use `findOne`, normalize its parameter, and return one object.
- Added consistent 400, 404, and 500 responses without exposing internal database errors.
- Added automated model tests for valid data, missing fields, invalid prices, invalid codes, and the unique index.
- Added validated `resort`, `minPrice`, and `maxPrice` query parameters to the trip collection endpoint.
- Added a compound resort-and-price index that matches the filtered query pattern.
- Added controller tests for valid filters, invalid ranges, missing records, and safe server errors.

## Testing

From the `travlr` folder, install dependencies and run:

```text
npm test
```

The model tests do not require a running MongoDB server because they use Mongoose document validation. To test the database connection and seed process, start MongoDB and run:

```text
npm run seed
npm start
```

Then verify the following requests in Postman or a browser:

```text
GET /api/trips
GET /api/trips?resort=Blue%20Lagoon%2C%204%20stars&minPrice=700&maxPrice=1300
GET /api/trips?minPrice=1300&maxPrice=700
GET /api/trips/GALR210214
GET /api/trips/DOES-NOT-EXIST
```

The reversed price range should return status 400, and the missing trip should return status 404.

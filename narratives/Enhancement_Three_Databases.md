# Enhancement Three: Databases

Marwan Alrifaie  
Southern New Hampshire University  
CS-499 Computer Science  
Professor Neil Kalinowski  
Nov 29, 2026

## Artifact Description

For the database category, I used the MongoDB and Mongoose portion of Travlr Getaways. The Express API uses a Mongoose model to store and retrieve trip records. The original model worked with the sample data, but most fields only had a required rule, the price was stored as text, and the collection endpoint could not filter the records.

I kept the database work in the same cumulative artifact because it shows how a database decision affects the API and the Angular interface. The user enters filter values in Angular, the service sends those values to Express, Mongoose builds the database query, and MongoDB returns the matching trips.

## What I Improved

I strengthened the trip schema with clearer validation messages, trimming, length limits, and trip-code format rules. The perPerson field is now a number and cannot be negative. Trip codes are normalized to uppercase and protected by a unique index. I also added timestamps so the database records when a trip is created or updated.

The collection endpoint now accepts resort, minimum-price, and maximum-price filters. The controller does not copy arbitrary request fields into the query. It creates a new filter using only the three supported values, validates the price format, and rejects a minimum price greater than the maximum. An exact resort match is combined with a numeric price range. I added a compound index on resort and perPerson because that matches the equality-and-range query used by the endpoint. The index can improve the matching query as the collection grows, although it also uses storage and adds maintenance work when records change.

I kept the earlier individual-trip improvement as well. The endpoint uses findOne because it expects one trip, normalizes the requested code, and returns clear 400, 404, and 500 responses. Unexpected database details are not returned to the client.

The backend now has 13 automated tests. They cover valid and invalid model data, normalization, negative prices, trip-code format, both indexes, every seed record, valid filters, malformed prices, reversed ranges, query construction, missing records, and safe database errors. The controller uses a small factory so its behavior can be tested with a replacement model without requiring a live database for every unit test.

## Course Outcome Coverage

This enhancement supports the outcome about using appropriate techniques and tools to create a useful computing solution. I used Mongoose schema validation, data types, unique and compound indexes, filtered queries, collation, and automated Node tests. The database improvement is connected to the API and the Angular page, so it provides a visible feature instead of only changing the schema.

It also supports the security outcome. Validation cannot replace authentication, but it reduces the chance of malformed data and unsafe query values reaching MongoDB. Building the query from allowed fields avoids treating the complete request as a database filter. The controller also returns a general server message instead of exposing internal error information.

My original plan included resort and price filtering, a compound index, and validation. The first database milestone focused mostly on the schema and read endpoints, which was narrower than planned. I used the final revision to add the missing filter workflow and compound index. I did not claim a measured performance increase from the three-record seed file. A production deployment should confirm the index with MongoDB explain plans and realistic data volume before treating it as a permanent optimization.

## Reflection

The main thing I learned is that a working schema is not automatically a strong schema. The original version could store the records, but it trusted every caller to send the right values. Moving rules into the model makes those expectations consistent wherever the model is used.

The hardest part was making the database, API, and Angular types agree. The price changed from text to a number, so the model, interface, tests, and comparison logic all had to be checked together. I also had to think about the order of a compound index. Resort is the equality field and price is the range field, so that order matches the endpoint's query pattern. Ultimatly, the final database enhancement is more complete than the milestone version because it protects data quality, supports a real search need, and tests the failure cases instead of only the successful path.

## References

MongoDB. (n.d.). Compound indexes. https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/

Mongoose. (n.d.-a). Indexes. https://mongoosejs.com/docs/production/indexes.html

Mongoose. (n.d.-b). Validation. https://mongoosejs.com/docs/validation.html

Node.js. (n.d.). Test runner. https://nodejs.org/api/test.html

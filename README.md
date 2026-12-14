# CS 499 Computer Science ePortfolio

Marwan Alrifaie · Southern New Hampshire University

I used Travlr Getaways for all three enhancements. The original application provides a baseline. The cumulative enhanced version combines the Angular interface, trip sorting, and MongoDB changes in one application.

## Portfolio

1. My [professional self-assessment](Professional_Self_Assessment.md) introduces the portfolio and reflects on my development as a computer scientist.
2. Watch the [CS 499 Code Review](https://youtu.be/SriBqiuUy7c) or read the [review overview](CODE_REVIEW_LINK.md).
3. [Enhancement One — Software Design and Engineering](narratives/Enhancement_One_Software_Design.md) explains how a typed Angular service retrieves trips from Express and how the interface handles loading, errors, and empty results.
4. [Enhancement Two — Algorithms and Data Structures](narratives/Enhancement_Two_Algorithms.md) explains how merge sort orders trips by price, breaks ties by trip code, and preserves the original array.
5. [Enhancement Three — Databases](narratives/Enhancement_Three_Databases.md) covers validation, unique trip codes, and a compound index for resort and price filters.
6. Compare the [original source](original_artifact/travlr) with the [cumulative enhanced source](enhanced_artifact/travlr).

## Install and test the enhanced application

Use Node.js with npm and Google Chrome for the browser tests. From the repository root, run the backend tests, then build and test Angular.

```sh
cd enhanced_artifact/travlr
npm ci
npm test
cd app_admin
npm ci
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

See the [test results](TEST_RESULTS.md), [enhancement summary](enhanced_artifact/travlr/ENHANCEMENT_SUMMARY.md), and [database notes](enhanced_artifact/travlr/DATABASE_ENHANCEMENT.md).

## Run locally

Start MongoDB. In a new terminal, open `enhanced_artifact/travlr`. The default database is `mongodb://127.0.0.1:27017/travlr`. Set `DB_HOST` to use a different database.

**Use a disposable database for sample data.** The optional `npm run seed` command deletes all existing trips before inserting the samples.

Run `npm start` in that terminal to start Express on port 3000. In another terminal, run `npm start` from `enhanced_artifact/travlr/app_admin`. Open [the Angular application](http://localhost:4200). Its development proxy forwards API requests to Express.

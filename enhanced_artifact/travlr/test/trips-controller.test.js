const test = require('node:test');
const assert = require('node:assert/strict');
const {
    buildTripFilter,
    createTripsController
} = require('../app_api/controllers/trips');

const createResponse = () => ({
    statusCode: undefined,
    body: undefined,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(body) {
        this.body = body;
        return this;
    }
});

const createListModel = (result, captured) => ({
    find(filter) {
        captured.filter = filter;
        return {
            collation(value) {
                captured.collation = value;
                return this;
            },
            sort(value) {
                captured.sort = value;
                return this;
            },
            lean() { return this; },
            exec() { return result; }
        };
    }
});

test('builds a whitelist filter for resort and numeric price range', () => {
    const result = buildTripFilter({
        resort: ' Blue Lagoon, 4 stars ',
        minPrice: '700',
        maxPrice: '1200.50',
        ignored: 'not-used'
    });

    assert.deepEqual(result.filter, {
        resort: 'Blue Lagoon, 4 stars',
        perPerson: { $gte: 700, $lte: 1200.5 }
    });
});

test('rejects malformed prices and reversed price ranges', () => {
    assert.match(buildTripFilter({ minPrice: '-1' }).error, /nonnegative number/);
    assert.match(buildTripFilter({ minPrice: '900', maxPrice: '500' }).error,
        /cannot be greater/);
});

test('queries with the validated filter, collation, and predictable sort', async () => {
    const captured = {};
    const expectedTrips = [{ code: 'DAWR210315' }];
    const controller = createTripsController(
        createListModel(Promise.resolve(expectedTrips), captured)
    );
    const response = createResponse();

    await controller.tripsList({
        query: { resort: 'Blue Lagoon, 4 stars', maxPrice: '1300' }
    }, response);

    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.body, expectedTrips);
    assert.deepEqual(captured.filter, {
        resort: 'Blue Lagoon, 4 stars',
        perPerson: { $lte: 1300 }
    });
    assert.deepEqual(captured.collation, { locale: 'en', strength: 2 });
    assert.deepEqual(captured.sort, { start: 1, code: 1 });
});

test('returns 400 without querying the database for invalid filters', async () => {
    const model = { find: () => assert.fail('database should not be queried') };
    const controller = createTripsController(model);
    const response = createResponse();

    await controller.tripsList({ query: { minPrice: 'not-a-price' } }, response);

    assert.equal(response.statusCode, 400);
    assert.match(response.body.message, /Minimum price/);
});

test('returns a general 500 message without exposing database details', async () => {
    const controller = createTripsController(
        createListModel(Promise.reject(new Error('private database detail')), {})
    );
    const response = createResponse();

    await controller.tripsList({ query: {} }, response);

    assert.equal(response.statusCode, 500);
    assert.deepEqual(response.body, { message: 'Unable to retrieve trips' });
});

test('normalizes a requested trip code and returns 404 when it is missing', async () => {
    let receivedFilter;
    const model = {
        findOne(filter) {
            receivedFilter = filter;
            return { lean() { return this; }, exec: async () => null };
        }
    };
    const controller = createTripsController(model);
    const response = createResponse();

    await controller.tripsFindByCode({ params: { tripCode: '  reef-404 ' } }, response);

    assert.deepEqual(receivedFilter, { code: 'REEF-404' });
    assert.equal(response.statusCode, 404);
    assert.deepEqual(response.body, { message: 'Trip not found' });
});

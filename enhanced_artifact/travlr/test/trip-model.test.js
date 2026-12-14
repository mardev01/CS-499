const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Trip = require('../app_api/models/travlr');

const validTrip = () => ({
    code: 'TEST-100',
    name: 'Test Reef',
    length: '4 nights / 5 days',
    start: '2027-06-15T08:00:00Z',
    resort: 'Test Bay, 4 stars',
    perPerson: '899.00',
    image: 'test-reef.jpg',
    description: 'A test trip used to verify the database model.'
});

test('accepts a valid trip and normalizes database values', async () => {
    const data = validTrip();
    data.code = '  test-100  ';

    const trip = new Trip(data);
    await trip.validate();

    assert.equal(trip.code, 'TEST-100');
    assert.equal(trip.perPerson, 899);
    assert.ok(trip.start instanceof Date);
});

test('rejects a trip when required fields are missing', async () => {
    const trip = new Trip({ code: 'TEST-101' });

    await assert.rejects(
        trip.validate(),
        (error) => {
            assert.ok(error.errors.name);
            assert.ok(error.errors.start);
            assert.ok(error.errors.perPerson);
            return true;
        }
    );
});

test('rejects a negative price', async () => {
    const data = validTrip();
    data.perPerson = -25;

    await assert.rejects(
        new Trip(data).validate(),
        /Price per person cannot be negative/
    );
});

test('rejects an invalid trip code', async () => {
    const data = validTrip();
    data.code = 'bad code!';

    await assert.rejects(
        new Trip(data).validate(),
        /Trip code may contain only letters, numbers, and hyphens/
    );
});

test('defines a unique database index for trip codes', () => {
    const codeIndex = Trip.schema.indexes().find(([fields]) => fields.code === 1);

    assert.ok(codeIndex);
    assert.equal(codeIndex[1].unique, true);
});

test('defines a compound index for resort and price filtering', () => {
    const filterIndex = Trip.schema.indexes().find(([fields]) =>
        fields.resort === 1 && fields.perPerson === 1
    );

    assert.ok(filterIndex);
    assert.equal(filterIndex[1].name, 'resort_price_filter');
    assert.deepEqual(filterIndex[1].collation, { locale: 'en', strength: 2 });
});

test('validates every trip in the seed data file', async () => {
    const seedPath = path.join(__dirname, '..', 'data', 'trips.json');
    const trips = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

    assert.ok(trips.length > 0);
    await Promise.all(trips.map((trip) => new Trip(trip).validate()));
});

const Trip = require('../models/travlr');

const PRICE_PATTERN = /^\d+(?:\.\d{1,2})?$/;

const parsePrice = (value, fieldName) => {
    if (value === undefined || value === '') {
        return { value: undefined };
    }

    const text = String(value).trim();
    if (!PRICE_PATTERN.test(text)) {
        return { error: `${fieldName} must be a nonnegative number with up to two decimal places` };
    }

    return { value: Number(text) };
};

const buildTripFilter = (query = {}) => {
    const filter = {};
    const resort = String(query.resort || '').trim();

    if (resort.length > 120) {
        return { error: 'Resort cannot exceed 120 characters' };
    }
    if (resort) {
        filter.resort = resort;
    }

    const minimum = parsePrice(query.minPrice, 'Minimum price');
    const maximum = parsePrice(query.maxPrice, 'Maximum price');
    if (minimum.error || maximum.error) {
        return { error: minimum.error || maximum.error };
    }
    if (minimum.value !== undefined && maximum.value !== undefined &&
        minimum.value > maximum.value) {
        return { error: 'Minimum price cannot be greater than maximum price' };
    }

    if (minimum.value !== undefined || maximum.value !== undefined) {
        filter.perPerson = {};
        if (minimum.value !== undefined) filter.perPerson.$gte = minimum.value;
        if (maximum.value !== undefined) filter.perPerson.$lte = maximum.value;
    }

    return { filter };
};

const createTripsController = (TripModel) => {
    const tripsList = async function (req, res) {
        const result = buildTripFilter(req.query);
        if (result.error) {
            return res.status(400).json({ message: result.error });
        }

        try {
            const trips = await TripModel.find(result.filter)
                .collation({ locale: 'en', strength: 2 })
                .sort({ start: 1, code: 1 })
                .lean()
                .exec();

            return res.status(200).json(trips);
        } catch (err) {
            return res.status(500).json({ message: 'Unable to retrieve trips' });
        }
    };

    const tripsFindByCode = async function (req, res) {
        const tripCode = String(req.params.tripCode || '').trim().toUpperCase();

        if (!tripCode) {
            return res.status(400).json({ message: 'Trip code is required' });
        }

        try {
            const trip = await TripModel.findOne({ code: tripCode }).lean().exec();

            if (!trip) {
                return res.status(404).json({ message: 'Trip not found' });
            }

            return res.status(200).json(trip);
        } catch (err) {
            return res.status(500).json({ message: 'Unable to retrieve trip' });
        }
    };

    return { tripsList, tripsFindByCode };
};

const controllers = createTripsController(Trip);

module.exports = {
    ...controllers,
    buildTripFilter,
    createTripsController
};

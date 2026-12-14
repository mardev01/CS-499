const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    code: {
        type: String,
        required: [true, 'Trip code is required'],
        trim: true,
        uppercase: true,
        minlength: [5, 'Trip code must contain at least 5 characters'],
        maxlength: [20, 'Trip code cannot exceed 20 characters'],
        match: [/^[A-Z0-9-]+$/, 'Trip code may contain only letters, numbers, and hyphens']
    },
    name: {
        type: String,
        required: [true, 'Trip name is required'],
        trim: true,
        maxlength: [100, 'Trip name cannot exceed 100 characters']
    },
    length: {
        type: String,
        required: [true, 'Trip length is required'],
        trim: true,
        maxlength: [50, 'Trip length cannot exceed 50 characters']
    },
    start: {
        type: Date,
        required: [true, 'Trip start date is required']
    },
    resort: {
        type: String,
        required: [true, 'Resort is required'],
        trim: true,
        maxlength: [120, 'Resort cannot exceed 120 characters']
    },
    perPerson: {
        type: Number,
        required: [true, 'Price per person is required'],
        min: [0, 'Price per person cannot be negative']
    },
    image: {
        type: String,
        required: [true, 'Trip image is required'],
        trim: true,
        maxlength: [255, 'Image path cannot exceed 255 characters']
    },
    description: {
        type: String,
        required: [true, 'Trip description is required'],
        trim: true,
        maxlength: [5000, 'Trip description cannot exceed 5000 characters']
    }
}, {
    timestamps: true,
    versionKey: false
});

// Trip codes are used by the API as stable identifiers, so duplicates are not allowed.
tripSchema.index({ code: 1 }, { unique: true, name: 'unique_trip_code' });

// The filtered trip endpoint matches a resort and then applies a price range.
// This compound index supports that query pattern while keeping the unique code
// index available for individual-trip lookups.
tripSchema.index(
    { resort: 1, perPerson: 1 },
    {
        name: 'resort_price_filter',
        collation: { locale: 'en', strength: 2 }
    }
);

module.exports = mongoose.model('trips', tripSchema, 'trips');

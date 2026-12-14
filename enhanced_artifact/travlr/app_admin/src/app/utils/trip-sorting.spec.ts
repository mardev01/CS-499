import { Trip } from '../../models/trip';
import {
  insertionSortTripsByPrice,
  mergeSortTripsByPrice
} from './trip-sorting';

describe('trip price sorting algorithms', () => {
  const trips: Trip[] = [
    { code: 'REEF-B', name: 'Reef B', length: '4 nights', start: '2027-01-01',
      resort: 'Blue Resort', perPerson: 799, image: 'reef2.jpg', description: 'Trip B' },
    { code: 'REEF-C', name: 'Reef C', length: '4 nights', start: '2027-02-01',
      resort: 'Coral Resort', perPerson: 1199, image: 'reef3.jpg', description: 'Trip C' },
    { code: 'REEF-A', name: 'Reef A', length: '4 nights', start: '2027-03-01',
      resort: 'Azure Resort', perPerson: 799, image: 'reef1.jpg', description: 'Trip A' }
  ];

  it('merge sorts low to high and uses code to break equal-price ties', () => {
    const sorted = mergeSortTripsByPrice(trips, 'lowToHigh');

    expect(sorted.map(trip => trip.code)).toEqual(['REEF-A', 'REEF-B', 'REEF-C']);
    expect(trips.map(trip => trip.code)).toEqual(['REEF-B', 'REEF-C', 'REEF-A']);
  });

  it('merge sorts high to low without reversing the code tie-breaker', () => {
    const sorted = mergeSortTripsByPrice(trips, 'highToLow');
    expect(sorted.map(trip => trip.code)).toEqual(['REEF-C', 'REEF-A', 'REEF-B']);
  });

  it('returns a new array for empty and one-item inputs', () => {
    const empty: Trip[] = [];
    expect(mergeSortTripsByPrice(empty, 'lowToHigh')).not.toBe(empty);
    expect(mergeSortTripsByPrice([trips[0]], 'lowToHigh')).toEqual([trips[0]]);
  });

  it('produces the same order as insertion sort', () => {
    const mergeCodes = mergeSortTripsByPrice(trips, 'lowToHigh').map(trip => trip.code);
    const insertionCodes = insertionSortTripsByPrice(trips, 'lowToHigh').map(trip => trip.code);
    expect(mergeCodes).toEqual(insertionCodes);
  });
});

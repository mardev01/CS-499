import { Trip } from '../../models/trip';

export type PriceSortDirection = 'lowToHigh' | 'highToLow';

const compareTrips = (
  first: Trip,
  second: Trip,
  direction: PriceSortDirection
): number => {
  const priceDifference = Number(first.perPerson) - Number(second.perPerson);
  if (priceDifference === 0) return first.code.localeCompare(second.code);
  return direction === 'lowToHigh' ? priceDifference : -priceDifference;
};

const merge = (
  left: Trip[],
  right: Trip[],
  direction: PriceSortDirection
): Trip[] => {
  const result: Trip[] = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (compareTrips(left[leftIndex], right[rightIndex], direction) <= 0) {
      result.push(left[leftIndex++]);
    } else {
      result.push(right[rightIndex++]);
    }
  }

  return result.concat(left.slice(leftIndex), right.slice(rightIndex));
};

export const mergeSortTripsByPrice = (
  trips: Trip[],
  direction: PriceSortDirection
): Trip[] => {
  if (trips.length < 2) return [...trips];

  const midpoint = Math.floor(trips.length / 2);
  const left = mergeSortTripsByPrice(trips.slice(0, midpoint), direction);
  const right = mergeSortTripsByPrice(trips.slice(midpoint), direction);
  return merge(left, right, direction);
};

// Kept as a comparison implementation for tests and algorithm analysis.
// The interface uses merge sort because its O(n log n) worst-case behavior is
// more predictable as the trip collection grows.
export const insertionSortTripsByPrice = (
  trips: Trip[],
  direction: PriceSortDirection
): Trip[] => {
  const result = [...trips];

  for (let current = 1; current < result.length; current++) {
    const trip = result[current];
    let previous = current - 1;

    while (previous >= 0 && compareTrips(result[previous], trip, direction) > 0) {
      result[previous + 1] = result[previous];
      previous--;
    }
    result[previous + 1] = trip;
  }

  return result;
};

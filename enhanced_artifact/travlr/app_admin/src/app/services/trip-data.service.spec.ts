import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { TripDataService } from './trip-data.service';
import { Trip } from '../../models/trip';

describe('TripDataService', () => {
  let service: TripDataService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(TripDataService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve the trip collection', () => {
    const trips: Trip[] = [{
      code: 'GALR210214', name: 'Gale Reef', length: '4 nights / 5 days',
      start: '2021-02-14T08:00:00Z', resort: 'Emerald Bay, 3 stars',
      perPerson: 799, image: 'reef1.jpg', description: 'Test trip'
    }];

    service.getTrips().subscribe(result => expect(result).toEqual(trips));

    const request = httpTestingController.expectOne('/api/trips');
    expect(request.request.method).toBe('GET');
    request.flush(trips);
  });

  it('adds only the selected database filters to the request', () => {
    service.getTrips({ resort: 'Blue Lagoon, 4 stars', minPrice: 700, maxPrice: 1300 })
      .subscribe();

    const request = httpTestingController.expectOne(req =>
      req.url === '/api/trips' &&
      req.params.get('resort') === 'Blue Lagoon, 4 stars' &&
      req.params.get('minPrice') === '700' &&
      req.params.get('maxPrice') === '1300'
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });
});

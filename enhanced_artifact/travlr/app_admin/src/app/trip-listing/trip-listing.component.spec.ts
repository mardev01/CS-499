import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { TripListingComponent } from './trip-listing.component';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../../models/trip';

describe('TripListingComponent', () => {
  let component: TripListingComponent;
  let fixture: ComponentFixture<TripListingComponent>;
  let service: jasmine.SpyObj<TripDataService>;
  const trips: Trip[] = [
    { code: 'REEF-B', name: 'Reef B', length: '4 nights', start: '2027-01-01',
      resort: 'Blue Resort', perPerson: 799, image: 'reef2.jpg', description: 'Trip B' },
    { code: 'REEF-C', name: 'Reef C', length: '4 nights', start: '2027-02-01',
      resort: 'Coral Resort', perPerson: 1199, image: 'reef3.jpg', description: 'Trip C' },
    { code: 'REEF-A', name: 'Reef A', length: '4 nights', start: '2027-03-01',
      resort: 'Azure Resort', perPerson: 799, image: 'reef1.jpg', description: 'Trip A' }
  ];

  beforeEach(async () => {
    service = jasmine.createSpyObj<TripDataService>('TripDataService', ['getTrips']);
    service.getTrips.and.returnValue(of(trips));

    await TestBed.configureTestingModule({
      imports: [TripListingComponent],
      providers: [{ provide: TripDataService, useValue: service }]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TripListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sorts the displayed collection and restores the API order', () => {
    component.sortTrips('lowToHigh');
    expect(component.trips.map(trip => trip.code)).toEqual(['REEF-A', 'REEF-B', 'REEF-C']);

    component.sortTrips('default');
    expect(component.trips.map(trip => trip.code)).toEqual(['REEF-B', 'REEF-C', 'REEF-A']);
  });

  it('sends the selected resort and price range to the data service', () => {
    component.selectedResort = 'Blue Resort';
    component.minPrice = 500;
    component.maxPrice = 900;
    component.applyFilters();

    expect(service.getTrips).toHaveBeenCalledWith({
      resort: 'Blue Resort', minPrice: 500, maxPrice: 900
    });
  });

  it('rejects an invalid price range before requesting the API', () => {
    const callsBefore = service.getTrips.calls.count();
    component.minPrice = 1000;
    component.maxPrice = 500;
    component.applyFilters();

    expect(service.getTrips.calls.count()).toBe(callsBefore);
    expect(component.errorMessage).toContain('Minimum price');
  });
});

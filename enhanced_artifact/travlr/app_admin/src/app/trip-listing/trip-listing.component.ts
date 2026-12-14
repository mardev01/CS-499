import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService, TripFilters } from '../services/trip-data.service';
import { Trip } from '../../models/trip';
import { mergeSortTripsByPrice } from '../utils/trip-sorting';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, TripCardComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  availableResorts: string[] = [];
  selectedResort = '';
  minPrice?: number;
  maxPrice?: number;
  sortOption = 'default';
  errorMessage = '';
  isLoading = false;
  private originalTrips: Trip[] = [];

  constructor(private readonly tripDataService: TripDataService) { }

  ngOnInit(): void {
    this.loadTrips({}, true);
  }

  applyFilters(): void {
    if (this.minPrice !== undefined && this.maxPrice !== undefined &&
        this.minPrice > this.maxPrice) {
      this.errorMessage = 'Minimum price cannot be greater than maximum price.';
      return;
    }

    this.loadTrips({
      resort: this.selectedResort || undefined,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice
    });
  }

  clearFilters(): void {
    this.selectedResort = '';
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.sortOption = 'default';
    this.loadTrips({}, true);
  }

  sortTrips(option: string): void {
    this.sortOption = option;
    if (option !== 'lowToHigh' && option !== 'highToLow') {
      this.trips = [...this.originalTrips];
      return;
    }

    this.trips = mergeSortTripsByPrice(this.originalTrips, option);
  }

  private loadTrips(filters: TripFilters, updateResorts = false): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.tripDataService.getTrips(filters).subscribe({
      next: (trips) => {
        this.originalTrips = [...trips];
        if (updateResorts) {
          this.availableResorts = [...new Set(trips.map(trip => trip.resort))].sort();
        }
        this.sortTrips(this.sortOption);
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load trip information. Please try again.';
        this.isLoading = false;
      }
    });
  }
}

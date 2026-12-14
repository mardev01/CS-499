import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private readonly tripsUrl = '/api/trips';

  constructor(private readonly http: HttpClient) { }

  getTrips(filters: TripFilters = {}): Observable<Trip[]> {
    let params = new HttpParams();
    if (filters.resort) params = params.set('resort', filters.resort);
    if (filters.minPrice !== undefined) params = params.set('minPrice', filters.minPrice);
    if (filters.maxPrice !== undefined) params = params.set('maxPrice', filters.maxPrice);

    return this.http.get<Trip[]>(this.tripsUrl, { params });
  }
}

export interface TripFilters {
  resort?: string;
  minPrice?: number;
  maxPrice?: number;
}

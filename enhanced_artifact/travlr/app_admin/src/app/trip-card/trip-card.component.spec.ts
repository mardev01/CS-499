import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripCardComponent } from './trip-card.component';
import { Trip } from '../../models/trip';

describe('TripCardComponent', () => {
  let component: TripCardComponent;
  let fixture: ComponentFixture<TripCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;
    component.trip = {
      code: 'TEST-100', name: 'Test Reef', length: '4 nights',
      start: '2027-01-01', resort: 'Test Resort', perPerson: 899,
      image: 'reef1.jpg', description: 'Test description'
    } satisfies Trip;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the provided trip information', () => {
    const card = fixture.nativeElement as HTMLElement;
    expect(card.querySelector('h3')?.textContent).toContain('Test Reef');
    expect(card.textContent).toContain('Test Resort');
    expect(card.querySelector('img')?.getAttribute('alt')).toBe('Test Reef');
  });
});

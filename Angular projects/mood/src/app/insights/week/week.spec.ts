import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeekComponent } from './week';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('WeekComponent', () => {
  let component: WeekComponent;
  let fixture: ComponentFixture<WeekComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, WeekComponent, HttpClientTestingModule],
      providers: [
        provideRouter([]),
        {
          provide: Router,
          useValue: jasmine.createSpyObj('Router', ['navigate'])
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WeekComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty weekEntries initially', () => {
    expect(component.weekEntries.length).toBe(0);
  });

  it('should have correct mood factors', () => {
    expect(component.moodFactors.length).toBe(4);
    expect(component.moodFactors[0].factor).toBe('Exercise');
    expect(component.moodFactors[0].impact).toContain('75%');
  });

  it('should return average mood as Okay when no entries', () => {
    expect(component.getAverageMood()).toBe('Okay');
  });

  it('should return average mood percentage as 0 when no entries', () => {
    expect(component.getAverageMoodPercentage()).toBe(0);
  });

  it('should calculate total activities as 0 when no entries', () => {
    expect(component.getTotalActivities()).toBe(0);
  });

  it('should navigate to month view', () => {
    const router = TestBed.inject(Router);
    component.navigateTo('month');
    expect(router.navigate).toHaveBeenCalledWith(['/insights/month']);
  });

  it('should navigate to year view', () => {
    const router = TestBed.inject(Router);
    component.navigateTo('year');
    expect(router.navigate).toHaveBeenCalledWith(['/insights/year']);
  });

  it('should fetch week insights and update data on successful API call', () => {
    const mockResponse = {
      startDate: '2023-07-01T00:00:00Z',
      endDate: '2023-07-07T00:00:00Z',
      entries: [
        { id: 1, userId: 1, entryDate: '2023-07-01T00:00:00Z', mood: 'Good', activities: ['Exercise'], note: 'Felt good' },
        { id: 2, userId: 1, entryDate: '2023-07-02T00:00:00Z', mood: 'Okay', activities: ['Work'], note: 'Busy day' }
      ],
      totalEntries: 2
    };

    component.fetchWeekInsights();

    const req = httpMock.expectOne('http://localhost:5000/api/Week');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(component.weekEntries.length).toBe(2);
    expect(component.moodDistribution.find(m => m.mood === 'Good')?.percentage).toBeGreaterThan(0);
    expect(component.loading).toBeFalse();
    expect(component.errorMessage).toBe('');
  });

  it('should handle error when API call fails', () => {
    component.fetchWeekInsights();

    const req = httpMock.expectOne('http://localhost:5000/api/Week');
    expect(req.request.method).toBe('GET');
    req.error(new ErrorEvent('Network error'));

    expect(component.weekEntries.length).toBe(0);
    expect(component.loading).toBeFalse();
    expect(component.errorMessage).toBe('Failed to load week insights.');
  });
});

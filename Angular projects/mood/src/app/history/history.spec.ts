import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { HistoryComponent } from './history';
import { CommonModule } from '@angular/common'; // Required for DatePipe

describe('HistoryComponent', () => {
  let component: HistoryComponent;
  let fixture: ComponentFixture<HistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, HistoryComponent], // Import standalone component
      providers: [
        provideRouter([]),
        {
          provide: Router,
          useValue: jasmine.createSpyObj('Router', ['navigate'])
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have mock history data', () => {
    expect(component.mockHistory.length).toBe(2);
    expect(component.mockHistory[0].mood).toBe('Good');
    expect(component.mockHistory[1].mood).toBe('Okay');
  });

  it('should generate calendar days', () => {
    expect(component.days.length).toBeGreaterThan(0);
  });

  it('should select a date', () => {
    const testDate = new Date();
    component.selectDate(testDate);
    expect(component.selectedDate).toEqual(testDate);
  });

  it('should get entry for existing date', () => {
    const entry = component.getEntryForDate(new Date('2025-06-25'));
    expect(entry.mood).toBe('Good');
  });

  it('should get default entry for non-existing date', () => {
    const entry = component.getEntryForDate(new Date('2025-06-26'));
    expect(entry.mood).toBe('No data');
    expect(entry.note).toBe('No note available');
  });

  it('should identify today correctly', () => {
    const today = new Date('2025-06-26'); // Current date
    expect(component.isToday(today)).toBeTrue();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    expect(component.isToday(yesterday)).toBeFalse();
  });

  it('should navigate to main route', () => {
    const router = TestBed.inject(Router);
    component.navigateTo('main');
    expect(router.navigate).toHaveBeenCalledWith(['/main']);
  });

  it('should navigate to insights route', () => {
    const router = TestBed.inject(Router);
    component.navigateTo('insights');
    expect(router.navigate).toHaveBeenCalledWith(['/insights']);
  });

  it('should navigate to settings route', () => {
    const router = TestBed.inject(Router);
    component.navigateTo('settings');
    expect(router.navigate).toHaveBeenCalledWith(['/settings']);
  });
});
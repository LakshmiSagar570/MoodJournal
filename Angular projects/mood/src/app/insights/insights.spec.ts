import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsightsComponent } from './insights';
import { CommonModule } from '@angular/common';
import { WeekComponent } from './week/week';
import { MonthComponent } from './month/month';
import { YearComponent } from './year/year';

describe('InsightsComponent', () => {
  let component: InsightsComponent;
  let fixture: ComponentFixture<InsightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, WeekComponent, MonthComponent, YearComponent, InsightsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with week view', () => {
    expect(component.selectedView).toBe('week');
  });

  it('should update selected view on navigateTo', () => {
    component.navigateTo('month');
    expect(component.selectedView).toBe('month');
    component.navigateTo('year');
    expect(component.selectedView).toBe('year');
  });

  it('should render the correct view', () => {
    component.navigateTo('week');
    fixture.detectChanges();
    const weekElement = fixture.nativeElement.querySelector('app-week');
    expect(weekElement).toBeTruthy();

    component.navigateTo('month');
    fixture.detectChanges();
    const monthElement = fixture.nativeElement.querySelector('app-month');
    expect(monthElement).toBeTruthy();

    component.navigateTo('year');
    fixture.detectChanges();
    const yearElement = fixture.nativeElement.querySelector('app-year');
    expect(yearElement).toBeTruthy();
  });
});
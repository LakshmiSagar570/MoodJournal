import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpinWheel } from './spin-wheel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

describe('SpinWheel', () => {
  let component: SpinWheel;
  let fixture: ComponentFixture<SpinWheel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpinWheel, CommonModule, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SpinWheel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update segments based on input', () => {
    component.sectorCount = 3;
    component.activitiesInput = 'Run, Eat, Sleep, Extra';
    component.updateSegments();
    expect(component.segments.length).toBe(3);
    expect(component.segments).toEqual(['Run', 'Eat', 'Sleep']);
  });

  it('should spin and set result with valid sectors', () => {
    component.sectorCount = 4;
    component.activitiesInput = 'Run, Eat, Sleep, Jump';
    component.updateSegments();
    component.spinWheel();
    expect(component.isSpinning).toBeTrue();
    setTimeout(() => {
      expect(component.result).toBeDefined();
      expect(component.segments).toContain(component.result);
      expect(component.isSpinning).toBeFalse();
    }, 2000);
  });

  it('should disable spin with invalid sector count', () => {
    component.sectorCount = 0;
    component.activitiesInput = 'Run, Eat';
    component.updateSegments();
    component.spinWheel();
    expect(component.isSpinning).toBeFalse();
    expect(component.result).toBe('');
  });

  it('should assign colors to segments', () => {
    component.sectorCount = 4;
    component.activitiesInput = 'Run, Eat, Sleep, Jump';
    component.updateSegments();
    fixture.detectChanges();
    const segments = fixture.nativeElement.querySelectorAll('.segment');
    expect(segments.length).toBe(4);
    expect(window.getComputedStyle(segments[0]).backgroundColor).not.toBe('rgba(0, 0, 0, 0)'); // Ensure color is applied
  });
});
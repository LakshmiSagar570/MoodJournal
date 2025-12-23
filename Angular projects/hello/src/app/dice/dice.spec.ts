import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiceComponent } from './dice';
import { CommonModule } from '@angular/common';

describe('DiceComponent', () => {
  let component: DiceComponent;
  let fixture: ComponentFixture<DiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, DiceComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should roll dice and update result', () => {
    spyOn(Math, 'random').and.returnValue(0.4); // Simulate a roll resulting in 3
    component.rollDice();
    expect(component.result).toBe(3); // 0.4 * 6 + 1 = 3
  });
});
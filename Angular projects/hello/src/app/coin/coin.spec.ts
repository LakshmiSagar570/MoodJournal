import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CoinComponent } from './coin';
import { CommonModule } from '@angular/common';

describe('CoinComponent', () => {
  let component: CoinComponent;
  let fixture: ComponentFixture<CoinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, CoinComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CoinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should flip coin and update counts for heads', (done) => {
    spyOn(Math, 'random').and.returnValue(0.4);
    component.flipCoin();
    setTimeout(() => {
      expect(component.result).toBe('HEADS');
      expect(component.headsCount).toBe(1);
      expect(component.tailsCount).toBe(0);
      expect(component.totalFlips).toBe(1);
      expect(component.isFlipping).toBeFalse();
      done();
    }, 1200); // Match new animation duration
  });

  it('should flip coin and update counts for tails', (done) => {
    spyOn(Math, 'random').and.returnValue(0.6);
    component.flipCoin();
    setTimeout(() => {
      expect(component.result).toBe('TAILS');
      expect(component.headsCount).toBe(0);
      expect(component.tailsCount).toBe(1);
      expect(component.totalFlips).toBe(1);
      expect(component.isFlipping).toBeFalse();
      done();
    }, 1200); // Match new animation duration
  });

  it('should not allow flipping while already flipping', () => {
    component.isFlipping = true;
    spyOn(Math, 'random');
    component.flipCoin();
    expect(Math.random).not.toHaveBeenCalled();
  });
});
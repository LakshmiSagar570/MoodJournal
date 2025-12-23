// card.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card';
import { CommonModule } from '@angular/common';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, CardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should draw card and display result on init', () => {
    expect(component.cardResult).toBeDefined();
    fixture.detectChanges();
    const cardElement = fixture.nativeElement.querySelector('.card p');
    const resultElement = fixture.nativeElement.querySelector('.result');
    expect(cardElement.textContent).toContain(component.cardResult?.rank);
    expect(resultElement.textContent).toContain('You drew');
  });

  it('should update card and result on button click', () => {
    spyOn(Math, 'random').and.returnValues(0.2, 0.2); // Simulate different card
    component.drawCard();
    fixture.detectChanges();
    const cardElement = fixture.nativeElement.querySelector('.card p');
    const resultElement = fixture.nativeElement.querySelector('.result');
    expect(cardElement.textContent).toContain(component.cardResult?.rank);
    expect(resultElement.textContent).toContain('You drew');
  });
});
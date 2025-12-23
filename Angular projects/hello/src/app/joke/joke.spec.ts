import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JokeTeller } from './joke';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

describe('JokeTeller', () => {
  let component: JokeTeller;
  let fixture: ComponentFixture<JokeTeller>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JokeTeller, CommonModule, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(JokeTeller);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should generate a joke with question', () => {
    component.generateJoke();
    expect(component.question).toBeDefined();
    expect(component.jokes.some(j => j.question === component.question)).toBeTrue();
  });

  it('should reveal answer', () => {
    component.generateJoke();
    component.revealAnswer();
    expect(component.showAnswer).toBeTrue();
    expect(component.answer).toBeDefined();
  });
});
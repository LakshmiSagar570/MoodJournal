import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Random } from './random';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

describe('Random', () => {
  let component: Random;
  let fixture: ComponentFixture<Random>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Random, CommonModule, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Random);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
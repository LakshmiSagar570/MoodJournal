import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Number } from './number';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

describe('Number', () => {
  let component: Number;
  let fixture: ComponentFixture<Number>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Number, CommonModule, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Number);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
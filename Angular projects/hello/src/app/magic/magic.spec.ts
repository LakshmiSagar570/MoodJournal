import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Magic } from './magic';
import { CommonModule } from '@angular/common';

describe('Magic', () => {
  let component: Magic;
  let fixture: ComponentFixture<Magic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Magic, CommonModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Magic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
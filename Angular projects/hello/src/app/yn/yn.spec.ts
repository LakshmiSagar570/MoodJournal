import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Yn } from './yn';
import { CommonModule } from '@angular/common';

describe('Yn', () => {
  let component: Yn;
  let fixture: ComponentFixture<Yn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yn, CommonModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Yn);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
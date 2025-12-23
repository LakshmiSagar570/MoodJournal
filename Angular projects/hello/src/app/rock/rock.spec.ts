import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Rock } from './rock';
import { CommonModule } from '@angular/common';

describe('Rock', () => {
  let component: Rock;
  let fixture: ComponentFixture<Rock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rock, CommonModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
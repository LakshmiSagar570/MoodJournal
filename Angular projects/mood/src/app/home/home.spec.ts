import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';
import { RouterModule } from '@angular/router';
import { NgClass } from '@angular/common';
describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home, RouterModule]
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle visibility state', () => {
    const initialState = component.isVisible();
    component.toggleState();
    expect(component.isVisible()).not.toBe(initialState);
  });
});
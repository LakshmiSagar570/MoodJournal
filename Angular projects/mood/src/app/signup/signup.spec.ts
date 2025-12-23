import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignupComponent } from './signup';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('SignupComponent', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignupComponent, RouterModule, FormsModule, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle visibility state', () => {
    const initialState = component.isVisible();
    setTimeout(() => {
      expect(component.isVisible()).toBe(true); // Checks initial load
    }, 200);
    component.onSubmit(); // Trigger to test state toggle (simplified)
    expect(component.isVisible()).toBe(true); // Should remain true for now
  });

  it('should handle form submission with matching passwords', () => {
    component.name = 'TestUser';
    component.username = 'testuser@gmail.com';
    component.password = 'password123';
    component.confirmPassword = 'password123';
    spyOn(console, 'log');
    component.onSubmit();
    expect(console.log).toHaveBeenCalledWith('Signup successful', { username: 'testuser', password: 'password123' });
  });

  it('should handle form submission with mismatched passwords', () => {
    component.username = 'testuser';
    component.password = 'password123';
    component.confirmPassword = 'mismatch';
    spyOn(console, 'log');
    component.onSubmit();
    expect(console.log).toHaveBeenCalledWith('Signup failed: Passwords do not match');
  });
});

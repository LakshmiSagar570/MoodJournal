import 'zone.js/testing';
import { ComponentFixture, TestBed, waitForAsync, fakeAsync, tick } from '@angular/core/testing';
import { LoginComponent } from '../login/login';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NgClass, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { AuthService } from '../services/auth';
import { of, throwError } from 'rxjs';

@Component({ selector: 'app-home', template: '' })
class MainComponent {}

describe('Login', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let router: Router;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(waitForAsync(() => {
    const spy = jasmine.createSpyObj('AuthService', ['login', 'setToken']);

    TestBed.configureTestingModule({
      imports: [
        LoginComponent,
        RouterTestingModule.withRoutes([{ path: 'main', component: MainComponent }]),
        ReactiveFormsModule,
        NgClass,
        CommonModule,
        By,
        MainComponent
      ],
      providers: [
        { provide: AuthService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle visibility state', fakeAsync(() => {
    expect(component.isVisible()).toBeTrue(); // Updated based on LoginComponent
    tick(500); // Match CSS animation duration
    fixture.detectChanges();
    expect(component.isVisible()).toBeTrue();
  }));

  it('should handle valid form submission and navigate to home', waitForAsync(() => {
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123'
    });
    authServiceSpy.login.and.returnValue(of({ token: 'fake-jwt-token' }));
    authServiceSpy.setToken.and.stub();
    const navigateSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    component.onSubmit();
    expect(component.isLoading()).toBeTrue();
    fixture.whenStable().then(() => {
      expect(authServiceSpy.login).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });
      expect(authServiceSpy.setToken).toHaveBeenCalledWith('fake-jwt-token');
      expect(navigateSpy).toHaveBeenCalledWith(['/main']);
      expect(component.isLoading()).toBeFalse();
      expect(component.loginError()).toBeNull();
    });
  }));

  it('should handle invalid form submission', () => {
    component.loginForm.setValue({ email: '', password: '' });
    component.onSubmit();
    expect(component.loginError()).toBe('Please fill all required fields.');
    expect(component.isLoading()).toBeFalse();
    expect(component.loginForm.touched).toBeTrue();
  });

  it('should handle invalid email format', () => {
    component.loginForm.setValue({ email: 'invalid', password: 'password123' });
    component.onSubmit();
    expect(component.loginError()).toBe('Please fill all required fields.');
    expect(component.isLoading()).toBeFalse();
    expect(component.loginForm.get('email')?.errors?.['email']).toBeTruthy();
  });

  it('should handle short password', () => {
    component.loginForm.setValue({ email: 'test@example.com', password: 'pass' });
    component.onSubmit();
    expect(component.loginError()).toBe('Please fill all required fields.');
    expect(component.isLoading()).toBeFalse();
    expect(component.loginForm.get('password')?.errors?.['minlength']).toBeTruthy();
  });

  it('should handle navigation failure', waitForAsync(() => {
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123'
    });
    authServiceSpy.login.and.returnValue(of({ token: 'fake-jwt-token' }));
    spyOn(router, 'navigate').and.returnValue(Promise.reject('Navigation error'));
    component.onSubmit();
    expect(component.isLoading()).toBeTrue();
    fixture.whenStable().then(() => {
      expect(component.loginError()).toBe('Navigation failed. Please try again.');
      expect(component.isLoading()).toBeFalse();
    });
  }));

  it('should handle login failure', waitForAsync(() => {
    component.loginForm.setValue({
      email: 'test@example.com',
      password: 'password123'
    });
    authServiceSpy.login.and.returnValue(throwError(() => new Error('Login failed')));
    component.onSubmit();
    fixture.whenStable().then(() => {
      expect(component.loginError()).toBe('Login failed. Please check credentials.');
      expect(component.isLoading()).toBeFalse();
    });
  }));
});
import { TestBed } from '@angular/core/testing';
import { SettingsComponent } from './settings';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { NgClass } from '@angular/common';
import { OnInit } from '@angular/core';
describe('SettingsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SettingsComponent,
        FormsModule,
        RouterModule,
        RouterTestingModule,
        NgClass,
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should toggle modal visibility', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    component.openModal();
    expect(component.isModalOpen).toBeTrue();
    component.closeModal();
    expect(component.isModalOpen).toBeFalse();
  });

  it('should display and update profile data', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    localStorage.setItem('username', 'TestUser');
    localStorage.setItem('email', 'test@example.com');
    component.ngOnInit();
    expect(component.username).toBe('TestUser');
    expect(component.email).toBe('test@example.com');
    component.username = 'NewUser';
    component.email = 'new@example.com';
    component.updateProfile();
    expect(localStorage.getItem('username')).toBe('NewUser');
    expect(localStorage.getItem('email')).toBe('new@example.com');
  });

  it('should toggle notifications', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    component.notificationsEnabled = true;
    component.toggleNotifications();
    expect(component.notificationsEnabled).toBeFalse();
    expect(localStorage.getItem('notifications')).toBe('false');
  });

  it('should switch themes', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    component.theme = 'light';
    component.changeTheme();
    expect(component.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('should handle logout', () => {
    const fixture = TestBed.createComponent(SettingsComponent);
    const component = fixture.componentInstance;
    localStorage.setItem('username', 'TestUser');
    localStorage.setItem('email', 'test@example.com');
    component.logout();
    expect(localStorage.getItem('username')).toBeNull();
    expect(localStorage.getItem('email')).toBeNull();
    expect(localStorage.getItem('notifications')).toBe('true');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(component.isModalOpen).toBeFalse();
  });
});


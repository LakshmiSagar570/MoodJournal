import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.css']
})
export class SettingsComponent implements OnInit {
  isModalOpen: boolean = true; // Always true so modal appears

  username: string = 'JohnDoe';
  email: string = 'john@example.com';
  notificationsEnabled: boolean = true;
  theme: 'light' | 'dark' = 'light';
  loading: boolean = false;
  errorMessage: string = '';

  ngOnInit() {
    this.username = localStorage.getItem('username') || 'JohnDoe';
    this.email = localStorage.getItem('email') || 'john@example.com';
    this.notificationsEnabled = localStorage.getItem('notifications') === 'false' ? false : true;
    this.theme = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    document.body.className = this.theme;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  openModal() {
    this.isModalOpen = true;
  }

  updateProfile() {
    this.loading = true;
    this.errorMessage = '';
    localStorage.setItem('username', this.username);
    localStorage.setItem('email', this.email);
    // On success, show UI notification
    // On error, set errorMessage
    this.loading = false;
  }

  toggleNotifications() {
    this.notificationsEnabled = !this.notificationsEnabled;
    localStorage.setItem('notifications', this.notificationsEnabled.toString());
    // Replace alert with UI notification
    // Call backend or service to update notification preference
  }

  changeTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    document.body.className = this.theme;
    this.persistThemePreference();
  }

  persistThemePreference() {
    localStorage.setItem('theme', this.theme);
  }

  logout() {
    this.isModalOpen = false;
    // Navigate to logout route to perform logout and redirect
    window.location.href = '/logout';
  }
}

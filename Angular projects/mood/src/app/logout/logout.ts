import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  template: `<p>Logging out...</p>`,
})
export class LogoutComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    // Clear user session and local storage
    localStorage.clear();
    // Redirect to login page
    this.router.navigate(['/login']);
  }
}

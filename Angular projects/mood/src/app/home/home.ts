import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, NgClass],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  isVisible = signal(false);

  ngOnInit() {
    // Simulate initial load to show elements
    setTimeout(() => this.isVisible.set(true), 100);
  }

  toggleState() {
    this.isVisible.set(!this.isVisible());
  }
}
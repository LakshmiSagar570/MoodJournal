import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-spin-wheel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './spin-wheel.html',
  styleUrl: './spin-wheel.css'
})
export class SpinWheel {
  sectorCount: number = 4; // Default number of sectors
  activitiesInput: string = ''; // Comma-separated activities
  segments: string[] = []; // Dynamically generated segments
  result: string = '';
  isSpinning: boolean = false;
  rotation: number = 0;

  updateSegments() {
    const activities = this.activitiesInput.split(',').map(activity => activity.trim()).filter(activity => activity.length > 0);
    this.segments = activities.length >= this.sectorCount ? activities.slice(0, this.sectorCount) : [...activities, ...Array(this.sectorCount - activities.length).fill('Empty')];
  }

  spinWheel() {
    if (this.isSpinning || this.segments.length !== this.sectorCount || this.sectorCount < 1) return;
    this.isSpinning = true;
    this.rotation = Math.floor(Math.random() * 360) + 1080; // 3 spins + random offset

    setTimeout(() => {
      const anglePerSector = 360 / this.sectorCount;
      const finalAngle = (this.rotation % 360 + 360) % 360; // Normalize angle
      const sectorIndex = Math.floor((360 - finalAngle + anglePerSector / 2) / anglePerSector) % this.sectorCount;
      this.result = this.segments[sectorIndex];
      this.isSpinning = false;
    }, 2000); // Match animation duration
  }
}
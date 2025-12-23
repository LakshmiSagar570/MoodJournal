import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeekComponent } from './week/week';
import { MonthComponent } from './month/month';
import { YearComponent } from './year/year';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-insights',
  standalone: true,
  imports: [CommonModule, WeekComponent, MonthComponent, YearComponent, RouterModule],
  templateUrl: './insights.html',
  styleUrls: ['./insights.css']
})
export class InsightsComponent {
  selectedView: string = 'week';

  constructor(private router: Router) {}

  navigateTo(view: string) {
    if (view === 'main' || view === 'history' || view === 'insights') {
      this.router.navigate([`/${view}`]);
    } else {
      this.selectedView = view;
    }
  }
}
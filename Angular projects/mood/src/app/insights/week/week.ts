import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface MoodDistribution {
  mood: string;
  percentage: number;
  emoji: string;
  color: string;
}

type MoodMapping = {
  [key: number]: string;
};

@Component({
  selector: 'app-week',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './week.html',
  styleUrls: ['./week.css']
})
export class WeekComponent implements OnInit {
  moodDistribution: MoodDistribution[] = [];

  moodFactors = [
    { factor: 'Exercise', icon: '🏃‍♂️', impact: 'Increases mood by 75% on average', bulletColor: '#22c55e' },
    { factor: 'Good Sleep', icon: '💤', impact: 'Improves mood by 60% on average', bulletColor: '#22c55e' },
    { factor: 'Work', icon: '💼', impact: 'Varies mood by ±20%', bulletColor: '#facc15' },
    { factor: 'Social', icon: '👥', impact: 'Boosts mood by 45% on average', bulletColor: '#22c55e' }
  ];

  moodMap: { [key: string]: { value: number; emoji: string } } = {
    'Awful': { value: 1, emoji: '😣' },
    'Down': { value: 2, emoji: '🙁' },
    'Okay': { value: 3, emoji: '😐' },
    'Good': { value: 4, emoji: '😊' },
    'Amazing': { value: 5, emoji: '😎' }
  };

  weekEntries: any[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {
    this.fetchWeekInsights();
  }

  getAverageMood(): string {
    if (this.weekEntries.length === 0) return 'Okay';
    const total = this.weekEntries.reduce((sum, entry) => sum + (this.moodMap[entry.mood]?.value || 3), 0);
    const avg = total / this.weekEntries.length;
    let closest = 'Okay';
    let minDiff = Infinity;
    for (const mood in this.moodMap) {
      const diff = Math.abs(this.moodMap[mood].value - avg);
      if (diff < minDiff) {
        minDiff = diff;
        closest = mood;
      }
    }
    return closest;
  }

  getAverageMoodPercentage(): number {
    if (this.weekEntries.length === 0) return 0;
    const total = this.weekEntries.reduce((sum, entry) => sum + (this.moodMap[entry.mood]?.value || 3), 0);
    const avg = total / this.weekEntries.length;
    return Math.round((avg / 5) * 100);
  }

  getTotalActivities(): number {
    return this.weekEntries.reduce((total, entry) => total + (entry.activities ? entry.activities.length : 0), 0);
  }

  navigateTo(period: string) {
    this.router.navigate(['/insights/' + period]);
  }

  fetchWeekInsights() {
    this.loading = true;
    this.errorMessage = '';
    this.http.get('http://localhost:5000/api/Week').subscribe({
      next: (response: any) => {
        this.weekEntries = response.entries || [];
        this.calculateMoodDistribution();
        this.loading = false;
      },
      error: (error: any) => {
        this.loading = false;
        this.errorMessage = 'Failed to load week insights.';
      }
    });
  }

  private calculateMoodDistribution() {
    const moodCounts: { [key: string]: number } = {};
    this.weekEntries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });
    this.moodDistribution = Object.keys(moodCounts).map(mood => {
      const percentage = (moodCounts[mood] / this.weekEntries.length) * 100;
      return {
        mood,
        percentage,
        emoji: this.moodMap[mood]?.emoji || '',
        color: this.getMoodColor(mood)
      };
    });
  }

  private getMoodColor(mood: string): string {
    const colors: { [key: string]: string } = {
      'Awful': '#ff6b6b',
      'Down': '#ffa726',
      'Okay': '#fff176',
      'Good': '#66bb6a',
      'Amazing': '#42a5f5'
    };
    return colors[mood] || '#ccc';
  }
}
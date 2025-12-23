import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MoodService, ChartData } from '../../services/mood-entry.service';
import { Subscription } from 'rxjs';
import Chart from 'chart.js/auto';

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
  selector: 'app-month',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './month.html',
  styleUrls: ['./month.css']
})
export class MonthComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('moodChart') moodChart!: ElementRef<HTMLCanvasElement>;
  private chartInstance: Chart | null = null;
  private dataSubscription: Subscription | null = null;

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

  constructor(private router: Router, private moodService: MoodService) {}

  ngOnInit() {
    this.fetchMoodStats();
  }

  ngAfterViewInit() {
    // Chart is initialized when data is fetched
  }

  ngOnDestroy() {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }
  }

  public fetchMoodStats() {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }

    this.dataSubscription = this.moodService.getMonthlyChartData().subscribe({
      next: (data: ChartData[]) => {
        this.processChartData(data);
      },
      error: (error) => {
        console.error('Error fetching mood stats:', error);
      }
    });
  }

  private processChartData(data: ChartData[]) {
    const labels = data.map(d => d.label);
    const values = data.map(d => d.value);

    if (this.chartInstance) {
      this.chartInstance.data.labels = labels;
      this.chartInstance.data.datasets[0].data = values;
      this.chartInstance.update();
    } else {
      this.initChart(labels, values);
    }
  }

  private initChart(labels: string[], values: number[]) {
    if (!this.moodChart || !this.moodChart.nativeElement) {
      console.warn('Canvas element not available for chart initialization');
      return;
    }

    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
    
    const ctx = this.moodChart.nativeElement.getContext('2d');
    if (!ctx) {
      console.error('Failed to get canvas context');
      return;
    }

    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Mood Trends',
          data: values,
          fill: true,
          backgroundColor: 'rgba(147, 112, 219, 0.3)',
          borderColor: '#9370DB',
          borderWidth: 2,
          pointBackgroundColor: '#9370DB',
          pointRadius: 4,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value: string | number) {
                const moodMapping: MoodMapping = {
                  1: 'Awful',
                  2: 'Down',
                  3: 'Okay',
                  4: 'Good',
                  5: 'Amazing'
                };
                return moodMapping[value as number] || '';
              }
            }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  private updateChart() {
    // This method is no longer needed, as the chart is updated in processChartData
  }

  getAverageMood(): string {
    // This method is no longer needed
    return '';
  }

  getAverageMoodPercentage(): number {
    // This method is no longer needed
    return 0;
  }
}
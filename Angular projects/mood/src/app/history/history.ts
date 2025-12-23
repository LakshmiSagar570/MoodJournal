import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

interface MoodEntry {
  id: number;
  mood: string;
  activities: string;
  note: string;
  date: string;
  userId: number;
}

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class HistoryComponent implements OnInit {
  moodEntries: MoodEntry[] = [];
  selectedDate: Date | null = null;
  currentMonth: Date = new Date();
  days: (Date | null)[] = [];
  loading = false;
  errorMessage = '';

  constructor(private router: Router, private http: HttpClient) {
    // Initialize to the first day of the current month
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth(), 1);
  }

  ngOnInit() {
    this.fetchMoodEntries();
  }

  navigateTo(route: string) {
    this.router.navigate([`/${route}`]);
  }

  fetchMoodEntries() {
    this.loading = true;
    this.errorMessage = '';
    const token = localStorage.getItem('token');
    if (!token) {
      this.errorMessage = 'User not authenticated.';
      this.loading = false;
      this.generateCalendar(); // Still generate calendar even if not authenticated
      return;
    }

    this.http.get<MoodEntry[]>(`${environment.apiBaseUrl}/api/Mood`).subscribe({
      next: (data) => {
        this.moodEntries = data || []; // Ensure we have an array
        this.loading = false;
        this.generateCalendar();
      },
      error: (error) => {
        console.error('Error fetching mood entries:', error);
        this.errorMessage = 'Failed to load mood entries.';
        this.moodEntries = []; // Clear entries on error
        this.loading = false;
        this.generateCalendar(); // Still generate calendar even if data fetch fails
      }
    });
  }

  generateCalendar() {
    try {
      // Create a new date object to avoid modifying the original
      const calendarDate = new Date(this.currentMonth);
      const year = calendarDate.getFullYear();
      const month = calendarDate.getMonth();
      
      // Validate year and month
      if (isNaN(year) || isNaN(month)) {
        console.error('Invalid date values:', year, month);
        return;
      }
      
      // Get first day of month and last day of month
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const daysInMonth = lastDay.getDate();
      const startingDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
      
      // Clear the days array
      this.days = [];
      
      // Add empty cells for days before the first day of the month
      for (let i = 0; i < startingDay; i++) {
        this.days.push(null);
      }
      
      // Add cells for each day of the month
      for (let day = 1; day <= daysInMonth; day++) {
        this.days.push(new Date(year, month, day));
      }
    } catch (error) {
      console.error('Error generating calendar:', error);
      this.days = [];
    }
  }

  selectDate(date: Date | null) {
    if (date && date instanceof Date && !isNaN(date.getTime())) {
      this.selectedDate = date;
    } else {
      this.selectedDate = null;
    }
  }

  getEntryForDate(date: Date): MoodEntry | null {
    if (!date || !(date instanceof Date) || isNaN(date.getTime())) return null;
    
    try {
      // Compare dates by year, month, and day only (ignore time)
      const dateStr = date.toISOString().split('T')[0];
      
      // Find matching entry
      const entry = (this.moodEntries || []).find(entry => {
        if (!entry || !entry.date) return false;
        try {
          const entryDate = new Date(entry.date);
          if (isNaN(entryDate.getTime())) return false;
          const entryDateStr = entryDate.toISOString().split('T')[0];
          return entryDateStr === dateStr;
        } catch (e) {
          console.error('Error parsing entry date:', entry.date, e);
          return false;
        }
      });
      
      return entry || null;
    } catch (error) {
      console.error('Error finding entry for date:', date, error);
      return null;
    }
  }

  hasEntryForDate(date: Date): boolean {
    return this.getEntryForDate(date) !== null;
  }

  parseActivities(activities: string): string {
    return activities || 'None';
  }

  prevMonth() {
    try {
      // Create a new date object to avoid reference issues
      const currentYear = this.currentMonth.getFullYear();
      const currentMonth = this.currentMonth.getMonth();
      this.currentMonth = new Date(currentYear, currentMonth - 1, 1);
      this.generateCalendar();
    } catch (error) {
      console.error('Error navigating to previous month:', error);
    }
  }

  nextMonth() {
    try {
      // Create a new date object to avoid reference issues
      const currentYear = this.currentMonth.getFullYear();
      const currentMonth = this.currentMonth.getMonth();
      this.currentMonth = new Date(currentYear, currentMonth + 1, 1);
      this.generateCalendar();
    } catch (error) {
      console.error('Error navigating to next month:', error);
    }
  }

  isToday(day: Date): boolean {
    if (!day || !(day instanceof Date) || isNaN(day.getTime())) return false;
    const today = new Date();
    return day.getDate() === today.getDate() &&
           day.getMonth() === today.getMonth() &&
           day.getFullYear() === today.getFullYear();
  }
}
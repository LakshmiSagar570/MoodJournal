import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { MoodService, MoodEntry } from '../services/mood-entry.service';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError, of } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-main',
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class MainComponent implements OnInit {
  journalForm: FormGroup;
  currentDate = new Date();
  showPopup = false;
  streak: number = 0;

  constructor(private fb: FormBuilder, private moodService: MoodService, private http: HttpClient, public router: Router) {
    this.journalForm = this.fb.group({
      mood: ['', Validators.required],
      activities: [[]],
      note: ['']
    });
  }

  ngOnInit() {
    this.loadStreak();
  }

  setMood(mood: string): void {
    this.journalForm.patchValue({ mood });
  }

  toggleActivity(activity: string): void {
    const current = this.journalForm.get('activities')?.value || [];
    if (!Array.isArray(current)) {
      this.journalForm.patchValue({ activities: [] });
      return;
    }
    const updated = current.includes(activity)
      ? current.filter((a: string) => a !== activity)
      : [...current, activity];
    this.journalForm.patchValue({ activities: updated });
  }

  saveNote(): void {
    alert('Note saving is not implemented yet.');
  }

  saveAll(): void {
    const moodControl = this.journalForm.get('mood');
    if (!moodControl || !moodControl.value || moodControl.value.trim() === '') {
      alert('Please select a mood before saving.');
      return;
    }
    // Convert activities array to JSON string
    const activitiesValue = this.journalForm.get('activities')?.value || [];
    let moodEntry: MoodEntry = {
      mood: this.journalForm.get('mood')?.value,
      activities: JSON.stringify(activitiesValue),
      note: this.journalForm.get('note')?.value || ''
    };
    console.log('Selected activities:', moodEntry.activities);
    console.log('Payload to send:', JSON.stringify(moodEntry));
    this.moodService.saveMoodEntry(moodEntry).pipe(
      catchError((error) => {
        console.error('Error saving entry:', error);
        let errorMessage = 'Failed to save entry. Please try again.';
        if (error?.error) {
          if (typeof error.error === 'string') {
            errorMessage = error.error;
          } else if (error.error.message) {
            errorMessage = error.error.message;
          }
        }
        alert(errorMessage);
        return throwError(() => new Error(errorMessage));
      })
    ).subscribe({
      next: () => {
        this.showPopup = true;
        setTimeout(() => (this.showPopup = false), 2000);
        this.journalForm.reset({ mood: '', activities: [], note: '' });
        // Reload streak and entries after saving
        this.loadStreak();
      },
      error: (error) => {
        console.error('Error in subscription:', error);
      }
    });
  }

  navigateTo(section: string): void {
    this.router.navigate([`/${section}`]);
  }

  onTaskSelected(task: string): void {
    this.toggleActivity(task);
  }

  private loadStreak(): void {
    this.moodService.getMoodEntries().subscribe({
      next: (entries: MoodEntry[]) => {
        this.streak = this.calculateStreak(entries);
      },
      error: (error) => {
        console.error('Error loading streak:', error);
        this.streak = 0;
      }
    });
  }

  private calculateStreak(entries: MoodEntry[]): number {
    if (!entries || entries.length === 0) {
      return 0;
    }

    // Sort entries by date (newest first)
    const sortedEntries = [...entries].sort((a, b) => {
      return new Date(b.date || '').getTime() - new Date(a.date || '').getTime();
    });

    // Get today's date (without time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let currentDate = new Date(today);

    // Create a set of dates with entries for faster lookup
    const entryDates = new Set<string>();
    sortedEntries.forEach(entry => {
      if (entry.date) {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        entryDates.add(entryDate.toISOString().split('T')[0]);
      }
    });

    // Count consecutive days backward from today
    while (true) {
      const currentDateStr = currentDate.toISOString().split('T')[0];
      if (entryDates.has(currentDateStr)) {
        streak++;
        // Move to previous day
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        // Break if there's no entry for the current date
        break;
      }
    }

    return streak;
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface MoodEntry {
  id?: number;
  mood: string;
  activities: string;
  note: string;
  date?: string;
}

export interface MoodStat {
  mood: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class MoodService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  saveMoodEntry(entry: MoodEntry): Observable<any> {
    return this.http.post(`${this.apiUrl}`, entry).pipe(
      catchError((error) => {
        console.error('MoodService: Error saving mood entry:', error);
        return throwError(() => new Error('Failed to save mood entry'));
      })
    );
  }

  getMoodEntries(): Observable<MoodEntry[]> {
    return this.http.get<MoodEntry[]>(`${this.apiUrl}`);
  }

  getWeeklyMoodEntries(): Observable<MoodEntry[]> {
    return this.http.get<MoodEntry[]>(`${this.apiUrl}/week`);
  }

  getMonthlyMoodEntries(): Observable<MoodEntry[]> {
    return this.http.get<MoodEntry[]>(`${this.apiUrl}/month`);
  }

  getYearlyMoodEntries(): Observable<MoodEntry[]> {
    return this.http.get<MoodEntry[]>(`${this.apiUrl}/year`);
  }

  getMoodStats(): Observable<MoodStat[]> {
    return this.http.get<MoodStat[]>(`${environment.apiBaseUrl}/api/Insights/stats`);
  }

  getWeeklyMoodStats(): Observable<MoodStat[]> {
    return this.http.get<MoodStat[]>(`${environment.apiBaseUrl}/api/Insights/stats/week`);
  }

  getMonthlyMoodStats(): Observable<MoodStat[]> {
    return this.http.get<MoodStat[]>(`${environment.apiBaseUrl}/api/Insights/stats/month`);
  }

    getYearlyMoodStats(): Observable<MoodStat[]> {

      return this.http.get<MoodStat[]>(`${environment.apiBaseUrl}/api/Insights/stats/year`);

    }

  

    getWeeklyChartData(): Observable<ChartData[]> {

      return this.http.get<ChartData[]>(`${environment.apiBaseUrl}/api/Insights/chart/week`);

    }

  

    getMonthlyChartData(): Observable<ChartData[]> {

      return this.http.get<ChartData[]>(`${environment.apiBaseUrl}/api/Insights/chart/month`);

    }

  

    getYearlyChartData(): Observable<ChartData[]> {

      return this.http.get<ChartData[]>(`${environment.apiBaseUrl}/api/Insights/chart/year`);

    }

  }

  

  export interface ChartData {

    label: string;

    value: number;

  }

  
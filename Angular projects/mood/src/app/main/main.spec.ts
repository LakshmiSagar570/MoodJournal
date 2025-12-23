import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainComponent } from './main';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MoodService } from '../services/mood-entry.service';
import { of } from 'rxjs';

describe('MainComponent', () => {
  let component: MainComponent;
  let fixture: ComponentFixture<MainComponent>;
  let moodService: MoodService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        RouterTestingModule,
        MainComponent
      ],
      providers: [MoodService]
    }).compileComponents();

    fixture = TestBed.createComponent(MainComponent);
    component = fixture.componentInstance;
    moodService = TestBed.inject(MoodService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set mood', () => {
    component.setMood('Amazing');
    expect(component.journalForm.get('mood')?.value).toBe('Amazing');
  });

  it('should toggle activity', () => {
    component.toggleActivity('Exercise');
    expect(component.journalForm.get('activities')?.value).toContain('Exercise');
    component.toggleActivity('Exercise');
    expect(component.journalForm.get('activities')?.value).not.toContain('Exercise');
  });

  it('should save all selections and show popup', () => {
    spyOn(moodService, 'saveMoodEntry').and.returnValue(of({}));
    component.journalForm.setValue({
      mood: 'Amazing',
      activities: ['Exercise', 'Sleep'],
      note: 'Test note'
    });
    component.saveAll();
    expect(component.showPopup).toBeTrue();
    expect(component.journalForm.value).toEqual({ mood: '', activities: [], note: '' });
  });

  it('should initialize with a valid UTC date', () => {
    expect(Object.prototype.toString.call(component.currentDate)).toBe('[object Date]');
  });
});
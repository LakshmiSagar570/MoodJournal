import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Team } from './team';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

describe('Team', () => {
  let component: Team;
  let fixture: ComponentFixture<Team>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Team, CommonModule, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(Team);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should handle invalid input', () => {
    component.namesInput = 'John';
    component.updateMaxTeams();
    component.teamCount = 2;
    component.generateTeams();
    expect(component.teams).toEqual([['Invalid input: Need at least 2 names and 2 teams, with teams not exceeding names.']]);
  });

  it('should generate teams with valid input', () => {
    component.namesInput = 'John, Jane, Bob, Alice';
    component.updateMaxTeams();
    component.teamCount = 2;
    component.generateTeams();
    expect(component.teams.length).toBe(2);
    const allNames = component.teams.flat();
    expect(allNames.length).toBe(4);
    expect(new Set(allNames).size).toBe(4); // No duplicates
  });

  it('should update maxTeams correctly', () => {
    component.namesInput = 'John, Jane';
    component.updateMaxTeams();
    expect(component.maxTeams).toBe(2);
    component.namesInput = 'John, Jane, Bob, Alice, Mike';
    component.updateMaxTeams();
    expect(component.maxTeams).toBe(5);
  });
});
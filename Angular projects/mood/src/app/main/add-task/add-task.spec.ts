import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddTaskComponent } from './add-task';

describe('AddTaskComponent', () => {
  let component: AddTaskComponent;
  let fixture: ComponentFixture<AddTaskComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTaskComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AddTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle add form visibility', () => {
    expect(component.isAdding()).toBeFalse();
    component.toggleAdd();
    expect(component.isAdding()).toBeTrue();
    component.toggleAdd();
    expect(component.isAdding()).toBeFalse();
  });

  it('should add a new task', () => {
    const task = 'Reading';
    component.newTask.set(task);
    component.addTask();
    expect(component.tasks().includes(task)).toBeTrue();
    expect(component.newTask()).toBe('');
    expect(component.isAdding()).toBeFalse();
  });

  it('should not add duplicate tasks', () => {
    const task = 'Reading';
    component.tasks.update(tasks => [...tasks, task]);
    component.newTask.set(task);
    component.addTask();
    expect(component.tasks().filter(t => t === task).length).toBe(1);
  });

  it('should not add empty tasks', () => {
    const initialLength = component.tasks().length;
    component.newTask.set('');
    component.addTask();
    expect(component.tasks().length).toBe(initialLength);
    expect(component.isAdding()).toBeTrue();
  });

  it('should emit taskSelected event', () => {
    const task = 'Reading';
    spyOn(component.taskSelected, 'emit');
    component.selectTask(task);
    expect(component.taskSelected.emit).toHaveBeenCalledWith(task);
  });
});
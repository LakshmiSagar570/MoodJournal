import { Component, signal, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-task.html',
  styleUrls: ['./add-task.css']
})
export class AddTaskComponent {
  newTask = signal('');
  tasks = signal<string[]>([]);
  isAdding = signal(false);
  @Input() selectedActivities: string[] = [];

  @Output() taskSelected = new EventEmitter<string>();

  addTask() {
    if (this.newTask().trim() && !this.tasks().includes(this.newTask())) {
      this.tasks.update(tasks => [...tasks, this.newTask()]);
      this.newTask.set('');
      this.isAdding.set(false);
    }
  }

  toggleAdd() {
    this.isAdding.update(v => !v);
  }

  selectTask(task: string) {
    this.taskSelected.emit(task);
  }
}
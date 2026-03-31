import { Component, Output, EventEmitter } from '@angular/core';
import { TaskDateInputComponent } from '../task-date-input/task-date-input';
import { TaskNameInputComponent } from '../task-name-input/task-name-input';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.html',
  imports: [TaskDateInputComponent, TaskNameInputComponent, FormsModule]
})
export class AddTaskComponent {
  newTaskName: string = '';
  newTaskDate: string = '';
  @Output() addTaskEvent = new EventEmitter<{ name: string; date: string }>();

  addTask(){
    if (this.newTaskName.trim() && this.newTaskDate.trim()) {
      this.addTaskEvent.emit({
        name: this.newTaskName,
        date: this.newTaskDate
      });

      this.newTaskName = '';
      this.newTaskDate = '';
    }
  }
}
import { Component } from "@angular/core";
import { Task } from "../task.model";
import { TaskComponent } from "../task/task";
import { AddTaskComponent} from "../add-task/add-task"
import { TimeLeftPipe } from "../time-left.pipe";
import { DatePipe } from '@angular/common';
import { HighlightDirective } from "../highlight.directive";
const today = new Date();
@Component({
  selector: "app-day-planner",
  imports: [TaskComponent, AddTaskComponent, DatePipe, HighlightDirective, TimeLeftPipe ],
  templateUrl: "./day-planner.html",
  styleUrl: "./day-planner.css",
})
export class DayPlannerComponent {
  selectedTask: Task | null = null;
  tasks: Task[] = [
    {
      id: 1,
      name: "Meeting with team",
      time: new Date(new Date().setHours(21)),
      isDueToday: true,
      completed: false,
    },
    {
      id: 2,
      name: "Client presentation",
      time: new Date(new Date().setMinutes(59)),
      isDueToday: true,
      completed: false,
    },
    {
      id: 3,
      name: "Project deadline",
      time: new Date(new Date().setMonth(today.getMonth() + 1)),
      isDueToday: false,
      completed: false,
    },
    {
      id: 4,
      name: "Team outing",
      time: new Date("Sat Apr 20 2024 13:00:00 GMT+0530"),
      isDueToday: false,
      completed: true,
    },
    {
      id: 5,
      name: "Software update",
      time: new Date(),
      isDueToday: true,
      completed: false,
    },
  ];

  selectTask(task: Task) {
    this.selectedTask = task;
  }

  handleCompleteTask(task: Task) {
    this.selectedTask = null;
  }

  handleNewTask(taskData: { name: string; date: string }) {
    const newId = this.tasks.length
      ? Math.max(...this.tasks.map((t) => t.id)) + 1
      : 1;

    const taskTime = new Date(taskData.date);

    const today = new Date();
    const isDueToday =
      taskTime.getFullYear() === today.getFullYear() &&
      taskTime.getMonth() === today.getMonth() &&
      taskTime.getDate() === today.getDate();

      const newTask: Task = {
    id: newId,
    name: taskData.name,
    time: taskTime,
    isDueToday: isDueToday,
    completed: false
  };

      this.tasks.push(newTask);
  }
}

import { Component, signal, computed } from '@angular/core';
import { AddTask } from './AddTask/add-task';
import { ListTasks } from './ListTasks/list-tasks';
import { TaskModel } from './TaskModel';

@Component({
  selector: 'app-task-card',
  imports: [AddTask, ListTasks],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TaskCard {

  protected readonly title = signal('learn-angular-101');
  protected readonly tasks = signal<TaskModel[]>([]);

  protected addTask(title: string) {
    if (!title) {
      return;
    }
    const newTask: TaskModel = {
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    };
    this.tasks.update((list) => [...list, newTask]);
  }

  protected clearTasks() {
    if (this.tasks().length === 0) {
      return;
    }
    this.tasks.set([]);
  }

  protected removeTask(id: string) {
    if (this.tasks().length === 0) {
      return;
    }
    this.tasks.update((list) => list.filter((t) => t.id !== id));
  }
}
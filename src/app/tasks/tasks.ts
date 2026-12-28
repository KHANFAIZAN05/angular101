import { Component, signal, computed, inject } from '@angular/core';
import { AddTask } from './AddTask/add-task';
import { ListTasks } from './ListTasks/list-tasks';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task-card',
  imports: [AddTask, ListTasks],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TaskCard {
  
  // Injects the TaskService to manage tasks
  private readonly taskService = inject(TaskService);

  protected addTask(title: string): void {
    this.taskService.addTask(title);
  }

  public clearTasks(): void {
    this.taskService.clearTasks();
  }

  public removeTask(id: string): void {
    this.taskService.removeTask(id);
  }
}

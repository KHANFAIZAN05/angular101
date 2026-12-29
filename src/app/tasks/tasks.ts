import { Component, signal, computed, inject } from '@angular/core';
import { AddTask } from './AddTask/add-task';
import { ListTasks } from './ListTasks/list-tasks';
import { TaskService } from './task.service';
import { HasRoleDirective } from '../shared/has-role.directive';

type UserRole = 'viewer' | 'editor' | 'admin';

interface RoleOption {
  value: UserRole;
  label: string;
  hint: string;
}

@Component({
  selector: 'app-task-card',
  imports: [AddTask, ListTasks, HasRoleDirective],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'isRoleMenuOpen.set(false)',
  },
})

export class TaskCard {

  // Injects the TaskService to manage tasks
  protected readonly taskService = inject(TaskService);

  // Signal to track the current user role
  protected readonly userRole = signal<UserRole>('viewer');

  // Signal to track if the role menu is open
  protected readonly isRoleMenuOpen = signal(false);

  // Array of role options for the role dropdown
  protected readonly roleOptions: readonly RoleOption[] = [
    { value: 'viewer', label: 'Viewer', hint: 'View tasks only' },
    { value: 'editor', label: 'Editor', hint: 'Update & remove tasks' },
    { value: 'admin', label: 'Admin', hint: 'Full access & clear' },
  ];

  // Adds a new task to the task list
  protected addTask(title: string): void {
    this.taskService.addTask(title);
  }

  // Clears all tasks from the task list
  public clearTasks(): void {
    this.taskService.clearTasks();
  }

  // Removes a specific task by its ID
  public removeTask(id: string): void {
    this.taskService.removeTask(id);
  }

  // Toggles the visibility of the role menu when the role button is clicked
  protected toggleRoleMenu(): void {
    this.isRoleMenuOpen.update((open) => !open);
  }

  // Selects a new user role and closes the role menu
  protected selectRole(role: UserRole): void {
    this.userRole.set(role);
    this.isRoleMenuOpen.set(false);
  }

  // Closes the role menu if a click occurs outside of the role dropdown
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (this.isRoleMenuOpen() && !target?.closest('.role-dropdown')) {
      this.isRoleMenuOpen.set(false);
    }
  }

}

import { Component, inject, input } from '@angular/core';
import { TaskService } from '../task.service';
import { TitleCasePipe, DatePipe, UpperCasePipe } from '@angular/common';
import { TaskStatusPipe } from '../task-status.pipe';
import { HighlightDirective } from '../../shared/highlight.directive';
import { HasRoleDirective } from '../../shared/has-role.directive';
@Component({
    selector: 'app-list-tasks',
    templateUrl: './list-tasks.html',
    imports: [TitleCasePipe, DatePipe, UpperCasePipe, TaskStatusPipe, HighlightDirective, HasRoleDirective],
    styleUrls: ['./list-tasks.css'],
})
export class ListTasks {

    // Injects the TaskService to manage tasks
    protected readonly taskService = inject(TaskService);
    readonly userRole = input<string>('viewer');
}
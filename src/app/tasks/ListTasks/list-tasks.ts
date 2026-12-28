import { Component, inject } from '@angular/core';
import { TaskService } from '../task.service';
import { TitleCasePipe, DatePipe } from '@angular/common';

@Component({
    selector: 'app-list-tasks',
    templateUrl: './list-tasks.html',
    imports: [TitleCasePipe , DatePipe],
    styleUrls: ['./list-tasks.css'],
})
export class ListTasks {

    // Injects the TaskService to manage tasks
    protected readonly taskService = inject(TaskService);
}
import { Component, computed, input, output } from '@angular/core';
import { TaskModel } from '../TaskModel';

@Component({
    selector: 'app-list-tasks',
    templateUrl: './list-tasks.html',
    styleUrls: ['./list-tasks.css'],
})
export class ListTasks {
    tasks = input.required<TaskModel[]>();
    removed = output<string>();

    protected readonly taskCount = computed(() => this.tasks().length);
}
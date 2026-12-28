import { computed, Service, signal } from "@angular/core";
import { TaskModel } from "./TaskModel";

@Service()
export class TaskService {

    // Holds the list of tasks as a signal that can be updated reactively
    private readonly _tasks = signal<TaskModel[]>([
        { id: crypto.randomUUID(), title: 'Write unit tests', completed: false , createdAt: new Date() },
        { id: crypto.randomUUID(), title: 'Review code', completed: false , createdAt: new Date() },
        { id: crypto.randomUUID(), title: 'Deploy application', completed: false , createdAt: new Date() },
    ]);

    readonly tasks = this._tasks.asReadonly();
    readonly taskCount = computed(() => this._tasks().length);

    // list of tasks as a computed property
    public getTaskList(): TaskModel[] {
        return this._tasks();
    }

    // Adds a new task to the list of tasks
    public addTask(title: string): void {
        if (!title) {
            return;
        }
        const newTask: TaskModel = {
            id: crypto.randomUUID(),
            title: title,
            completed: false,
            createdAt: new Date()
        };
        this._tasks.update((list) => [...list, newTask]);
    }

    // Clears all tasks from the list
    public clearTasks(): void {
        if (this.tasks().length === 0) {
            return;
        }
        this._tasks.set([]);
    }

    // Toggles a task's completed state by its ID
    public toggleTask(id: string): void {
        this._tasks.update((list) =>
            list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        );
    }

    // Removes a task from the list by its ID
    public removeTask(id: string): void {
        if (this.tasks().length === 0) {
            return;
        }
        this._tasks.update((list) => list.filter((t) => t.id !== id));
    }
}
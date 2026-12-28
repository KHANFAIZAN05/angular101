import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'taskStatus',
})
export class TaskStatusPipe implements PipeTransform {
  transform(
    completed: boolean,
    doneLabel = 'Done',
    openLabel = 'Open',): string {
    return completed ? doneLabel : openLabel;
  }
}

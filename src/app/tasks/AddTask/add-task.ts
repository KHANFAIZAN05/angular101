import { Component, EventEmitter, output, Output } from "@angular/core";
import { TaskModel } from "../TaskModel";

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.html',
  styleUrls: ['./add-task.css']
})
export class AddTask {

  taskAdded = output<string>();
  crypto: any;
}
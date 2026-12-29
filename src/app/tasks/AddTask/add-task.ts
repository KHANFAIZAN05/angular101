import { Component, output } from "@angular/core";
import { AutoFocusDirective } from "../../shared/appAutoFocus";

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.html',
  styleUrls: ['./add-task.css'],
  imports: [AutoFocusDirective]
})
export class AddTask {

  taskAdded = output<string>();
  crypto: any;
}
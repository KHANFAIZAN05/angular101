
import { Component } from '@angular/core';
import { FormsModule, type NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-template-form',
  styleUrl: './template-form.css',
  templateUrl: './template-form.html',
})
export class TemplateForm {
  
  protected user = { name: '', email: '' };
  protected submittedData: { name: string; email: string } | null = null;

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submittedData = { ...this.user };
    form.resetForm({ name: '', email: '' });
  }
}

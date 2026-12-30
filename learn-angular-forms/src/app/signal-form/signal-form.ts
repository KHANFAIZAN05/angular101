import { Component, signal } from '@angular/core';
import { FormField, FormRoot, email, form, required, } from '@angular/forms/signals';

@Component({
  imports: [FormRoot,FormField],
  selector: 'app-signal-form',
  styleUrl: './signal-form.css',
  templateUrl: './signal-form.html',
})
export class SignalForm {

  protected readonly userModel = signal({ name: '', email: '' });
  protected readonly submittedData = signal<{ name: string; email: string } | null>(null);

  protected readonly userForm = form(
    this.userModel,
    (schemaPath) => {
      required(schemaPath.name, { message: 'Name is required.' });
      required(schemaPath.email, { message: 'Email is required.' });
      email(schemaPath.email, { message: 'Enter a valid email address.' });
    },
    {
      submission: {
        action: async (field) => {
          this.submittedData.set({ ...field().value() });
          field().reset({ name: '', email: '' });
        },
      },
    },
  );
}

import { Component, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';

interface LoginData { email: string; password: string; rememberMe: boolean; }

@Component({
  selector: 'app-root',
  imports: [FormField],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly loginModel = signal<LoginData>({ email: '', password: '', rememberMe: false });
  readonly submitted = signal(false);
  readonly loginForm = form(this.loginModel, (fieldPath) => {
    required(fieldPath.email, { message: 'Email is required' });
    email(fieldPath.email, { message: 'Enter a valid email address' });
    required(fieldPath.password, { message: 'Password is required' });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.loginForm, async () => {
      console.log('Logging in with:', this.loginModel());
      this.submitted.set(true);
    });
  }
}

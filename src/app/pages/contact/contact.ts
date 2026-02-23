import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    plan: '',
    message: '',
    newsletter: false
  };

  submitted = signal(false);

  onSubmit() {
    this.submitted.set(true);
    setTimeout(() => this.submitted.set(false), 3000);
  }
}

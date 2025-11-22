import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { form, Field, required, minLength, email } from '@angular/forms/signals';

@Component({
  selector: 'app-home',
  imports: [JsonPipe, Field],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  userData = signal({
    name: '',
    email: '',
    age: 0,
    acceptTerms: false
  });

  form = form(this.userData, (schemaPath) => {
    required(schemaPath.name, { message: 'Nome é obrigatório' }),
      minLength(schemaPath.name, 5, { message: 'Nome deve ter no mínimo 5 caracteres' });
    email(schemaPath.email, { message: 'E-mail precisa ter um formato válido' });
  })

  onSubmit() {
    debugger
    console.log('Form submitted:', this.form().value);
    console.log('User Data:', this.userData());

    if (this.form().valid()) {
      console.log('Form submitted:', this.form().value());
      alert('Formulário enviado com sucesso!');
    } else {
      console.log('Form is invalid');
      this.form().markAsTouched();
    }

  }

  resetForm() {
    this.userData.set({
      name: '',
      email: '',
      age: 0,
      acceptTerms: false
    });

    this.form().reset();
  }
}

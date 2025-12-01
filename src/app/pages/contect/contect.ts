import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contect',
  standalone: true,
  imports: [FormsModule ],
  templateUrl: './contect.html',
  styleUrl: './contect.css',
})
export class Contect {

   name: string = '';
  email: string = '';
  message: string = '';

  submitForm() {
    console.log('Form Data:', {
      name: this.name,
      email: this.email,
      message: this.message
    });
    alert('Thank you for contacting us! We will get back to you soon.');
    
    // إعادة تهيئة الفورم
    this.name = '';
    this.email = '';
    this.message = '';
  }
}



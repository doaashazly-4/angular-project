import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule ],
  templateUrl: './register.html',
  styleUrl: './register.css',

  
})
export class Register {


  constructor(private router: Router) {}  
  passwordsNotMatch = false;

  onSubmit(form: any) {
    const password = form.value.password;
    const confirmPassword = form.value.confirmPassword;

    if (password !== confirmPassword) {
      this.passwordsNotMatch = true;
      return;
    }

    this.passwordsNotMatch = false;

    console.log("Form Submitted:", form.value);
  

this.router.navigate(['/home']);
}
}

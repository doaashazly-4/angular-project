
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,             
  imports: [FormsModule],      
  templateUrl: './login.html',
  styleUrls: ['./login.css']    
})
export class Login {

  invalidCredentials = false;
  constructor(private router: Router) {}

  onSubmit(form: any) {
    const email = form.value.email;
    const password = form.value.password;

    if(email === 'test@example.com' && password === '123456'){
      this.invalidCredentials = false;
      console.log("Login Success:", form.value);

      this.router.navigate(['/home']);
    } else {
      this.invalidCredentials = true;
    }
  }
}

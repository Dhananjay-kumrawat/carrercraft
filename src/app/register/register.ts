
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
// import { RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule,RouterModule],
//   templateUrl: './register.html',
//   styleUrls: ['./register.css']
// })
// export class RegisterComponent {

//   hidePassword = true;
//   hideConfirmPassword = true;

//   registerForm = this.fb.group({
//     name: ['', [Validators.required, Validators.minLength(3)]],
//     email: ['', [Validators.required, Validators.email]],
//     phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
//     password: ['', [Validators.required, Validators.minLength(6)]],
//     confirmPassword: ['', Validators.required]
//   }, { validators: this.passwordMatchValidator });

//   constructor(private fb: FormBuilder) {}

//   passwordMatchValidator(form: any) {
//     return form.get('password')?.value === form.get('confirmPassword')?.value
//       ? null
//       : { passwordMismatch: true };
//   }

//   onSubmit() {
//     if (this.registerForm.valid) {
//       console.log(this.registerForm.value);
//       alert('Registration Successful');
//     } else {
//       this.registerForm.markAllAsTouched();
//     }
//   }
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  hidePassword = true;
  hideConfirmPassword = true;

  loading = false;
  firebaseError = '';

  registerForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    },
    { validators: this.passwordMatchValidator }
  );

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  passwordMatchValidator(form: any) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null
      : { passwordMismatch: true };
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.registerForm.value;

    this.loading = true;
    this.firebaseError = '';

    this.authService.register(email!, password!)
      .then(() => {
        // ✅ Registration successful
        alert('Registration successful');
        this.router.navigate(['/login']);
      })
      .catch(error => {
        console.error('Firebase Register Error:', error);
        this.firebaseError = this.getErrorMessage(error?.code);
        this.loading = false;
      });
  }

  private getErrorMessage(code: string): string {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'Email is already registered';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters';
      default:
        return 'Registration failed. Please try again';
    }
  }
}


// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
// // import { RouterModule } from '@angular/router';

// // @Component({
// //   selector: 'app-login',
// //   standalone: true,
// //   imports: [CommonModule, ReactiveFormsModule,RouterModule],
// //   templateUrl: './login.html',
// //   styleUrls: ['./login.css']
// // })
// // export class LoginComponent {

// //   hidePassword = true;

// //   loginForm = this.fb.group({
// //     email: ['', [Validators.required, Validators.email]],
// //     password: ['', [Validators.required, Validators.minLength(6)]]
// //   });

// //   constructor(private fb: FormBuilder) {}

// //   onSubmit() {
// //     if (this.loginForm.valid) {
// //       console.log(this.loginForm.value);
// //       alert('Login Successful');
// //     } else {
// //       this.loginForm.markAllAsTouched();
// //     }
// //   }
// // }
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
// import { Router, RouterModule } from '@angular/router';

// import { AuthService } from '../auth.service'; // adjust path if needed

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, RouterModule],
//   templateUrl: './login.html',
//   styleUrls: ['./login.css']
// })
// export class LoginComponent {

//   hidePassword = true;
//   loading = false;
//   errorMessage = '';

//   loginForm = this.fb.group({
//     email: ['', [Validators.required, Validators.email]],
//     password: ['', [Validators.required, Validators.minLength(6)]]
//   });
// firebaseError: any;

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private router: Router
//   ) {}

//   onSubmit() {
//     if (this.loginForm.invalid) {
//       this.loginForm.markAllAsTouched();
//       return;
//     }

//     const { email, password } = this.loginForm.value;

//     this.loading = true;
//     this.errorMessage = '';

//     this.authService.login(email!, password!)
//       .then(() => {
//         // ✅ Login success
//         this.router.navigate(['/home']);
//       })
//       // .catch(err => {
//       //   // ❌ Login failed
//       //   this.errorMessage = err.message;
//       //   this.loading = false;
//       // });
//       .catch(error => {
//         console.error('Firebase Auth Error:', error); // 👈 debug
      
//         this.firebaseError = this.getErrorMessage(
//           error?.code || 'unknown'
//         );
      
//         this.loading = false;
//       });
      
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  hidePassword = true;
  loading = false;
  firebaseError = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.loading = true;
    this.firebaseError = '';

    this.authService.login(email!, password!)
      .then(() => {
        this.router.navigate(['/home']);
      })
      .catch(error => {
        console.error('Firebase Auth Error:', error);
        this.firebaseError = this.getErrorMessage(error?.code);
        this.loading = false;
      });
  }

  private getErrorMessage(code: string): string {
    switch (code) {
      case 'auth/user-not-found':
        return 'No account found with this email';
      case 'auth/wrong-password':
        return 'Incorrect password';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Try again later';
      default:
        return 'Login failed. Please check your credentials';
    }
  }
}

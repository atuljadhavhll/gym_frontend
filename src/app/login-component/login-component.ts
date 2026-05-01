import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.scss',
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(private http: HttpClient, private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {}

  login() {

    const body = {
      username: this.username,
      password: this.password
    };

    this.http.post<{ token: string }>('http://localhost:8080/auth/login', body)
      .subscribe(response => {

        const token = response.token;

        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('jwtToken', token);
        }

        console.log("Token saved:", token);
        this.router.navigate(['/dashboard']);

      });
  }
  loginWithGoogle() {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    }
  }

}

import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-oauth-success-component',
  standalone: false,
  templateUrl: './oauth-success-component.html',
  styleUrls: ['./oauth-success-component.scss'],
})
export class OauthSuccessComponent {

constructor(private route: ActivatedRoute, private router: Router, private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {}

 ngOnInit() {
  const token = this.route.snapshot.queryParamMap.get('token');
  console.log("Received token:", token);
  if (token && isPlatformBrowser(this.platformId)) {
    localStorage.setItem('jwtToken', token);
    this.router.navigate(['/dashboard']);
  } else if (!token) {
    this.router.navigate(['/login']);
  }
}

}

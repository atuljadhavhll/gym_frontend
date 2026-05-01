import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  
  constructor(private http: HttpClient,private route: ActivatedRoute) {}
  private apiUrl = 'http://localhost:8080/api/user';
//   getProfile() {
//   return this.http.get('http://localhost:8080/api/user');
// }

getProfile() {
  console.log("UserService: Fetching user profile with credentials", 'http://localhost:8080/api/user', { withCredentials: true });
  return this.http.get('http://localhost:8080/api/user', { withCredentials: true });
}
 logout(): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/logout`, {});
  }

  clearSession() {
    localStorage.removeItem('jwtToken'); // if JWT
    console.log("UserService: Cleared session storage");
     const token = this.route.snapshot.queryParamMap.get('token');
  console.log("Received token:", token);
    sessionStorage.clear();
  }

}

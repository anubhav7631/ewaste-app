import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Spring Boot backend URL
  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // ---- REGISTER ----
  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  // ---- LOGIN ----
  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  // ---- CHANGE PASSWORD ----
  changePassword(data: any): Observable<any> {
    // get token from localStorage
    const token = localStorage.getItem('token');
    return this.http.post(`${this.apiUrl}/change-password`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  // ---- SAVE TOKEN after login/register ----
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // ---- SAVE USER INFO ----
  saveUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  // ---- GET LOGGED IN USER ----
  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ---- CHECK IF LOGGED IN ----
  isLoggedIn(): boolean {
    return localStorage.getItem('token') !== null;
  }

  // ---- LOGOUT ----
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

}

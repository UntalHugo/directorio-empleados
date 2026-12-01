import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserResponse } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getEmpleados(): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/users`);
  }
  buscarEmpleados(texto: string): Observable<UserResponse> {
  return this.http.get<UserResponse>(`${this.apiUrl}/users/search?q=${texto}`);
}
getTodosEmpleados(): Observable<UserResponse> {
  return this.http.get<UserResponse>(`${this.apiUrl}/users?limit=0`);
}

filtrarPorDepartamento(departamento: string): Observable<UserResponse> {
  return this.http.get<UserResponse>(`${this.apiUrl}/users/filter?key=company.department&value=${departamento}`);
}
}
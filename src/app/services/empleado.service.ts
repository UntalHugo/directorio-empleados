import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User,UserResponse } from '../models/user.interface';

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
private favoritos: User[] = this.cargarFavoritos();

getFavoritos(): User[] {
  return this.favoritos;
}

esFavorito(id: number): boolean {
  return this.favoritos.some(f => f.id === id);
}

toggleFavorito(empleado: User): boolean {
  if (this.esFavorito(empleado.id)) {
    this.favoritos = this.favoritos.filter(f => f.id !== empleado.id);
    this.guardarFavoritos();
    return false;
  } else {
    this.favoritos.push(empleado);
    this.guardarFavoritos();
    return true;
  }
}
private guardarFavoritos(): void {
  localStorage.setItem('favoritos', JSON.stringify(this.favoritos));
}

private cargarFavoritos(): User[] {
  const datos = localStorage.getItem('favoritos');
  return datos ? JSON.parse(datos) : [];
}
}
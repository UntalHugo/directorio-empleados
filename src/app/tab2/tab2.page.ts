import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonAvatar, IonSpinner,
  IonIcon, IonButton
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBack } from 'ionicons/icons';
import { EmpleadoService } from '../services/empleado.service';
import { User, UserResponse } from '../models/user.interface';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    NgFor, NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonAvatar, IonSpinner,
    IonIcon, IonButton
  ],
})
export class Tab2Page implements OnInit {

  departamentos: string[] = [];
  empleados: User[] = [];
  conteo: { [key: string]: number } = {};
  departamentoSeleccionado: string = '';
  cargando: boolean = true;

  constructor(
    private empleadoService: EmpleadoService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ arrowBack });
  }

  ngOnInit(): void {
    this.empleadoService.getTodosEmpleados().subscribe({
      next: (respuesta: UserResponse) => {
        const todos = respuesta.users.map(u => u.company.department);
        this.departamentos = [...new Set(todos)].sort();
        todos.forEach(d => {
          this.conteo[d] = (this.conteo[d] || 0) + 1;
        });
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err: any) => {
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  verDepartamento(depto: string): void {
    this.departamentoSeleccionado = depto;
    this.cargando = true;
    this.empleadoService.filtrarPorDepartamento(depto).subscribe({
      next: (respuesta: UserResponse) => {
        this.empleados = respuesta.users;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err: any) => {
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  volver(): void {
    this.departamentoSeleccionado = '';
    this.empleados = [];
  }
}
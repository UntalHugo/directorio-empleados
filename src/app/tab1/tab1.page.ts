import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel, IonSpinner
} from '@ionic/angular';
import { EmpleadoService } from '../services/empleado.service';
import { User, UserResponse } from '../models/user.interface';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    NgFor, NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonAvatar, IonLabel, IonSpinner
  ],
})
export class Tab1Page implements OnInit {

  empleados: User[] = [];
  cargando: boolean = true;
  error: string = '';

 constructor(
  private empleadoService: EmpleadoService,
  private cdr: ChangeDetectorRef
) {}

  

ngOnInit(): void {
  this.empleadoService.getEmpleados().subscribe({
    next: (respuesta: UserResponse) => {
      this.empleados = respuesta.users;
      this.cargando = false;
      this.cdr.markForCheck();
    },
    error: (err: any) => {
      this.error = 'No se pudieron cargar los empleados';
      this.cargando = false;
      this.cdr.markForCheck();
      console.error('Error al cargar empleados:', err);
    }
  });
}
}
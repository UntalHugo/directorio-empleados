import { EmpleadoDetalleComponent } from '../components/empleado-detalle.component';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel, IonSpinner,
  IonSearchbar, IonRefresher, IonRefresherContent,
  IonItemSliding, IonItemOptions, IonItemOption
} from '@ionic/angular';
import { EmpleadoService } from '../services/empleado.service';
import { User, UserResponse } from '../models/user.interface';
import { ModalController, ToastController } from '@ionic/angular';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    NgFor, NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonAvatar, IonLabel, IonSpinner,
    IonSearchbar, IonRefresher, IonRefresherContent,
    IonItemSliding, IonItemOptions, IonItemOption
  ],
})
export class Tab1Page implements OnInit {

  empleados: User[] = [];
  cargando: boolean = true;
  error: string = '';

constructor(
  private empleadoService: EmpleadoService,
  private cdr: ChangeDetectorRef,
  private modalCtrl: ModalController,
  private toastCtrl: ToastController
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

async verDetalle(empleado: User): Promise<void> {
  const modal = await this.modalCtrl.create({
    component: EmpleadoDetalleComponent,
    componentProps: { empleado }
  });
  await modal.present();
}

buscar(event: any): void {
  const texto = event.target.value || '';
  if (texto.length > 0) {
    this.cargando = true;
    this.empleadoService.buscarEmpleados(texto).subscribe({
      next: (respuesta: UserResponse) => {
        this.empleados = respuesta.users;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err: any) => {
        this.error = 'Error en la búsqueda';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  } else {
    this.ngOnInit();
  }
}
recargar(event: any): void {
  this.empleadoService.getEmpleados().subscribe({
    next: (respuesta: UserResponse) => {
      this.empleados = respuesta.users;
      event.target.complete();
      this.cdr.markForCheck();
    },
    error: (err: any) => {
      event.target.complete();
      this.cdr.markForCheck();
    }
  });
}

async agregarFavorito(empleado: User): Promise<void> {
  const agregado = this.empleadoService.toggleFavorito(empleado);
  const toast = await this.toastCtrl.create({
    message: agregado
      ? `${empleado.firstName} agregado a favoritos`
      : `${empleado.firstName} quitado de favoritos`,
    duration: 1500,
    position: 'bottom',
    color: agregado ? 'success' : 'danger'
  });
  await toast.present();
}

esFavorito(id: number): boolean {
  return this.empleadoService.esFavorito(id);
}
}
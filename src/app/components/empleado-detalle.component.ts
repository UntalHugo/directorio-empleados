import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonAvatar, IonList, IonItem, IonLabel
} from '@ionic/angular';
import { ModalController } from '@ionic/angular';
import { User } from '../models/user.interface';

@Component({
  selector: 'app-empleado-detalle',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>{{ empleado?.firstName }} {{ empleado?.lastName }}</ion-title>
        <ion-button slot="end" fill="clear" (click)="cerrar()">Cerrar</ion-button>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div *ngIf="empleado" style="text-align: center; padding: 1rem;">
        <ion-avatar style="width: 100px; height: 100px; margin: 0 auto;">
          <img [src]="empleado.image" [alt]="empleado.firstName" />
        </ion-avatar>
        <h1>{{ empleado.firstName }} {{ empleado.lastName }}</h1>
        <p style="color: gray;">{{ empleado.company.title }}</p>
      </div>
      <ion-list *ngIf="empleado">
        <ion-item>
          <ion-label>
            <p>Departamento</p>
            <h3>{{ empleado.company.department }}</h3>
          </ion-label>
        </ion-item>
        <ion-item>
          <ion-label>
            <p>Empresa</p>
            <h3>{{ empleado.company.name }}</h3>
          </ion-label>
        </ion-item>
        <ion-item>
          <ion-label>
            <p>Email</p>
            <h3>{{ empleado.email }}</h3>
          </ion-label>
        </ion-item>
        <ion-item>
          <ion-label>
            <p>Teléfono</p>
            <h3>{{ empleado.phone }}</h3>
          </ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  `,
  imports: [
    NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton, IonAvatar, IonList, IonItem, IonLabel
  ],
})
export class EmpleadoDetalleComponent {
  @Input() empleado!: User;

  constructor(private modalCtrl: ModalController) {}

  cerrar(): void {
    this.modalCtrl.dismiss();
  }
}
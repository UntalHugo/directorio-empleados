import { Component, ChangeDetectorRef} from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel,
  IonItemSliding, IonItemOptions, IonItemOption, IonIcon, ToastController
} from '@ionic/angular';
import { EmpleadoService } from '../services/empleado.service';
import { User } from '../models/user.interface';
import { addIcons } from 'ionicons';
import { starOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    NgFor, NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonAvatar, IonLabel,
    IonItemSliding, IonItemOptions, IonItemOption, IonIcon
  ],
})
export class Tab3Page {

  get favoritos(): User[] {
    return this.empleadoService.getFavoritos();
  }

constructor(
  private empleadoService: EmpleadoService,
  private cdr: ChangeDetectorRef,
  private toastCtrl: ToastController
) {
  addIcons({ starOutline });
}

  async quitarFavorito(empleado: User): Promise<void> {
  this.empleadoService.toggleFavorito(empleado);
  const toast = await this.toastCtrl.create({
    message: `${empleado.firstName} quitado de favoritos`,
    duration: 1500,
    position: 'bottom',
    color: 'danger'
  });
  await toast.present();
  this.cdr.markForCheck();
  }
  ionViewWillEnter(): void {
  this.cdr.markForCheck();
  }
}
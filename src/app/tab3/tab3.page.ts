import { Component, ChangeDetectorRef} from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonAvatar, IonLabel,
  IonItemSliding, IonItemOptions, IonItemOption, IonIcon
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
    IonItemSliding, IonItemOptions, IonItemOption
  ],
})
export class Tab3Page {

  get favoritos(): User[] {
    return this.empleadoService.getFavoritos();
  }

  constructor(
    private empleadoService: EmpleadoService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ starOutline });
  }

  quitarFavorito(empleado: User): void {
    this.empleadoService.toggleFavorito(empleado);
  }
  ionViewWillEnter(): void {
  this.cdr.markForCheck();
  }
}
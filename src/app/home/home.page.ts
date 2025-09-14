import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { Platform, ToastController } from '@ionic/angular';

declare var window: any;

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  constructor(
    private platform: Platform,
    private toastController: ToastController
  ) {
    this.platform.ready().then(() => {
      if (window.FirebasePlugin) {
        // Obtener el token del dispositivo
        window.FirebasePlugin.getToken((token: any) => {
          console.log('Token:', token);
        }, (error: any) => {
          console.error('Error al obtener token:', error);
        });

        // Escuchar notificaciones entrantes
        window.FirebasePlugin.onMessageReceived((data: any) => {
          console.log('Notificación recibida:', data);
          this.showToast(data.body || '¡Notificación recibida!');
        }, (error: any) => {
          console.error('Error al recibir notificación:', error);
        });
      } else {
        console.warn('FirebasePlugin no está disponible');
      }
    });
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: 'bottom'
    });
    toast.present();
  }
}
import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonInput, ToastController } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements AfterViewInit {

  username: string = '';
  email: string = '';
  password: string = '';

  @ViewChild('usernameInput')
  usernameInput!: IonInput;

  constructor(
    private router: Router,
    private api: ApiService,
    private toastController: ToastController
  ) {}

  ngAfterViewInit() {
    setTimeout(() => {
      this.usernameInput.setFocus();
    }, 500);
  }

  register() {

    const data = {
      name: this.username,
      email: this.email,
      password: this.password
    };

    this.api.callHttpPost('register/', data).subscribe({

      next: async (response) => {

        console.log('Success:', response);

        const toast = await this.toastController.create({
          message: '✅ Registration Successful',
          duration: 2000,
          color: 'success',
          position: 'top'
        });

        await toast.present();

        toast.onDidDismiss().then(() => {
          this.router.navigate(['/login']);
        });

      },

      error: async (error) => {

        console.log('Error:', error);

        const toast = await this.toastController.create({
          message: '❌ Registration Failed',
          duration: 2000,
          color: 'danger',
          position: 'top'
        });

        await toast.present();

      }

    });

  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
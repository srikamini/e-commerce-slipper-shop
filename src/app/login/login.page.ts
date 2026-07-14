import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonInput, ToastController } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  email: string = '';
  password: string = '';

  emailError: string = '';
  passwordError: string = '';

  @ViewChild('emailInput') emailInput!: IonInput;
  @ViewChild('passwordInput') passwordInput!: IonInput;

  constructor(
    private api: ApiService,
    private router: Router,
    private toastController: ToastController
  ) {}

  ngOnInit() {}

  async login() {

    this.emailError = '';
    this.passwordError = '';

    if (!this.email.trim()) {
      this.emailError = 'Email is required';
      await this.emailInput.setFocus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email)) {
      this.emailError = 'Please enter a valid email address';
      await this.emailInput.setFocus();
      return;
    }

    if (!this.password.trim()) {
      this.passwordError = 'Password is required';
      await this.passwordInput.setFocus();
      return;
    }

    const data = {
      email: this.email,
      password: this.password
    };

    this.api.callHttpPost('login/', data).subscribe(

      async (res: any) => {

        if (res.status === 'success') {

          localStorage.setItem('userId', res.id);
          localStorage.setItem('userName', res.name);
          localStorage.setItem('userEmail', res.email);

          const toast = await this.toastController.create({
            message: '✅ Login Successful',
            duration: 2000,
            color: 'success',
            position: 'top'
          });

          await toast.present();

          toast.onDidDismiss().then(() => {
            this.router.navigate(['/product']);
          });

        } else {

          this.passwordError = 'Invalid email or password';
          await this.passwordInput.setFocus();

        }

      },

      async () => {

        const toast = await this.toastController.create({
          message: '❌ Server not responding',
          duration: 2000,
          color: 'danger',
          position: 'top'
        });

        await toast.present();

      }

    );

  }

}
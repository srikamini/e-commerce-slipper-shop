import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {

  name = '';
  email = '';
  phone = '';
  address = '';

  password = '';
  confirmPassword = '';

  showPassword = false;
  showConfirm = false;

  selectedImage: File | null = null;
  previewImage: any = '';

  userId: any;

  constructor(
    private api: ApiService,
    private toastController: ToastController,
    private router: Router
  ) {}

  ngOnInit() {

    this.userId = localStorage.getItem('userId');

    if (this.userId) {
      this.loadProfile();
    }

  }

  async showToast(message: string, color: string = 'success') {

    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
      color
    });

    await toast.present();

    return toast;
  }

  loadProfile() {

    this.api.callHttpGet('profile/' + this.userId + '/')
      .subscribe(

        (res: any) => {

          if (res.status === 'success') {

            this.name = res.name;
            this.email = res.email;
            this.phone = res.phone || '';
            this.address = res.address || '';

            if (res.profile_image) {
              this.previewImage =
                'http://127.0.0.1:8000' + res.profile_image;
            }

          }

        },

        async () => {

          await this.showToast(
            'Unable to load profile',
            'danger'
          );

        }

      );

  }

  onFileSelected(event: any) {

    const file = event.target.files[0];

    if (file) {

      this.selectedImage = file;

      const reader = new FileReader();

      reader.onload = () => {

        this.previewImage = reader.result;

      };

      reader.readAsDataURL(file);

    }

  }

  saveProfile() {

    if (!this.name.trim()) {

      this.showToast(
        'Enter Name',
        'warning'
      );

      return;

    }

    if (!this.email.trim()) {

      this.showToast(
        'Enter Email',
        'warning'
      );

      return;

    }

    if (
      this.password &&
      this.password !== this.confirmPassword
    ) {

      this.showToast(
        'Password does not match',
        'danger'
      );

      return;

    }

    const formData = new FormData();

    formData.append('name', this.name);
    formData.append('email', this.email);
    formData.append('phone', this.phone);
    formData.append('address', this.address);

    if (this.selectedImage) {

      formData.append(
        'profile_image',
        this.selectedImage
      );

    }

    this.api.callHttpPostFormData(
      'profile/update/' + this.userId + '/',
      formData
    ).subscribe(

      async (res: any) => {

        const toast = await this.showToast(
          res.message,
          'success'
        );

        toast.onDidDismiss().then(() => {

          this.router.navigate(['/product']);

        });

      },

      async () => {

        await this.showToast(
          'Profile update failed',
          'danger'
        );

      }

    );

  }

}
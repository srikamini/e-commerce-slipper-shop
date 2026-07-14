import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-buy',
  templateUrl: './buy.page.html',
  styleUrls: ['./buy.page.scss'],
  standalone: false
})
export class BuyPage implements OnInit {

  // Single Product
  product: any = null;

  // Cart Products
  cartItems: any[] = [];

  total = 0;

  userId: any;

  order = {
    name: '',
    phone: '',
    address: '',
    pincode: '',
    payment: 'Cash on Delivery'
  };

  constructor(
    private toast: ToastController,
    private router: Router,
    private api: ApiService
  ) {

    const data = history.state;

    // Single Product
    if (data.product) {

      this.product = data.product;

      if (!this.product.qty) {
        this.product.qty = 1;
      }

      this.total = this.product.price * this.product.qty;
    }

    // Cart Products
    if (data.cartItems) {

      this.cartItems = data.cartItems;
      this.total = data.total;

    }

  }

  ngOnInit() {

    this.userId = localStorage.getItem('userId');

    if (this.userId) {
      this.loadProfile();
    }

  }

  loadProfile() {

    this.api.callHttpGet('profile/' + this.userId + '/')
      .subscribe(

        (res: any) => {

          if (res.status === 'success') {

            this.order.name = res.name || '';
            this.order.phone = res.phone || '';
            this.order.address = res.address || '';

          }

        },

        (err) => {

          console.log(err);

        }

      );

  }

  async placeOrder() {

    if (
      !this.order.name ||
      !this.order.phone ||
      !this.order.address ||
      !this.order.pincode
    ) {

      const toast = await this.toast.create({
        message: 'Please fill all details',
        duration: 2000,
        color: 'danger',
        position: 'top'
      });

      await toast.present();
      return;

    }

    const toast = await this.toast.create({
      message: '🎉 Order Placed Successfully',
      duration: 2000,
      color: 'success',
      position: 'top'
    });

    await toast.present();

    toast.onDidDismiss().then(() => {
      this.router.navigate(['/product']);
    });

  }

}
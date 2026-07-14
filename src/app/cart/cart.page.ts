import { Component } from '@angular/core';
import { CartService } from '../services/cart.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false
})
export class CartPage {

  cartItems: any[] = [];
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cartItems.reduce((sum, item) => {
      return sum + (item.price * item.qty);
    }, 0);
  }

  increaseQty(index: number) {
    this.cartService.increaseQty(index);
    this.loadCart();
  }

  decreaseQty(index: number) {
    this.cartService.decreaseQty(index);
    this.loadCart();
  }

  remove(index: number) {
    this.cartService.removeItem(index);
    this.loadCart();
  }

  // Buy Single Product
  buyNow(item: any) {
      console.log('Buy Clicked', item);

    this.router.navigate(['/buy'], {
      state: {
        product: item
      }
    });
  }

  // Buy All Cart Items
  checkout() {
    this.router.navigate(['/buy'], {
      state: {
        cartItems: this.cartItems,
        total: this.total
      }
    });
  }

}
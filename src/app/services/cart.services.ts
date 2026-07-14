import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: any[] = [];

  constructor() {}

  addToCart(item: any) {

    const existingItem = this.cartItems.find(
      x => x.name === item.name
    );

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      this.cartItems.push({
        ...item,
        qty: 1
      });
    }
  }

  getCartItems() {
    return this.cartItems;
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
  }

  increaseQty(index: number) {
    this.cartItems[index].qty++;
  }

  decreaseQty(index: number) {

    if (this.cartItems[index].qty > 1) {
      this.cartItems[index].qty--;
    } else {
      this.removeItem(index);
    }

  }

  getTotal() {
    return this.cartItems.reduce((total, item) => {
      return total + (item.price * item.qty);
    }, 0);
  }

  getCartCount() {
    return this.cartItems.reduce((count, item) => {
      return count + item.qty;
    }, 0);
  }

}
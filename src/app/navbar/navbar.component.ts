import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.services';
import { ApiService } from '../services/api.service';
import { Location } from '@angular/common';
import { WishlistService } from '../services/wishlist.services';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  standalone: false
})
export class NavbarComponent implements OnInit {

  isProfileOpen = false;
  isCartOpen = false;

  profileEvent: any;
  cartEvent: any;

  userId: any;

  userName = 'User';
  userEmail = '';
  userPhone = '';

  profileImage = '';

  cartItems: any[] = [];
  wishlistItems: any[] = [];

  constructor(
    private router: Router,
    private cartService: CartService,
    private api: ApiService,
    private location: Location,
    public wishlistService: WishlistService
  ) {}
  ngOnInit() {

  this.loadCart();
  this.loadWishlist();

  this.userId = localStorage.getItem('userId');

  if (this.userId) {
    this.loadProfile();
  }

}

  
  // ---------------- Profile ----------------

  loadProfile() {

    this.api.callHttpGet('profile/' + this.userId + '/')
      .subscribe({

        next: (res: any) => {

          if (res.status === 'success') {

            this.userName = res.name;
            this.userEmail = res.email;
            this.userPhone = res.phone || '';

            if (res.profile_image) {

              this.profileImage =
                'http://127.0.0.1:8000' + res.profile_image;

            } else {

              this.profileImage = '';

            }

          }

        },

        error: (err) => {
          console.log(err);
        }

      });

  }

  // ---------------- Cart ----------------

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
  }
  loadWishlist() {
  this.wishlistItems = this.wishlistService.getWishlistItems();
}

getWishlistCount(): number {
  return this.wishlistItems.length;
}


  getCartCount() {
    return this.cartService.getCartCount();
  }

  openCart() {
    this.router.navigate(['/cart']);
  }

  removeFromCart(item: any) {
    this.cartService.removeItem(item);
    this.loadCart();
  }

  getTotal(): number {

    return this.cartItems.reduce(
      (total, item) => total + (item.price * item.qty),
      0
    );

  }

  // ---------------- Navigation ----------------

  goHome() {
    this.router.navigate(['/product']);
  }

  goProfile() {

    document.querySelector('ion-popover')?.dismiss();

    setTimeout(() => {
      this.router.navigate(['/profile']);
    }, 200);

  }

  goOrders() {

    document.querySelector('ion-popover')?.dismiss();

    setTimeout(() => {
      this.router.navigate(['/orders']);
    }, 200);

  }

  goWishlist() {

    document.querySelector('ion-popover')?.dismiss();

    setTimeout(() => {
      this.router.navigate(['/wishlist']);
    }, 200);

  }

  openProfile(event: any) {
    this.profileEvent = event;
    this.isProfileOpen = true;
  }

  addAccount() {

    document.querySelector('ion-popover')?.dismiss();

    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 200);

  }

  switchAccount() {

    document.querySelector('ion-popover')?.dismiss();

    console.log('Switch Account');

  }

  logout() {

    localStorage.clear();

    document.querySelector('ion-popover')?.dismiss();

    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 200);

  }

  goBack() {
    this.location.back();
  }

}
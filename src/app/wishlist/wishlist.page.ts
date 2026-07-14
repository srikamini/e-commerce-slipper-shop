import { Component } from '@angular/core';
import { WishlistService } from '../services/wishlist.services';
import { CartService } from '../services/cart.services';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.page.html',
  styleUrls: ['./wishlist.page.scss'],
  standalone:false
})
export class WishlistPage {

  wishlistItems:any[]=[];

  constructor(
    private wishlistService:WishlistService,
    private cartService:CartService
  ){}

  ionViewWillEnter(){

    this.wishlistItems=this.wishlistService.getWishlistItems();

  }

  removeItem(item:any){

    this.wishlistService.removeFromWishlist(item);

    this.wishlistItems=this.wishlistService.getWishlistItems();

  }

  moveToCart(item:any){

    this.cartService.addToCart(item);

    this.wishlistService.removeFromWishlist(item);

    this.wishlistItems=this.wishlistService.getWishlistItems();

  }

}
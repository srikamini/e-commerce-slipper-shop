import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private wishlistItems: any[] = [];
  private wishlistCount = new BehaviorSubject<number>(0);

  constructor() {
    this.loadWishlist();
  }

  private loadWishlist() {
    const data = localStorage.getItem('wishlist');

    if (data) {
      this.wishlistItems = JSON.parse(data);
    } else {
      this.wishlistItems = [];
    }

    this.wishlistCount.next(this.wishlistItems.length);
  }

  private saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
    this.wishlistCount.next(this.wishlistItems.length);
  }

  addToWishlist(item: any) {

    const exist = this.wishlistItems.find(
      x => x.name === item.name
    );

    if (!exist) {
      this.wishlistItems.push(item);
      this.saveWishlist();
    }

  }

  removeFromWishlist(item: any) {

    this.wishlistItems = this.wishlistItems.filter(
      x => x.name !== item.name
    );

    this.saveWishlist();

  }

  getWishlistItems() {
    return this.wishlistItems;
  }

  clearWishlist() {
    this.wishlistItems = [];
    this.saveWishlist();
  }

  getWishlistCount() {
    return this.wishlistCount.asObservable();
  }

  isInWishlist(name: string): boolean {
    return this.wishlistItems.some(
      x => x.name === name
    );
  }

}
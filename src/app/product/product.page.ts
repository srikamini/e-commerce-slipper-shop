import { Component,OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { CartService } from '../services/cart.services';
import { ApiService } from '../services/api.service';
import { WishlistService } from '../services/wishlist.services';

@Component({
  selector: 'app-product',
  templateUrl: './product.page.html',
  styleUrls: ['./product.page.scss'],
  standalone: false
})
export class ProductPage implements OnInit {

  searchText = '';

  categories = ['All', 'Men', 'Women', 'Kids'];

  selectedCategory = 'All';

  newCollection = [
    {
      name: 'Nike Slipper',
      price: 999,
      image: 'assets/images/nike1.avif',
      favourite: false,
      category: 'Men'
    },
    {
      name: 'Adidas Slide',
      price: 899,
      image: 'assets/images/adidas1.jpg',
      favourite: false,
      category: 'Men'
    },
    {
      name: 'Puma Comfort',
      price: 799,
      image: 'assets/images/puma1.webp',
      favourite: false,
      category: 'Men'
    },
    {
      name: 'Campus Casual',
      price: 699,
      image: 'assets/images/campus casual.webp',
      favourite: false,
      category: 'Men'
    }
  ];

  bestSeller = [
    {
      name: 'Crocs Classic',
      price: 1499,
      image: 'assets/images/crocs1.jpg',
      favourite: false,
      category: 'Women'
    },
    {
      name: 'Sparx Slipper',
      price: 599,
      image: 'assets/images/sparx1.webp',
      favourite: false,
      category: 'Women'
    },
    {
      name: 'Bata Slide',
      price: 549,
      image: 'assets/images/bata1.jpg',
      favourite: false,
      category: 'Women'
    },
    {
      name: 'Woodland',
      price: 1299,
      image: 'assets/images/woodland1.jpg',
      favourite: false,
      category: 'Women'
    }
  ];

  kidsCollection = [
    {
      name: 'Kids Cartoon',
      price: 399,
      image: 'assets/images/kids1.jpg',
      favourite: false,
      category: 'Kids'
    },
    {
      name: 'Kids Panda',
      price: 449,
      image: 'assets/images/kids2.jpg',
      favourite: false,
      category: 'Kids'
    },
    {
      name: 'Kids Blue',
      price: 499,
      image: 'assets/images/kids5.jpg',
      favourite: false,
      category: 'Kids'
    },
    {
      name: 'Kids Pink',
      price: 549,
      image: 'assets/images/kids4.jpg',
      favourite: false,
      category: 'Kids'
    }
  ];

  constructor(
    private api: ApiService,
    private cartService: CartService,
    private toastController: ToastController,
    private router: Router,
     public wishlistService: WishlistService

  ) {}
ngOnInit() {

  if (!this.api.localStorage.items || this.api.localStorage.items.length === 0) {
    this.api.localStorage.items = this.allProducts;
  }

  this.api.localStorage.items.forEach((item: any) => {
    item.favourite = this.wishlistService.isInWishlist(item.name);
  });

}
 
  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  get allProducts() {
    return [
      ...this.newCollection,
      ...this.bestSeller,
      ...this.kidsCollection
    ];
  }

  get displayedProducts() {

    let products = this.api.localStorage.items;

    if (this.selectedCategory !== 'All') {
      products = products.filter(
        (item: any) => item.category === this.selectedCategory
      );
    }

    if (this.searchText.trim() !== '') {
      products = products.filter((item: any) =>
        item.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    return products;
  }
  async addToCart(item: any) {

  this.cartService.addToCart(item);

  const toast = await this.toastController.create({
    message: `${item.name} added to cart`,
    duration: 1500,
    color: 'success'
  });

  await toast.present();

  
}
 buyNow(item: any) {

  this.router.navigate(['/buy'], {
    state: {
      product: item
    }
  });

}
async toggleWishlist(item: any) {

  if (this.wishlistService.isInWishlist(item.name)) {

    this.wishlistService.removeFromWishlist(item);
    item.favourite = false;

    const toast = await this.toastController.create({
      message: 'Removed from Wishlist',
      duration: 1500,
      color: 'danger'
    });

    await toast.present();

  } else {

    this.wishlistService.addToWishlist(item);
    item.favourite = true;

    const toast = await this.toastController.create({
      message: 'Added to Wishlist',
      duration: 1500,
      color: 'success'
    });

    await toast.present();

  }

}
}
  

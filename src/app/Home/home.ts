



// import { Component } from '@angular/core';
// import { Navbar } from './navbar/navbar';
// import {Hero} from './hero/hero'
// //import { Product } from './product/product';
// import { Footer } from './footer/footer';
// import { Product } from '../interfaces/product';
// import { ProductService } from '../product.service';
// import { RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-home',
// imports: [Hero ,RouterLink],//Product , ],
//   standalone: true,
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class Home {

//    products: Product[] = [];
//     selectedProduct: Product | null = null;

//   constructor(private productService: ProductService) {
//     this.productService.getProducts().subscribe({
//       next: (data) => {this.products = data},
//       error: err => console.error(err)
//     });
// }}


import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { Hero } from './hero/hero';

import { Productcard } from '../productcard/productcard';
import { Product } from './product/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  imports: [Hero,Product, Productcard, FormsModule],
})
export class Home {


subscribe(form: any) {
    console.log("Subscription Email:", form.value.subscriptionEmail);
  }






  // products: any[] = [];
  // selectedProduct: any = null;

  // constructor(private productService: ProductService) {
  //   this.productService.getProducts().subscribe({
  //     next: (data) => { this.products = data; },
  //     error: (err) => console.error(err)
  //   });
  // }

  // selectProduct(product: any) {
  //   this.selectedProduct = product;
  // }
}




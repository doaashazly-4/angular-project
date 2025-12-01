import { Component } from '@angular/core';
import { ProductService } from '../product.service'; 
import { IProduct } from '../interfaces/Iproduct';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-productcard',
  imports: [],
  standalone: true,
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard  implements OnInit {
  product: IProduct[] = [];



   selectedProduct: any = null;



  // productcard: Productcard[];
  constructor(private productService: ProductService){}
  ngOnInit(): void {
    this.productService.getProducts().subscribe((data :IProduct[]) => {
      this.product = data;
      console.log(this.product);
    });
  }



  
  showDetails(item: any) {
    this.selectedProduct = item;
  }

}



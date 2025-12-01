import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

   ProductList: any[];

  constructor() {
    this.ProductList = [
      { id: 100, name: 'الاب الغنى والاب الفقير', price: 100000000, quantity: 1, imgURL: '/الأب_الغني_والأب_الفقير.jpg_aeb7ccfb0219c71_large.jpg', categoryID: 1 },
      { id: 200, name: 'التخطيط', price: 2007780, quantity: 0, imgURL: 'التخطيط.jpg', categoryID: 1 },
      { id: 300, name: 'علم النفس', price: 3000, quantity: 10, imgURL: 'علم النفس.webp', categoryID: 2 },
      { id: 400, name: 'فن اللامبالاه', price: 40.5, quantity: 2, imgURL: 'فن االامبالاه.webp', categoryID: 2 },
      { id: 500, name: 'قوة العقل الباطن', price: 50000, quantity: 0, imgURL: 'قوة العقل الباطن.webp', categoryID: 3 },
      { id: 600, name: 'مجتمع الشفافية', price: 600, quantity: 1, imgURL: 'مجتكع الشفافية.webp', categoryID: 3 },
      { id: 700, name: 'ليالى البيضاء', price: 500, quantity: 4, imgURL: 'كتاب 4.jpg', categoryID: 4 },
      { id: 800, name: 'الذين احببتهم ', price: 60000, quantity: 14, imgURL: 'كتاب 1.jpg', categoryID: 4 },
      { id: 900, name: 'كن لنفسك كل شى', price: 60, quantity: 0, imgURL: 'كتلب 3.jpg', categoryID: 4 },
    ]
  }
  allProduct(): any[] {
    return this.ProductList;
  }
  filterProductsByCategory(category: number): any[] {
    if (category == 0)
      return this.ProductList
    else
      return this.ProductList.filter(item => item.categoryID == category)
  }
  getOneById(id: number): any | null {
    let found = this.ProductList.find(item => item.id == id)
    if (found) return found;
    else return null
  }
}





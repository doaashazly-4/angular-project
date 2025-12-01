import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProduct } from './interfaces/Iproduct'; 
import { Productcard } from './productcard/productcard';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiURL = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.apiURL);
  }
}

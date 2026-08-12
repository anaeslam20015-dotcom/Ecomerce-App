import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}
  getProducts() {
    return this.http.get<any>(
      'https://api.escuelajs.co/api/v1/products?offset=0&limit=36',
    );
  }

  getAll() {
    return this.http.get<any>('https://api.escuelajs.co/api/v1/categories');
  }

  getProductByCategories(categoryId: any) {
    return this.http.get<any>(
      `https://api.escuelajs.co/api/v1/categories/${categoryId}/products`,
    );
  }

  getProductById(id: any) {
    return this.http.get<any>(`https://api.escuelajs.co/api/v1/products/${id}`);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product } from '../models/products';

const BASE = 'https://dummyjson.com';



@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  private mapProduct(p: any): Product {
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      images: p.images?.length ? p.images : [p.thumbnail],
      category: { id: p.category, name: p.category, image: '' },
    };
  }

  getProducts(): Observable<Product[]> {
    return this.http
      .get<{ products: any[] }>(
        `${BASE}/products?limit=36&skip=0`,
      )
      .pipe(map((r) => r.products.map((p) => this.mapProduct(p))));
  }

  getAll(): Observable<{ id: string; name: string; image: string }[]> {
    return this.http
      .get<any[]>(`${BASE}/products/categories`)
      .pipe(
        map((cats) =>
          cats.map((c) => ({
            id: typeof c === 'string' ? c : c.slug,
            name: typeof c === 'string' ? c : c.name,
            image: '',
          })),
        ),
      );
  }

  getProductByCategories(categoryId: string): Observable<Product[]> {
    return this.http
      .get<{ products: any[] }>(
        `${BASE}/products/category/${categoryId}`,
      )
      .pipe(map((r) => r.products.map((p) => this.mapProduct(p))));
  }

  getProductById(id: number | string | null): Observable<Product> {
    return this.http
      .get<any>(`${BASE}/products/${id}`)
      .pipe(map((p) => this.mapProduct(p)));
  }
}

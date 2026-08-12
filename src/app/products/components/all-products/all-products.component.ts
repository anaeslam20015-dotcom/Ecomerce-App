import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { SelectComponent } from '../../../shared/components/select/select.component';
import { ProductComponent } from '../product/product.component';
import { Product } from '../../models/products';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-all-products',
  standalone: true,
  imports: [SpinnerComponent, SelectComponent, ProductComponent,NavbarComponent],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css',
})
export class AllProductsComponent {
  constructor(private product: ProductService) {}

  title = 'Categories';
  products: Product[] = [];
  Categories: string[] = [];
  cart: any[] = [];
  loading = false;

  ngOnInit(): void {
    this.loading = true;
    this.product.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
    });

    this.product.getAll().subscribe({
      next: (item: any) => {
        this.Categories = item.slice(0, 6);
        this.loading = false;
      },
    });
  }

  ChangeCategories(change: any) {
    const val = change.target.value;
    this.loading = true;
    if (val === 'All') {
      this.product.getProducts().subscribe({
        next: (data) => {
          this.products = data;
          this.loading = false;
        },
      });
    } else {
      this.product.getProductByCategories(val).subscribe({
        next: (item: any) => {
          this.products = item;
          this.loading = false;
        },
      });
    }
  }
  addToCard(product: any) {
    if ('cart' in localStorage) {
      this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const exsit = this.cart.find((item: any) => item.item.id === product.item.id);
      if (exsit) {
        alert('Product Already Exist..!');
      } else {
        this.cart.push(product);
        localStorage.setItem('cart', JSON.stringify(this.cart));
      }
    } else {
      /* this.cart = [] */
      this.cart.push(product);
      localStorage.setItem('cart', JSON.stringify(this.cart));
    }
    /* product.quantity.amount = 0; */
    /*   this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const exsitProduct = this.cart.find((item: any) => item.id === product.id);
    if (exsitProduct) {
      exsitProduct.quantity++;
    } else {
      this.cart.push({
        ...product,
        quantity: 1,
      });
    }
    localStorage.setItem('cart', JSON.stringify(this.cart)); */
  }
}

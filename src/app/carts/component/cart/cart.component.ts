import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, NavbarComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  getProducts: any[] = [];
  total: number = 0;
  order = false;

  ngOnInit() {
    this.addproduct();
    this.Total();
  }
  addproduct() {
    if ('cart' in localStorage) {
      this.getProducts = JSON.parse(localStorage.getItem('cart') || '[]');
    }
  }
  Plus(product: any) {
    const findproduct = this.getProducts.find(
      (item: any) => item.item.id === product.item.id,
    );
    if (findproduct) {
      findproduct.quantity++;
    }
    localStorage.setItem('cart', JSON.stringify(this.getProducts));
    this.Total();
  }
  Minus(product: any) {
    if (product.quantity > 1) {
      const findProduct = this.getProducts.find(
        (item: any) => item.item.id === product.item.id,
      );
      if (findProduct) {
        findProduct.quantity--;
      }
      localStorage.setItem('cart', JSON.stringify(this.getProducts));
      this.Total();
    }
  }
  delete(product: any) {
    this.getProducts = this.getProducts.filter((item: any) => item !== product);
    localStorage.setItem('cart', JSON.stringify(this.getProducts));
    this.Total();
  }
  Total() {
    const subtotal = this.getProducts.reduce((total: number, product: any) => {
      return total + product.item.price * product.quantity;
    }, 0);
    this.total = subtotal;
  }
  ORDERNOW() {
    if ('cart' in localStorage) {
      this.order = true;
      localStorage.removeItem('cart');
      this.Total();
      this.getProducts = [];
    } else {
      alert('Your Cart Is Empty..!!?');
    }
  }
}

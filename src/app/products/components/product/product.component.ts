import { CurrencyPipe, JsonPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../service/product.service';
import { Product } from '../../models/products';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent {
  constructor(
    private route: ActivatedRoute,
    private details: ProductService,
  ) {}
  amount: number = 1;
  product: Product[] = [];
  @Input() data!: Product;
  @Output() item = new EventEmitter();
  btnSwitch = true;
  btnloading() {
    this.btnSwitch = !this.btnSwitch;
  }
  updata(product: any) {
    this.item.emit({ item: product, quantity: this.amount });
  }
}

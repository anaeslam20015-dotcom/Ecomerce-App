import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../service/product.service';
import { ProductComponent } from '../product/product.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { Product } from '../../models/products';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [SpinnerComponent, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  constructor(
    private route: ActivatedRoute,
    private details: ProductService,
  ) {}
  product!: Product;
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    /* console.log(id); */
    this.details.getProductById(id).subscribe({
      next: (item: any) => {
        console.log(item);
        this.product = item;
      },
    });
  }
}

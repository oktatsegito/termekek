import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../shared/product-service';

@Component({
  imports: [],
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  proudctService = inject(ProductService)
  productList = signal<any[]>([])

  ngOnInit() {
    this.getProducts()
  }
  getProducts() {
    this.proudctService.findAll().subscribe({
      next: (res) => {
        console.log(res)
        this.productList.set(res.data)
      },
      error: (err) => {},
    })
  }
}

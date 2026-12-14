import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../shared/product-service';
import { Router } from '@angular/router';
import { CartService } from '../../shared/cart-service';

@Component({
  imports: [],
  selector: 'app-product-component',
  styleUrl: './product-component.css',
  templateUrl: './product-component.html',
})
export class ProductComponent {
  proudctService = inject(ProductService)
  router = inject(Router)
  cart = inject(CartService)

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

  toCart(product: any) {
    this.cart.addToCart(product)
  }

  showDetails(product: any) {
    this.router.navigate(['product', product.id])
  }
}

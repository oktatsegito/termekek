import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../shared/product-service';
import { CartService } from '../../shared/cart-service';

@Component({
  imports: [],
  selector: 'app-cart-component',
  styleUrl: './cart-component.css',
  templateUrl: './cart-component.html',
})
export class CartComponent {
  activatedRoute = inject(ActivatedRoute)
  productService = inject(ProductService)
  cartService = inject(CartService)

  get cartItems() {
    return this.cartService.cart();
  }

  deleteAll() {
    this.cartService.clearCart()
  }

  deleteProductFromCart(id: number) {
    console.log(id)
    this.cartService.deleteProduct(id)
  }

}

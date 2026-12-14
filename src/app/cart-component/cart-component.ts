import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../shared/product-service';
import { CartService } from '../shared/cart-service';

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

  productList = signal<any[]>([])
  selectedProducts = signal<any[]>([])

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.productService.findAll().subscribe({
      next: (res: any) => {
        console.log(res)
        this.productList.set(res.data)
      },
      error: (err) => { },
    })
  }  

  startSelection() {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'))
    console.log('id: ', id)

    if (id) {
      const product = this.productList().filter(product => product.id == id)[0]
      this.cartService.addToCart(product)
    }
  }

  get cartItems() {
    return this.cartService.cart();
  }

  deleteAll() {
    this.cartService.clearCart()
  }

}

import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CartService } from '../../shared/cart-service';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-shop-layout-component',
  styleUrl: './shop-layout-component.css',
  templateUrl: './shop-layout-component.html',
})
export class ShopLayoutComponent {
   cart = inject(CartService)
}

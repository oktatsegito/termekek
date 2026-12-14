import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../shared/product-service';

@Component({
  imports: [],
  selector: 'app-product-detail-component',
  styleUrl: './product-detail-component.css',
  templateUrl: './product-detail-component.html',
})
export class ProductDetailComponent {
  activatedRoute = inject(ActivatedRoute)
  productService = inject(ProductService)

  product = signal<any>({})

  ngOnInit() {
    this.getProductDetail()
  }

  getProductDetail() {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'))
    console.log('id: ', id)

    if(id) {
      this.productService.findById(id).subscribe({
        next: (res:any) => {
          this.product.set(res)
        },
        error: () => {},
      })
    }
  }

}

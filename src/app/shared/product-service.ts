import { Service, signal } from '@angular/core';
import { of } from 'rxjs';

@Service()
export class ProductService {

    productList = [
        { id:1, name: 'CPU', price: 48000 },
        { id:2, name: 'memória', price: 48000 },
        { id:3, name: 'egér', price: 48000 },
        { id:4, name: 'billyentyűzet', price: 48000 },
        { id:5, name: 'monitor', price: 48000 },
    ]
    response = {
        success: true,
        data: this.productList
    }

    findAll() {
        return of(this.response)
    }

    findById(id: number) {
        return of(this.productList.find(prod => prod.id === id))
    }
}

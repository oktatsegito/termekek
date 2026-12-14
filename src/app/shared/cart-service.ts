import { effect, Service, signal } from '@angular/core';

@Service()
export class CartService {
    private initialCart = this.loadFromStorage();
    cart = signal<any[]>(this.initialCart);

    constructor() {
        // 2. Effect: Minden változásnál mentés a localStorage-ba
        effect(() => {
            const currentCart = this.cart();
            localStorage.setItem('cart', JSON.stringify(currentCart));
        });
    }

    private loadFromStorage(): any[] {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }   

    addToCart(product: any) {
        this.cart.update(items => [...items, product]);
    }

    clearCart() {
        this.cart.set([]);
    }

    deleteProduct(id:number) {
        this.cart.update(items => items.filter(item => item.id !== id))
    }
}

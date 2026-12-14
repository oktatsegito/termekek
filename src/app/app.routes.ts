import { Routes } from '@angular/router';
import { HomeComponent } from './store/home-component/home-component';
import { ProductComponent } from './store/product-component/product-component';
import { AdminProductComponent } from './admin/admin-product-component/admin-product-component';
import { AdminHomeComponent } from './admin/admin-home-component/admin-home-component';
import { UserComponent } from './admin/user-component/user-component';
import { CartComponent } from './store/cart-component/cart-component';
import { ProductDetailComponent } from './store/product-detail-component/product-detail-component';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => 
            import('./store/shop-layout-component/shop-layout-component').then(
                m => m.ShopLayoutComponent
            ),
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: HomeComponent },
            { path: 'product', component: ProductComponent },
            { path: 'cart', component: CartComponent },
            { path: 'product/:id', component: ProductDetailComponent },
        ]
    },
    {
        path: 'admin', 
        loadComponent: () =>
            import('./admin/admin-layout-component/admin-layout-component').then(
                m => m.AdminLayoutComponent
            ),
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },            
            { path: 'home', component: AdminHomeComponent },
            { path: 'product', component: AdminProductComponent },
            { path: 'user', component: UserComponent },
        ]
    },
];

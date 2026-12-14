import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ProductComponent } from './product-component/product-component';
import { AdminComponent } from './admin-component/admin-component';
import { AdminProductComponent } from './admin-product-component/admin-product-component';
import { AdminHomeComponent } from './admin-home-component/admin-home-component';
import { AdminUserComponent } from './admin-user-component/admin-user-component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'product', component: ProductComponent },
    {
        path: 'admin', component: AdminComponent, children: [
            { path: 'home', component:  AdminHomeComponent },
            { path: 'product', component: AdminProductComponent },
            { path: 'user', component: AdminUserComponent },
        ]
    },
];

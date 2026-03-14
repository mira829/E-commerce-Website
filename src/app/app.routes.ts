import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './features/layout/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './features/layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { loggedGuard } from './core/guards/logged.guard';

export const routes: Routes = [
    {path:'',component:AuthLayoutComponent,
        canActivate:[loggedGuard],
        children:[
        {path:'login',loadComponent:()=>import('./features/auth/login/login.component').then((c)=>c.LoginComponent),title:'Login'},
        {path:'register',loadComponent:()=>import('./features/auth/register/register.component').then((c)=>c.RegisterComponent),title:'Registration'},
        {path:'resetPassword',loadComponent:()=>import('./features/auth/reset-password/reset-password.component').then((c)=>c.ResetPasswordComponent),title:'Forget Password'}
    ]},
    {path:'',component:MainLayoutComponent,
        canActivate:[authGuard],
        children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',loadComponent:()=>import('./features/pages/home/home.component').then((c)=>c.HomeComponent),title:'Home'},
        {path:'cart',loadComponent:()=>import('./features/pages/cart/cart.component').then((c)=>c.CartComponent),title:'Cart'},
        {path:'wishlist',loadComponent:()=>import('./features/pages/wishlist/wishlist.component').then((c)=>c.WishlistComponent),title:'Wishlist'},
        {path:'categories',loadComponent:()=>import('./features/pages/categories/categories.component').then((c)=>c.CategoriesComponent),title:'Categories'},
        {path:'categoryDetails/:id',loadComponent:()=>import('./features/pages/category-details/category-details.component').then((c)=>c.CategoryDetailsComponent),title:'Category Details'},
        {path:'brands',loadComponent:()=>import('./features/pages/brands/brands.component').then((c)=>c.BrandsComponent),title:'Brands'},
        {path:'brandDetails/:id',loadComponent:()=>import('./features/pages/brand-details/brand-details.component').then((c)=>c.BrandDetailsComponent),title:'Brand Details'},
        {path:'products',loadComponent:()=>import('./features/pages/products/products.component').then((c)=>c.ProductsComponent),title:'Products'},
        {path:'productDetails/:id',loadComponent:()=>import('./features/pages/product-details/product-details.component').then((c)=>c.ProductDetailsComponent),title:'Product Details'},
        {path:'allorders',loadComponent:()=>import('./features/pages/all-orders/all-orders.component').then((c)=>c.AllOrdersComponent),title:'Orders'},
        {path:'checkout/:id',loadComponent:()=>import('./features/pages/checkout/checkout.component').then((c)=>c.CheckoutComponent),title:'Checkout'},
    ]}
];

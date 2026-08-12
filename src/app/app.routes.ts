import { Routes } from '@angular/router';
import { AllProductsComponent } from './products/components/all-products/all-products.component';
import { CartComponent } from './carts/component/cart/cart.component';
import { ProductDetailsComponent } from './products/components/product-details/product-details.component';
import { HomeComponent } from './home/components/home/home/home.component';
import { NotfoundComponent } from './notfound/components/notfound/notfound/notfound.component';
import { LoginComponent } from './auth/components/login/login/login.component';
import { SignupComponent } from './auth/components/signup/signup/signup.component';
import { AcountComponent } from './account/components/acount/acount/acount.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Home' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'signup', component: SignupComponent, title: 'Signup' },
  { path: 'products', component: AllProductsComponent, title: 'Products' },
  { path: 'account', component: AcountComponent, title: 'Account' },
  {
    path: 'product/:id',
    component: ProductDetailsComponent,
    title: 'Product Details',
  },
  { path: 'carts', component: CartComponent, title: 'Carts' },
  { path: '**', component: NotfoundComponent, title: 'Page not Found' },
];

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
export const routes: Routes = 
[
    {path: "", component: Home },
    {path: "products", component: ProductList },
    {path: "productsdetails/:id", component: ProductDetails }
];

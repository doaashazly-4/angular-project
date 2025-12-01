import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contect } from './pages/contect/contect';
import { Home } from './Home/home';
import { ProductList } from './pages/product-list/product-list';
import { Productcard } from './productcard/productcard';
import { Register } from './register/register';
import { Login } from './pages/login/login';

export const routes: Routes = [

    {
        path :'' , component :Home
    },
    {
        path:'home' , component:Home
    },

    {
        path:'about' , component:About
    },
    {
        path:'contect', component:Contect
    },
    {
        path:'ProductList', component:ProductList
    },
     {
        path:'Products', component:Productcard
    },
    {
           path: 'register', component: Register 
    },
    { path: 'login', component: Login },
    

    { path: '**', redirectTo: '' }
];

import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { ProdottiPage } from './pages/prodotti-page/prodotti-page';

export const routes: Routes = [
    
    { path: '', component: HomePage },
    { path: 'prodotti', component: ProdottiPage}
    
];

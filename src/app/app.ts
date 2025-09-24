
import { Component } from '@angular/core';
import { Header } from "./components/header/header";
import { ProdottiList } from './components/prodotti-list/prodotti-list';
import { FavoriteList } from './components/favorite-list/favorite-list';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, RouterOutlet],
})
export class App {
  protected title = 'product-app';
}

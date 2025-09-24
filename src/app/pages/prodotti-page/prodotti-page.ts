import { Component } from '@angular/core';
import { ProdottiList } from '../../components/prodotti-list/prodotti-list';
import { FavoriteList } from '../../components/favorite-list/favorite-list';

@Component({
  selector: 'app-prodotti-page',
  imports: [ProdottiList, FavoriteList],
  templateUrl: './prodotti-page.html',
  styleUrl: './prodotti-page.css'
})
export class ProdottiPage {

}

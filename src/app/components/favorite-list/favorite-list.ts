import { Component, Input } from '@angular/core';
import { Table } from "../table/table";
import { Prodotti } from '../../services/prodotti';

@Component({
  selector: 'app-favorite-list',
  imports: [Table],
  templateUrl: './favorite-list.html',
  styleUrl: './favorite-list.css'
})
export class FavoriteList {
  constructor(public prodottiSrvice: Prodotti) {}

  rimuoviPrederito(prodottoId: number) {
    this.prodottiSrvice.rimuoviProdottoPreferito(prodottoId);
  }
}

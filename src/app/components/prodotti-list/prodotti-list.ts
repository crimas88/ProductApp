import { Component } from '@angular/core';
import { Table } from '../table/table';
import { Prodotti } from '../../services/prodotti';

@Component({
  selector: 'app-prodotti-list',
  imports: [Table],
  templateUrl: './prodotti-list.html',
  styleUrl: './prodotti-list.css'
})
export class ProdottiList {

 constructor(public prodottiService: Prodotti){}

 aggiungiAiPreferiti(prodottoId: number): void{
  console.log('Sono in prodottiList',prodottoId);

  this.prodottiService.aggiungiProdottoPreferito(prodottoId);
 }

}


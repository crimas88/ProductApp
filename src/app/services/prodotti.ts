import { Injectable } from '@angular/core';
import { IProdotto } from '../types/prodotto';
import { prodotti } from '../mock/prodotti.mock';
@Injectable({
  providedIn: 'root'
})
export class Prodotti {
  listaProdotti: IProdotto[] = prodotti;
  listaPreferiti: IProdotto[] = [];
  
  constructor() { }


  aggiungiProdottoPreferito(prodottoId: number): void {
    const prodotto = this.listaProdotti.find((p)=>p.id===prodottoId);
    if(!this.listaPreferiti.includes(prodotto)) {
      this.listaPreferiti.push(prodotto)
    }
    
  }
  rimuoviProdottoPreferito(prodottoId: number): void {
    this.listaPreferiti = this.listaPreferiti.filter(p => p.id!== prodottoId);
  }
}

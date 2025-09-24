import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProdotto } from '../../types/prodotto';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {
  @Input() prodotti: IProdotto[];
  @Input() intestazione: string;
  @Input() btnText: string;

  @Output() onBtnClick: EventEmitter<number> = new EventEmitter();

  onActionClick(prodottoId: number): void{
    this.onBtnClick.emit(prodottoId);
  }


}

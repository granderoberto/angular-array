import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { MacchinaComponent } from '../macchina/macchina.component';

@Component({
  selector: 'app-container',
  imports: [NgFor, MacchinaComponent],
  templateUrl: './container.component.html',
  styleUrl: './container.component.css'
})
export class ContainerComponent {
  macchine: string[] = [
    'Escavatore',
    'Bulldozer',
    'Gru a torre',
    'Rullo compressore',
    'Betoniera',
    'Pala meccanica',
    'Dumper',
    'Martello demolitore',
    'Trivella',
    'Carrello elevatore'
  ];
}

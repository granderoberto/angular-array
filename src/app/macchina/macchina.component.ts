import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-macchina',
  imports: [NgFor],
  templateUrl: './macchina.component.html',
  styleUrl: './macchina.component.css'
})
export class MacchinaComponent {
  @Input() nome: string = '';

  pezzi: string[] = ['bulloni', 'viti', 'ferro'];
}

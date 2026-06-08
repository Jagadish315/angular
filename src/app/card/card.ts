import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
   standalone: true,
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  title = input<string>();
  description = input<string>();

}

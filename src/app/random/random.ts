import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class RandomComponent {
  @Input() max: number = 10;

  currentValue: number | null = null;
  comment: string = '';
  commentClass: string = '';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.currentValue = this.randomService.getRandomInt(this.max);
    const half = this.max * 0.5;

    if (this.currentValue <= half) {
      this.comment = `Wynik ${this.currentValue} ≤ połowa maks (${half})`;
      this.commentClass = 'low';
    } else {
      this.comment = `Wynik ${this.currentValue} > połowa maks (${half})`;
      this.commentClass = 'high';
    }
  }
}

export class Random {
}

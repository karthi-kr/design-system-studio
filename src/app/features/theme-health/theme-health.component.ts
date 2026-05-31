import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../core/services/design-system.service';

@Component({
  selector: 'app-theme-health',
  standalone: true,
  imports: [],
  templateUrl: './theme-health.component.html',
  styleUrl: './theme-health.component.scss'
})
export class ThemeHealthComponent {

  designSystemService = inject(DesignSystemService);

  get score(): number {

    const tokens = this.designSystemService.tokens();

    let score = 100;

    if (tokens.borderRadius > 30) {
      score -= 10;
    }

    if (tokens.fontSize < 14) {
      score -= 10;
    }

    if (tokens.fontSize > 28) {
      score -= 10;
    }

    if (tokens.fontWeight > 800) {
      score -= 5;
    }

    return score;
  }
get progressColor(): string {

  if (this.score >= 90) {
    return '#22c55e';
  }

  if (this.score >= 70) {
    return '#f59e0b';
  }

  return '#ef4444';
}
}
import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../../core/services/design-system.service';

@Component({
  selector: 'app-card-preview',
  standalone: true,
  imports: [],
  templateUrl: './card-preview.component.html',
  styleUrl: './card-preview.component.scss'
})
export class CardPreviewComponent {
  designSystemService = inject(DesignSystemService);
}
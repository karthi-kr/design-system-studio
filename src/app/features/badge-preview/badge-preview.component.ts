import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DesignSystemService } from '../../core/services/design-system.service';

@Component({
  selector: 'app-badge-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge-preview.component.html',
  styleUrl: './badge-preview.component.scss'
})
export class BadgePreviewComponent {

  designSystemService = inject(DesignSystemService);

}
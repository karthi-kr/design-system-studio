import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../../core/services/design-system.service';

@Component({
  selector: 'app-input-preview',
  standalone: true,
  imports: [],
  templateUrl: './input-preview.component.html',
  styleUrl: './input-preview.component.scss'
})
export class InputPreviewComponent {

  designSystemService = inject(DesignSystemService);

}
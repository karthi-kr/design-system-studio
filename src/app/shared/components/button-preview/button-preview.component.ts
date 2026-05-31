import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../../core/services/design-system.service';

@Component({
  selector: 'app-button-preview',
  standalone: true,
  imports: [],
  templateUrl: './button-preview.component.html',
  styleUrl: './button-preview.component.scss'
})
export class ButtonPreviewComponent {

  designSystemService = inject(DesignSystemService);

}
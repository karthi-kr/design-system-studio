import { Component, inject } from '@angular/core';
import { DesignSystemService } from '../../core/services/design-system.service';

@Component({
  selector: 'app-dialog-preview',
  standalone: true,
  imports: [],
  templateUrl: './dialog-preview.component.html',
  styleUrl: './dialog-preview.component.scss'
})
export class DialogPreviewComponent {

  designSystemService = inject(DesignSystemService);

  showDialog = false;

  openDialog() {
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
  }

}